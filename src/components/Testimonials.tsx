"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { EDITORIAL_EASE, fadeUp, VIEWPORT_ONCE } from "@/lib/motion";
import { useLanguage } from "@/components/LanguageContext";

const AUTO_ADVANCE_MS = 6500;

export function Testimonials() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const count = testimonials.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, goNext]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) >= 45) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  const current = testimonials[activeIndex];

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="surface-midnight border-t border-gold/25 bg-midnight py-20 text-pearl sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-sky">
              {t.reviews.eyebrow}
            </p>
            <h2
              id="reviews-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-white sm:text-5xl"
            >
              {t.reviews.heading}
            </h2>
          </div>

          <a
            href={site.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-navy bg-navy/30 px-6 py-4 transition-colors hover:border-cyan/60"
          >
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-4xl font-medium text-white">
                  {site.rating.value.toFixed(1)}
                </span>
                <span className="text-base text-pearl/65">/ 5</span>
              </div>
              <div
                className="mt-1 flex items-center gap-1"
                aria-label={`${site.rating.value} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-gold text-gold"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
            <div className="border-l border-navy pl-4">
              <p className="text-sm font-semibold text-white">
                {site.rating.count} {t.reviews.onGoogleMaps}
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-sky group-hover:text-cyan">
                <span>{t.reviews.viewListing}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
            </div>
          </a>
        </motion.div>

        {/* Accessible carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="What clients highlight about DSR Photo Point"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-12"
        >
          {/* Desktop 3-column overview + active highlight; Mobile single swipeable card */}
          <div className="hidden grid-cols-3 gap-6 lg:grid">
            {testimonials.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-2xl border p-8 transition-all duration-300 ${
                    isActive
                      ? "border-sky/70 bg-navy/45 shadow-[0_14px_34px_-18px_rgba(53,231,253,0.35)]"
                      : "border-navy bg-navy/20 opacity-85 hover:border-sky/40 hover:opacity-100"
                  }`}
                >
                  <div className="mb-5 h-0.5 w-10 bg-gold/60" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-medium text-white">
                    {item.theme}
                  </h3>
                  {item.quote ? (
                    <>
                      <p className="mt-4 text-base leading-relaxed text-pearl/85">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      {item.name && (
                        <p className="mt-5 text-sm font-semibold text-sky">
                          {item.name}
                          {item.event ? ` · ${item.event}` : ""}
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="mt-4 text-base leading-relaxed text-pearl/80">
                      {item.summary}
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          {/* Mobile & tablet single active slide */}
          <div className="lg:hidden" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -18 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="rounded-2xl border border-sky/50 bg-navy/35 p-7"
              >
                <div className="mb-4 h-0.5 w-10 bg-gold/60" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium text-white">
                  {current.theme}
                </h3>
                {current.quote ? (
                  <>
                    <p className="mt-3 text-base leading-relaxed text-pearl/85">
                      &ldquo;{current.quote}&rdquo;
                    </p>
                    {current.name && (
                      <p className="mt-4 text-sm font-semibold text-sky">
                        {current.name}
                        {current.event ? ` · ${current.event}` : ""}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="mt-3 text-base leading-relaxed text-pearl/80">
                    {current.summary}
                  </p>
                )}
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Controls: arrows + pagination dots */}
          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose highlight slide">
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show ${item.theme}`}
                  onClick={() => setActiveIndex(idx)}
                  className="inline-flex h-11 w-9 items-center justify-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-7 bg-cyan"
                        : "w-2.5 bg-navy hover:bg-sky/70"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous highlight"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy text-pearl transition-colors hover:border-cyan hover:text-cyan"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next highlight"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy text-pearl transition-colors hover:border-cyan hover:text-cyan"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
