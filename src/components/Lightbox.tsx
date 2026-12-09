"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { PortfolioItem } from "@/content/portfolio";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { buildYouTubeEmbedUrl } from "@/lib/youtube";

interface LightboxProps {
  items: PortfolioItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    if (currentIndex === null || items.length <= 1) return;
    onChangeIndex((currentIndex - 1 + items.length) % items.length);
  }, [currentIndex, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (currentIndex === null || items.length <= 1) return;
    onChangeIndex((currentIndex + 1) % items.length);
  }, [currentIndex, items.length, onChangeIndex]);

  // Body scroll lock, keyboard navigation, and focus trap
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const closeBtn = dialogRef.current?.querySelector<HTMLElement>(
        '[data-lightbox-close="true"]'
      );
      closeBtn?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  const currentItem =
    currentIndex !== null ? items[currentIndex] : undefined;
  const prevItem =
    currentIndex !== null && items.length > 1
      ? items[(currentIndex - 1 + items.length) % items.length]
      : undefined;
  const nextItem =
    currentIndex !== null && items.length > 1
      ? items[(currentIndex + 1) % items.length]
      : undefined;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) >= 45) {
      if (delta > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && currentItem && currentIndex !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${currentItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="surface-midnight fixed inset-0 z-50 flex flex-col justify-between bg-midnight/96 p-4 text-pearl backdrop-blur-md sm:p-6"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm font-medium text-pearl/85" aria-live="polite">
              <span className="font-semibold text-white">
                {currentIndex + 1} / {items.length}
              </span>
              <span className="mx-2 text-navy">|</span>
              <span className="text-sky">{currentItem.category}</span>
            </div>

            <button
              type="button"
              data-lightbox-close="true"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy bg-midnight/80 text-pearl transition-colors hover:border-cyan hover:text-cyan"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center image stage */}
          <div
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="absolute left-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-navy bg-midnight/80 text-pearl transition-colors hover:border-cyan hover:text-cyan sm:left-2"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}

            <div className="relative flex max-h-[75vh] w-full max-w-[85vw] items-center justify-center">
              {currentItem.mediaType === "video" &&
              currentItem.youtubeId &&
              buildYouTubeEmbedUrl(currentItem.youtubeId) ? (
                <div className="aspect-video w-full max-w-4xl overflow-hidden rounded-xl border border-navy bg-ink shadow-2xl">
                  <iframe
                    key={currentItem.id}
                    src={buildYouTubeEmbedUrl(currentItem.youtubeId) ?? undefined}
                    title={currentItem.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <OptimizedImage
                  key={currentItem.id}
                  src={currentItem.src}
                  alt={currentItem.alt}
                  width={currentItem.width}
                  height={currentItem.height}
                  loading="eager"
                  sizes="(max-width: 1024px) 92vw, 960px"
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                />
              )}
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="absolute right-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-navy bg-midnight/80 text-pearl transition-colors hover:border-cyan hover:text-cyan sm:right-2"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Caption footer */}
          <div className="text-center">
            <p className="font-serif text-xl font-medium text-white">
              {currentItem.title}
            </p>
            <p className="mt-1 text-xs text-pearl/70 sm:text-sm">
              {currentItem.alt}
            </p>
          </div>

          {/* Preload adjacent images off-screen */}
          <div className="sr-only" aria-hidden="true">
            {prevItem && prevItem.mediaType !== "video" && (
              <OptimizedImage
                src={prevItem.src}
                alt=""
                width={prevItem.width}
                height={prevItem.height}
                sizes="(max-width: 1024px) 92vw, 960px"
                loading="eager"
              />
            )}
            {nextItem &&
              nextItem.mediaType !== "video" &&
              nextItem.id !== prevItem?.id && (
                <OptimizedImage
                  src={nextItem.src}
                  alt=""
                  width={nextItem.width}
                  height={nextItem.height}
                  sizes="(max-width: 1024px) 92vw, 960px"
                  loading="eager"
                />
              )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
