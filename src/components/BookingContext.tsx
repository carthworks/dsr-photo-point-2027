"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import type { ShootType } from "@/lib/whatsapp";
import type { PortfolioCategory } from "@/content/portfolio";

interface BookingContextValue {
  selectedTypes: ShootType[];
  setSelectedTypes: React.Dispatch<React.SetStateAction<ShootType[]>>;
  toggleShootType: (type: ShootType) => void;
  selectShootTypesAndScroll: (types: ShootType[]) => void;
  activePortfolioCategory: PortfolioCategory;
  setActivePortfolioCategory: React.Dispatch<
    React.SetStateAction<PortfolioCategory>
  >;
  selectPortfolioCategoryAndScroll: (category: PortfolioCategory) => void;
  savedReferences: string[];
  toggleSavedReference: (title: string) => boolean;
  clearSavedReferences: () => void;
}

const MAX_SAVED_REFERENCES = 5;

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [selectedTypes, setSelectedTypes] = useState<ShootType[]>([]);
  const [activePortfolioCategory, setActivePortfolioCategory] =
    useState<PortfolioCategory>("All");
  const [savedReferences, setSavedReferences] = useState<string[]>([]);

  const toggleSavedReference = useCallback((title: string): boolean => {
    let added = false;
    setSavedReferences((prev) => {
      if (prev.includes(title)) {
        added = false;
        return prev.filter((item) => item !== title);
      }
      if (prev.length >= MAX_SAVED_REFERENCES) {
        added = false;
        return prev;
      }
      added = true;
      return [...prev, title];
    });
    return added;
  }, []);

  const clearSavedReferences = useCallback(() => {
    setSavedReferences([]);
  }, []);

  const toggleShootType = useCallback((type: ShootType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  }, []);

  const selectShootTypesAndScroll = useCallback((types: ShootType[]) => {
    setSelectedTypes(types);
    if (typeof document !== "undefined") {
      const bookingEl = document.getElementById("booking");
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      // Move focus gently to the name input after scrolling for keyboard users
      const nameInput = document.getElementById("booking-name");
      if (nameInput instanceof HTMLElement) {
        window.setTimeout(() => {
          nameInput.focus({ preventScroll: true });
        }, 450);
      }
    }
  }, []);

  const selectPortfolioCategoryAndScroll = useCallback(
    (category: PortfolioCategory) => {
      setActivePortfolioCategory(category);
      if (typeof document !== "undefined") {
        const portfolioEl = document.getElementById("portfolio");
        if (portfolioEl) {
          portfolioEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    []
  );

  return (
    <BookingContext.Provider
      value={{
        selectedTypes,
        setSelectedTypes,
        toggleShootType,
        selectShootTypesAndScroll,
        activePortfolioCategory,
        setActivePortfolioCategory,
        selectPortfolioCategoryAndScroll,
        savedReferences,
        toggleSavedReference,
        clearSavedReferences,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}

/**
 * Optional hook for components that may render standalone in unit tests without BookingProvider.
 */
export function useOptionalBooking(): BookingContextValue | null {
  return useContext(BookingContext);
}
