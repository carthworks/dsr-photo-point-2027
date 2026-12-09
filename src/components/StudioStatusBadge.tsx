"use client";

import React, { useEffect, useState } from "react";
import { getStudioStatus, type StudioStatus } from "@/lib/studioHours";
import { useLanguage } from "@/components/LanguageContext";

interface StudioStatusBadgeProps {
  variant?: "light" | "dark";
  showDetail?: boolean;
}

export function StudioStatusBadge({
  variant = "light",
  showDetail = true,
}: StudioStatusBadgeProps) {
  const { locale } = useLanguage();
  // Defer live clock read until client mount so static HTML never has hydration mismatch
  const [status, setStatus] = useState<StudioStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getStudioStatus(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!status) {
    return null;
  }

  const label = locale === "ta" ? status.labelTa : status.labelEn;
  const detail = locale === "ta" ? status.detailTa : status.detailEn;

  const isDark = variant === "dark";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
        isDark
          ? status.isOpen
            ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-200"
            : "border-white/20 bg-midnight/60 text-pearl/90"
          : status.isOpen
            ? "border-emerald-600/25 bg-emerald-50 text-emerald-900"
            : "border-espresso/15 bg-ivory text-espresso/85"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full ${
          status.isOpen ? "bg-emerald-500" : "bg-amber-500"
        }`}
      />
      <span className="font-semibold">{label}</span>
      {showDetail && (
        <span className={isDark ? "text-pearl/75" : "text-espresso/70"}>
          · {detail}
        </span>
      )}
    </div>
  );
}
