"use client";

import React, { useMemo, useRef, useState } from "react";
import { ArrowRight, ExternalLink, Heart, Play } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  portfolioItems,
  type PortfolioCategory,
} from "@/content/portfolio";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { triggerHaptic } from "@/lib/feedback";
import { useLanguage } from "@/components/LanguageContext";
import { useOptionalBooking } from "@/components/BookingContext";
import { useToast } from "@/components/ToastContext";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { EmptyState } from "@/components/ui/EmptyState";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { Lightbox } from "@/components/Lightbox";

const INITIAL_ALL_COUNT = 9;

export function Portfolio() {
  const { locale, t } = useLanguage();
  const bookingCtx = useOptionalBooking();
  const { showToast } = useToast();
  const [localCategory, setLocalCategory] = useState<PortfolioCategory>("All");
  const [localSaved, setLocalSaved] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const savedReferences = bookingCtx?.savedReferences ?? localSaved;
  const handleToggleSave = (title: string) => {
    triggerHaptic(8);
    const alreadySaved = savedReferences.includes(title);
    if (!alreadySaved && savedReferences.length >= 5) {
      showToast(
        locale === "ta"
          ? "அதிகபட்சம் 5 விருப்பப் படங்களைச் சேமிக்கலாம்"
          : "You can shortlist up to 5 reference styles",
        "info"
      );
      return;
    }
    if (bookingCtx) {
      bookingCtx.toggleSavedReference(title);
    } else {
      setLocalSaved((prev) =>
        prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
      );
    }
    if (!alreadySaved) {
      showToast(
        locale === "ta"
          ? `"${title}" விருப்பப் பட்டியலில் சேர்க்கப்பட்டது`
          : `Saved "${title}" to your WhatsApp enquiry`,
        "success"
      );
    }
  };

  const activeCategory = bookingCtx?.activePortfolioCategory ?? localCategory;
  const setActiveCategory = (next: PortfolioCategory) => {
    if (bookingCtx) {
      bookingCtx.setActivePortfolioCategory(next);
    } else {
      setLocalCategory(next);
    }
  };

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
      className="bg-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-royal">
              {t.portfolio.eyebrow}
            </p>
            <h2
              id="portfolio-heading"
              className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-5xl"
            >
              {t.portfolio.heading}
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm text-espresso/75 sm:text-base">
            {t.portfolio.sub}
          </p>
        </div>

        {/* Mobile: single-row horizontal snap strip with right-edge fade; Desktop: clean wrapping bar */}
        <div className="relative mt-7 border-b border-espresso/12 pb-4 sm:mt-9">
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pr-8 md:flex-wrap md:overflow-visible md:pr-0"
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
                  className={`relative inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all active:scale-[0.97] sm:text-sm ${
                    isSelected
                      ? "border-brand bg-brand text-white"
                      : "border-espresso/15 bg-white text-espresso/80 hover:border-brand/50 hover:text-royal"
                  }`}
                >
                  {isFilms && (
                    <Play
                      className={`h-3.5 w-3.5 fill-current ${
                        isSelected ? "text-white" : "text-royal"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{t.portfolio.categories[category]}</span>
                </button>
              );
            })}
          </div>
          {/* Subtle right-edge fade cue on mobile only */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 bottom-4 w-10 bg-gradient-to-l from-ivory to-transparent md:hidden"
          />
        </div>

        {/* Mobile: tight 2-column editorial grid; sm+: natural masonry columns */}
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
            className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-9 sm:block sm:columns-2 sm:gap-4 sm:space-y-4 lg:columns-3"
          >
            {visibleItems.map((item, idx) => {
              const isSaved = savedReferences.includes(item.title);
              return (
              <figure key={item.id} className="relative sm:break-inside-avoid">
                <button
                  type="button"
                  onClick={(e) => handleOpenLightbox(idx, e.currentTarget)}
                  aria-label={
                    item.mediaType === "video"
                      ? `Play ${item.title} (${item.category} film) in lightbox`
                      : `Open ${item.title} (${item.category}) in lightbox`
                  }
                  className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-md bg-midnight/10 text-left focus-visible:ring-2 focus-visible:ring-brand sm:aspect-auto"
                >
                  <OptimizedImage
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out sm:h-auto [@media(hover:hover)]:group-hover:scale-[1.03]"
                  />

                  {item.mediaType === "video" && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 rounded-sm bg-midnight/85 px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-white backdrop-blur-xs sm:top-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-[11px]"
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
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-midnight/75 text-white shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-cyan group-hover:bg-brand sm:h-14 sm:w-14">
                          <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
                        </span>
                      </span>
                    </>
                  )}

                  {/* Pointer devices: hover reveal; Touch: subtle compact caption bar */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent px-3 pb-2.5 pt-8 text-white transition-opacity duration-300 sm:px-4 sm:pb-4 sm:pt-12 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
                    <p className="hidden text-[10px] font-semibold tracking-[0.18em] uppercase text-sky sm:block sm:text-[11px]">
                      {item.mediaType === "video"
                        ? `${item.category} · Film`
                        : item.category}
                    </p>
                    <p className="line-clamp-1 font-serif text-sm font-medium leading-snug text-white sm:mt-1 sm:text-lg">
                      {item.title}
                    </p>
                  </div>
                </button>

                {/* Save style reference heart button */}
                <button
                  type="button"
                  onClick={() => handleToggleSave(item.title)}
                  aria-pressed={isSaved}
                  aria-label={
                    isSaved
                      ? `Remove ${item.title} from style shortlist`
                      : `Save ${item.title} as style reference`
                  }
                  className={`absolute top-2 left-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all active:scale-90 sm:top-3 sm:left-3 ${
                    isSaved
                      ? "border-rose-400 bg-rose-500 text-white shadow-md"
                      : "border-white/30 bg-midnight/60 text-white/90 hover:border-cyan hover:bg-midnight/85"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </figure>
              );
            })}
          </div>
        )}

        {/* Shortlist banner when user has saved 1+ style references */}
        {savedReferences.length > 0 && (
          <div
            role="status"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-brand/25 bg-brand/5 px-4 py-3 text-sm"
          >
            <div className="flex items-center gap-2 text-espresso">
              <Heart
                className="h-4 w-4 shrink-0 fill-rose-500 text-rose-500"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-royal">
                  {savedReferences.length}
                </strong>{" "}
                {locale === "ta"
                  ? "விருப்பப் பாணி சேமிக்கப்பட்டது — WhatsApp விசாரணையில் தானாக இணையும்"
                  : savedReferences.length === 1
                    ? "style reference saved — attached to your WhatsApp enquiry"
                    : "style references saved — attached to your WhatsApp enquiry"}
              </span>
            </div>
            <a
              href="#booking"
              className="inline-flex min-h-9 items-center gap-1.5 font-semibold text-royal transition-colors hover:text-brand"
            >
              <span>
                {locale === "ta" ? "முன்பதிவுக்குச் செல்" : "Go to Booking"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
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
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-espresso/20 bg-white px-7 text-sm font-semibold text-espresso transition-colors hover:border-brand hover:text-royal"
            >
              {locale === "ta"
                ? `அனைத்துப் படைப்புகளையும் காண்க (${filteredItems.length})`
                : `Show All Work (${filteredItems.length})`}
            </button>
          </div>
        )}

        {/* Hairline editorial channel strip (replaces heavy rounded-2xl promo card) */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-espresso/15 pt-7 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg font-medium text-espresso sm:text-xl">
              {t.portfolio.watchMoreTitle}
            </p>
            <p className="mt-0.5 text-sm text-espresso/70">
              {t.portfolio.watchMoreSub}
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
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
              className="btn-brand inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold"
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
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-espresso/20 bg-white px-5 text-sm font-semibold text-espresso transition-colors hover:border-brand hover:text-royal"
            >
              <InstagramIcon size={16} className="text-royal" />
              <span>{t.portfolio.instagramCta}</span>
            </a>
          </div>
        </div>
      </div>

      <Lightbox
        items={visibleItems}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
