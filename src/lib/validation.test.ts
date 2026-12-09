import { describe, expect, it } from "vitest";
import {
  hasErrors,
  normalizeIndianPhone,
  validateInquiry,
} from "@/lib/validation";
import { safeJsonLd } from "@/lib/security";

describe("Inquiry validation", () => {
  it("normalizes +91 and leading-0 phone inputs", () => {
    expect(normalizeIndianPhone("+91 93451 43445")).toBe("9345143445");
    expect(normalizeIndianPhone("09843619091")).toBe("9843619091");
  });

  it("rejects invalid Indian mobile numbers and missing required fields", () => {
    const errors = validateInquiry({
      name: "A",
      phone: "1234567890",
      shootTypes: [],
    });

    expect(hasErrors(errors)).toBe(true);
    expect(errors.name).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.shootTypes).toBeDefined();
  });

  it("accepts valid inquiry data", () => {
    const errors = validateInquiry({
      name: "Priya Raman",
      phone: "9843619091",
      shootTypes: ["Candid"],
      dateNotFixed: true,
      message: "Looking for evening reception coverage.",
    });

    expect(hasErrors(errors)).toBe(false);
  });

  it("rejects past event dates unless dateNotFixed is checked", () => {
    const pastErrors = validateInquiry({
      name: "Priya",
      phone: "9843619091",
      shootTypes: ["Wedding"],
      date: "2020-01-01",
      dateNotFixed: false,
    });
    expect(pastErrors.date).toBeDefined();

    const flexibleErrors = validateInquiry({
      name: "Priya",
      phone: "9843619091",
      shootTypes: ["Wedding"],
      date: "2020-01-01",
      dateNotFixed: true,
    });
    expect(flexibleErrors.date).toBeUndefined();
  });

  it("validates international phone numbers when country code is not +91", () => {
    const validIntl = validateInquiry({
      name: "Arjun",
      countryCode: "+971",
      phone: "501234567",
      shootTypes: ["Wedding"],
    });
    expect(hasErrors(validIntl)).toBe(false);

    const shortIntl = validateInquiry({
      name: "Arjun",
      countryCode: "+1",
      phone: "12345",
      shootTypes: ["Wedding"],
    });
    expect(shortIntl.phone).toBeDefined();

    const invalidCode = validateInquiry({
      name: "Arjun",
      countryCode: "+",
      phone: "501234567",
      shootTypes: ["Wedding"],
    });
    expect(invalidCode.phone).toBeDefined();
  });
});

describe("Security utilities", () => {
  it("escapes closing script tags in JSON-LD to prevent XSS", () => {
    const output = safeJsonLd({
      name: '</script><script>alert("xss")</script>',
    });
    expect(output).not.toContain("</script>");
    expect(output).toContain("\\u003c/script\\u003e");
  });
});
