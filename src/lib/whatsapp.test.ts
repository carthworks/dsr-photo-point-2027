import { describe, expect, it, vi } from "vitest";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatCurrentDateTimeIST,
  formatLocationLabel,
  openWhatsAppSafely,
  sanitizeText,
} from "@/lib/whatsapp";

describe("WhatsApp message builder & security", () => {
  it("formats required fields and omits empty optional lines", () => {
    const msg = buildWhatsAppMessage({
      name: "Ananya",
      phone: "9843619091",
      shootTypes: ["Wedding", "Pre-Wedding"],
    });

    expect(msg).toBe(
      [
        "Hello *DSR Photo Point*!\nI'd like to check availability for a shoot.",
        [
          "*Name:* Ananya",
          "*Phone:* +91 98436 19091",
          "*Shoot:* Wedding, Pre-Wedding",
        ].join("\n"),
      ].join("\n\n")
    );
    expect(msg).not.toContain("*Deliverables:*");
    expect(msg).not.toContain("*Notes:*");
    expect(msg).not.toContain("*Date:*");
  });

  it("includes readable date, duration, deliverables, and notes when provided", () => {
    const msg = buildWhatsAppMessage({
      name: "Karthik & Priya",
      phone: "9345143445",
      shootTypes: ["Wedding", "Candid"],
      date: "2027-02-14",
      duration: "Multi-day",
      deliverables: ["Printed luxury album", "Cinematic reel"],
      message: "Morning muhurtham & evening reception",
    });

    expect(msg).toContain("*Phone:* +91 93451 43445");
    expect(msg).toContain("*Date:* 14 Feb 2027 · Multi-day");
    expect(msg).toContain("*Deliverables:* Printed luxury album, Cinematic reel");
    expect(msg).toContain("*Notes:*\nMorning muhurtham & evening reception");
  });

  it("includes shortlisted style references when provided (capped at 5)", () => {
    const msg = buildWhatsAppMessage({
      name: "Karthik",
      phone: "9843619091",
      shootTypes: ["Wedding"],
      styleReferences: [
        "The Ceremonial Walk",
        "Playful Wedding Candid",
        "Adiyogi at Twilight — Coimbatore",
        "Avenue Walk",
        "Heirloom Details",
        "Extra Sixth Item",
      ],
    });

    expect(msg).toContain(
      "*Style references:* The Ceremonial Walk, Playful Wedding Candid, Adiyogi at Twilight — Coimbatore, Avenue Walk, Heirloom Details"
    );
    expect(msg).not.toContain("Extra Sixth Item");
  });

  it("properly URL-encodes Tamil characters and ampersands (&)", () => {
    const url = buildWhatsAppUrl({
      name: "கார்த்திக் & பிரியா",
      phone: "9843619091",
      shootTypes: ["Wedding"],
      dateNotFixed: true,
      message: "கோயம்புத்தூர் திருமணம் & வரவேற்பு",
    });

    expect(url.startsWith("https://wa.me/919345143445?text=")).toBe(true);
    const queryPart = url.split("?text=")[1];
    // Raw '&' must never leak unencoded into query parameters
    expect(queryPart).not.toContain("&");
    const decoded = decodeURIComponent(queryPart);
    expect(decoded).toContain("கார்த்திக் & பிரியா");
    expect(decoded).toContain("*Date:* Not fixed yet");
    expect(decoded).toContain("கோயம்புத்தூர் திருமணம் & வரவேற்பு");
  });

  it("strips dangerous ASCII control characters", () => {
    expect(sanitizeText("Hello\u0000\u0007 World\u001F")).toBe("Hello World");
  });

  it("blocks non-allowlisted URLs in openWhatsAppSafely", () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    expect(openWhatsAppSafely("javascript:alert(1)")).toBe(false);
    expect(openWhatsAppSafely("https://evil.example/?text=hi")).toBe(false);
    expect(openSpy).not.toHaveBeenCalled();

    const validUrl = buildWhatsAppUrl();
    expect(openWhatsAppSafely(validUrl)).toBe(true);
    expect(openSpy).toHaveBeenCalledWith(
      validUrl,
      "_blank",
      "noopener,noreferrer"
    );
    openSpy.mockRestore();
  });

  it("formats IST timestamp and location labels cleanly", () => {
    const ist = formatCurrentDateTimeIST(new Date("2026-12-09T18:50:00Z"));
    expect(ist).toContain("Dec 2026");
    expect(ist).toContain("IST");

    expect(formatLocationLabel("Coimbatore", "TN", "IN")).toBe(
      "Coimbatore, TN, IN"
    );
    expect(formatLocationLabel("Coimbatore", undefined, "IN")).toBe(
      "Coimbatore, IN"
    );
  });

  it("appends Enquiry Info block when meta is provided and encodes it in wa.me URL", () => {
    const payload = {
      name: "Ananya",
      phone: "9843619091",
      shootTypes: ["Wedding" as const],
      meta: {
        submittedAt: "10 Dec 2026, 12:20 AM IST",
        location: "Coimbatore, TN, IN",
        ip: "49.205.12.34",
        language: "English",
        device: "Mobile",
        timezone: "Asia/Kolkata",
        source: "https://dsr-liart.vercel.app/?utm_source=ig",
        referrer: "instagram.com",
      },
    };

    const msg = buildWhatsAppMessage(payload);
    expect(msg).toContain("*Enquiry Info:*");
    expect(msg).toContain("• Sent: 10 Dec 2026, 12:20 AM IST");
    expect(msg).toContain("• Location: Coimbatore, TN, IN");
    expect(msg).toContain("• IP: 49.205.12.34");
    expect(msg).toContain("• Language: English · Device: Mobile");
    expect(msg).toContain("• Timezone: Asia/Kolkata");
    expect(msg).toContain("• Source: https://dsr-liart.vercel.app/?utm_source=ig");
    expect(msg).toContain("• Referrer: instagram.com");

    const url = buildWhatsAppUrl(payload);
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain("• Location: Coimbatore, TN, IN");
    expect(decoded).toContain("• IP: 49.205.12.34");
  });

  it("formats non-India country codes cleanly in WhatsApp message", () => {
    const msg = buildWhatsAppMessage({
      name: "Meera",
      countryCode: "+971",
      phone: "50 123 4567",
      shootTypes: ["Pre-Wedding"],
    });

    expect(msg).toContain("*Phone:* +971 501234567");
  });
});
