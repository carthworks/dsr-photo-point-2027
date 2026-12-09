import { describe, expect, it, vi } from "vitest";
import { trackEvent } from "@/lib/analytics";

describe("Analytics event tracker", () => {
  it("forwards events to Vercel Analytics (va) and GA4 (gtag) when present", () => {
    const vaSpy = vi.fn();
    const gtagSpy = vi.fn();
    window.va = vaSpy;
    window.gtag = gtagSpy;

    trackEvent("whatsapp_click", { location: "booking_form" });

    expect(vaSpy).toHaveBeenCalledWith("event", {
      name: "whatsapp_click",
      data: { location: "booking_form" },
    });
    expect(gtagSpy).toHaveBeenCalledWith("event", "whatsapp_click", {
      location: "booking_form",
    });

    delete window.va;
    delete window.gtag;
  });

  it("does not throw when analytics providers are absent", () => {
    delete window.va;
    delete window.gtag;
    expect(() => trackEvent("phone_click", { location: "navbar" })).not.toThrow();
  });
});
