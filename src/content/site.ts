function resolveSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
    "https://dsr-liart.vercel.app",
  ];
  const resolved = candidates.find(
    (value) => typeof value === "string" && value.trim().length > 0
  );
  return (resolved ?? "https://dsr-liart.vercel.app").replace(/\/+$/, "");
}

export const site = {
  name: "DSR Photo Point",
  alternateName: "DSR Photos & Videos",
  owner: "Muralidharan",
  address: {
    street:
      "Village Complex, 2, 6th Street (Maniam Velappar 6th Street), Saibaba Colony, K. K. Pudur",
    city: "Coimbatore",
    region: "Tamil Nadu",
    postalCode: "641038",
    country: "IN",
  },
  phones: ["+91 93451 43445", "+91 98436 19091"],
  whatsapp: "919345143445",
  hours: "Monday–Saturday, 9:00 AM–9:00 PM (appointments recommended)",
  hoursShort: "Mon–Sat, 9 AM–9 PM",
  rating: { value: 5.0, count: 14, source: "Google Maps" },
  links: {
    instagram: "https://www.instagram.com/dsr.photopoint/",
    youtube: "https://www.youtube.com/@muralipmy",
    justdial:
      "https://www.justdial.com/Coimbatore/Dsr-Photos-Videos-KK-Pudur-back-to-kannan-department-store-Saibaba-Colony/0422PX422-X422-110224152524-D6N5_BZDET",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=DSR+Photo+Point+Saibaba+Colony+Coimbatore",
  },
  // PLACEHOLDER: replace with verified studio coordinates once confirmed on Google Business Profile
  geo: {
    latitude: 11.0283,
    longitude: 76.9437,
  },
  url: resolveSiteUrl(),
  mapEmbedUrl:
    "https://www.google.com/maps?q=DSR+Photo+Point+Saibaba+Colony+K+K+Pudur+Coimbatore+641038&output=embed",
} as const;

export function phoneToTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function formatFullAddress(): string {
  const { street, city, region, postalCode } = site.address;
  return `${street}, ${city}, ${region} ${postalCode}`;
}
