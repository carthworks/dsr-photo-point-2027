"use client";

import React, { useEffect, useRef, useState } from "react";
import { Home, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { site, phoneToTelHref } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/components/LanguageContext";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import logoDark from "../../public/images/logo-dark.webp";
import logoLight from "../../public/images/logo-light.webp";

const NAV_LINKS = [
  { href: "#portfolio", id: "portfolio", key: "portfolio" },
  { href: "#services", id: "services", key: "services" },
  { href: "#about", id: "about", key: "about" },
  { href: "#reviews", id: "reviews", key: "reviews" },
  { href: "#booking", id: "booking", key: "contact" },
] as const;

export function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Body scroll lock, Escape close, and focus trap for mobile drawer
  useEffect(() => {
    if (!drawerOpen) return;

    const triggerEl = menuButtonRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
        'button, a[href], [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setDrawerOpen(false);
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'button, a[href], [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute("disabled"));

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      triggerEl?.focus();
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-espresso/10 bg-ivory/85 text-espresso shadow-xs backdrop-blur-md"
            : "surface-midnight border-b border-transparent bg-transparent text-pearl"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
          <a
            href="#top"
            aria-label={`${site.name} — Back to top`}
            className="flex items-center rounded-md py-1"
          >
            <OptimizedImage
              src={scrolled ? logoLight : logoDark}
              alt={site.name}
              loading="eager"
              className="h-10 w-auto object-contain md:h-12"
              sizes="(max-width: 768px) 120px, 145px"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            <a
              href="#top"
              aria-label={locale === "ta" ? "முகப்பு" : "Home"}
              aria-current={!scrolled ? "location" : undefined}
              className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                scrolled
                  ? "text-espresso/80 hover:bg-brand/10 hover:text-royal"
                  : "text-cyan hover:bg-white/10 hover:text-white"
              }`}
            >
              <Home
                className="h-4.5 w-4.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              const label = t.nav[link.key];
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative py-2 text-sm font-medium tracking-wide transition-colors ${
                    scrolled
                      ? isActive
                        ? "text-royal"
                        : "text-espresso/80 hover:text-royal"
                      : isActive
                        ? "text-cyan"
                        : "text-pearl/85 hover:text-white"
                  }`}
                >
                  <span
                    data-label={label}
                    className={`relative inline-block h-[1.4em] overflow-hidden align-middle after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:block after:content-[attr(data-label)] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:after:hidden group-hover:after:-translate-y-full ${
                      scrolled ? "after:text-brand" : "after:text-cyan"
                    }`}
                  >
                    <span className="block origin-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:-translate-y-full group-hover:-rotate-6 group-hover:opacity-0">
                      {label}
                    </span>
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                        scrolled ? "bg-brand" : "bg-cyan"
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={
                locale === "en" ? "Switch language to Tamil" : "Switch language to English"
              }
              className={`inline-flex min-h-11 items-center justify-center rounded-full border px-3 text-xs font-semibold tracking-wide transition-colors ${
                scrolled
                  ? "border-espresso/15 text-espresso hover:border-brand hover:text-royal"
                  : "border-white/25 bg-midnight/30 text-pearl hover:border-cyan hover:text-cyan"
              }`}
            >
              {locale === "en" ? "தமிழ்" : "EN"}
            </button>

            <a
              href={phoneToTelHref(site.phones[0])}
              onClick={() => trackEvent("phone_click", { location: "navbar" })}
              aria-label={`Call ${site.name}`}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                scrolled
                  ? "border-espresso/15 text-espresso hover:border-brand hover:text-brand"
                  : "border-white/25 bg-midnight/30 text-pearl hover:border-cyan hover:text-cyan"
              }`}
            >
              <Phone className="h-4.5 w-4.5" aria-hidden="true" />
            </a>

            <a
              href="#booking"
              className="btn-brand hidden min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold tracking-wide sm:inline-flex"
            >
              {t.nav.bookShoot}
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
                scrolled
                  ? "border-espresso/15 text-espresso hover:border-brand hover:text-brand"
                  : "border-white/25 bg-midnight/30 text-pearl hover:border-cyan hover:text-cyan"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="surface-midnight fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-midnight px-6 py-6 text-pearl"
          >
            <div className="flex items-center justify-between border-b border-navy pb-5">
              <OptimizedImage
                src={logoDark}
                alt={site.name}
                className="h-10 w-auto object-contain"
                sizes="120px"
              />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy text-pearl transition-colors hover:border-cyan hover:text-cyan"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation links"
              className="my-8 flex flex-col gap-3"
            >
              <a
                href="#top"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-3 py-2 font-serif text-3xl font-medium tracking-tight text-pearl transition-colors hover:text-cyan"
              >
                <Home className="h-6 w-6 text-sky" aria-hidden="true" />
                <span>{locale === "ta" ? "முகப்பு" : "Home"}</span>
              </a>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="font-serif text-3xl font-medium tracking-tight text-pearl transition-colors hover:text-cyan py-2"
                >
                  {t.nav[link.key]}
                </a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-navy pt-6">
              <div className="flex flex-col gap-2">
                {site.phones.map((phone) => (
                  <a
                    key={phone}
                    href={phoneToTelHref(phone)}
                    onClick={() =>
                      trackEvent("phone_click", { location: "mobile_drawer" })
                    }
                    className="inline-flex min-h-11 items-center gap-3 text-base font-medium text-pearl/90 hover:text-cyan"
                  >
                    <Phone className="h-4 w-4 text-sky" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent("whatsapp_click", { location: "mobile_drawer" });
                    setDrawerOpen(false);
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-5 text-sm font-semibold text-ink transition-opacity hover:opacity-95"
                >
                  <WhatsAppIcon size={18} />
                  <span>{t.nav.whatsappBtn}</span>
                </a>
                <a
                  href="#booking"
                  onClick={() => setDrawerOpen(false)}
                  className="btn-brand inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
                >
                  {t.nav.bookShoot}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
