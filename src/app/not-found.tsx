import React from "react";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { phoneToTelHref, site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="surface-midnight flex min-h-[100svh] flex-col items-center justify-center bg-midnight px-6 py-20 text-center text-pearl"
    >
      <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sky">
        404 · Page Not Found
      </p>
      <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-white sm:text-6xl">
        This Frame Doesn&apos;t Exist
      </h1>
      <p className="mt-4 max-w-[46ch] text-base text-pearl/80">
        The link you followed may have moved or expired. Return to the{" "}
        {site.name} homepage or reach {site.owner} directly.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="btn-brand inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-7 text-sm font-bold text-ink"
        >
          <WhatsAppIcon size={18} />
          <span>WhatsApp Studio</span>
        </a>
        <a
          href={phoneToTelHref(site.phones[0])}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-navy px-6 text-sm font-semibold text-pearl transition-colors hover:border-cyan hover:text-cyan"
        >
          <Phone className="h-4 w-4 text-sky" aria-hidden="true" />
          <span>{site.phones[0]}</span>
        </a>
      </div>
    </main>
  );
}
