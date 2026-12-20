"use client";

import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { site } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { useLanguage } from "@/components/LanguageContext";

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-espresso/12 bg-[#F3EFE8] py-16 text-espresso sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric editorial split: oversized architectural rating left, hairline highlights right */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-royal">
              {t.reviews.eyebrow}
            </p>
            <h2
              id="reviews-heading"
              className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl"
            >
              {t.reviews.heading}
            </h2>

            <div className="mt-8 border-t border-espresso/15 pt-6">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-7xl font-medium leading-none tracking-tight text-espresso sm:text-8xl">
                  {site.rating.value.toFixed(1)}
                </span>
                <span className="text-lg font-medium text-espresso/55">/ 5</span>
              </div>

              <div
                className="mt-3 flex items-center gap-1"
                aria-label={`${site.rating.value} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4.5 w-4.5 fill-gold text-gold"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-2 text-sm font-medium text-espresso/75">
                {site.rating.count} {t.reviews.onGoogleMaps}
              </p>

              <a
                href={site.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-royal underline-offset-4 transition-colors hover:text-brand hover:underline"
              >
                <span>{t.reviews.viewListing}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Hairline-separated editorial list — zero redundant cards or desktop carousel chrome */}
          <div className="divide-y divide-espresso/15 border-t border-espresso/15 lg:col-span-8 lg:border-t-0">
            {testimonials.map((item, idx) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-3 py-7 first:pt-7 sm:grid-cols-12 sm:gap-6 lg:first:pt-0"
              >
                <div className="sm:col-span-1">
                  <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.2em] text-royal">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="sm:col-span-11">
                  <h3 className="font-serif text-2xl font-medium text-espresso">
                    {item.theme}
                  </h3>
                  {item.quote ? (
                    <>
                      <p className="mt-2.5 max-w-[56ch] text-base leading-relaxed text-espresso/80">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      {item.name && (
                        <p className="mt-3 text-sm font-semibold text-royal">
                          {item.name}
                          {item.event ? ` · ${item.event}` : ""}
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="mt-2.5 max-w-[56ch] text-base leading-relaxed text-espresso/75">
                      {item.summary}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
