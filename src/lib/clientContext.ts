import { sanitizeText } from "@/lib/whatsapp";

export interface ServerClientContext {
  ip?: string;
  city?: string;
  region?: string;
  country?: string;
  referrer?: string;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function extractIp(headerList: Pick<Headers, "get">): string | undefined {
  const raw =
    headerList.get("x-forwarded-for")?.split(",")[0] ??
    headerList.get("x-real-ip") ??
    headerList.get("cf-connecting-ip") ??
    "";

  const cleaned = sanitizeText(raw.replace(/^::ffff:/i, ""), 45);
  if (!cleaned) return undefined;
  if (cleaned === "127.0.0.1" || cleaned === "::1") {
    return "Localhost";
  }
  return cleaned;
}

function extractHeaderField(
  headerList: Pick<Headers, "get">,
  names: string[]
): string | undefined {
  for (const name of names) {
    const raw = headerList.get(name);
    if (!raw) continue;
    const decoded = sanitizeText(safeDecode(raw), 64);
    if (decoded && decoded.toLowerCase() !== "unknown") {
      return decoded;
    }
  }
  return undefined;
}

function extractReferrer(headerList: Pick<Headers, "get">): string | undefined {
  const raw = headerList.get("referer");
  if (!raw) return undefined;

  try {
    const parsed = new URL(raw);
    const hostname = sanitizeText(parsed.hostname.toLowerCase(), 100);
    if (!hostname) return undefined;

    const currentHost = headerList.get("host")?.split(":")[0]?.toLowerCase();
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      (currentHost && hostname === currentHost)
    ) {
      return undefined;
    }
    return hostname;
  } catch {
    return undefined;
  }
}

export function extractClientContext(
  headerList: Pick<Headers, "get">
): ServerClientContext {
  return {
    ip: extractIp(headerList),
    city: extractHeaderField(headerList, ["x-vercel-ip-city", "cf-ipcity"]),
    region: extractHeaderField(headerList, ["x-vercel-ip-country-region"]),
    country: extractHeaderField(headerList, [
      "x-vercel-ip-country",
      "cf-ipcountry",
    ]),
    referrer: extractReferrer(headerList),
  };
}
