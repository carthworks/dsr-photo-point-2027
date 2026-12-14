"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Camera,
  Home,
  Images,
  Menu,
  MessageSquareHeart,
  Phone,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site, phoneToTelHref } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { triggerHaptic } from "@/lib/feedback";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useLanguage } from "@/components/LanguageContext";
import { StudioStatusBadge } from "@/components/StudioStatusBadge";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import logoDark from "../../public/images/logo-dark.webp";
import logoLight from "../../public/images/logo-light.webp";

const NAV_LINKS = [
  { href: "#portfolio", id: "portfolio", key: "portfolio", num: "02", icon: Images },
  { href: "#services", id: "services", key: "services", num: "03", icon: Camera },
  { href: "#about", id: "about", key: "about", num: "04", icon: UserRound },
  { href: "#reviews", id: "reviews", key: "reviews", num: "05", icon: MessageSquareHeart },
  { href: "#booking", id: "booking", key: "contact", num: "06", icon: Sparkles },
] as const;

export function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const skipFocusRestoreRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y <= 40) {
        setActiveId("top");
      }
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

    skipFocusRestoreRef.current = false;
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
      if (!skipFocusRestoreRef.current) {
        triggerEl?.focus({ preventScroll: true });
      }
    };
  }, [drawerOpen]);

  /**
   * Reliable mobile drawer navigation: unlocks body scroll immediately,
   * closes the drawer without snapping focus back to the header, and scrolls
   * cleanly to the target section on the next frame.
   */
  const handleDrawerNavigate = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
      e.preventDefault();
      triggerHaptic(8);
      skipFocusRestoreRef.current = true;
      document.body.style.overflow = "";
      setDrawerOpen(false);

      const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

      window.requestAnimationFrame(() => {
        if (targetId === "top") {
          window.scrollTo({ top: 0, behavior });
        } else {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior, block: "start" });
          }
        }
        try {
          window.history.replaceState(null, "", `#${targetId}`);
        } catch {
          // Ignore in restricted history contexts
        }
      });
    },
    [prefersReducedMotion]
  );

  const mobileNavItems = [
    {
      href: "#top",
      id: "top",
      label: locale === "ta" ? "முகப்பு" : "Home",
      num: "01",
      icon: Home,
    },
    ...NAV_LINKS.map((link) => ({
      href: link.href,
      id: link.id,
      label: t.nav[link.key],
      num: link.num,
      icon: link.icon,
    })),
  ];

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
                locale === "en"
                  ? "Switch language to Tamil"
                  : "Switch language to English"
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
              onClick={() => {
                triggerHaptic(8);
                setDrawerOpen(true);
              }}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all active:scale-95 lg:hidden ${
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
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            className="surface-midnight fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-midnight px-5 py-5 text-pearl"
          >
            {/* Subtle camera aperture ambient glow & viewfinder frame brackets */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 overflow-hidden"
            >
              <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
              <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-cyan/10 blur-3xl" />
              <span className="absolute top-3 left-3 h-4 w-4 border-t border-l border-gold/45" />
              <span className="absolute top-3 right-3 h-4 w-4 border-t border-r border-gold/45" />
              <span className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-gold/45" />
              <span className="absolute right-3 bottom-3 h-4 w-4 border-r border-b border-gold/45" />
            </div>

            {/* Top bar */}
            <div className="relative z-10 flex items-center justify-between border-b border-navy/80 pb-4">
              <div className="flex items-center gap-3">
                <OptimizedImage
                  src={logoDark}
                  alt={site.name}
                  className="h-9 w-auto object-contain"
                  sizes="110px"
                />
                <span className="hidden rounded-full border border-navy bg-navy/40 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-sky xs:inline-block">
                  Menu
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleLocale}
                  aria-label={
                    locale === "en"
                      ? "Switch language to Tamil"
                      : "Switch language to English"
                  }
                  className="inline-flex h-10 items-center justify-center rounded-full border border-navy bg-navy/30 px-3 text-xs font-semibold text-pearl transition-colors hover:border-cyan hover:text-cyan"
                >
                  {locale === "en" ? "தமிழ்" : "EN"}
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy bg-navy/30 text-pearl transition-all hover:border-cyan hover:text-cyan active:scale-95"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Numbered editorial camera-index navigation list */}
            <nav
              aria-label="Mobile navigation links"
              className="relative z-10 my-5 flex flex-col gap-1.5"
            >
              {mobileNavItems.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => handleDrawerNavigate(e, item.id)}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: prefersReducedMotion ? 0 : idx * 0.04,
                      ease: EDITORIAL_EASE,
                    }}
                    className={`group flex min-h-13 items-center justify-between rounded-2xl border px-4 py-3 transition-all active:scale-[0.98] ${
                      isActive
                        ? "border-cyan/50 bg-navy/55 text-white shadow-[0_8px_24px_-12px_rgba(53,231,253,0.4)]"
                        : "border-transparent bg-navy/15 text-pearl/90 hover:border-navy hover:bg-navy/35 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={`font-sans text-[11px] font-semibold tracking-[0.2em] ${
                          isActive ? "text-cyan" : "text-sky/75"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isActive
                            ? "border-cyan/40 bg-brand/30 text-cyan"
                            : "border-navy bg-midnight/60 text-sky"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-2xl font-medium tracking-tight">
                        {item.label}
                      </span>
                    </span>

                    <span className="flex items-center gap-2">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_#35E7FD]"
                        />
                      )}
                      <ArrowUpRight
                        className={`h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-cyan" : "text-pearl/45 group-hover:text-cyan"
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            {/* Footer quick actions & live IST status */}
            <div className="relative z-10 space-y-3.5 border-t border-navy/80 pt-4 pb-[env(safe-area-inset-bottom)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StudioStatusBadge variant="dark" showDetail={false} />
                <div className="flex items-center gap-3 text-xs font-medium text-pearl/85">
                  {site.phones.map((phone) => (
                    <a
                      key={phone}
                      href={phoneToTelHref(phone)}
                      onClick={() =>
                        trackEvent("phone_click", { location: "mobile_drawer" })
                      }
                      className="inline-flex min-h-9 items-center gap-1.5 hover:text-cyan"
                    >
                      <Phone className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent("whatsapp_click", { location: "mobile_drawer" });
                    setDrawerOpen(false);
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-bold text-ink transition-all hover:opacity-95 active:scale-[0.98]"
                >
                  <WhatsAppIcon size={18} />
                  <span>{t.mobileBar.whatsapp}</span>
                </a>
                <a
                  href="#booking"
                  onClick={(e) => handleDrawerNavigate(e, "booking")}
                  className="btn-brand inline-flex min-h-12 items-center justify-center rounded-full px-4 text-sm font-semibold"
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
