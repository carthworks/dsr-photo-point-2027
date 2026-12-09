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
      className="surface-midnight bg-midnight py-20 text-pearl sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Founder & crew on location — first on mobile, left on desktop */}
          <div className="lg:col-span-5">
            <figure className="relative overflow-hidden rounded-2xl border border-navy shadow-2xl">
              <OptimizedImage
                src={aboutAssets.portrait.src}
                alt={aboutAssets.portrait.alt}
                width={aboutAssets.portrait.width}
                height={aboutAssets.portrait.height}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-navy bg-midnight/90 px-4 py-3 text-xs font-medium text-pearl/85">
                <span className="font-semibold text-white">
                  {locale === "ta"
                    ? "முரளிதரன் & DSR குழுவினர்"
                    : "Muralidharan & DSR Team"}
                </span>
                <span className="mx-2 text-sky">·</span>
                <span>
                  {locale === "ta"
                    ? "கோயம்புத்தூர் நிகழ்வு படப்பிடிப்பில்"
                    : "Behind the lens on location"}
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
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-white sm:text-5xl"
            >
              {t.about.heading}
            </h2>

            <div className="mt-6 max-w-[60ch] space-y-4 text-base leading-relaxed text-pearl/85 sm:text-lg">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            {/* 3-step mini process */}
            <ol className="mt-10 grid grid-cols-1 gap-4 border-t border-gold/30 pt-8 sm:grid-cols-3">
              {t.about.steps.map((item) => (
                <li
                  key={item.step}
                  className="rounded-xl border border-navy bg-navy/25 p-5"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-sky">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-pearl/75">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Before / After colour grading slider */}
        <div>
          <BeforeAfter />
        </div>
      </div>
    </section>
  );
}
