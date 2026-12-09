"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { formatFullAddress, phoneToTelHref, site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/components/LanguageContext";
import { StudioStatusBadge } from "@/components/StudioStatusBadge";
import { trackEvent } from "@/lib/analytics";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import logoDark from "../../public/images/logo-dark.webp";

export function Footer() {
  const { locale, t } = useLanguage();
  const year = new Date().getFullYear();

  const quickLinks = [
    { href: "#portfolio", label: t.nav.portfolio },
    { href: "#services", label: t.nav.services },
    { href: "#about", label: t.nav.about },
    { href: "#reviews", label: t.nav.reviews },
    { href: "#booking", label: t.nav.contact },
  ];

  return (
    <footer className="surface-midnight border-t border-navy bg-midnight pb-24 pt-12 text-pearl md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Final quick-enquiry strip */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-navy bg-navy/25 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-xl font-medium text-white sm:text-2xl">
              {locale === "ta"
                ? "உங்கள் நிகழ்வுக்கு தேதி சரிபார்க்க வேண்டுமா?"
                : "Planning an upcoming shoot in Coimbatore?"}
            </p>
            <p className="mt-0.5 text-sm text-pearl/75">
              {locale === "ta"
                ? "நேரடியாக முரளிதரனிடம் WhatsApp அல்லது தொலைபேசியில் பேசுங்கள்."
                : `Reach ${site.owner} directly for availability and custom quotes.`}
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "footer_cta" })}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-bold text-ink transition-all hover:opacity-95 active:scale-[0.98]"
            >
              <WhatsAppIcon size={17} />
              <span>{t.mobileBar.whatsapp}</span>
            </a>
            <a
              href={phoneToTelHref(site.phones[0])}
              onClick={() => trackEvent("phone_click", { location: "footer_cta" })}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-sky/40 bg-midnight/60 px-5 text-sm font-semibold text-pearl transition-colors hover:border-cyan hover:text-cyan active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 text-sky" aria-hidden="true" />
              <span>{site.phones[0]}</span>
            </a>
          </div>
        </div>

        {/* Main 4-column editorial footer grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & address */}
          <div className="sm:col-span-2 lg:col-span-5">
            <OptimizedImage
              src={logoDark}
              alt={site.name}
              loading="lazy"
              className="h-11 w-auto object-contain"
              sizes="140px"
            />
            <p className="mt-4 text-sm font-semibold text-white">
              {site.name} ·{" "}
              <span className="font-normal text-pearl/75">
                {site.alternateName}
              </span>
            </p>
            <p className="mt-2.5 max-w-[42ch] text-sm leading-relaxed text-pearl/75">
              {formatFullAddress()}
            </p>
            <p className="mt-2 text-xs text-pearl/65">
              {site.hours} · {t.booking.sundayClosed}
            </p>
            <div className="mt-4">
              <StudioStatusBadge variant="dark" showDetail={false} />
            </div>
          </div>

          {/* Quick navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-sky">
              {locale === "ta" ? "பிரிவுகள்" : "Explore"}
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-pearl/85 transition-colors hover:text-cyan"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-sky">
              {t.footer.directContact}
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm">
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={phoneToTelHref(phone)}
                    onClick={() =>
                      trackEvent("phone_click", { location: "footer" })
                    }
                    className="inline-flex min-h-9 items-center gap-2.5 text-pearl/90 transition-colors hover:text-cyan"
                  >
                    <Phone className="h-4 w-4 text-sky" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2.5 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <MapPin className="h-4 w-4 text-sky" aria-hidden="true" />
                  <span>{t.footer.mapsDirections}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social & listings */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-sky">
              {t.footer.findUsOnline}
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm">
              <li>
                <a
                  href={site.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("social_click", {
                      platform: "instagram",
                      location: "footer",
                    })
                  }
                  className="inline-flex min-h-9 items-center gap-2 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <InstagramIcon size={15} className="text-sky" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("social_click", {
                      platform: "youtube",
                      location: "footer",
                    })
                  }
                  className="inline-flex min-h-9 items-center gap-2 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <ArrowUpRight className="h-4 w-4 text-sky" aria-hidden="true" />
                  <span>{t.footer.youtubeFilms}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.justdial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <ArrowUpRight className="h-4 w-4 text-sky" aria-hidden="true" />
                  <span>{t.footer.justdialProfile}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <ArrowUpRight className="h-4 w-4 text-sky" aria-hidden="true" />
                  <span>
                    {site.rating.value.toFixed(1)} ★ ({site.rating.count})
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean 2-sided bottom legal & credit bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-navy pt-6 text-xs text-pearl/65 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p>
              © {year} {site.name}. {t.footer.rights}
            </p>
            <span aria-hidden="true" className="hidden text-navy sm:inline">
              |
            </span>
            <Link
              href="/privacy/"
              className="text-pearl/80 underline-offset-2 transition-colors hover:text-cyan hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms/"
              className="text-pearl/80 underline-offset-2 transition-colors hover:text-cyan hover:underline"
            >
              Terms &amp; Guidelines
            </Link>
          </div>
          <p>
            Crafted &amp; conceived by{" "}
            <a
              href="https://minmurasu.digital/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sky transition-colors hover:text-cyan"
            >
              Minmurasu Digital
            </a>{" "}
            with AI
          </p>
        </div>
      </div>
    </footer>
  );
}
