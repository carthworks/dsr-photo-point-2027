"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main-content"
      className="surface-midnight flex min-h-[100svh] flex-col items-center justify-center bg-midnight px-6 py-20 text-center text-pearl"
    >
      <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sky">
        Something Went Wrong
      </p>
      <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-white sm:text-5xl">
        We Hit a Momentary Pause
      </h1>
      <p className="mt-4 max-w-[46ch] text-base text-pearl/80">
        Please reload this view. If you need to check a shoot date right away,
        message {site.name} directly on WhatsApp.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => reset()}
          className="btn-brand inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Try Again</span>
        </button>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-7 text-sm font-bold text-ink"
        >
          <WhatsAppIcon size={18} />
          <span>WhatsApp Studio</span>
        </a>
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-navy px-6 text-sm font-semibold text-pearl transition-colors hover:border-cyan hover:text-cyan"
        >
          Home
        </Link>
      </div>
    </main>
  );
}
