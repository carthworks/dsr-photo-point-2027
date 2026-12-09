"use client";

import { useLanguage } from "@/components/LanguageContext";
import { StudioStatusBadge } from "@/components/StudioStatusBadge";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { heroSlides } from "@/content/portfolio";
import { site } from "@/content/site";
import { ChevronDown, Star } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

const SLIDE_INTERVAL_MS = 6000;
const emptySubscribe = () => () => {};

export function Hero() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const displayedIndex = prefersReducedMotion ? 0 : activeIndex;
  const currentSlide = heroSlides[displayedIndex];

  return (
    <section
      id="top"
      aria-label="Hero showcase"
      className="surface-midnight relative flex min-h-[100svh] items-end overflow-hidden bg-ink pb-16 pt-28 text-pearl sm:items-center sm:pb-20 sm:pt-32"
    >
      {/* Background crossfade slideshow */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {hasMounted ? (
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentSlide.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1 }}
              animate={{
                opacity: 1,
                scale: prefersReducedMotion ? 1 : 1.08,
              }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{
                opacity: { duration: 1.1, ease: "easeInOut" },
                scale: { duration: 6.5, ease: "linear" },
              }}
              className="absolute inset-0"
            >
              <OptimizedImage
                src={currentSlide.src}
                alt={currentSlide.alt}
                width={currentSlide.width}
                height={currentSlide.height}
                loading="eager"
                fetchPriority={displayedIndex === 0 ? "high" : undefined}
                sizes="100vw"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="absolute inset-0">
            <OptimizedImage
              src={currentSlide.src}
              alt={currentSlide.alt}
              width={currentSlide.width}
              height={currentSlide.height}
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="h-full w-full object-cover object-center"
            />
          </div>
        )}

        {/* Lighter bottom-left editorial scrim so hero photographs shine clearly */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-midnight/20 to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/45 via-ink/10 to-transparent" />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Trust pill + live IST status */}
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <a
              href={site.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 max-w-full flex-wrap items-center gap-2 rounded-full border border-white/20 bg-midnight/55 px-4 py-2 text-xs font-medium text-pearl backdrop-blur-md transition-colors hover:border-cyan/60 sm:text-sm"
            >
              <Star
                className="h-3.5 w-3.5 shrink-0 fill-gold text-gold"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-white">
                  {site.rating.value.toFixed(1)} {t.hero.onGoogle}
                </strong>{" "}
                · {site.rating.count} {t.hero.reviewsLabel} · Saibaba Colony,{" "}
                {site.address.city}
              </span>
            </a>
            <StudioStatusBadge variant="dark" showDetail={false} />
          </div>

          {/* Signature DSR blue -> cyan accent rule */}
          <div
            aria-hidden="true"
            className="dsr-accent-line mb-5 h-1 w-16 rounded-full"
          />

          <h1 className="hero-h1 font-serif font-medium tracking-[-0.02em] text-white drop-shadow-[0_2px_14px_rgba(11,15,23,0.55)]">
            {t.hero.h1}
          </h1>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-pearl/95 drop-shadow-[0_1px_10px_rgba(11,15,23,0.55)] sm:text-lg">
            {t.hero.sub}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#booking"
              className="btn-brand inline-flex min-h-12 w-full items-center justify-center rounded-full px-7 text-sm font-semibold tracking-wide sm:w-auto sm:text-base"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#portfolio"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/35 bg-midnight/35 px-7 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition-colors hover:border-cyan hover:bg-midnight/60 sm:w-auto sm:text-base"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Subtle slide indicators + caption (desktop) */}
      {!prefersReducedMotion && (
        <div
          aria-label="Hero slideshow progress"
          className="absolute right-6 bottom-8 z-10 hidden flex-col items-end gap-1.5 sm:flex lg:right-8"
        >
          {currentSlide.caption && (
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-pearl/75">
              {currentSlide.caption}
            </span>
          )}
          <div className="flex items-center gap-1.5">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View hero photograph ${idx + 1}${slide.caption ? `: ${slide.caption}` : ""}`}
                aria-pressed={idx === displayedIndex}
                className="inline-flex h-10 w-7 items-center justify-center"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-300 ${
                    idx === displayedIndex
                      ? "w-6 bg-cyan"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Animated scroll cue — hidden when reduced motion is enabled */}
      {!prefersReducedMotion && (
        <a
          href="#trust-strip"
          aria-label="Scroll down to explore studio highlights"
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium tracking-[0.2em] uppercase text-pearl/70 transition-colors hover:text-cyan sm:inline-flex"
        >
          <span>Scroll</span>
          <span className="animate-bounce">
            <ChevronDown className="h-4 w-4 text-sky" aria-hidden="true" />
          </span>
        </a>
      )}
    </section>
  );
}
