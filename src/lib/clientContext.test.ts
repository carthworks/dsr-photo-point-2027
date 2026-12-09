import { describe, expect, it } from "vitest";
import { extractClientContext } from "@/lib/clientContext";

function mockHeaders(entries: Record<string, string>) {
  const map = new Map(
    Object.entries(entries).map(([k, v]) => [k.toLowerCase(), v])
  );
  return {
    get: (name: string) => map.get(name.toLowerCase()) ?? null,
  };
}

describe("extractClientContext", () => {
  it("extracts IP, decoded city/region/country, and external referrer from Vercel headers", () => {
    const ctx = extractClientContext(
      mockHeaders({
        "x-forwarded-for": "49.205.12.34, 10.0.0.1",
        "x-vercel-ip-city": "New%20Delhi",
        "x-vercel-ip-country-region": "DL",
        "x-vercel-ip-country": "IN",
        host: "dsr-liart.vercel.app",
        referer: "https://www.instagram.com/dsr.photopoint/",
      })
    );

    expect(ctx).toEqual({
      ip: "49.205.12.34",
      city: "New Delhi",
      region: "DL",
      country: "IN",
      referrer: "www.instagram.com",
    });
  });

  it("normalizes loopback IPs to Localhost and omits same-host or localhost referrers", () => {
    const ctx1 = extractClientContext(
      mockHeaders({
        "x-forwarded-for": "::ffff:127.0.0.1",
        host: "localhost:3000",
        referer: "http://localhost:3000/#portfolio",
      })
    );
    expect(ctx1.ip).toBe("Localhost");
    expect(ctx1.referrer).toBeUndefined();

    const ctx2 = extractClientContext(
      mockHeaders({
        "x-real-ip": "::1",
        host: "dsr-liart.vercel.app",
        referer: "https://dsr-liart.vercel.app/#services",
      })
    );
    expect(ctx2.ip).toBe("Localhost");
    expect(ctx2.referrer).toBeUndefined();
  });

  it("returns undefined fields cleanly when headers are absent", () => {
    const ctx = extractClientContext(mockHeaders({}));
    expect(ctx).toEqual({
      ip: undefined,
      city: undefined,
      region: undefined,
      country: undefined,
      referrer: undefined,
    });
  });
});
