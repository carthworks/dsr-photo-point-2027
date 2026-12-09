import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionConfig } from "motion/react";
import { site } from "@/content/site";
import { safeJsonLd } from "@/lib/security";
import "./globals.css";

const fraunces = localFont({
  src: "./fonts/fraunces-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-fraunces",
  preload: true,
});

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-plus-jakarta",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C1932",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Wedding & Candid Photographer in Coimbatore`,
  description:
    "Wedding, candid, maternity, and commercial photography & films in Saibaba Colony, Coimbatore — crafted personally by Muralidharan & team.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Wedding & Candid Photographer in Coimbatore`,
    description:
      "Wedding, candid, maternity, and commercial photography & films in Saibaba Colony, Coimbatore — crafted personally by Muralidharan & team.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Wedding & Candid Photographer in Coimbatore`,
    description:
      "Wedding, candid, maternity, and commercial photography & films in Saibaba Colony, Coimbatore.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "PhotographyBusiness"],
    name: site.name,
    alternateName: site.alternateName,
    url: site.url,
    telephone: site.phones,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHours: "Mo-Sa 09:00-21:00",
    sameAs: [site.links.instagram, site.links.youtube, site.links.justdial],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdString = safeJsonLd(buildLocalBusinessJsonLd());

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plusJakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-ivory text-espresso antialiased selection:bg-brand selection:text-white"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
