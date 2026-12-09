import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { formatFullAddress, phoneToTelHref, site } from "@/content/site";

export const metadata: Metadata = {
  title: `Terms & Booking Guidelines | ${site.name}`,
  description: `Website terms of use, copyright notice, and transparent booking guidelines for ${site.name}, Coimbatore.`,
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <main id="main-content" className="min-h-[100svh] bg-ivory py-16 text-espresso sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-royal transition-colors hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to {site.name}</span>
        </Link>

        <div className="mt-8 flex items-center gap-3">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-royal">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-royal">
              Booking &amp; Copyright
            </p>
            <h1 className="font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl">
              Terms &amp; Booking Guidelines
            </h1>
          </div>
        </div>

        <p className="mt-4 text-sm text-espresso/65">
          {site.name} ({site.alternateName}) · {formatFullAddress()}
        </p>

        <div className="mt-10 space-y-8 border-t border-espresso/12 pt-8 text-base leading-relaxed text-espresso/85">
          <section>
            <h2 className="font-serif text-2xl font-medium text-espresso">
              1. Enquiries, Quotes &amp; Booking Confirmation
            </h2>
            <p className="mt-2">
              Submitting an availability check on this website or via WhatsApp is a
              no-obligation enquiry and does not automatically reserve a date or charge any
              fee. All shoot pricing, deliverables, advance terms, and timelines are shared
              transparently upfront by {site.owner} before you confirm a booking.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-espresso">
              2. Rescheduling &amp; Cancellations
            </h2>
            <p className="mt-2">
              Because every photography and film assignment is tailored to event dates and
              crew availability, specific rescheduling, cancellation, and refund terms are
              documented clearly in your written booking confirmation prior to payment. To
              discuss or modify an existing booking, call or WhatsApp our studio directly
              during business hours.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-espresso">
              3. Intellectual Property &amp; Portfolio Copyright
            </h2>
            <p className="mt-2">
              All original photographs, films, and brand artwork displayed on this website
              are © {site.name} unless otherwise noted. They may not be downloaded,
              reproduced, or used commercially without prior written permission from the
              studio.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-espresso">
              4. Governing Law &amp; Studio Contact
            </h2>
            <p className="mt-2">
              These website terms are governed by the laws of India, with jurisdiction in
              Coimbatore, Tamil Nadu.
            </p>
            <p className="mt-3 text-sm font-medium">
              Direct studio phone:{" "}
              <a
                href={phoneToTelHref(site.phones[0])}
                className="text-royal underline-offset-2 hover:underline"
              >
                {site.phones[0]}
              </a>{" "}
              ·{" "}
              <a
                href={phoneToTelHref(site.phones[1])}
                className="text-royal underline-offset-2 hover:underline"
              >
                {site.phones[1]}
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
