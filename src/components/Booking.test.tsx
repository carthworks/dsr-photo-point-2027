import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BookingProvider } from "@/components/BookingContext";
import { ToastProvider } from "@/components/ToastContext";
import { Services } from "@/components/Services";
import { Booking } from "@/components/Booking";

function renderBookingFlow() {
  return render(
    <ToastProvider>
      <BookingProvider>
        <Services />
        <Booking />
      </BookingProvider>
    </ToastProvider>
  );
}

describe("Services -> Booking integration & form UX", () => {
  it("pre-selects matching shoot types when clicking Get Quote on a service card", async () => {
    const user = userEvent.setup();
    renderBookingFlow();

    const quoteButtons = screen.getAllByRole("button", { name: /get quote/i });
    // First service card is Wedding & Pre-Wedding
    await user.click(quoteButtons[0]);

    const weddingPill = screen.getByRole("button", { name: "Wedding" });
    const preWeddingPill = screen.getByRole("button", { name: "Pre-Wedding" });

    expect(weddingPill).toHaveAttribute("aria-pressed", "true");
    expect(preWeddingPill).toHaveAttribute("aria-pressed", "true");
  });

  it("shows validation errors on blur/submit and opens safe WhatsApp URL when valid", async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    renderBookingFlow();

    const waBtn = screen.getByRole("button", { name: /send via whatsapp/i });
    await user.click(waBtn);

    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(
      screen.getByText(/enter a valid 10-digit indian mobile number/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/please select at least one shoot type/i)
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/your name/i), "Arjun & Meera");
    await user.type(screen.getByLabelText(/mobile number/i), "9843619091");
    await user.click(screen.getByRole("button", { name: "Candid" }));
    await user.click(waBtn);

    expect(openSpy).toHaveBeenCalledTimes(1);
    const [calledUrl, target, features] = openSpy.mock.calls[0];
    expect(String(calledUrl)).toContain("https://wa.me/919345143445?text=");
    expect(decodeURIComponent(String(calledUrl))).toContain("Arjun & Meera");
    expect(target).toBe("_blank");
    expect(features).toBe("noopener,noreferrer");

    // Form & preview reset cleanly after Send via WhatsApp
    expect(screen.getByLabelText(/your name/i)).toHaveValue("");
    expect(screen.getByLabelText(/mobile number/i)).toHaveValue("");
    expect(screen.getByText(/\*Name:\* Your Name/i)).toBeInTheDocument();
    openSpy.mockRestore();
  });

  it("shows honest v1 confirmation message on secondary Send Inquiry submit", async () => {
    const user = userEvent.setup();
    renderBookingFlow();

    await user.type(screen.getByLabelText(/your name/i), "Divya");
    await user.type(screen.getByLabelText(/mobile number/i), "9345143445");
    await user.click(screen.getByRole("button", { name: "Wedding" }));
    await user.click(screen.getByRole("button", { name: /send inquiry/i }));

    expect(await screen.findByText(/thanks, divya!/i)).toBeInTheDocument();
    expect(
      screen.getByText(/for the fastest reply, please also send this on whatsapp/i)
    ).toBeInTheDocument();
  });

  it("displays live WhatsApp message preview and supports one-tap Copy Message", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    renderBookingFlow();

    await user.type(screen.getByLabelText(/your name/i), "Karthikeyan");
    expect(screen.getByText(/whatsapp message preview/i)).toBeInTheDocument();
    expect(screen.getByText(/\*Name:\* Karthikeyan/i)).toBeInTheDocument();

    const copyBtn = screen.getByRole("button", { name: /copy message/i });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain("*Name:* Karthikeyan");
    expect(await screen.findByText(/copied!/i)).toBeInTheDocument();
    expect(
      await screen.findByText(/whatsapp message copied to clipboard/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /privacy policy/i })
    ).toHaveAttribute("href", "/privacy");
    expect(
      screen.getByRole("link", { name: /terms & booking guidelines/i })
    ).toHaveAttribute("href", "/terms");
  });

  it("renders at most 5 visible form fields by default and reveals optional details on click", async () => {
    const user = userEvent.setup();
    const { container } = renderBookingFlow();

    const form = container.querySelector("form");
    expect(form).not.toBeNull();
    const visibleControls = Array.from(
      form!.querySelectorAll("input, select, textarea")
    ).filter((el) => !el.closest("[hidden]"));

    expect(visibleControls.length).toBeLessThanOrEqual(5);
    expect(screen.queryByLabelText(/duration/i)).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /add optional shoot details/i })
    );
    expect(screen.getByLabelText(/duration/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Printed luxury album" })
    ).toBeInTheDocument();
  });

  it("includes date/time, IP, city, language, device, and referrer in Send via WhatsApp message", async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);

    render(
      <ToastProvider>
        <BookingProvider>
          <Booking
            clientContext={{
              ip: "49.205.12.34",
              city: "Coimbatore",
              region: "TN",
              country: "IN",
              referrer: "instagram.com",
            }}
          />
        </BookingProvider>
      </ToastProvider>
    );

    await user.type(screen.getByLabelText(/your name/i), "Vikram");
    await user.type(screen.getByLabelText(/mobile number/i), "9843619091");
    await user.click(screen.getByRole("button", { name: "Candid" }));
    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    expect(openSpy).toHaveBeenCalledTimes(1);
    const calledUrl = String(openSpy.mock.calls[0][0]);
    const decoded = decodeURIComponent(calledUrl.split("?text=")[1]);

    expect(decoded).toContain("*Enquiry Info:*");
    expect(decoded).toContain("• Sent:");
    expect(decoded).toContain("IST");
    expect(decoded).toContain("• Location: Coimbatore, TN, IN");
    expect(decoded).toContain("• IP: 49.205.12.34");
    expect(decoded).toContain("• Language: English");
    expect(decoded).toContain("• Referrer: instagram.com");

    openSpy.mockRestore();
  });

  it("supports selecting country code from dropdown and editing it directly", async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    renderBookingFlow();

    const codeInput = screen.getByLabelText("Country code");
    expect(codeInput).toHaveValue("+91");

    // Pick UAE (+971) from dropdown
    await user.click(
      screen.getByRole("button", { name: /choose country code/i })
    );
    await user.click(screen.getByRole("option", { name: /uae \(\+971\)/i }));
    expect(codeInput).toHaveValue("+971");

    // Edit directly to UK (+44)
    await user.clear(codeInput);
    await user.type(codeInput, "44");
    expect(codeInput).toHaveValue("+44");

    await user.type(screen.getByLabelText(/your name/i), "Nikhil");
    await user.type(screen.getByLabelText(/mobile number/i), "7911123456");
    await user.click(screen.getByRole("button", { name: "Candid" }));
    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    expect(openSpy).toHaveBeenCalledTimes(1);
    const decoded = decodeURIComponent(
      String(openSpy.mock.calls[0][0]).split("?text=")[1]
    );
    expect(decoded).toContain("*Phone:* +44 7911123456");
    openSpy.mockRestore();
  });
});
