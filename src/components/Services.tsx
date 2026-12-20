"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { useBooking } from "@/components/BookingContext";
import { useLanguage } from "@/components/LanguageContext";
import { useToast } from "@/components/ToastContext";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { trackEvent } from "@/lib/analytics";
import { triggerHaptic } from "@/lib/feedback";

export function Services() {
  const { selectShootTypesAndScroll, selectPortfolioCategoryAndScroll } =
    useBooking();
  const { locale, t } = useLanguage();
  const { showToast } = useToast();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex] ?? services[0];
  const activeLocalized = t.services.items[activeService.id];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-espresso/12 bg-[#F3EFE8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-espresso/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-royal">
              {t.services.eyebrow}
            </p>
            <h2
              id="services-heading"
              className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-5xl"
            >
              {t.services.heading}
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm text-espresso/75 sm:text-base">
            {t.services.sub}
          </p>
        </div>

        {/* Asymmetric editorial index (left) + sticky studio print preview (right on desktop) */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <ol className="divide-y divide-espresso/12 lg:col-span-7">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              const localized = t.services.items[service.id];
              const num = String(idx + 1).padStart(2, "0");

              return (
                <li
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocusCapture={() => setActiveIndex(idx)}
                  className={`group py-5 transition-colors first:pt-2 ${
                    isActive ? "bg-transparent" : ""
                  }`}
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span
                      className={`mt-1.5 font-sans text-xs font-semibold tabular-nums tracking-[0.18em] transition-colors ${
                        isActive ? "text-brand" : "text-espresso/45"
                      }`}
                    >
                      {num}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className="text-left focus-visible:outline-2 focus-visible:outline-brand"
                        >
                          <h3
                            className={`font-serif text-xl font-medium tracking-tight transition-colors sm:text-2xl ${
                              isActive
                                ? "text-royal"
                                : "text-espresso group-hover:text-royal"
                            }`}
                          >
                            {localized?.title ?? service.title}
                          </h3>
                        </button>
                      </div>

                      <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-espresso/75">
                        {localized?.description ?? service.description}
                      </p>

                      {/* Inline photograph preview on mobile/tablet for the active row */}
                      {isActive && (
                        <div className="mt-4 overflow-hidden rounded-md border border-espresso/12 bg-midnight/5 lg:hidden">
                          <div className="relative aspect-[16/10] w-full">
                            <OptimizedImage
                              src={service.image.src}
                              alt={service.image.alt}
                              width={service.image.width}
                              height={service.image.height}
                              loading="lazy"
                              sizes="100vw"
                              className={`h-full w-full object-cover ${
                                service.image.objectPositionClass ??
                                "object-center"
                              }`}
                            />
                          </div>
                        </div>
                      )}

                      <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic(10);
                            trackEvent("service_quote_click", {
                              service: service.id,
                            });
                            selectShootTypesAndScroll(service.preselectTypes);
                            showToast(
                              locale === "ta"
                                ? `${localized?.title ?? service.title} தேர்ந்தெடுக்கப்பட்டது`
                                : `Selected ${localized?.title ?? service.title} — pick your date below`,
                              "info"
                            );
                          }}
                          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-royal transition-all hover:text-brand active:scale-[0.98]"
                        >
                          <span>{t.services.getQuote}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic(8);
                            selectPortfolioCategoryAndScroll(
                              service.portfolioCategory
                            );
                          }}
                          className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold tracking-wide text-espresso/65 underline-offset-4 transition-colors hover:text-espresso hover:underline"
                        >
                          <span>{t.services.seeWork}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Sticky curated print preview on desktop — zero orphan grid cells */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <figure className="overflow-hidden rounded-md border border-espresso/15 bg-white p-2.5 shadow-sm">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-midnight/10">
                <OptimizedImage
                  key={activeService.id}
                  src={activeService.image.src}
                  alt={activeService.image.alt}
                  width={activeService.image.width}
                  height={activeService.image.height}
                  loading="lazy"
                  sizes="40vw"
                  className={`h-full w-full object-cover transition-opacity duration-300 ${
                    activeService.image.objectPositionClass ?? "object-center"
                  }`}
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1 pt-3 pb-1 text-xs">
                <span className="font-serif text-base font-medium text-espresso">
                  {activeLocalized?.title ?? activeService.title}
                </span>
                <span className="font-sans font-semibold tabular-nums tracking-[0.18em] text-royal">
                  {String(activeIndex + 1).padStart(2, "0")} / 0{services.length}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
