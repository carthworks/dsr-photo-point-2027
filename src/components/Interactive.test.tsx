import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Portfolio } from "@/components/Portfolio";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Navbar } from "@/components/Navbar";
import { LanguageProvider } from "@/components/LanguageContext";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";
import { Faq } from "@/components/Faq";

describe("Portfolio & Lightbox accessibility", () => {
  it("filters by category and navigates Lightbox with keyboard arrows and Escape", async () => {
    const user = userEvent.setup();
    render(<Portfolio />);

    const candidTab = screen.getByRole("tab", { name: "Candid" });
    await user.click(candidTab);
    expect(candidTab).toHaveAttribute("aria-selected", "true");

    // Wait for AnimatePresence exit of non-Candid items to finish
    await waitFor(() => {
      const buttons = screen.getAllByRole("button", { name: /in lightbox/i });
      expect(buttons.length).toBe(7);
    });

    const openButtons = screen.getAllByRole("button", {
      name: /in lightbox/i,
    });

    await user.click(openButtons[0]);
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("1 / 7")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "ArrowRight" });
    expect(screen.getByText("2 / 7")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "ArrowLeft" });
    expect(screen.getByText("1 / 7")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("filters Films tab and renders privacy-enhanced YouTube iframe in Lightbox", async () => {
    const user = userEvent.setup();
    render(<Portfolio />);

    const filmsTab = screen.getByRole("tab", { name: "Films" });
    await user.click(filmsTab);
    expect(filmsTab).toHaveAttribute("aria-selected", "true");

    await waitFor(() => {
      const playBtns = screen.getAllByRole("button", { name: /play .* in lightbox/i });
      expect(playBtns.length).toBeGreaterThanOrEqual(1);
    });

    const playBtn = screen.getAllByRole("button", { name: /play .* in lightbox/i })[0];
    await user.click(playBtn);

    const iframe = await screen.findByTitle(/engagement film/i);
    expect(iframe).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/5t5PsrCJ7vQ?autoplay=1&rel=0&modestbranding=1"
    );
  });

  it("shows 9 items initially on All tab and expands to all 29 on Show All click", async () => {
    const user = userEvent.setup();
    render(<Portfolio />);

    expect(
      screen.getAllByRole("button", { name: /in lightbox/i })
    ).toHaveLength(9);

    await user.click(screen.getByRole("button", { name: /show all work/i }));
    expect(
      screen.getAllByRole("button", { name: /in lightbox/i })
    ).toHaveLength(29);
  });
});

describe("BeforeAfter slider accessibility", () => {
  it("updates aria-valuenow via range input", () => {
    render(<BeforeAfter />);
    const slider = screen.getByRole("slider", {
      name: /before and after colour grading comparison/i,
    });
    expect(slider).toHaveAttribute("aria-valuenow", "50");

    fireEvent.change(slider, { target: { value: "75" } });
    expect(slider).toHaveAttribute("aria-valuenow", "75");
  });
});

describe("Navbar mobile drawer", () => {
  it("opens on hamburger click and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const openBtn = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    await user.click(openBtn);
    expect(
      screen.getByRole("dialog", { name: /mobile navigation/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /mobile navigation/i })
      ).not.toBeInTheDocument();
    });
  });

  it("unlocks scroll, closes drawer, and scrolls to target section when a mobile link is tapped", async () => {
    const user = userEvent.setup();
    const targetSection = document.createElement("section");
    targetSection.id = "portfolio";
    const scrollSpy = vi.fn();
    targetSection.scrollIntoView = scrollSpy;
    document.body.appendChild(targetSection);

    render(<Navbar />);

    await user.click(
      screen.getByRole("button", { name: /open navigation menu/i })
    );
    expect(document.body.style.overflow).toBe("hidden");

    const dialog = screen.getByRole("dialog", { name: /mobile navigation/i });
    const portfolioLink = dialog.querySelector('a[href="#portfolio"]');
    expect(portfolioLink).not.toBeNull();

    await user.click(portfolioLink as HTMLElement);

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /mobile navigation/i })
      ).not.toBeInTheDocument();
    });
    expect(document.body.style.overflow).toBe("");
    await waitFor(() => {
      expect(scrollSpy).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "start",
      });
    });

    targetSection.remove();
  });

  it("toggles between English and Tamil via the EN/தமிழ் button", async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Navbar />
      </LanguageProvider>
    );

    const toggleBtn = screen.getByRole("button", {
      name: /switch language to tamil/i,
    });
    expect(screen.getByText("Portfolio")).toBeInTheDocument();

    await user.click(toggleBtn);
    expect(screen.getByText("படைப்புகள்")).toBeInTheDocument();

    const backToEn = screen.getByRole("button", {
      name: /switch language to english/i,
    });
    await user.click(backToEn);
    expect(screen.getByText("Portfolio")).toBeInTheDocument();
  });
});

describe("ScrollProgressRail", () => {
  it("renders a jump link for every major page section with active state", () => {
    render(
      <LanguageProvider>
        <ScrollProgressRail />
      </LanguageProvider>
    );

    const nav = screen.getByRole("navigation", {
      name: /page section progress/i,
    });
    expect(nav).toBeInTheDocument();

    const homeLink = screen.getByRole("link", { name: /jump to home/i });
    expect(homeLink).toHaveAttribute("aria-current", "location");
    expect(
      screen.getByRole("link", { name: /jump to portfolio/i })
    ).toHaveAttribute("href", "#portfolio");
    expect(
      screen.getByRole("link", { name: /jump to contact/i })
    ).toHaveAttribute("href", "#booking");
  });
});

describe("FAQ accordion & Portfolio shortlist", () => {
  it("toggles FAQ items cleanly", async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Faq />
      </LanguageProvider>
    );

    const secondQuestion = screen.getByRole("button", {
      name: /visit the saibaba colony studio/i,
    });
    expect(secondQuestion).toHaveAttribute("aria-expanded", "false");

    await user.click(secondQuestion);
    expect(secondQuestion).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/appointments are recommended/i)).toBeInTheDocument();
  });

  it("shortlists a portfolio item via heart button and shows shortlist banner", async () => {
    const user = userEvent.setup();
    render(<Portfolio />);

    const saveBtn = screen.getByRole("button", {
      name: /save the ceremonial walk as style reference/i,
    });
    await user.click(saveBtn);

    expect(
      screen.getByText(/style reference saved — attached to your whatsapp enquiry/i)
    ).toBeInTheDocument();
  });
});
