"use client";

import React from "react";
import { aboutAssets } from "@/content/portfolio";
import { BeforeAfter } from "@/components/BeforeAfter";
import { useLanguage } from "@/components/LanguageContext";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export function About() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="surface-midnight bg-midnight py-16 text-pearl sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Founder & crew on location — crisp print frame */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-md border border-navy bg-ink/40">
              <OptimizedImage
                src={aboutAssets.portrait.src}
                alt={aboutAssets.portrait.alt}
                width={aboutAssets.portrait.width}
                height={aboutAssets.portrait.height}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-auto w-full object-cover"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-navy px-4 py-3 text-xs text-pearl/80">
                <span className="font-semibold text-white">
                  {locale === "ta"
                    ? "முரளிதரன் & DSR குழுவினர்"
                    : "Muralidharan & DSR Team"}
                </span>
                <span className="text-sky">
                  {locale === "ta"
                    ? "கோயம்புத்தூர் படப்பிடிப்பில்"
                    : "Behind the lens · Coimbatore"}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Editorial story right */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-sky">
              {t.about.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-white sm:text-5xl"
            >
              {t.about.heading}
            </h2>

            <div className="mt-5 max-w-[58ch] space-y-4 text-base leading-relaxed text-pearl/85 sm:text-lg">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            {/* Clean hairline-ruled 3-step timeline (replaces 3 nested boxes) */}
            <ol className="mt-9 grid grid-cols-1 gap-6 border-t border-gold/30 pt-7 sm:grid-cols-3 sm:gap-8">
              {t.about.steps.map((item) => (
                <li key={item.step} className="space-y-1.5">
                  <span className="font-sans text-[11px] font-semibold tabular-nums tracking-[0.22em] text-sky">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-pearl/75">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Before / After colour grading showcase — unboxed, full editorial width */}
        <BeforeAfter />
      </div>
    </section>
  );
}
