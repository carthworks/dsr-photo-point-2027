"use client";

import React, { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { phoneToTelHref, site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/components/LanguageContext";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function WhatsAppFab() {
  const { t } = useLanguage();
  const [pastHero, setPastHero] = useState(false);
  const [bookingVisible, setBookingVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const heroEl = document.getElementById("top");
    const bookingEl = document.getElementById("booking");

    const heroObserver = heroEl
      ? new IntersectionObserver(
          ([entry]) => {
            setPastHero(!entry.isIntersecting);
          },
          { threshold: 0.1 }
        )
      : null;

    const bookingObserver = bookingEl
      ? new IntersectionObserver(
          ([entry]) => {
            setBookingVisible(entry.isIntersecting);
          },
          { threshold: 0.15 }
        )
      : null;

    if (heroEl && heroObserver) heroObserver.observe(heroEl);
    if (bookingEl && bookingObserver) bookingObserver.observe(bookingEl);

    return () => {
      heroObserver?.disconnect();
      bookingObserver?.disconnect();
    };
  }, []);

  if (bookingVisible) {
    return null;
  }

  const waUrl = buildWhatsAppUrl();

  return (
    <>
      {/* Floating WhatsApp FAB: always on desktop (md+), and on mobile only when the sticky bottom bar is NOT shown */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { location: "floating_fab" })}
        aria-label={`Message ${site.name} on WhatsApp`}
        style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
        className={`animate-wa-pulse fixed right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-xl transition-transform hover:scale-105 ${
          pastHero ? "hidden md:inline-flex" : "inline-flex"
        }`}
      >
        <WhatsAppIcon size={26} />
      </a>

      {/* Mobile-only slim sticky bottom bar after scrolling past Hero */}
      {pastHero && (
        <div
          role="region"
          aria-label="Quick contact actions"
          style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
          className="surface-midnight fixed inset-x-0 bottom-0 z-30 border-t border-navy bg-midnight/95 px-4 pt-2.5 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
            <a
              href={phoneToTelHref(site.phones[0])}
              onClick={() =>
                trackEvent("phone_click", { location: "mobile_sticky_bar" })
              }
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy bg-navy/40 px-4 text-sm font-semibold text-pearl transition-colors hover:border-cyan hover:text-cyan"
            >
              <Phone className="h-4 w-4 text-sky" aria-hidden="true" />
              <span>{t.mobileBar.callStudio}</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "mobile_sticky_bar" })
              }
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-bold text-ink"
            >
              <WhatsAppIcon size={18} />
              <span>{t.mobileBar.whatsapp}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
