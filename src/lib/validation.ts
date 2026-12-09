import type { InquiryPayload } from "@/lib/whatsapp";
import { normalizeCountryCode, sanitizeText } from "@/lib/whatsapp";

export interface InquiryErrors {
  name?: string;
  phone?: string;
  shootTypes?: string;
  date?: string;
  message?: string;
}

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const INTL_MOBILE_REGEX = /^\d{6,15}$/;
const COUNTRY_CODE_REGEX = /^\+\d{1,4}$/;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits.slice(0, 10);
}

export function normalizePhoneForCountry(
  raw: string,
  countryCode = "+91"
): string {
  const code = normalizeCountryCode(countryCode);
  if (code === "+91") {
    return normalizeIndianPhone(raw);
  }
  return raw.replace(/\D/g, "").slice(0, 15);
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validateField(
  field: keyof InquiryErrors,
  data: InquiryPayload
): string | undefined {
  switch (field) {
    case "name": {
      const clean = sanitizeText(data.name, 100);
      if (clean.length < 2) {
        return "Please enter your name (at least 2 characters).";
      }
      return undefined;
    }
    case "phone": {
      if (
        data.countryCode !== undefined &&
        !COUNTRY_CODE_REGEX.test(data.countryCode.trim())
      ) {
        return "Enter a valid country code (e.g. +91 or +1).";
      }
      const code = normalizeCountryCode(data.countryCode);
      if (code === "+91") {
        const normalized = normalizeIndianPhone(data.phone);
        if (!INDIAN_MOBILE_REGEX.test(normalized)) {
          return "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
        }
        return undefined;
      }
      const digits = normalizePhoneForCountry(data.phone, code);
      if (!INTL_MOBILE_REGEX.test(digits)) {
        return "Enter a valid mobile number (6–15 digits).";
      }
      return undefined;
    }
    case "shootTypes": {
      if (!data.shootTypes || data.shootTypes.length === 0) {
        return "Please select at least one shoot type.";
      }
      return undefined;
    }
    case "date": {
      if (!data.dateNotFixed && data.date) {
        const today = getTodayIsoDate();
        if (data.date < today) {
          return "Please pick today or a future date.";
        }
      }
      return undefined;
    }
    case "message": {
      if (data.message && data.message.length > 500) {
        return "Message must be 500 characters or fewer.";
      }
      return undefined;
    }
    default:
      return undefined;
  }
}

export function validateInquiry(data: InquiryPayload): InquiryErrors {
  const errors: InquiryErrors = {};
  const fields: (keyof InquiryErrors)[] = [
    "name",
    "phone",
    "shootTypes",
    "date",
    "message",
  ];
  for (const f of fields) {
    const err = validateField(f, data);
    if (err) errors[f] = err;
  }
  return errors;
}

export function hasErrors(errors: InquiryErrors): boolean {
  return Object.values(errors).some(Boolean);
}
