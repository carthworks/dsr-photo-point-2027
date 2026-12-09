"use client";

import React from "react";
import { BookOpen, Camera, Clock, Star } from "lucide-react";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";
import { useLanguage } from "@/components/LanguageContext";

export function TrustStrip() {
  const { t } = useLanguage();
  const items = [
    {
      icon: Star,
      title: `${site.rating.value.toFixed(1)} ★ ${t.trust.ratingTitle}`,
      subtitle: `${site.rating.count} ${t.trust.reviews}`,
      isStar: true,
    },
    {
      icon: BookOpen,
      title: t.trust.albumsTitle,
      subtitle: t.trust.albumsSub,
    },
    {
      icon: Camera,
      title: t.trust.studioTitle,
      subtitle: t.trust.studioSub,
    },
    {
      icon: Clock,
      title: site.hoursShort,
      subtitle: t.trust.hoursSub,
    },
  ];

  return (
    <section
      id="trust-strip"
      aria-label="Studio highlights"
      className="surface-midnight border-y border-navy bg-midnight text-pearl"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-navy lg:grid-cols-4 lg:divide-y-0"
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className="flex flex-col items-start gap-2.5 px-5 py-7 sm:px-7 sm:py-8"
            >
              <Icon
                className={`h-5 w-5 ${
                  item.isStar ? "fill-gold text-gold" : "text-sky"
                }`}
                aria-hidden="true"
              />
              <div>
                <p className="font-serif text-lg font-medium leading-snug text-pearl sm:text-xl">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-pearl/75 sm:text-sm">
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
