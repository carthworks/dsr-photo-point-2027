"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { formatFullAddress, phoneToTelHref, site } from "@/content/site";
import { useBooking } from "@/components/BookingContext";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { StudioStatusBadge } from "@/components/StudioStatusBadge";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { trackEvent } from "@/lib/analytics";
import { triggerHaptic } from "@/lib/feedback";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  COUNTRY_CODES,
  DELIVERABLES,
  DURATIONS,
  formatCurrentDateTimeIST,
  formatLocationLabel,
  normalizeCountryCode,
  openWhatsAppSafely,
  SHOOT_TYPES,
  type Deliverable,
  type InquiryMeta,
  type InquiryPayload,
  type ShootDuration,
} from "@/lib/whatsapp";
import type { ServerClientContext } from "@/lib/clientContext";
import {
  getTodayIsoDate,
  hasErrors,
  normalizePhoneForCountry,
  validateField,
  validateInquiry,
  type InquiryErrors,
} from "@/lib/validation";
import { EDITORIAL_EASE } from "@/lib/motion";

/**
 * Single integration point for a future form backend.
 * // PLACEHOLDER: connect Formspree / Web3Forms / Next.js Server Action here
 */
async function submitInquiry(data: InquiryPayload): Promise<{ ok: boolean }> {
  // TODO: connect Formspree / Web3Forms / server action
  // Example:
  // await fetch("https://formspree.io/f/YOUR_FORM_ID", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json", Accept: "application/json" },
  //   body: JSON.stringify(data),
  // });
  void data;
  return { ok: true };
}

interface ClientMetaSnapshot {
  previewDate: string;
  device: string;
  timezone?: string;
  source: string;
}

const emptySubscribe = () => () => {};
const SERVER_META_SNAPSHOT: ClientMetaSnapshot | null = null;
let cachedClientMeta: ClientMetaSnapshot | null = null;

function getClientMetaSnapshot(): ClientMetaSnapshot | null {
  if (typeof window === "undefined") return null;
  if (cachedClientMeta) return cachedClientMeta;

  const isMobile =
    typeof navigator !== "undefined" &&
    (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      window.innerWidth < 768);

  let timezone: string | undefined;
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || undefined;
  } catch {
    timezone = undefined;
  }

  const source = `${window.location.origin}${window.location.pathname}${window.location.search}`;

  cachedClientMeta = {
    previewDate: formatCurrentDateTimeIST(new Date()),
    device: isMobile ? "Mobile" : "Desktop",
    timezone,
    source,
  };
  return cachedClientMeta;
}

function getServerMetaSnapshot(): ClientMetaSnapshot | null {
  return SERVER_META_SNAPSHOT;
}

export function Booking({
  clientContext,
}: {
  clientContext?: ServerClientContext;
}) {
  const {
    selectedTypes,
    setSelectedTypes,
    toggleShootType,
    savedReferences,
    toggleSavedReference,
    clearSavedReferences,
  } = useBooking();
  const { locale, t } = useLanguage();
  const { showToast } = useToast();
  const clientMeta = useSyncExternalStore(
    emptySubscribe,
    getClientMetaSnapshot,
    getServerMetaSnapshot
  );

  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [codeMenuOpen, setCodeMenuOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const codeDropdownRef = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState("");
  const [dateNotFixed, setDateNotFixed] = useState(false);
  const [duration, setDuration] = useState<ShootDuration | "">("");
  const [deliverables, setDeliverables] = useState<Deliverable[]>([]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [touched, setTouched] = useState<Partial<Record<keyof InquiryErrors, boolean>>>({});
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  const todayIso = useMemo(() => getTodayIsoDate(), []);

  useEffect(() => {
    if (!codeMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        codeDropdownRef.current &&
        !codeDropdownRef.current.contains(e.target as Node)
      ) {
        setCodeMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCodeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [codeMenuOpen]);

  const buildEnquiryMeta = (liveTimestamp?: string): InquiryMeta => {
    const location = formatLocationLabel(
      clientContext?.city,
      clientContext?.region,
      clientContext?.country
    );

    return {
      submittedAt: liveTimestamp ?? clientMeta?.previewDate,
      location: location || undefined,
      ip: clientContext?.ip,
      language: locale === "ta" ? "Tamil (தமிழ்)" : "English",
      device: clientMeta?.device,
      timezone: clientMeta?.timezone,
      source: clientMeta?.source,
      referrer: clientContext?.referrer,
    };
  };

  const currentPayload: InquiryPayload = {
    name,
    countryCode,
    phone: normalizePhoneForCountry(phone, countryCode),
    shootTypes: selectedTypes,
    date: dateNotFixed ? "" : date,
    dateNotFixed,
    duration,
    deliverables,
    styleReferences: savedReferences,
    message,
  };

  const livePreviewMessage = buildWhatsAppMessage({
    ...currentPayload,
    name: name.trim() || "Your Name",
    phone:
      normalizePhoneForCountry(phone, countryCode) ||
      (normalizeCountryCode(countryCode) === "+91"
        ? "98XXXXXXXX"
        : "XXXXXXXX"),
    shootTypes: selectedTypes.length > 0 ? selectedTypes : ["Wedding"],
    meta: buildEnquiryMeta(),
  });

  const handleCopyMessage = async () => {
    const freshMessage = buildWhatsAppMessage({
      ...currentPayload,
      name: name.trim() || "Your Name",
      phone:
        normalizePhoneForCountry(phone, countryCode) ||
        (normalizeCountryCode(countryCode) === "+91"
          ? "98XXXXXXXX"
          : "XXXXXXXX"),
      shootTypes: selectedTypes.length > 0 ? selectedTypes : ["Wedding"],
      meta: buildEnquiryMeta(formatCurrentDateTimeIST(new Date())),
    });

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(freshMessage);
      }
      setCopied(true);
      triggerHaptic(10);
      showToast(
        locale === "ta"
          ? "WhatsApp செய்தி நகலெடுக்கப்பட்டது!"
          : "WhatsApp message copied to clipboard",
        "success"
      );
      trackEvent("copy_whatsapp_message", {
        shoot_count: selectedTypes.length,
      });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast("Unable to copy automatically — please select and copy.", "error");
    }
  };

  const handleBlur = (field: keyof InquiryErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, currentPayload);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleToggleDeliverable = (item: Deliverable) => {
    setDeliverables((prev) =>
      prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item]
    );
  };

  const validateAllAndFocus = (): boolean => {
    const nextErrors = validateInquiry(currentPayload);
    setErrors(nextErrors);
    setTouched({
      name: true,
      phone: true,
      shootTypes: true,
      date: true,
      message: true,
    });
    return !hasErrors(nextErrors);
  };

  const resetForm = () => {
    setName("");
    setCountryCode("+91");
    setCodeMenuOpen(false);
    setPhone("");
    setSelectedTypes([]);
    setDate("");
    setDateNotFixed(false);
    setDuration("");
    setDeliverables([]);
    clearSavedReferences();
    setMessage("");
    setTouched({});
    setErrors({});
  };

  const handleSendWhatsApp = () => {
    if (honeypot.trim() !== "") return;
    if (!validateAllAndFocus()) return;
    const payloadWithMeta: InquiryPayload = {
      ...currentPayload,
      meta: buildEnquiryMeta(formatCurrentDateTimeIST(new Date())),
    };
    const url = buildWhatsAppUrl(payloadWithMeta);
    setLastWhatsAppUrl(url);
    triggerHaptic([12, 30, 12]);
    trackEvent("whatsapp_click", {
      location: "booking_form",
      shoot_types: selectedTypes.join(","),
    });
    openWhatsAppSafely(url);
    showToast(
      locale === "ta"
        ? "உங்கள் விவரங்களுடன் WhatsApp திறக்கப்படுகிறது..."
        : "Opening WhatsApp with your shoot details",
      "success"
    );
    resetForm();
  };

  const handleSecondarySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim() !== "") {
      // Silently ignore bot submissions
      setSubmittedName("Guest");
      return;
    }
    if (!validateAllAndFocus()) return;

    const payloadWithMeta: InquiryPayload = {
      ...currentPayload,
      meta: buildEnquiryMeta(formatCurrentDateTimeIST(new Date())),
    };

    setIsSubmitting(true);
    try {
      const result = await submitInquiry(payloadWithMeta);
      if (result.ok) {
        const waUrl = buildWhatsAppUrl(payloadWithMeta);
        setLastWhatsAppUrl(waUrl);
        trackEvent("inquiry_submit", {
          shoot_types: selectedTypes.join(","),
        });
        setSubmittedName(name.trim());
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="bg-ivory py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-royal">
              {t.booking.eyebrow}
            </p>
            <h2
              id="booking-heading"
              className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl"
            >
              {t.booking.heading}
            </h2>
          </div>
          <p className="max-w-[48ch] text-sm text-espresso/75 sm:text-base">
            {t.booking.sub}
          </p>
        </div>

        {/* Compact one-fold split layout: form first on mobile, studio details left on desktop */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Form (order-1 on mobile, order-2 right on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="rounded-2xl border border-espresso/12 bg-white p-5 shadow-xs sm:p-6">
              {submittedName ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  role="status"
                  aria-live="polite"
                  className="py-8 text-center"
                >
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-espresso sm:text-3xl">
                    Thanks, {submittedName}!
                  </h3>
                  <p className="mx-auto mt-3 max-w-[44ch] text-base text-espresso/80">
                    For the fastest reply, please also send this on WhatsApp so{" "}
                    {site.owner} can confirm your date right away.
                  </p>

                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={lastWhatsAppUrl || buildWhatsAppUrl(currentPayload)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 text-sm font-semibold text-ink shadow-sm transition-opacity hover:opacity-95"
                    >
                      <WhatsAppIcon size={18} />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedName(null)}
                      className="inline-flex min-h-12 items-center justify-center rounded-full border border-espresso/20 px-6 text-sm font-semibold text-espresso transition-colors hover:border-brand hover:text-royal"
                    >
                      Edit details
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSecondarySubmit}
                  className="space-y-3.5"
                >
                  {/* Honeypot field for spam bots */}
                  <div hidden aria-hidden="true">
                    <label htmlFor="booking-website">Website</label>
                    <input
                      id="booking-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                    {/* Name & Phone */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-sm font-semibold text-espresso"
                        >
                          {t.booking.nameLabel} <span className="text-royal">*</span>
                        </label>
                        <input
                          id="booking-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          maxLength={100}
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (touched.name) {
                              setErrors((prev) => ({
                                ...prev,
                                name: validateField("name", {
                                  ...currentPayload,
                                  name: e.target.value,
                                }),
                              }));
                            }
                          }}
                          onBlur={() => handleBlur("name")}
                          aria-invalid={Boolean(touched.name && errors.name)}
                          aria-describedby={
                            touched.name && errors.name
                              ? "booking-name-error"
                              : undefined
                          }
                          placeholder="e.g. Karthik & Priya"
                          className="mt-2 block min-h-11 w-full rounded-xl border border-espresso/20 bg-ivory/40 px-4 py-2.5 text-base text-espresso placeholder:text-espresso/45 focus:border-brand focus:bg-white"
                        />
                        {touched.name && errors.name && (
                          <p
                            id="booking-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-red-700"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-sm font-semibold text-espresso"
                        >
                          {t.booking.phoneLabel} <span className="text-royal">*</span>
                        </label>
                        <div
                          ref={codeDropdownRef}
                          className="relative mt-2 flex min-h-11 items-center rounded-xl border border-espresso/20 bg-ivory/40 focus-within:border-brand focus-within:bg-white focus-within:ring-2 focus-within:ring-brand/20"
                        >
                          <div className="flex shrink-0 items-center border-r border-espresso/15">
                            <input
                              id="booking-country-code"
                              name="countryCode"
                              type="text"
                              inputMode="tel"
                              autoComplete="tel-country-code"
                              aria-label="Country code"
                              maxLength={5}
                              value={countryCode}
                              onChange={(e) => {
                                const digits = e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 4);
                                const nextCode = digits ? `+${digits}` : "+";
                                setCountryCode(nextCode);
                                if (touched.phone) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    phone: validateField("phone", {
                                      ...currentPayload,
                                      countryCode: nextCode,
                                      phone: normalizePhoneForCountry(
                                        phone,
                                        nextCode
                                      ),
                                    }),
                                  }));
                                }
                              }}
                              onBlur={() => {
                                const normalized =
                                  countryCode.replace(/\D/g, "") === ""
                                    ? "+91"
                                    : countryCode;
                                if (normalized !== countryCode) {
                                  setCountryCode(normalized);
                                }
                                if (touched.phone) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    phone: validateField("phone", {
                                      ...currentPayload,
                                      countryCode: normalized,
                                      phone: normalizePhoneForCountry(
                                        phone,
                                        normalized
                                      ),
                                    }),
                                  }));
                                }
                              }}
                              className="min-h-11 w-14 bg-transparent py-2.5 pr-0.5 pl-2.5 text-center text-sm font-semibold text-espresso focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => setCodeMenuOpen((prev) => !prev)}
                              aria-label="Choose country code"
                              aria-expanded={codeMenuOpen}
                              aria-haspopup="listbox"
                              className="inline-flex min-h-11 cursor-pointer items-center justify-center pr-2 pl-0.5 text-espresso/65 transition-colors hover:text-royal"
                            >
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                                  codeMenuOpen ? "rotate-180" : ""
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                          <input
                            id="booking-phone"
                            name="phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            required
                            maxLength={18}
                            value={phone}
                            onChange={(e) => {
                              const cleaned = e.target.value.replace(
                                /[^\d\s-]/g,
                                ""
                              );
                              setPhone(cleaned);
                              if (touched.phone) {
                                setErrors((prev) => ({
                                  ...prev,
                                  phone: validateField("phone", {
                                    ...currentPayload,
                                    countryCode,
                                    phone: normalizePhoneForCountry(
                                      cleaned,
                                      countryCode
                                    ),
                                  }),
                                }));
                              }
                            }}
                            onBlur={() => handleBlur("phone")}
                            aria-invalid={Boolean(touched.phone && errors.phone)}
                            aria-describedby={
                              touched.phone && errors.phone
                                ? "booking-phone-error"
                                : undefined
                            }
                            placeholder={
                              normalizeCountryCode(countryCode) === "+91"
                                ? "98436 19091"
                                : "Mobile number"
                            }
                            className="min-h-11 w-full bg-transparent px-3.5 py-2.5 text-base text-espresso placeholder:text-espresso/45 focus:outline-none"
                          />

                          {codeMenuOpen && (
                            <ul
                              role="listbox"
                              aria-label="Country calling codes"
                              className="absolute top-full left-0 z-30 mt-1.5 max-h-60 w-60 overflow-y-auto rounded-xl border border-espresso/15 bg-white p-1.5 shadow-xl"
                            >
                              {COUNTRY_CODES.map((item) => {
                                const selected =
                                  normalizeCountryCode(countryCode) ===
                                  item.code;
                                return (
                                  <li key={item.code}>
                                    <button
                                      type="button"
                                      role="option"
                                      aria-selected={selected}
                                      onClick={() => {
                                        setCountryCode(item.code);
                                        setCodeMenuOpen(false);
                                        if (touched.phone) {
                                          setErrors((prev) => ({
                                            ...prev,
                                            phone: validateField("phone", {
                                              ...currentPayload,
                                              countryCode: item.code,
                                              phone: normalizePhoneForCountry(
                                                phone,
                                                item.code
                                              ),
                                            }),
                                          }));
                                        }
                                      }}
                                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                                        selected
                                          ? "bg-brand/10 font-semibold text-royal"
                                          : "text-espresso hover:bg-ivory"
                                      }`}
                                    >
                                      <span>{item.label}</span>
                                      {selected && (
                                        <Check
                                          className="h-3.5 w-3.5 text-brand"
                                          aria-hidden="true"
                                        />
                                      )}
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                        {touched.phone && errors.phone && (
                          <p
                            id="booking-phone-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-red-700"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Shoot type multi-select pills */}
                    <fieldset
                      aria-describedby={
                        touched.shootTypes && errors.shootTypes
                          ? "booking-shoot-error"
                          : undefined
                      }
                    >
                      <legend className="text-sm font-semibold text-espresso">
                        {t.booking.shootTypeLabel} <span className="text-royal">*</span>
                        <span className="ml-1.5 font-normal text-espresso/60">
                          {t.booking.shootTypeHint}
                        </span>
                      </legend>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {SHOOT_TYPES.map((type) => {
                          const selected = selectedTypes.includes(type);
                          return (
                            <button
                              key={type}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                toggleShootType(type);
                                if (touched.shootTypes) {
                                  const nextTypes = selected
                                    ? selectedTypes.filter((t) => t !== type)
                                    : [...selectedTypes, type];
                                  setErrors((prev) => ({
                                    ...prev,
                                    shootTypes: validateField("shootTypes", {
                                      ...currentPayload,
                                      shootTypes: nextTypes,
                                    }),
                                  }));
                                }
                              }}
                              className={`min-h-9 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                                selected
                                  ? "border-brand bg-brand text-white shadow-xs"
                                  : "border-espresso/20 bg-ivory/60 text-espresso hover:border-brand hover:text-royal"
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                      {touched.shootTypes && errors.shootTypes && (
                        <p
                          id="booking-shoot-error"
                          role="alert"
                          className="mt-2 text-xs font-medium text-red-700"
                        >
                          {errors.shootTypes}
                        </p>
                      )}
                    </fieldset>

                    {/* Event date */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="booking-date"
                          className="block text-sm font-semibold text-espresso"
                        >
                          {t.booking.dateLabel}
                        </label>
                        <button
                          type="button"
                          aria-pressed={dateNotFixed}
                          onClick={() => {
                            const next = !dateNotFixed;
                            setDateNotFixed(next);
                            if (next) {
                              setErrors((prev) => ({
                                ...prev,
                                date: undefined,
                              }));
                            }
                          }}
                          className={`inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                            dateNotFixed
                              ? "border-brand bg-brand/10 text-royal"
                              : "border-espresso/15 bg-ivory/60 text-espresso/80 hover:border-brand/50"
                          }`}
                        >
                          {dateNotFixed && (
                            <Check className="h-3 w-3" aria-hidden="true" />
                          )}
                          <span>{t.booking.dateNotFixed}</span>
                        </button>
                      </div>
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        min={todayIso}
                        disabled={dateNotFixed}
                        value={dateNotFixed ? "" : date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (touched.date) {
                            setErrors((prev) => ({
                              ...prev,
                              date: validateField("date", {
                                ...currentPayload,
                                date: e.target.value,
                              }),
                            }));
                          }
                        }}
                        onBlur={() => handleBlur("date")}
                        aria-invalid={Boolean(touched.date && errors.date)}
                        aria-describedby={
                          touched.date && errors.date
                            ? "booking-date-error"
                            : undefined
                        }
                        className="mt-1.5 block min-h-10 w-full rounded-xl border border-espresso/20 bg-ivory/40 px-3.5 py-2 text-sm text-espresso disabled:cursor-not-allowed disabled:opacity-50"
                      />
                      {touched.date && errors.date && (
                        <p
                          id="booking-date-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-700"
                        >
                          {errors.date}
                        </p>
                      )}
                    </div>

                    {/* Optional details progressive disclosure (Duration & Deliverables) */}
                    <div>
                      <button
                        type="button"
                        aria-expanded={showOptionalDetails}
                        onClick={() => setShowOptionalDetails((prev) => !prev)}
                        className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-royal transition-colors hover:text-brand"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            showOptionalDetails ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                        <span>
                          {showOptionalDetails
                            ? t.booking.hideOptionalDetails
                            : t.booking.addOptionalDetails}
                        </span>
                      </button>

                      {showOptionalDetails && (
                        <div className="mt-3 space-y-3.5 rounded-xl border border-espresso/10 bg-ivory/40 p-3.5">
                          <div>
                            <label
                              htmlFor="booking-duration"
                              className="block text-sm font-semibold text-espresso"
                            >
                              {t.booking.durationLabel}
                            </label>
                            <select
                              id="booking-duration"
                              name="duration"
                              value={duration}
                              onChange={(e) =>
                                setDuration(e.target.value as ShootDuration | "")
                              }
                              className="mt-1.5 block min-h-10 w-full rounded-xl border border-espresso/20 bg-white px-3.5 py-2 text-sm text-espresso"
                            >
                              <option value="">
                                {t.booking.durationPlaceholder}
                              </option>
                              {DURATIONS.map((d) => (
                                <option key={d} value={d}>
                                  {d}
                                </option>
                              ))}
                            </select>
                          </div>

                          <fieldset>
                            <legend className="text-sm font-semibold text-espresso">
                              {t.booking.deliverablesLabel}{" "}
                              <span className="font-normal text-espresso/60">
                                {t.booking.optional}
                              </span>
                            </legend>
                            <div className="mt-1.5 flex flex-wrap gap-2">
                              {DELIVERABLES.map((item) => {
                                const checked = deliverables.includes(item);
                                return (
                                  <button
                                    key={item}
                                    type="button"
                                    aria-pressed={checked}
                                    onClick={() => handleToggleDeliverable(item)}
                                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition-colors sm:text-sm ${
                                      checked
                                        ? "border-brand bg-brand/10 font-medium text-royal"
                                        : "border-espresso/15 bg-white text-espresso/85 hover:border-espresso/35"
                                    }`}
                                  >
                                    {checked && (
                                      <Check
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span>{item}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </fieldset>
                        </div>
                      )}
                    </div>

                    {/* Message with 500-char counter */}
                    <div>
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="booking-message"
                          className="block text-sm font-semibold text-espresso"
                        >
                          {t.booking.notesLabel}{" "}
                          <span className="font-normal text-espresso/60">
                            {t.booking.optional}
                          </span>
                        </label>
                        <span
                          className={`text-xs ${
                            message.length > 460
                              ? "font-semibold text-royal"
                              : "text-espresso/60"
                          }`}
                        >
                          {message.length} / 500
                        </span>
                      </div>
                      <textarea
                        id="booking-message"
                        name="message"
                        rows={2}
                        maxLength={500}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onBlur={() => handleBlur("message")}
                        aria-invalid={Boolean(touched.message && errors.message)}
                        aria-describedby={
                          touched.message && errors.message
                            ? "booking-message-error"
                            : undefined
                        }
                        placeholder={t.booking.notesPlaceholder}
                        className="mt-1.5 block w-full rounded-xl border border-espresso/20 bg-ivory/40 px-3.5 py-2 text-sm text-espresso placeholder:text-espresso/45 focus:border-brand focus:bg-white"
                      />
                      {touched.message && errors.message && (
                        <p
                          id="booking-message-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-700"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Shortlisted portfolio style references (if any) */}
                    {savedReferences.length > 0 && (
                      <div className="rounded-lg border border-brand/20 bg-brand/5 px-3.5 py-2.5">
                        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-royal">
                          {locale === "ta"
                            ? "தேர்ந்தெடுத்த விருப்பப் பாணிகள்"
                            : "Saved Style References"}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {savedReferences.map((refTitle) => (
                            <button
                              key={refTitle}
                              type="button"
                              onClick={() => toggleSavedReference(refTitle)}
                              aria-label={`Remove ${refTitle} from style references`}
                              className="inline-flex items-center gap-1.5 rounded-md border border-brand/25 bg-white px-2.5 py-1 text-xs font-medium text-espresso transition-colors hover:border-rose-400 hover:text-rose-700"
                            >
                              <span>{refTitle}</span>
                              <span aria-hidden="true" className="text-espresso/45">
                                ×
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Compact Live WhatsApp message preview + one-tap Copy */}
                    <div className="rounded-xl border border-espresso/12 bg-ivory/75 px-3.5 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-royal">
                          {t.booking.previewTitle}
                        </p>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-espresso/15 bg-white px-3 text-xs font-semibold text-espresso transition-colors hover:border-brand hover:text-royal"
                        >
                          {copied ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-emerald-700"
                                aria-hidden="true"
                              />
                              <span>{t.booking.copiedBtn}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.booking.copyBtn}</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-1.5 max-h-32 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-snug text-espresso/85">
                        {livePreviewMessage}
                      </pre>
                    </div>

                    {/* Actions: Primary dominant WhatsApp + Secondary Inquiry */}
                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                      <button
                        type="button"
                        onClick={handleSendWhatsApp}
                        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 text-base font-bold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]"
                      >
                        <WhatsAppIcon size={20} />
                        <span>{t.booking.sendWhatsApp}</span>
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-brand inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {isSubmitting ? t.booking.saving : t.booking.sendInquiry}
                        </span>
                      </button>
                    </div>

                    <p className="text-[11px] leading-relaxed text-espresso/60">
                      {locale === "ta" ? (
                        <>
                          விவரங்களை அனுப்புவதன் மூலம் எங்கள்{" "}
                          <Link
                            href="/privacy/"
                            className="font-semibold text-royal underline-offset-2 hover:underline"
                          >
                            தனியுரிமைக் கொள்கை
                          </Link>{" "}
                          மற்றும்{" "}
                          <Link
                            href="/terms/"
                            className="font-semibold text-royal underline-offset-2 hover:underline"
                          >
                            விதிமுறைகளுக்கு
                          </Link>{" "}
                          ஒப்புக்கொள்கிறீர்கள்.
                        </>
                      ) : (
                        <>
                          No spam, no hidden fees. View our{" "}
                          <Link
                            href="/privacy/"
                            className="font-semibold text-royal underline-offset-2 hover:underline"
                          >
                            Privacy Policy
                          </Link>{" "}
                          and{" "}
                          <Link
                            href="/terms/"
                            className="font-semibold text-royal underline-offset-2 hover:underline"
                          >
                            Terms &amp; Booking Guidelines
                          </Link>
                          .
                        </>
                      )}
                    </p>
                </form>
              )}
            </div>
          </div>

          {/* Studio Details (order-2 on mobile, order-1 left on desktop) */}
          <div className="order-2 flex flex-col justify-between gap-5 lg:order-1 lg:col-span-5">
            <div className="surface-midnight relative overflow-hidden rounded-2xl border border-navy/80 bg-gradient-to-br from-midnight via-midnight to-navy p-6 text-pearl shadow-lg sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-sky/12 blur-3xl"
              />
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="dsr-accent-line mb-4 h-1 w-14 rounded-full"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-white">
                    {t.booking.visitStudio}
                  </h3>
                  <StudioStatusBadge variant="dark" showDetail={false} />
                </div>
                <p className="mt-1 text-sm text-pearl/70">
                  {site.name} ({site.alternateName})
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-sky">
                      <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.14em] uppercase text-sky">
                        {t.booking.addressLabel}
                      </dt>
                      <dd className="mt-1 leading-relaxed text-pearl/90">
                        {formatFullAddress()}
                      </dd>
                      <a
                        href={site.links.googleMaps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-cyan transition-colors hover:text-white"
                      >
                        <span>{t.booking.getDirections}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-sky">
                      <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.14em] uppercase text-sky">
                        {t.booking.hoursLabel}
                      </dt>
                      <dd className="mt-1 text-pearl/90">{site.hours}</dd>
                      <dd className="text-xs text-pearl/65">
                        {t.booking.sundayClosed}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-sky">
                      <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.14em] uppercase text-sky">
                        {t.booking.phoneTitle}
                      </dt>
                      <dd className="mt-1 flex flex-col gap-1">
                        {site.phones.map((ph) => (
                          <a
                            key={ph}
                            href={phoneToTelHref(ph)}
                            className="inline-flex min-h-9 items-center font-medium text-white transition-colors hover:text-cyan"
                          >
                            {ph}
                          </a>
                        ))}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/12 pt-5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-bold text-ink shadow-sm transition-opacity hover:opacity-95"
                  >
                    <WhatsAppIcon size={16} />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={site.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-semibold text-pearl transition-colors hover:border-cyan hover:text-cyan"
                  >
                    <InstagramIcon size={16} className="text-sky" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Click-to-load hardened Google Maps facade */}
            <div className="surface-midnight overflow-hidden rounded-2xl border border-navy/80 bg-gradient-to-br from-midnight to-[#122447] text-pearl shadow-md">
              {mapLoaded ? (
                <iframe
                  src={site.mapEmbedUrl}
                  title="DSR Photo Point studio location on Google Maps in Saibaba Colony, Coimbatore"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  sandbox="allow-scripts allow-same-origin allow-popups"
                  className="h-48 w-full border-0 lg:h-52"
                />
              ) : (
                <div className="flex flex-col justify-between gap-4 p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan/30 bg-brand/25 text-cyan">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-serif text-base font-medium text-white">
                        Saibaba Colony · K. K. Pudur, Coimbatore
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-pearl/75">
                        {formatFullAddress()}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="btn-brand inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-xs font-semibold"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Load Interactive Map</span>
                    </button>
                    <a
                      href={site.links.googleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 text-xs font-semibold text-pearl transition-colors hover:border-cyan hover:text-cyan"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
