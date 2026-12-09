"use client";

import React from "react";
import {
  ArrowRight,
  Baby,
  Briefcase,
  Building2,
  Camera,
  Compass,
  Heart,
  UserCheck,
} from "lucide-react";
import { motion } from "motion/react";
import { services, type ServiceIconName } from "@/content/services";
import { useBooking } from "@/components/BookingContext";
import { useLanguage } from "@/components/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";

const ICONS: Record<ServiceIconName, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  camera: Camera,
  baby: Baby,
  building: Building2,
  briefcase: Briefcase,
  user: UserCheck,
  compass: Compass,
};

export function Services() {
  const { selectShootTypesAndScroll } = useBooking();
  const { t } = useLanguage();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-espresso/10 bg-ivory py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-royal">
            {t.services.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="mt-3 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-5xl"
          >
            {t.services.heading}
          </h2>
          <p className="mt-4 text-base text-espresso/75">
            {t.services.sub}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = ICONS[service.icon];
            const localized = t.services.items[service.id];
            return (
              <motion.article
                key={service.id}
                variants={fadeUp}
                className={`group flex flex-col justify-between rounded-2xl border border-espresso/12 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_18px_38px_-18px_rgba(26,95,204,0.32)] ${
                  service.featured ? "lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-royal transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium tracking-tight text-espresso">
                    {localized?.title ?? service.title}
                  </h3>
                  <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-espresso/75">
                    {localized?.description ?? service.description}
                  </p>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent("service_quote_click", { service: service.id });
                      selectShootTypesAndScroll(service.preselectTypes);
                    }}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-royal transition-colors hover:text-brand"
                  >
                    <span>{t.services.getQuote}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
