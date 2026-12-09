"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { aboutAssets } from "@/content/portfolio";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";
import { BeforeAfter } from "@/components/BeforeAfter";
import { useLanguage } from "@/components/LanguageContext";

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="surface-midnight bg-midnight py-20 text-pearl sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Portrait image — first on mobile, left on desktop */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-navy shadow-2xl">
              <Image
                src={aboutAssets.portrait.src}
                alt={aboutAssets.portrait.alt}
                width={aboutAssets.portrait.width}
                height={aboutAssets.portrait.height}
                placeholder="blur"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Editorial story right */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-sky">
              {t.about.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-white sm:text-5xl"
            >
              {t.about.heading}
            </h2>

            <div className="mt-6 max-w-[60ch] space-y-4 text-base leading-relaxed text-pearl/85 sm:text-lg">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            {/* 3-step mini process */}
            <motion.ol
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-10 grid grid-cols-1 gap-4 border-t border-gold/30 pt-8 sm:grid-cols-3"
            >
              {t.about.steps.map((item) => (
                <motion.li
                  key={item.step}
                  variants={fadeUp}
                  className="rounded-xl border border-navy bg-navy/25 p-5"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-sky">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-pearl/75">
                    {item.detail}
                  </p>
                </motion.li>
              ))}
            </motion.ol>
          </motion.div>
        </div>

        {/* Before / After colour grading slider */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <BeforeAfter />
        </motion.div>
      </div>
    </section>
  );
}
