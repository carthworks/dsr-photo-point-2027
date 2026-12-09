import { describe, expect, it } from "vitest";
import { getStudioStatus } from "@/lib/studioHours";

describe("IST studio hours status", () => {
  it("reports Open now during Mon–Sat 9:00 AM–9:00 PM IST", () => {
    // Wednesday 2026-12-09 14:30 IST (09:00 UTC)
    const status = getStudioStatus(new Date("2026-12-09T09:00:00Z"));
    expect(status.isOpen).toBe(true);
    expect(status.labelEn).toBe("Open now");
    expect(status.labelTa).toBe("இப்போது திறந்துள்ளது");
  });

  it("reports Closed on Sunday", () => {
    // Sunday 2026-12-13 12:00 IST (06:30 UTC)
    const status = getStudioStatus(new Date("2026-12-13T06:30:00Z"));
    expect(status.isOpen).toBe(false);
    expect(status.labelEn).toContain("Sunday");
  });

  it("reports Opens Monday 9:00 AM on Saturday night after 9 PM IST", () => {
    // Saturday 2026-12-12 22:00 IST (16:30 UTC)
    const status = getStudioStatus(new Date("2026-12-12T16:30:00Z"));
    expect(status.isOpen).toBe(false);
    expect(status.labelEn).toContain("Monday");
  });

  it("reports Opens today at 9:00 AM on weekday mornings before 9 AM IST", () => {
    // Wednesday 2026-12-09 07:30 IST (02:00 UTC)
    const status = getStudioStatus(new Date("2026-12-09T02:00:00Z"));
    expect(status.isOpen).toBe(false);
    expect(status.labelEn).toContain("Opens today at 9:00 AM");
  });
});
