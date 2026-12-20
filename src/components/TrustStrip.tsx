"use client";

import React from "react";
import { site } from "@/content/site";
import { useLanguage } from "@/components/LanguageContext";

export function TrustStrip() {
  const { t } = useLanguage();
  const specs = [
    {
      kicker: t.trust.ratingTitle,
      value: `${site.rating.value.toFixed(1)} ★`,
      meta: `${site.rating.count} ${t.trust.reviews}`,
    },
    {
      kicker: t.trust.albumsTitle,
      value: "In-House",
      meta: t.trust.albumsSub,
    },
    {
      kicker: t.trust.studioTitle,
      value: "7+ Genres",
      meta: t.trust.studioSub,
    },
    {
      kicker: "Studio Hours",
      value: site.hoursShort,
      meta: t.trust.hoursSub,
    },
  ];

  return (
    <section
      id="trust-strip"
      aria-label="Studio specifications"
      className="surface-midnight border-y border-navy bg-midnight text-pearl"
    >
      <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-navy/80 lg:grid-cols-4 lg:divide-y-0">
        {specs.map((item) => (
          <div
            key={item.kicker}
            className="px-4 py-4 sm:px-6 sm:py-5"
          >
            <dt className="text-[11px] font-semibold tracking-[0.18em] uppercase text-sky">
              {item.kicker}
            </dt>
            <dd className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-sans text-base font-semibold tracking-tight tabular-nums text-white sm:text-lg">
                {item.value}
              </span>
              <span className="text-xs text-pearl/65">{item.meta}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
