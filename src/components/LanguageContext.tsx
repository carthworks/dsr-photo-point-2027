"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { copy, type Locale } from "@/content/i18n";
import { trackEvent } from "@/lib/analytics";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (typeof copy)[Locale];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    trackEvent("language_toggle", { locale: next });
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === "en" ? "ta" : "en";
      trackEvent("language_toggle", { locale: next });
      return next;
    });
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t: copy[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Safe hook that falls back to English if rendered standalone in unit tests.
 */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      locale: "en",
      setLocale: () => {},
      toggleLocale: () => {},
      t: copy.en,
    };
  }
  return ctx;
}
