"use client";

import React from "react";
import Image from "next/image";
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
import { useToast } from "@/components/ToastContext";
import { trackEvent } from "@/lib/analytics";
import { triggerHaptic } from "@/lib/feedback";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";

const ICONS: Record<
  ServiceIconName,
  React.ComponentType<{ className?: string }>
> = {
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
  const { locale, t } = useLanguage();
  const { showToast } = useToast();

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
          <p className="mt-4 text-base text-espresso/75">{t.services.sub}</p>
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
                className={`group flex flex-col overflow-hidden rounded-2xl border border-espresso/12 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_18px_38px_-18px_rgba(26,95,204,0.32)] ${
                  service.featured ? "lg:col-span-2" : ""
                }`}
              >
                {/* Curated visual header with smart focal crop + floating icon badge */}
                <div
                  className={`relative w-full overflow-hidden bg-midnight/10 ${
                    service.featured
                      ? "aspect-[16/10] lg:aspect-[21/9]"
                      : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={service.image.blurDataURL}
                    sizes={
                      service.featured
                        ? "(max-width: 1023px) 100vw, 66vw"
                        : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    }
                    style={{
                      objectPosition:
                        service.image.objectPosition ?? "center center",
                    }}
                    className="object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-midnight/75 text-sky shadow-md backdrop-blur-md transition-colors group-hover:border-cyan/60 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-medium tracking-tight text-espresso">
                      {localized?.title ?? service.title}
                    </h3>
                    <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-espresso/75 sm:text-base">
                      {localized?.description ?? service.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        trackEvent("service_quote_click", {
                          service: service.id,
                        });
                        selectShootTypesAndScroll(service.preselectTypes);
                        showToast(
                          locale === "ta"
                            ? `${localized?.title ?? service.title} தேர்ந்தெடுக்கப்பட்டது`
                            : `Selected ${localized?.title ?? service.title} — pick your date below`,
                          "info"
                        );
                      }}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-royal transition-all hover:text-brand active:scale-[0.98]"
                    >
                      <span>{t.services.getQuote}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
