import { site } from "@/content/site";

export const SHOOT_TYPES = [
  "Wedding",
  "Pre-Wedding",
  "Candid",
  "Baby Shower",
  "Maternity / Newborn",
  "Showroom / Exhibition",
  "Corporate",
  "Product / Industrial",
  "Model / Artist Portfolio",
  "Nature / Documentary",
] as const;

export type ShootType = (typeof SHOOT_TYPES)[number];

export const DURATIONS = ["Half day", "Full day", "Multi-day"] as const;
export type ShootDuration = (typeof DURATIONS)[number];

export const DELIVERABLES = [
  "Printed luxury album",
  "Cinematic reel",
  "Edited photos",
  "Raw footage",
] as const;
export type Deliverable = (typeof DELIVERABLES)[number];

export interface InquiryPayload {
  name: string;
  phone: string;
  shootTypes: ShootType[];
  date?: string;
  dateNotFixed?: boolean;
  duration?: ShootDuration | "";
  deliverables?: Deliverable[];
  message?: string;
}

/**
 * Strips ASCII control characters (except newlines/tabs) and trims text safely.
 */
export function sanitizeText(value: string, maxLength = 500): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Formats a 10-digit Indian mobile number as "+91 XXXXX XXXXX".
 */
function formatIndianPhoneDisplay(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "").slice(-10);
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return `+91 ${digits}`;
}

/**
 * Formats an ISO YYYY-MM-DD date as "25 Dec 2026" without timezone drift.
 */
function formatReadableDate(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const [, year, month, day] = match;
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthLabel = months[Number(month) - 1];
  if (!monthLabel) return isoDate;
  return `${Number(day)} ${monthLabel} ${year}`;
}

/**
 * Formats the inquiry into a clean, WhatsApp-native message with bold labels,
 * readable dates, spaced phone numbers, and empty optional lines omitted.
 */
export function buildWhatsAppMessage(data: InquiryPayload): string {
  const cleanName = sanitizeText(data.name, 100);
  const formattedPhone = formatIndianPhoneDisplay(data.phone);
  const cleanTypes = data.shootTypes.join(", ");
  const cleanMessage = data.message ? sanitizeText(data.message, 500) : "";

  const details: string[] = [
    `*Name:* ${cleanName}`,
    `*Phone:* ${formattedPhone}`,
    `*Shoot:* ${cleanTypes}`,
  ];

  const hasDate = Boolean(data.date && !data.dateNotFixed);
  const dateLabel = hasDate
    ? formatReadableDate(data.date as string)
    : data.dateNotFixed
      ? "Not fixed yet"
      : "";

  if (dateLabel && data.duration) {
    details.push(`*Date:* ${dateLabel} · ${data.duration}`);
  } else if (dateLabel) {
    details.push(`*Date:* ${dateLabel}`);
  } else if (data.duration) {
    details.push(`*Date:* Not fixed yet · ${data.duration}`);
  }

  if (data.deliverables && data.deliverables.length > 0) {
    details.push(`*Deliverables:* ${data.deliverables.join(", ")}`);
  }

  const sections: string[] = [
    `Hello *${site.name}*!\nI'd like to check availability for a shoot.`,
    details.join("\n"),
  ];

  if (cleanMessage) {
    sections.push(`*Notes:*\n${cleanMessage}`);
  }

  return sections.join("\n\n");
}

/**
 * Builds an encoded, allowlist-validated https://wa.me URL.
 */
export function buildWhatsAppUrl(data?: InquiryPayload): string {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!data) {
    const defaultMsg = `Hi ${site.name}! I'd like to enquire about a photography shoot.`;
    return `${base}?text=${encodeURIComponent(defaultMsg)}`;
  }
  const message = buildWhatsAppMessage(data);
  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Safely opens a verified WhatsApp URL in a new tab with noopener,noreferrer.
 */
export function openWhatsAppSafely(url: string): boolean {
  if (!url.startsWith(`https://wa.me/${site.whatsapp}`)) {
    return false;
  }
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
    return true;
  }
  return false;
}
