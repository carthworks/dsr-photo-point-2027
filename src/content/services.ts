import type { StaticImageData } from "next/image";
import type { ShootType } from "@/lib/whatsapp";
import type { PortfolioCategory } from "@/content/portfolio";

import sliderWedding from "../../public/images/slider-wedding.webp";
import bridePullsGroom from "../../public/images/bride-pulls-groom-funny01.webp";
import maternityYellow from "../../public/images/gallery-03.webp";
import carShowroom01 from "../../public/images/car01.webp";
import sliderFashion from "../../public/images/slider-fashion.webp";
import ishaAdiyogi from "../../public/images/isha-lordshiva.webp";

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
  portfolioCategory: PortfolioCategory;
  hashKey: string;
  image: {
    src: StaticImageData | string;
    alt: string;
    width: number;
    height: number;
    objectPositionClass?: string;
  };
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
    portfolioCategory: "Weddings & Pre-Wedding",
    hashKey: "wedding",
    image: {
      src: sliderWedding,
      alt: "Bride and groom framed in warm ceremonial light during a South Indian wedding",
      width: 1280,
      height: 731,
      objectPositionClass: "object-[center_30%]",
    },
  },
  {
    id: "candid",
    title: "Candid & Family Celebrations",
    description:
      "Unscripted storytelling, receptions, engagements, ear-piercing ceremonies, and evocative highlight reels.",
    icon: "camera",
    preselectTypes: ["Candid"],
    portfolioCategory: "Candid",
    hashKey: "candid",
    image: {
      src: bridePullsGroom,
      alt: "Playful candid moment of bride pulling groom by wedding garland outdoors",
      width: 960,
      height: 1201,
      objectPositionClass: "object-[center_35%]",
    },
  },
  {
    id: "maternity",
    title: "Maternity, Newborn & Baby Showers",
    description:
      "Warm, unhurried studio and outdoor sessions designed around comfort for expectant parents and little ones.",
    icon: "baby",
    preselectTypes: ["Maternity / Newborn", "Baby Shower"],
    portfolioCategory: "Maternity & Baby",
    hashKey: "maternity",
    image: {
      src: maternityYellow,
      alt: "Expectant couple celebrating their baby shower in traditional yellow silk saree",
      width: 960,
      height: 1200,
      objectPositionClass: "object-[center_22%]",
    },
  },
  {
    id: "showroom",
    title: "Showroom & Exhibition Coverage",
    description:
      "Automotive showrooms, retail launches, trade exhibitions, and architectural interiors shot with crisp commercial lighting.",
    icon: "building",
    preselectTypes: ["Showroom / Exhibition"],
    portfolioCategory: "Showroom & Exhibition",
    hashKey: "showroom",
    image: {
      src: carShowroom01,
      alt: "Red Mercedes-Benz GLA automotive showcase photographed by DSR Photo Point",
      width: 960,
      height: 640,
      objectPositionClass: "object-center",
    },
  },
  {
    id: "commercial",
    title: "Corporate, Product & Industrial",
    description:
      "Precision product photography, industrial facilities, and corporate conferences for Coimbatore businesses.",
    icon: "briefcase",
    preselectTypes: ["Corporate", "Product / Industrial"],
    portfolioCategory: "Corporate & Product",
    hashKey: "commercial",
    image: {
      // PLACEHOLDER: replace with studio corporate / product photo
      src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=960&q=75",
      alt: "Precision commercial product photography with clean studio lighting",
      width: 960,
      height: 640,
      objectPositionClass: "object-center",
    },
  },
  {
    id: "model",
    title: "Model & Artist Portfolios",
    description:
      "Editorial studio lighting, fashion lookbooks, and expressive portraits tailored for models, actors, and artists.",
    icon: "user",
    preselectTypes: ["Model / Artist Portfolio"],
    portfolioCategory: "Model & Artist Portfolio",
    hashKey: "model",
    image: {
      src: sliderFashion,
      alt: "Editorial studio fashion and model portrait lit with dual softboxes",
      width: 1280,
      height: 731,
      objectPositionClass: "object-[center_25%]",
    },
  },
  {
    id: "documentary",
    title: "Nature & Documentary Films",
    description:
      "Authentic visual storytelling, environmental features, and short documentary coverage crafted with cinematic depth.",
    icon: "compass",
    preselectTypes: ["Nature / Documentary"],
    portfolioCategory: "Nature & Documentary",
    hashKey: "documentary",
    image: {
      src: ishaAdiyogi,
      alt: "Adiyogi statue at twilight in Coimbatore photographed by DSR Photo Point",
      width: 960,
      height: 640,
      objectPositionClass: "object-[center_35%]",
    },
  },
];
