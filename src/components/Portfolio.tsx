"use client";

import React, { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ExternalLink, Play } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  portfolioItems,
  type PortfolioCategory,
} from "@/content/portfolio";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { triggerHaptic } from "@/lib/feedback";
import { useLanguage } from "@/components/LanguageContext";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { EmptyState } from "@/components/ui/EmptyState";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

const INITIAL_ALL_COUNT = 9;

const Lightbox = dynamic(
  () => import("@/components/Lightbox").then((mod) => mod.Lightbox),
  { ssr: false }
);

export function Portfolio() {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return portfolioItems;
    if (activeCategory === "Films") {
      return portfolioItems.filter((item) => item.mediaType === "video");
    }
    return portfolioItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = useMemo(() => {
    if (activeCategory === "All" && !showAll) {
      return filteredItems.slice(0, INITIAL_ALL_COUNT);
    }
    return filteredItems;
  }, [activeCategory, filteredItems, showAll]);

  const hasMoreInAll =
    activeCategory === "All" &&
    !showAll &&
    filteredItems.length > INITIAL_ALL_COUNT;

  const handleOpenLightbox = (
    index: number,
    buttonEl: HTMLButtonElement | null
  ) => {
    const item = visibleItems[index];
    if (item?.mediaType === "video") {
      trackEvent("video_play", { video_id: item.youtubeId ?? item.id });
    }
    triggerRef.current = buttonEl;
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
    window.setTimeout(() => {
      triggerRef.current?.focus();
    }, 20);
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="bg-ivory py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-royal">
              {t.portfolio.eyebrow}
            </p>
            <h2
              id="portfolio-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-5xl"
            >
              {t.portfolio.heading}
            </h2>
          </div>
          <p className="max-w-[46ch] text-base text-espresso/75">
            {t.portfolio.sub}
          </p>
        </div>

        {/* Wrapping editorial filter pills — every category including Films is always visible */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-espresso/12 pb-5 sm:gap-2.5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            const isFilms = category === "Films";
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  triggerHaptic(8);
                  setActiveCategory(category);
                  setLightboxIndex(null);
                  trackEvent("portfolio_tab_select", { category });
                }}
                className={`relative inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.97] sm:min-h-11 sm:px-4 sm:text-sm ${
                  isSelected
                    ? "border-brand bg-brand text-white"
                    : "border-espresso/15 bg-white text-espresso/80 hover:border-brand/50 hover:text-royal"
                }`}
              >
                {isFilms && (
                  <Play
                    className={`relative z-10 h-3.5 w-3.5 fill-current ${
                      isSelected ? "text-white" : "text-royal"
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  {t.portfolio.categories[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* CSS columns masonry or clean EmptyState fallback */}
        {visibleItems.length === 0 ? (
          <EmptyState
            title="No work in this category yet"
            description="New studio frames are being curated. Browse all categories to explore our latest weddings, portraits, and commercial shoots."
            actionLabel="Show All Work"
            onAction={() => setActiveCategory("All")}
          />
        ) : (
          <div
            role="tabpanel"
            aria-label={`${activeCategory} portfolio photographs`}
            className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
          >
            {visibleItems.map((item, idx) => (
              <figure key={item.id} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={(e) => handleOpenLightbox(idx, e.currentTarget)}
                  aria-label={
                    item.mediaType === "video"
                      ? `Play ${item.title} (${item.category} film) in lightbox`
                      : `Open ${item.title} (${item.category}) in lightbox`
                  }
                  className="group relative block w-full overflow-hidden rounded-xl bg-midnight/10 text-left shadow-xs focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <OptimizedImage
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="h-auto w-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.04]"
                  />

                  {item.mediaType === "video" && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-midnight/80 px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-white backdrop-blur-xs"
                      >
                        <span>Film</span>
                        {item.duration && (
                          <span className="text-sky">{item.duration}</span>
                        )}
                      </span>

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-midnight/75 text-white shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-cyan group-hover:bg-brand">
                          <Play className="ml-0.5 h-6 w-6 fill-current" />
                        </span>
                      </span>
                    </>
                  )}

                  {/* Pointer devices: hover gradient reveal; Touch devices: permanent subtle bottom bar */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent px-4 pb-4 pt-12 text-white transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
                    <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-sky">
                      {item.mediaType === "video"
                        ? `${item.category} · Film`
                        : item.category}
                    </p>
                    <p className="mt-1 font-serif text-lg font-medium leading-snug text-white">
                      {item.title}
                    </p>
                  </div>
                </button>
              </figure>
            ))}
          </div>
        )}

        {hasMoreInAll && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => {
                triggerHaptic(8);
                setShowAll(true);
              }}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-espresso/20 bg-white px-7 text-sm font-semibold text-espresso shadow-xs transition-colors hover:border-brand hover:text-royal"
            >
              {locale === "ta"
                ? `அனைத்துப் படைப்புகளையும் காண்க (${filteredItems.length})`
                : `Show All Work (${filteredItems.length})`}
            </button>
          </div>
        )}

        {/* Watch more on YouTube & Instagram strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-espresso/12 bg-white px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-serif text-xl font-medium text-espresso sm:text-2xl">
              {t.portfolio.watchMoreTitle}
            </p>
            <p className="mt-1 text-sm text-espresso/75">
              {t.portfolio.watchMoreSub}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={site.links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("social_click", {
                  platform: "youtube",
                  location: "portfolio_strip",
                })
              }
              className="btn-brand inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{t.portfolio.youtubeCta}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={site.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("social_click", {
                  platform: "instagram",
                  location: "portfolio_strip",
                })
              }
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-espresso/20 px-5 text-sm font-semibold text-espresso transition-colors hover:border-brand hover:text-royal"
            >
              <InstagramIcon size={16} className="text-royal" />
              <span>{t.portfolio.instagramCta}</span>
            </a>
          </div>
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={visibleItems}
          currentIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </section>
  );
}
