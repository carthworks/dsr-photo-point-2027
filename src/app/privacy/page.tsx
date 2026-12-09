import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { formatFullAddress, phoneToTelHref, site } from "@/content/site";

export const metadata: Metadata = {
  title: `Privacy & Cookie Policy | ${site.name}`,
  description: `How ${site.name} in Saibaba Colony, Coimbatore handles enquiry details, cookies, and embedded services.`,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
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
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-royal">
              Trust &amp; Transparency
            </p>
            <h1 className="font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl">
              Privacy &amp; Cookie Policy
            </h1>
          </div>
        </div>

        <p className="mt-4 text-sm text-espresso/65">
          Operating studio: <strong>{site.name}</strong> ({site.alternateName}), led by{" "}
          {site.owner} · {formatFullAddress()}
        </p>

        <div className="mt-10 space-y-8 border-t border-espresso/12 pt-8 text-base leading-relaxed text-espresso/85">
          <section>
            <h2 className="font-serif text-2xl font-medium text-espresso">
              1. Information You Share With Us
            </h2>
            <p className="mt-2">
              This website does not require an account or login. When you fill in the
              booking enquiry form (name, Indian mobile number, shoot type, optional event
              date, deliverables, and notes), those details—along with basic enquiry
              context (current date/time, approximate city/IP, language, device, and page
              source) shown in your live message preview—are formatted on your device so
              you can review and send them to us via WhatsApp (<code>wa.me</code>). We do
              not sell, rent, or trade your contact details to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-espresso">
              2. Cookies &amp; Tracking
            </h2>
            <p className="mt-2">
              This website sets <strong>no advertising cookies or third-party tracking
              pixels</strong>. Fonts are self-hosted from our own domain.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm sm:text-base">
              <li>
                <strong>Google Maps Embed:</strong> The studio location map in the Contact
                section loads lazily from Google Maps and is subject to Google&apos;s privacy
                policy when displayed.
              </li>
              <li>
                <strong>YouTube Films:</strong> Portfolio videos use YouTube&apos;s
                privacy-enhanced domain (<code>youtube-nocookie.com</code>) and only load
                when you explicitly click a film to play it in the lightbox.
              </li>
              <li>
                <strong>Aggregated Usage Metrics:</strong> If privacy-friendly analytics is
                enabled in production, only non-personal interaction counts (such as button
                clicks) are recorded—never your name, phone number, or message content.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-espresso">
              3. Data Minimization &amp; Your Rights
            </h2>
            <p className="mt-2">
              We only ask for the minimum information needed to check shoot-date
              availability and reply to your enquiry. You may request access to, correction
              of, or deletion of any enquiry details you have shared with us at any time by
              calling or messaging our studio directly.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-medium text-espresso">
              4. Contact for Privacy Enquiries
            </h2>
            <p className="mt-2">
              For any privacy questions or deletion requests, contact{" "}
              <strong>{site.owner}</strong> at {site.name}:
            </p>
            <ul className="mt-3 space-y-1.5 text-sm font-medium">
              {site.phones.map((phone) => (
                <li key={phone}>
                  Phone:{" "}
                  <a
                    href={phoneToTelHref(phone)}
                    className="text-royal underline-offset-2 hover:underline"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li>Address: {formatFullAddress()}</li>
              <li>Hours: {site.hours}</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
