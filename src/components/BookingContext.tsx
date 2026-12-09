"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import type { ShootType } from "@/lib/whatsapp";

interface BookingContextValue {
  selectedTypes: ShootType[];
  setSelectedTypes: React.Dispatch<React.SetStateAction<ShootType[]>>;
  toggleShootType: (type: ShootType) => void;
  selectShootTypesAndScroll: (types: ShootType[]) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [selectedTypes, setSelectedTypes] = useState<ShootType[]>([]);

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

  return (
    <BookingContext.Provider
      value={{
        selectedTypes,
        setSelectedTypes,
        toggleShootType,
        selectShootTypesAndScroll,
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
