"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageContext";

interface SectionMeta {
  id: string;
  labelKey: "top" | "portfolio" | "services" | "about" | "reviews" | "contact";
  dark: boolean;
}

const SECTIONS: SectionMeta[] = [
  { id: "top", labelKey: "top", dark: true },
  { id: "portfolio", labelKey: "portfolio", dark: false },
  { id: "services", labelKey: "services", dark: false },
  { id: "about", labelKey: "about", dark: true },
  { id: "reviews", labelKey: "reviews", dark: false },
  { id: "booking", labelKey: "contact", dark: false },
];

export function ScrollProgressRail() {
  const { locale, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>("top");
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));

      // Determine the deepest section whose top has crossed the upper-middle viewport
      const viewportMarker = scrollTop + window.innerHeight * 0.35;
      let current = "top";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= viewportMarker) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const activeSection =
    SECTIONS.find((sec) => sec.id === activeId) ?? SECTIONS[0];
  const isDarkSurface = activeSection.dark;

  const getLabel = (key: SectionMeta["labelKey"]) => {
    if (key === "top") {
      return locale === "ta" ? "முகப்பு" : "Home";
    }
    return t.nav[key];
  };

  return (
    <nav
      aria-label="Page section progress"
      className="fixed top-1/2 left-3 z-30 hidden -translate-y-1/2 lg:flex xl:left-5"
    >
      <div className="relative flex flex-col items-center gap-5 py-2">
        {/* Background hairline track */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-4 bottom-4 left-1/2 w-[2px] -translate-x-1/2 rounded-full transition-colors duration-300 ${
            isDarkSurface ? "bg-white/20" : "bg-espresso/15"
          }`}
        />

        {/* Filled depth progress bar */}
        <span
          aria-hidden="true"
          style={progress > 0 ? { transform: `scaleY(${progress})` } : undefined}
          className={`dsr-accent-line pointer-events-none absolute top-4 bottom-4 left-1/2 w-[2px] origin-top -translate-x-1/2 rounded-full transition-transform duration-150 ease-out ${
            progress === 0 ? "scale-y-0" : ""
          }`}
        />

        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          const label = getLabel(sec.labelKey);

          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${label}`}
              aria-current={isActive ? "location" : undefined}
              className="group relative flex h-6 w-6 items-center justify-center rounded-full"
            >
              {/* Point dot */}
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? isDarkSurface
                      ? "h-3 w-3 bg-cyan ring-4 ring-cyan/25"
                      : "h-3 w-3 bg-brand ring-4 ring-brand/20"
                    : isDarkSurface
                      ? "h-2 w-2 bg-pearl/55 group-hover:scale-125 group-hover:bg-cyan"
                      : "h-2 w-2 bg-espresso/35 group-hover:scale-125 group-hover:bg-brand"
                }`}
              />

              {/* Hover / focus section label */}
              <span
                className={`pointer-events-none absolute left-8 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide opacity-0 shadow-sm transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 -translate-x-1 ${
                  isDarkSurface
                    ? "border border-navy bg-midnight/95 text-pearl"
                    : "border border-espresso/15 bg-white/95 text-espresso"
                }`}
              >
                {label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
