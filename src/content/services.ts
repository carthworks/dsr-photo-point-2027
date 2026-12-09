import type { ShootType } from "@/lib/whatsapp";

export type ServiceIconName =
  | "heart"
  | "camera"
  | "baby"
  | "building"
  | "briefcase"
  | "user"
  | "compass";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  featured?: boolean;
  preselectTypes: ShootType[];
  hashKey: string;
}

export const services: ServiceItem[] = [
  {
    id: "wedding",
    title: "Wedding & Pre-Wedding",
    description:
      "Traditional and cinematic wedding films, timeless couple portraits, and seamless multi-day coverage tailored to your ceremony.",
    icon: "heart",
    featured: true,
    preselectTypes: ["Wedding", "Pre-Wedding"],
    hashKey: "wedding",
  },
  {
    id: "candid",
    title: "Candid & Family Celebrations",
    description:
      "Unscripted storytelling, receptions, engagements, ear-piercing ceremonies, and evocative highlight reels.",
    icon: "camera",
    preselectTypes: ["Candid"],
    hashKey: "candid",
  },
  {
    id: "maternity",
    title: "Maternity, Newborn & Baby Showers",
    description:
      "Warm, unhurried studio and outdoor sessions designed around comfort for expectant parents and little ones.",
    icon: "baby",
    preselectTypes: ["Maternity / Newborn", "Baby Shower"],
    hashKey: "maternity",
  },
  {
    id: "showroom",
    title: "Showroom & Exhibition Coverage",
    description:
      "Automotive showrooms, retail launches, trade exhibitions, and architectural interiors shot with crisp commercial lighting.",
    icon: "building",
    preselectTypes: ["Showroom / Exhibition"],
    hashKey: "showroom",
  },
  {
    id: "commercial",
    title: "Corporate, Product & Industrial",
    description:
      "Precision product photography, industrial facilities, and corporate conferences for Coimbatore businesses.",
    icon: "briefcase",
    preselectTypes: ["Corporate", "Product / Industrial"],
    hashKey: "commercial",
  },
  {
    id: "model",
    title: "Model & Artist Portfolios",
    description:
      "Editorial studio lighting, fashion lookbooks, and expressive portraits tailored for models, actors, and artists.",
    icon: "user",
    preselectTypes: ["Model / Artist Portfolio"],
    hashKey: "model",
  },
  {
    id: "documentary",
    title: "Nature & Documentary Films",
    description:
      "Authentic visual storytelling, environmental features, and short documentary coverage crafted with cinematic depth.",
    icon: "compass",
    preselectTypes: ["Nature / Documentary"],
    hashKey: "documentary",
  },
];
