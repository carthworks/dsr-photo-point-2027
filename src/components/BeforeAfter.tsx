"use client";

import React, { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { aboutAssets } from "@/content/portfolio";
import { useLanguage } from "@/components/LanguageContext";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

export function BeforeAfter() {
  const { t } = useLanguage();
  const [position, setPosition] = useState(50);

  return (
    <div className="mt-14 border-t border-navy pt-12">
      <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-sky">
            {t.about.beforeAfterEyebrow}
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-medium text-pearl sm:text-3xl">
            {t.about.beforeAfterHeading}
          </h3>
        </div>
        <p className="text-xs text-pearl/70">{t.about.beforeAfterHint}</p>
      </div>

      {/* PLACEHOLDER: Replace CSS-filter flattened preview with an authentic studio RAW vs graded image pair */}
      <div className="relative aspect-[960/701] w-full touch-pan-y select-none overflow-hidden rounded-md border border-navy bg-ink">
        {/* After (Graded) — full base layer */}
        <OptimizedImage
          src={aboutAssets.beforeAfter.src}
          alt={aboutAssets.beforeAfter.alt}
          width={aboutAssets.beforeAfter.width}
          height={aboutAssets.beforeAfter.height}
          loading="lazy"
          sizes="(max-width: 1024px) 100vw, 960px"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Before (Flat ungraded preview) — clipped by slider position */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 overflow-hidden ${
            position === 50 ? "before-after-clip-50" : ""
          }`}
          style={
            position === 50
              ? undefined
              : { clipPath: `inset(0 ${100 - position}% 0 0)` }
          }
        >
          <OptimizedImage
            src={aboutAssets.beforeAfter.src}
            alt=""
            width={aboutAssets.beforeAfter.width}
            height={aboutAssets.beforeAfter.height}
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 960px"
            className="absolute inset-0 h-full w-full object-cover brightness-95 contrast-[0.78] saturate-[0.52] sepia-[0.08]"
          />
        </div>

        {/* Visible corner badges */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 rounded-sm bg-ink/80 px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase text-pearl backdrop-blur-xs"
        >
          Before
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 rounded-sm bg-brand/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase text-white backdrop-blur-xs"
        >
          After
        </span>

        {/* Divider line & visual handle */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-cyan shadow-[0_0_14px_rgba(53,231,253,0.75)] ${
            position === 50 ? "before-after-divider-50" : ""
          }`}
          style={position === 50 ? undefined : { left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-cyan bg-midnight text-cyan shadow-lg">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Accessible native range input with touch-pan-y so vertical page scroll is never hijacked */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label="Before and after colour grading comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={position}
          aria-valuetext={`${position}% Before, ${100 - position}% After`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 z-20 h-full w-full touch-pan-y cursor-ew-resize opacity-0 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-cyan"
        />
      </div>
    </div>
  );
}
