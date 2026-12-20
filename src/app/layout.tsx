import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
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

const notoSansTamil = localFont({
  src: "./fonts/noto-sans-tamil-tamil-wght-normal.woff2",
  weight: "300 800",
  style: "normal",
  display: "swap",
  variable: "--font-noto-tamil",
  preload: false,
});

const SITE_TITLE = "Wedding & Candid Photographer Coimbatore | DSR Photo Point";
const SITE_DESCRIPTION =
  "Wedding, candid, maternity, and commercial photography & films in Saibaba Colony, Coimbatore — crafted personally by Muralidharan & team.";
const OG_IMAGE_ALT = `${site.name} — Wedding & Candid Photography in Coimbatore`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C1932",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "Wedding, candid, maternity, and commercial photography & films in Saibaba Colony, Coimbatore.",
    images: [
      {
        url: "/og-image.png",
        alt: OG_IMAGE_ALT,
      },
    ],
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
    image: `${site.url}/og-image.png`,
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdString = safeJsonLd(buildLocalBusinessJsonLd());
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plusJakarta.variable} ${notoSansTamil.variable}`}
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
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
