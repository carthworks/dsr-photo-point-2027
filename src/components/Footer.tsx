"use client";

import React from "react";
import Image from "next/image";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { formatFullAddress, phoneToTelHref, site } from "@/content/site";
import { useLanguage } from "@/components/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import logoDark from "../../public/images/logo-dark.webp";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="surface-midnight border-t border-navy bg-midnight pb-24 pt-16 text-pearl md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & address */}
          <div className="md:col-span-5">
            <Image
              src={logoDark}
              alt={site.name}
              className="h-11 w-auto object-contain"
              sizes="140px"
            />
            <p className="mt-4 text-sm font-semibold text-white">
              {site.name} ·{" "}
              <span className="font-normal text-pearl/75">
                {site.alternateName}
              </span>
            </p>
            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-pearl/75">
              {formatFullAddress()}
            </p>
            <p className="mt-3 text-xs text-pearl/70">
              {site.hours} · Sunday closed
            </p>
          </div>

          {/* Direct contact */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-sky">
              {t.footer.directContact}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={phoneToTelHref(phone)}
                    onClick={() =>
                      trackEvent("phone_click", { location: "footer" })
                    }
                    className="inline-flex min-h-10 items-center gap-2.5 text-pearl/90 transition-colors hover:text-cyan"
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
                  className="inline-flex min-h-10 items-center gap-2.5 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <MapPin className="h-4 w-4 text-sky" aria-hidden="true" />
                  <span>{t.footer.mapsDirections}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Profiles */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-sky">
              {t.footer.findUsOnline}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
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
                  className="inline-flex min-h-10 items-center gap-2.5 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <InstagramIcon size={16} className="text-sky" />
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
                  className="inline-flex min-h-10 items-center gap-2.5 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <ExternalLink className="h-4 w-4 text-sky" aria-hidden="true" />
                  <span>{t.footer.youtubeFilms}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.justdial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2.5 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <ExternalLink className="h-4 w-4 text-sky" aria-hidden="true" />
                  <span>{t.footer.justdialProfile}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2.5 text-pearl/90 transition-colors hover:text-cyan"
                >
                  <ExternalLink className="h-4 w-4 text-sky" aria-hidden="true" />
                  <span>
                    {t.footer.googleReviews} ({site.rating.value.toFixed(1)} ★ ·{" "}
                    {site.rating.count})
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-navy pt-6 text-xs text-pearl/65 sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. {t.footer.rights}
          </p>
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
          <p>Saibaba Colony · K. K. Pudur · Coimbatore</p>
        </div>
      </div>
    </footer>
  );
}
