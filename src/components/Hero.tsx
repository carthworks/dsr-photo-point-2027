"use client";

import { useLanguage } from "@/components/LanguageContext";
import { StudioStatusBadge } from "@/components/StudioStatusBadge";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { heroSlides } from "@/content/portfolio";
import { site } from "@/content/site";
import { Star } from "lucide-react";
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
      className="surface-midnight relative flex min-h-[92svh] items-end overflow-hidden bg-ink pb-12 pt-28 text-pearl sm:min-h-[100svh] sm:pb-16 sm:pt-32"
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
                scale: prefersReducedMotion ? 1 : 1.06,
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

        {/* Photography-first bottom-left scrim so upper 65% of the frame stays crisp and bright */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-midnight/22 to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-ink/10 to-transparent" />
      </div>

      {/* Foreground editorial content anchored low so the photograph breathes */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            {/* Single understated hairline metadata bar (replaces stacked glass pills & decorative dash) */}
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-l-2 border-cyan pl-3 text-xs font-medium text-pearl/90 sm:text-sm">
              <a
                href={site.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan"
              >
                <Star
                  className="h-3.5 w-3.5 shrink-0 fill-gold text-gold"
                  aria-hidden="true"
                />
                <strong className="font-semibold text-white">
                  {site.rating.value.toFixed(1)} {t.hero.onGoogle}
                </strong>
                <span className="text-pearl/75">
                  ({site.rating.count} {t.hero.reviewsLabel})
                </span>
              </a>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span className="text-pearl/85">
                Saibaba Colony, {site.address.city}
              </span>
              <span className="hidden sm:inline-flex">
                <StudioStatusBadge variant="dark" showDetail={false} />
              </span>
            </div>

            <h1 className="hero-h1 font-serif font-medium tracking-[-0.02em] text-white drop-shadow-[0_2px_14px_rgba(11,15,23,0.55)]">
              {t.hero.h1}
            </h1>

            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-pearl/90 drop-shadow-[0_1px_10px_rgba(11,15,23,0.55)] sm:text-base lg:text-lg">
              {t.hero.sub}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <a
                href="#booking"
                className="btn-brand inline-flex min-h-12 w-full items-center justify-center rounded-lg px-7 text-sm font-semibold tracking-wide sm:w-auto sm:text-base"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#portfolio"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-white/35 bg-midnight/35 px-7 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-colors hover:border-cyan hover:bg-midnight/60 sm:w-auto sm:text-base"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Slide frame index + caption (replaces bouncing scroll cue) */}
          {!prefersReducedMotion && (
            <div
              aria-label="Hero slideshow progress"
              className="hidden flex-col items-end gap-2 sm:flex"
            >
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-pearl/80">
                <span className="tabular-nums text-cyan">
                  0{displayedIndex + 1}
                </span>
                <span className="text-white/35">/</span>
                <span className="tabular-nums text-pearl/60">
                  0{heroSlides.length}
                </span>
                {currentSlide.caption && (
                  <>
                    <span className="text-white/35">·</span>
                    <span>{currentSlide.caption}</span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View hero photograph ${idx + 1}${slide.caption ? `: ${slide.caption}` : ""}`}
                    aria-pressed={idx === displayedIndex}
                    className="inline-flex h-8 w-7 items-center justify-center"
                  >
                    <span
                      className={`block h-0.5 transition-all duration-300 ${
                        idx === displayedIndex
                          ? "w-7 bg-cyan"
                          : "w-3 bg-white/40 hover:bg-white/75"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
