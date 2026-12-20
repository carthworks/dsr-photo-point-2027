"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { triggerHaptic } from "@/lib/feedback";
import { useLanguage } from "@/components/LanguageContext";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

interface FaqItem {
  id: string;
  qEn: string;
  aEn: string;
  qTa: string;
  aTa: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "advance-booking",
    qEn: "How far in advance should we check date availability?",
    aEn: "Peak wedding muhurtham dates in Coimbatore book quickly. Message us on WhatsApp as soon as your venue or tentative month is decided—even if the exact date isn't locked in yet.",
    qTa: "எவ்வளவு நாட்களுக்கு முன்பாக தேதியை முன்பதிவு செய்ய வேண்டும்?",
    aTa: "கோயம்புத்தூரில் முகூர்த்த தேதிகள் விரைவில் நிரம்பிவிடும். மண்டபம் அல்லது மாதம் முடிவானவுடன் WhatsApp-இல் தேதி சரிபார்க்கவும்—சரியான தேதி இன்னும் உறுதியாகவில்லை என்றாலும் பரவாயில்லை.",
  },
  {
    id: "studio-visit",
    qEn: "Can we visit the Saibaba Colony studio to see sample albums?",
    aEn: `Yes. Our studio at Saibaba Colony / K. K. Pudur is open ${site.hoursShort} (Sunday closed). Appointments are recommended so ${site.owner} can personally walk you through printed albums and films.`,
    qTa: "சாய்பாபா காலனி ஸ்டுடியோவிற்கு நேரில் வந்து ஆல்பங்களைப் பார்க்கலாமா?",
    aTa: "கண்டிப்பாக. சாய்பாபா காலனி / கே.கே. புதூர் ஸ்டுடியோ திங்கள்–சனி காலை 9 முதல் இரவு 9 மணி வரை திறந்திருக்கும் (ஞாயிறு விடுமுறை). முரளிதரன் நேரடியாக ஆல்பங்களைக் காட்ட முன்பதிவு செய்து வருவது நல்லது.",
  },
  {
    id: "album-editing",
    qEn: "Is colour grading and album design done in-house?",
    aEn: "Yes—every photograph is colour-graded and retouched in-house by our team, ensuring consistent skin tones, silk textures, and handcrafted album layouts from shoot to final print.",
    qTa: "கலர் கிரேடிங் மற்றும் ஆல்பம் வடிவமைப்பு ஸ்டுடியோவிலேயே செய்யப்படுகிறதா?",
    aTa: "ஆம்—ஒவ்வொரு புகைப்படத்தின் கலர் கிரேடிங், எடிட்டிங் மற்றும் ஆல்பம் வடிவமைப்பு அனைத்தும் எங்கள் ஸ்டுடியோவிலேயே செய்யப்படுகிறது.",
  },
  {
    id: "custom-quote",
    qEn: "How do quotes work for weddings, family events, or commercial shoots?",
    aEn: "Because every event and commercial brief differs in duration and deliverables, we share a clear, itemized quote directly after a quick call or WhatsApp chat—with zero hidden fees.",
    qTa: "திருமணம், குடும்ப விழா அல்லது வணிகப் படப்பிடிப்பிற்கான கட்டணம் எவ்வாறு கணக்கிடப்படும்?",
    aTa: "நிகழ்வின் கால அளவு மற்றும் தேவைகளுக்கு ஏற்ப, அழைப்பு அல்லது WhatsApp உரையாடலுக்குப் பிறகு தெளிவான விவரங்களுடன் கூடிய கட்டண விவரம் நேரடியாக வழங்கப்படும்.",
  },
];

export function Faq() {
  const { locale } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-espresso/12 bg-ivory py-14 text-espresso sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial intro */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-royal">
              {locale === "ta" ? "அடிக்கடி கேட்கப்படும் கேள்விகள்" : "Before You Book"}
            </p>
            <h2
              id="faq-heading"
              className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl"
            >
              {locale === "ta"
                ? "தெளிவான பதில்கள்"
                : "Common Questions"}
            </h2>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-espresso/75">
              {locale === "ta"
                ? "வேறு கேள்விகள் உள்ளதா? நேரடியாக WhatsApp-இல் கேளுங்கள்."
                : "Have a specific venue, multi-day schedule, or commercial brief? Message us directly."}
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "faq" })}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-espresso/20 bg-white px-4 text-sm font-semibold text-espresso transition-colors hover:border-brand hover:text-royal"
            >
              <WhatsAppIcon size={16} className="text-emerald-700" />
              <span>
                {locale === "ta"
                  ? "WhatsApp-இல் கேளுங்கள்"
                  : "Ask on WhatsApp"}
              </span>
            </a>
          </div>

          {/* Right hairline accordion */}
          <div className="divide-y divide-espresso/15 border-t border-b border-espresso/15 lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const question = locale === "ta" ? item.qTa : item.qEn;
              const answer = locale === "ta" ? item.aTa : item.aEn;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => {
                        triggerHaptic(6);
                        setOpenId(isOpen ? null : item.id);
                      }}
                      className="flex min-h-13 w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-royal"
                    >
                      <span className="font-serif text-lg font-medium text-espresso sm:text-xl">
                        {question}
                      </span>
                      <ChevronDown
                        className={`h-4.5 w-4.5 shrink-0 text-royal transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      className="pb-5 pr-8 text-sm leading-relaxed text-espresso/75 sm:text-base"
                    >
                      {answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
