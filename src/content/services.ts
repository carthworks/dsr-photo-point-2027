import type { StaticImageData } from "next/image";
import type { ShootType } from "@/lib/whatsapp";

import sliderWedding from "../../public/images/slider-wedding.jpg";
import bridePullsGroom from "../../public/images/bride_pulls_groom_funny01.jpg";
import maternityYellow from "../../public/images/gallery-03.webp";
import carShowroom01 from "../../public/images/car01.jpg";
import sliderFashion from "../../public/images/slider-fashion.jpg";
import ishaAdiyogi from "../../public/images/isha_lordshiva.jpg";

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
  image: {
    src: StaticImageData | string;
    alt: string;
    objectPosition?: string;
    blurDataURL?: string;
  };
}

const REMOTE_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjMUMyQTQ0Ii8+PC9zdmc+";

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
    image: {
      src: sliderWedding,
      alt: "Bride and groom framed in warm ceremonial light during a South Indian wedding",
      objectPosition: "center 30%",
    },
  },
  {
    id: "candid",
    title: "Candid & Family Celebrations",
    description:
      "Unscripted storytelling, receptions, engagements, ear-piercing ceremonies, and evocative highlight reels.",
    icon: "camera",
    preselectTypes: ["Candid"],
    hashKey: "candid",
    image: {
      src: bridePullsGroom,
      alt: "Playful candid moment of bride pulling groom by wedding garland outdoors",
      objectPosition: "center 35%",
    },
  },
  {
    id: "maternity",
    title: "Maternity, Newborn & Baby Showers",
    description:
      "Warm, unhurried studio and outdoor sessions designed around comfort for expectant parents and little ones.",
    icon: "baby",
    preselectTypes: ["Maternity / Newborn", "Baby Shower"],
    hashKey: "maternity",
    image: {
      src: maternityYellow,
      alt: "Expectant couple celebrating their baby shower in traditional yellow silk saree",
      objectPosition: "center 22%",
    },
  },
  {
    id: "showroom",
    title: "Showroom & Exhibition Coverage",
    description:
      "Automotive showrooms, retail launches, trade exhibitions, and architectural interiors shot with crisp commercial lighting.",
    icon: "building",
    preselectTypes: ["Showroom / Exhibition"],
    hashKey: "showroom",
    image: {
      src: carShowroom01,
      alt: "Red Mercedes-Benz GLA automotive showcase photographed by DSR Photo Point",
      objectPosition: "center center",
    },
  },
  {
    id: "commercial",
    title: "Corporate, Product & Industrial",
    description:
      "Precision product photography, industrial facilities, and corporate conferences for Coimbatore businesses.",
    icon: "briefcase",
    preselectTypes: ["Corporate", "Product / Industrial"],
    hashKey: "commercial",
    image: {
      // PLACEHOLDER: replace with studio corporate / product photo
      src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80",
      alt: "Precision commercial product photography with clean studio lighting",
      objectPosition: "center center",
      blurDataURL: REMOTE_BLUR_DATA_URL,
    },
  },
  {
    id: "model",
    title: "Model & Artist Portfolios",
    description:
      "Editorial studio lighting, fashion lookbooks, and expressive portraits tailored for models, actors, and artists.",
    icon: "user",
    preselectTypes: ["Model / Artist Portfolio"],
    hashKey: "model",
    image: {
      src: sliderFashion,
      alt: "Editorial studio fashion and model portrait lit with dual softboxes",
      objectPosition: "center 25%",
    },
  },
  {
    id: "documentary",
    title: "Nature & Documentary Films",
    description:
      "Authentic visual storytelling, environmental features, and short documentary coverage crafted with cinematic depth.",
    icon: "compass",
    preselectTypes: ["Nature / Documentary"],
    hashKey: "documentary",
    image: {
      src: ishaAdiyogi,
      alt: "Adiyogi statue at twilight in Coimbatore photographed by DSR Photo Point",
      objectPosition: "center 35%",
    },
  },
];
