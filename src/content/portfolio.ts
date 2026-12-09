import type { StaticImageData } from "next/image";

import heroCoupleGrass from "../../public/images/hero-couple-grass.jpg";
import sliderWedding from "../../public/images/slider-wedding.jpg";
import sliderPortrait from "../../public/images/slider-portrait.jpg";
import muraliTeamAction from "../../public/images/murali_01.jpg";
import processCoupleLaughing from "../../public/images/process-couple-laughing.jpg";
import portfolioCeremonyWalk from "../../public/images/portfolio-ceremony-walk.jpg";
import portfolioVows from "../../public/images/portfolio-vows.jpg";
import portfolioDance from "../../public/images/portfolio-dance.jpg";
import detailsRingsMacro from "../../public/images/details-rings-macro.jpg";
import sliderFashion from "../../public/images/slider-fashion.jpg";
import gallery01 from "../../public/images/gallery-01.webp";
import gallery02 from "../../public/images/gallery-02.webp";
import gallery03 from "../../public/images/gallery-03.webp";
import gallery04 from "../../public/images/gallery-04.webp";
import gallery05 from "../../public/images/gallery-05.webp";
import gallery06 from "../../public/images/gallery-06.webp";
import gallery07 from "../../public/images/gallery-07.webp";
import gallery08 from "../../public/images/gallery-08.webp";
import gallery09 from "../../public/images/gallery-09.webp";
import gallery10 from "../../public/images/gallery-10.webp";
import gallery11 from "../../public/images/gallery-11.webp";
import galleryBabyPurple from "../../public/images/gallery-02.jpg";
import galleryBeachSunset from "../../public/images/gallery-03.jpg";
import carShowroom01 from "../../public/images/car01.jpg";
import ishaAdiyogi from "../../public/images/isha_lordshiva.jpg";
import bridePullsGroom from "../../public/images/bride_pulls_groom_funny01.jpg";

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Films",
  "Weddings & Pre-Wedding",
  "Candid",
  "Maternity & Baby",
  "Showroom & Exhibition",
  "Corporate & Product",
  "Model & Artist Portfolio",
  "Nature & Documentary",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];
export type ItemCategory = Exclude<PortfolioCategory, "All" | "Films">;

export interface HeroSlide {
  id: string;
  src: StaticImageData | string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
  caption?: string;
  isPlaceholder?: boolean;
}

const REMOTE_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjIwIiBmaWxsPSIjMUMyQTQ0Ii8+PC9zdmc+";

export const heroSlides: HeroSlide[] = [
  {
    id: "hero-1",
    src: heroCoupleGrass,
    alt: "Couple walking hand in hand across sunlit open grounds during a pre-wedding portrait session",
    width: 1344,
    height: 768,
    caption: "Pre-Wedding & Outdoor",
  },
  {
    id: "hero-drone",
    // PLACEHOLDER: replace with DSR Photo Point's real aerial drone photograph
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80",
    alt: "Cinematic aerial drone shot sweeping over misty mountain ridges and golden light",
    width: 1600,
    height: 900,
    blurDataURL: REMOTE_BLUR_DATA_URL,
    caption: "Aerial Drone Cinematography",
    isPlaceholder: true,
  },
  {
    id: "hero-2",
    src: sliderWedding,
    alt: "Bride and groom framed in warm ceremonial light during a South Indian wedding celebration",
    width: 1344,
    height: 768,
    caption: "Wedding & Candid",
  },
  {
    id: "hero-car",
    src: carShowroom01,
    alt: "Red Mercedes-Benz GLA photographed in action at an automotive showcase by DSR Photo Point",
    width: 1080,
    height: 720,
    caption: "Showroom & Commercial",
  },
  {
    id: "hero-fashion",
    src: sliderFashion,
    alt: "Editorial studio fashion and model portrait lit with dual softboxes",
    width: 1344,
    height: 768,
    caption: "Model & Studio Portfolios",
  },
  {
    id: "hero-adiyogi",
    src: ishaAdiyogi,
    alt: "Adiyogi Shiva statue at Isha Yoga Center, Coimbatore photographed at twilight by DSR Photo Point",
    width: 1080,
    height: 720,
    caption: "Coimbatore Documentary",
  },
];

export const aboutAssets = {
  portrait: {
    src: muraliTeamAction,
    alt: "Muralidharan and the DSR Photo Point photography & film crew capturing a traditional ceremony live on location with cameras and studio strobes",
    width: 1200,
    height: 1398,
  },
  beforeAfter: {
    // PLACEHOLDER: replace with a true ungraded RAW vs final graded image pair from the studio
    src: processCoupleLaughing,
    alt: "Couple sharing an unscripted laugh, comparing flat ungraded tones against DSR Photo Point colour grading",
    width: 1184,
    height: 864,
  },
};

export interface PortfolioItem {
  id: string;
  src: StaticImageData | string;
  alt: string;
  title: string;
  category: ItemCategory;
  width: number;
  height: number;
  blurDataURL?: string;
  isPlaceholder?: boolean;
  /** Set to "video" and provide a YouTube video ID or URL to play in the lightbox. */
  mediaType?: "image" | "video";
  youtubeId?: string;
  duration?: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "ceremony-walk",
    src: portfolioCeremonyWalk,
    alt: "Bride and groom walking together during their wedding ceremony surrounded by family",
    title: "The Ceremonial Walk",
    category: "Weddings & Pre-Wedding",
    width: 1184,
    height: 864,
  },
  {
    id: "film-engagement-cibbiram-jaya",
    src: "https://i.ytimg.com/vi/5t5PsrCJ7vQ/hqdefault.jpg",
    alt: "Dr. Cibbiram & Jaya Soma Jothi grand engagement ceremony film at ASK Mahal, Coimbatore by DSR Photo Point",
    title: "Dr. Cibbiram & Jaya Soma Jothi — Engagement Film",
    category: "Weddings & Pre-Wedding",
    width: 480,
    height: 360,
    blurDataURL: REMOTE_BLUR_DATA_URL,
    mediaType: "video",
    youtubeId: "5t5PsrCJ7vQ",
  },
  {
    id: "gallery-11",
    src: gallery11,
    alt: "South Indian bride and groom smiling joyfully in traditional wedding garlands",
    title: "Traditional Muhurtham Joy",
    category: "Weddings & Pre-Wedding",
    width: 640,
    height: 800,
  },
  {
    id: "gallery-01",
    src: gallery01,
    alt: "Pre-wedding couple portrait framed against misty hill-station sunset skies",
    title: "Hillside Sunset Pre-Wedding",
    category: "Weddings & Pre-Wedding",
    width: 1440,
    height: 1800,
  },
  {
    id: "gallery-02",
    src: gallery02,
    alt: "Reception couple portrait in silk saree and embroidered sherwani",
    title: "Reception Editorial",
    category: "Weddings & Pre-Wedding",
    width: 1440,
    height: 1800,
  },
  {
    id: "gallery-03",
    src: gallery03,
    alt: "Expectant mother in yellow silk saree with husband during a traditional baby shower session",
    title: "Baby Shower Glow",
    category: "Maternity & Baby",
    width: 1440,
    height: 1800,
  },
  {
    id: "gallery-05",
    src: gallery05,
    alt: "Expectant couple celebrating their maternity milestone in traditional silk attire",
    title: "Waiting With Love",
    category: "Maternity & Baby",
    width: 1440,
    height: 1800,
  },
  {
    id: "gallery-baby-purple",
    src: galleryBabyPurple,
    alt: "Joyful baby girl in a sparkling purple dress smiling with open arms outdoors",
    title: "Little Star Portrait",
    category: "Maternity & Baby",
    width: 1440,
    height: 1152,
  },
  {
    id: "gallery-04",
    src: gallery04,
    alt: "Toddler smiling on a tricycle outdoors in natural morning park light",
    title: "Playful Childhood",
    category: "Maternity & Baby",
    width: 1440,
    height: 1800,
  },
  {
    id: "film-baby-shower-jeevitha-sankar",
    src: "https://i.ytimg.com/vi/TMX1y0lTDFE/hqdefault.jpg",
    alt: "Jeevitha Sankar baby shower function film captured in Coimbatore by DSR Photo Point",
    title: "Jeevitha Sankar — Baby Shower Film",
    category: "Maternity & Baby",
    width: 480,
    height: 360,
    blurDataURL: REMOTE_BLUR_DATA_URL,
    mediaType: "video",
    youtubeId: "TMX1y0lTDFE",
  },
  {
    id: "bride-pulls-groom-candid",
    src: bridePullsGroom,
    alt: "Playful South Indian bride in sunglasses pulling the groom by his wedding garland outdoors",
    title: "Playful Wedding Candid",
    category: "Candid",
    width: 1440,
    height: 1801,
  },
  {
    id: "portfolio-dance",
    src: portfolioDance,
    alt: "Couple celebrating joyfully on the dance floor under warm evening lights",
    title: "Evening Celebration",
    category: "Candid",
    width: 1184,
    height: 864,
  },
  {
    id: "gallery-07",
    src: gallery07,
    alt: "Candid couple moment indoors in warm ambient golden lighting",
    title: "Quiet In-Between",
    category: "Candid",
    width: 1440,
    height: 1800,
  },
  {
    id: "gallery-08",
    src: gallery08,
    alt: "Couple sharing a candid glance beneath garden fairy lights and floral canopy",
    title: "Under the Fairy Lights",
    category: "Candid",
    width: 1152,
    height: 1440,
  },
  {
    id: "gallery-09",
    src: gallery09,
    alt: "Warm candid embrace between newlywed couple in vibrant silk saree",
    title: "Warmth & Grace",
    category: "Candid",
    width: 1439,
    height: 1440,
  },
  {
    id: "gallery-10",
    src: gallery10,
    alt: "Radiant bridal candid portrait framed against carved heritage temple stone",
    title: "Heritage Bridal Smile",
    category: "Candid",
    width: 1440,
    height: 1800,
  },
  {
    id: "gallery-beach-sunset",
    src: galleryBeachSunset,
    alt: "Couple silhouette reflected on wet beach sand during golden sunset",
    title: "Shoreline Sunset",
    category: "Weddings & Pre-Wedding",
    width: 640,
    height: 800,
  },
  {
    id: "gallery-06",
    src: gallery06,
    alt: "Couple walking along a sunlit tree-lined avenue during an outdoor shoot",
    title: "Avenue Walk",
    category: "Weddings & Pre-Wedding",
    width: 1440,
    height: 1800,
  },
  {
    id: "details-rings",
    src: detailsRingsMacro,
    alt: "Macro close-up photograph of wedding rings with soft bokeh highlights",
    title: "Heirloom Details",
    category: "Weddings & Pre-Wedding",
    width: 1184,
    height: 864,
  },
  {
    id: "portfolio-vows",
    src: portfolioVows,
    alt: "Emotional wedding ritual moment captured with crisp editorial depth",
    title: "Sacred Promises",
    category: "Weddings & Pre-Wedding",
    width: 1184,
    height: 864,
  },
  {
    id: "slider-fashion",
    src: sliderFashion,
    alt: "Studio fashion model portfolio portrait lit with dual editorial softboxes",
    title: "Studio Fashion & Model Portfolio",
    category: "Model & Artist Portfolio",
    width: 1344,
    height: 768,
  },
  {
    id: "slider-portrait",
    src: sliderPortrait,
    alt: "Natural window-light artist and editorial portrait in emerald silk",
    title: "Editorial Artist Portrait",
    category: "Model & Artist Portfolio",
    width: 1344,
    height: 768,
  },
  {
    id: "showroom-mercedes-gla",
    src: carShowroom01,
    alt: "Red Mercedes-Benz GLA photographed in action at the Star Off-Road Adventure automobile showcase by DSR Photo Point",
    title: "Mercedes-Benz GLA — Automotive Showcase",
    category: "Showroom & Exhibition",
    width: 1080,
    height: 720,
  },
  {
    id: "exhibition-placeholder",
    // PLACEHOLDER: replace with studio trade exhibition / stall photo
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
    alt: "Trade exhibition hall and brand showcase event coverage",
    title: "Exhibition & Trade Fair Coverage",
    category: "Showroom & Exhibition",
    width: 1200,
    height: 800,
    blurDataURL: REMOTE_BLUR_DATA_URL,
    isPlaceholder: true,
  },
  {
    id: "corporate-placeholder-1",
    // PLACEHOLDER: replace with studio corporate event photo
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
    alt: "Corporate team conference and workspace documentary photography",
    title: "Corporate & Leadership Coverage",
    category: "Corporate & Product",
    width: 1200,
    height: 800,
    blurDataURL: REMOTE_BLUR_DATA_URL,
    isPlaceholder: true,
  },
  {
    id: "product-placeholder-1",
    // PLACEHOLDER: replace with studio product / industrial photo
    src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    alt: "Precision commercial product photography on clean studio backdrop",
    title: "Commercial Product Studio",
    category: "Corporate & Product",
    width: 1200,
    height: 800,
    blurDataURL: REMOTE_BLUR_DATA_URL,
    isPlaceholder: true,
  },
  {
    id: "film-ear-piercing-anantika",
    src: "https://i.ytimg.com/vi/CMY4TcKaN-o/hqdefault.jpg",
    alt: "Anantika's ear piercing family ceremony film captured by DSR Photo Point",
    title: "Anantika's Ear Piercing Ceremony",
    category: "Candid",
    width: 480,
    height: 360,
    blurDataURL: REMOTE_BLUR_DATA_URL,
    mediaType: "video",
    youtubeId: "CMY4TcKaN-o",
  },
  {
    id: "nature-placeholder-1",
    // PLACEHOLDER: replace with studio nature / landscape photo
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    alt: "Misty mountain valley and reflective river landscape at golden hour",
    title: "Western Ghats & Nature Studies",
    category: "Nature & Documentary",
    width: 1200,
    height: 800,
    blurDataURL: REMOTE_BLUR_DATA_URL,
    isPlaceholder: true,
  },
  {
    id: "documentary-isha-adiyogi",
    src: ishaAdiyogi,
    alt: "Adiyogi Shiva statue at Isha Yoga Center in Coimbatore photographed at twilight by DSR Photo Point",
    title: "Adiyogi at Twilight — Coimbatore",
    category: "Nature & Documentary",
    width: 1080,
    height: 720,
  },
];
