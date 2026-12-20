import { site } from "@/content/site";

export const SHOOT_TYPES = [
  "Wedding",
  "Pre-Wedding",
  "Candid",
  "Baby Shower",
  "Maternity / Newborn",
  "Showroom / Exhibition",
  "Corporate",
  "Product / Industrial",
  "Model / Artist Portfolio",
  "Nature / Documentary",
] as const;

export type ShootType = (typeof SHOOT_TYPES)[number];

export const DURATIONS = ["Half day", "Full day", "Multi-day"] as const;
export type ShootDuration = (typeof DURATIONS)[number];

export const DELIVERABLES = [
  "Printed luxury album",
  "Cinematic reel",
  "Edited photos",
  "Raw footage",
] as const;
export type Deliverable = (typeof DELIVERABLES)[number];

export const COUNTRY_CODES = [
  { code: "+91", label: "India (+91)", short: "IN" },
  { code: "+971", label: "UAE (+971)", short: "AE" },
  { code: "+1", label: "USA / Canada (+1)", short: "US" },
  { code: "+44", label: "UK (+44)", short: "GB" },
  { code: "+65", label: "Singapore (+65)", short: "SG" },
  { code: "+60", label: "Malaysia (+60)", short: "MY" },
  { code: "+61", label: "Australia (+61)", short: "AU" },
  { code: "+974", label: "Qatar (+974)", short: "QA" },
  { code: "+966", label: "Saudi Arabia (+966)", short: "SA" },
  { code: "+968", label: "Oman (+968)", short: "OM" },
  { code: "+965", label: "Kuwait (+965)", short: "KW" },
  { code: "+49", label: "Germany (+49)", short: "DE" },
] as const;

export interface InquiryMeta {
  submittedAt?: string;
  ip?: string;
  location?: string;
  language?: string;
  device?: string;
  timezone?: string;
  source?: string;
  referrer?: string;
}

export interface InquiryPayload {
  name: string;
  countryCode?: string;
  phone: string;
  shootTypes: ShootType[];
  date?: string;
  dateNotFixed?: boolean;
  duration?: ShootDuration | "";
  deliverables?: Deliverable[];
  styleReferences?: string[];
  message?: string;
  meta?: InquiryMeta;
}

/**
 * Strips ASCII control characters (except newlines/tabs) and trims text safely.
 */
export function sanitizeText(value: string, maxLength = 500): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes a dialing country code to "+<1-4 digits>", defaulting to "+91".
 */
export function normalizeCountryCode(raw?: string): string {
  const digits = (raw ?? "").replace(/\D/g, "").slice(0, 4);
  if (!digits) return "+91";
  return `+${digits}`;
}

/**
 * Formats a 10-digit Indian mobile number as "+91 XXXXX XXXXX".
 */
function formatIndianPhoneDisplay(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "").slice(-10);
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return `+91 ${digits}`;
}

function formatPhoneDisplay(rawPhone: string, rawCode?: string): string {
  const code = normalizeCountryCode(rawCode);
  if (code === "+91") {
    return formatIndianPhoneDisplay(rawPhone);
  }
  const digits = rawPhone.replace(/\D/g, "").slice(0, 15);
  return `${code} ${digits}`;
}

/**
 * Formats an ISO YYYY-MM-DD date as "25 Dec 2026" without timezone drift.
 */
function formatReadableDate(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const [, year, month, day] = match;
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthLabel = months[Number(month) - 1];
  if (!monthLabel) return isoDate;
  return `${Number(day)} ${monthLabel} ${year}`;
}

/**
 * Formats a timestamp in IST (Asia/Kolkata), e.g. "10 Dec 2026, 12:20 AM IST".
 */
export function formatCurrentDateTimeIST(date: Date = new Date()): string {
  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .replace(/\b(am|pm)\b/gi, (m) => m.toUpperCase());

  return `${formatted} IST`;
}

/**
 * Joins non-empty location parts (city, region, country) cleanly.
 */
export function formatLocationLabel(
  city?: string,
  region?: string,
  country?: string
): string {
  return [city, region, country]
    .map((part) => (part ? sanitizeText(part, 64) : ""))
    .filter(Boolean)
    .join(", ");
}

function buildMetaLines(meta?: InquiryMeta): string[] {
  if (!meta) return [];

  const lines: string[] = [];
  const submittedAt = meta.submittedAt ? sanitizeText(meta.submittedAt, 80) : "";
  const location = meta.location ? sanitizeText(meta.location, 120) : "";
  const ip = meta.ip ? sanitizeText(meta.ip, 45) : "";
  const language = meta.language ? sanitizeText(meta.language, 40) : "";
  const device = meta.device ? sanitizeText(meta.device, 30) : "";
  const timezone = meta.timezone ? sanitizeText(meta.timezone, 60) : "";
  const source = meta.source ? sanitizeText(meta.source, 200) : "";
  const referrer = meta.referrer ? sanitizeText(meta.referrer, 100) : "";

  if (submittedAt) lines.push(`• Sent: ${submittedAt}`);
  if (location) lines.push(`• Location: ${location}`);
  if (ip) lines.push(`• IP: ${ip}`);
  if (language && device) {
    lines.push(`• Language: ${language} · Device: ${device}`);
  } else if (language) {
    lines.push(`• Language: ${language}`);
  } else if (device) {
    lines.push(`• Device: ${device}`);
  }
  if (timezone) lines.push(`• Timezone: ${timezone}`);
  if (source) lines.push(`• Source: ${source}`);
  if (referrer) lines.push(`• Referrer: ${referrer}`);

  return lines;
}

/**
 * Formats the inquiry into a clean, WhatsApp-native message with bold labels,
 * readable dates, spaced phone numbers, and empty optional lines omitted.
 */
export function buildWhatsAppMessage(data: InquiryPayload): string {
  const cleanName = sanitizeText(data.name, 100);
  const formattedPhone = formatPhoneDisplay(data.phone, data.countryCode);
  const cleanTypes = data.shootTypes.join(", ");
  const cleanMessage = data.message ? sanitizeText(data.message, 500) : "";

  const details: string[] = [
    `*Name:* ${cleanName}`,
    `*Phone:* ${formattedPhone}`,
    `*Shoot:* ${cleanTypes}`,
  ];

  const hasDate = Boolean(data.date && !data.dateNotFixed);
  const dateLabel = hasDate
    ? formatReadableDate(data.date as string)
    : data.dateNotFixed
      ? "Not fixed yet"
      : "";

  if (dateLabel && data.duration) {
    details.push(`*Date:* ${dateLabel} · ${data.duration}`);
  } else if (dateLabel) {
    details.push(`*Date:* ${dateLabel}`);
  } else if (data.duration) {
    details.push(`*Date:* Not fixed yet · ${data.duration}`);
  }

  if (data.deliverables && data.deliverables.length > 0) {
    details.push(`*Deliverables:* ${data.deliverables.join(", ")}`);
  }

  if (data.styleReferences && data.styleReferences.length > 0) {
    const cleanRefs = data.styleReferences
      .map((ref) => sanitizeText(ref, 80))
      .filter(Boolean)
      .slice(0, 5);
    if (cleanRefs.length > 0) {
      details.push(`*Style references:* ${cleanRefs.join(", ")}`);
    }
  }

  const sections: string[] = [
    `Hello *${site.name}*!\nI'd like to check availability for a shoot.`,
    details.join("\n"),
  ];

  if (cleanMessage) {
    sections.push(`*Notes:*\n${cleanMessage}`);
  }

  const metaLines = buildMetaLines(data.meta);
  if (metaLines.length > 0) {
    sections.push(`---\n*Enquiry Info:*\n${metaLines.join("\n")}`);
  }

  return sections.join("\n\n");
}

/**
 * Builds an encoded, allowlist-validated https://wa.me URL.
 */
export function buildWhatsAppUrl(data?: InquiryPayload): string {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!data) {
    const defaultMsg = `Hi ${site.name}! I'd like to enquire about a photography shoot.`;
    return `${base}?text=${encodeURIComponent(defaultMsg)}`;
  }
  const message = buildWhatsAppMessage(data);
  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Safely opens a verified WhatsApp URL in a new tab with noopener,noreferrer.
 */
export function openWhatsAppSafely(url: string): boolean {
  if (!url.startsWith(`https://wa.me/${site.whatsapp}`)) {
    return false;
  }
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
    return true;
  }
  return false;
}
