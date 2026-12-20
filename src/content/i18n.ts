import type { PortfolioCategory } from "@/content/portfolio";
import type { ShootType } from "@/lib/whatsapp";

export type Locale = "en" | "ta";

export const copy = {
  en: {
    nav: {
      portfolio: "Portfolio",
      services: "Services",
      about: "About",
      reviews: "Reviews",
      contact: "Contact",
      bookShoot: "Book a Shoot",
      whatsappBtn: "Message on WhatsApp",
    },
    hero: {
      h1: "Weddings, Films & Commercial Craft in Coimbatore.",
      sub: "Candid storytelling, luxury albums, showrooms & documentary films — led personally by Muralidharan & team.",
      ctaPrimary: "Check Date Availability",
      ctaSecondary: "Explore Portfolio",
      scroll: "Scroll",
      reviewsLabel: "reviews",
      onGoogle: "on Google",
    },
    trust: {
      ratingTitle: "Google rating",
      reviews: "reviews",
      albumsTitle: "Handcrafted albums",
      albumsSub: "In-house post-processing",
      studioTitle: "Full-service studio",
      studioSub: "Weddings to industrial",
      hoursSub: "Appointments recommended",
    },
    portfolio: {
      eyebrow: "Selected Work",
      heading: "Stories Framed in Light",
      sub: "From intimate wedding rituals and unscripted candid laughter to maternity portraits and commercial precision in Coimbatore.",
      watchMoreTitle: "Want to see more recent weddings & films?",
      watchMoreSub:
        "Browse full wedding films on YouTube and latest behind-the-scenes reels on Instagram.",
      youtubeCta: "Watch Films on YouTube",
      instagramCta: "Follow on Instagram",
      categories: {
        All: "All",
        "Weddings & Pre-Wedding": "Weddings & Pre-Wedding",
        Candid: "Candid",
        "Maternity & Baby": "Maternity & Baby",
        "Showroom & Exhibition": "Showroom & Exhibition",
        "Corporate & Product": "Corporate & Product",
        "Model & Artist Portfolio": "Model & Artist Portfolio",
        "Nature & Documentary": "Nature & Documentary",
        Films: "Films",
      } as Record<PortfolioCategory, string>,
    },
    services: {
      eyebrow: "What We Shoot",
      heading: "Crafted for Milestones & Brands Alike",
      sub: "Every assignment receives the same personal attention, dependable scheduling, and in-house colour & album finishing.",
      getQuote: "Get Quote",
      seeWork: "See Work",
      items: {
        wedding: {
          title: "Wedding & Pre-Wedding",
          description:
            "Traditional and cinematic wedding films, timeless couple portraits, and seamless multi-day coverage tailored to your ceremony.",
        },
        candid: {
          title: "Candid & Family Celebrations",
          description:
            "Unscripted storytelling, receptions, engagements, ear-piercing ceremonies, and evocative highlight reels.",
        },
        maternity: {
          title: "Maternity, Newborn & Baby Showers",
          description:
            "Warm, unhurried studio and outdoor sessions designed around comfort for expectant parents and little ones.",
        },
        showroom: {
          title: "Showroom & Exhibition Coverage",
          description:
            "Automotive showrooms, retail launches, trade exhibitions, and architectural interiors shot with crisp commercial lighting.",
        },
        commercial: {
          title: "Corporate, Product & Industrial",
          description:
            "Precision product photography, industrial facilities, and corporate conferences for Coimbatore businesses.",
        },
        model: {
          title: "Model & Artist Portfolios",
          description:
            "Editorial studio lighting, fashion lookbooks, and expressive portraits tailored for models, actors, and artists.",
        },
        documentary: {
          title: "Nature & Documentary Films",
          description:
            "Authentic visual storytelling, environmental features, and short documentary coverage crafted with cinematic depth.",
        },
      } as Record<string, { title: string; description: string }>,
    },
    about: {
      eyebrow: "The DSR Experience",
      heading: "Personal Craft, Never an Assembly Line",
      p1: "At DSR Photo Point, every wedding, family milestone, and commercial assignment is guided personally by Muralidharan. From the first message to the final print, you speak directly with the people behind the lens—never a call centre.",
      p2: "Clients choose our Saibaba Colony studio because we reply promptly, keep shoot days calm and effortless, and handle our signature album post-processing entirely in-house. Every skin tone, silk weave, and highlight is colour-graded by hand so your albums feel as timeless decades from now as they do today.",
      steps: [
        {
          step: "01",
          title: "Plan",
          detail:
            "Share your date and vision over a quick call or WhatsApp chat.",
        },
        {
          step: "02",
          title: "Shoot",
          detail:
            "Relaxed, attentive coverage led personally on location or in studio.",
        },
        {
          step: "03",
          title: "Craft",
          detail:
            "In-house colour grading, retouching, and handcrafted album design.",
        },
      ],
      beforeAfterEyebrow: "In-House Colour Grading",
      beforeAfterHeading: "See the Post-Processing Difference",
      beforeAfterHint: "Drag the handle or use left/right arrow keys to compare",
    },
    reviews: {
      eyebrow: "Client Love",
      heading: "Trusted Across Coimbatore",
      viewListing: "View Google listing",
      onGoogleMaps: "reviews on Google Maps",
    },
    booking: {
      eyebrow: "Check Availability",
      heading: "Reserve Your Shoot Date",
      sub: "Share a few details below and send directly on WhatsApp for the fastest reply from Muralidharan.",
      nameLabel: "Your Name",
      phoneLabel: "Mobile Number",
      shootTypeLabel: "Shoot Type",
      shootTypeHint: "(Select one or more)",
      dateLabel: "Event Date",
      dateNotFixed: "Date not fixed yet",
      durationLabel: "Duration",
      durationPlaceholder: "Select duration (optional)",
      deliverablesLabel: "Deliverables",
      optional: "(Optional)",
      addOptionalDetails: "Add optional shoot details (duration & deliverables)",
      hideOptionalDetails: "Hide optional shoot details",
      notesLabel: "Venue / Notes",
      notesPlaceholder:
        "Venue in Coimbatore, tentative timings, or anything special you have in mind...",
      previewTitle: "WhatsApp Message Preview",
      copyBtn: "Copy Message",
      copiedBtn: "Copied!",
      sendWhatsApp: "Send via WhatsApp",
      sendInquiry: "Send Inquiry",
      saving: "Saving...",
      visitStudio: "Visit the Studio",
      addressLabel: "Address",
      getDirections: "Get Directions",
      hoursLabel: "Hours",
      sundayClosed: "Sunday closed",
      phoneTitle: "Phone",
      shootTypes: {
        Wedding: "Wedding",
        "Pre-Wedding": "Pre-Wedding",
        Candid: "Candid",
        "Baby Shower": "Baby Shower",
        "Maternity / Newborn": "Maternity / Newborn",
        "Showroom / Exhibition": "Showroom / Exhibition",
        Corporate: "Corporate",
        "Product / Industrial": "Product / Industrial",
        "Model / Artist Portfolio": "Model / Artist Portfolio",
        "Nature / Documentary": "Nature / Documentary",
      } as Record<ShootType, string>,
    },
    footer: {
      directContact: "Direct Contact",
      findUsOnline: "Find Us Online",
      mapsDirections: "Google Maps Directions",
      youtubeFilms: "YouTube Films",
      justdialProfile: "Justdial Profile",
      googleReviews: "Google Reviews",
      rights: "All rights reserved.",
    },
    mobileBar: {
      callStudio: "Call Studio",
      whatsapp: "WhatsApp",
    },
  },
  ta: {
    nav: {
      portfolio: "படைப்புகள்",
      services: "சேவைகள்",
      about: "எங்களைப் பற்றி",
      reviews: "மதிப்புரைகள்",
      contact: "தொடர்பு",
      bookShoot: "முன்பதிவு",
      whatsappBtn: "WhatsApp-இல் செய்தி அனுப்பவும்",
    },
    hero: {
      h1: "கோயம்புத்தூரின் திருமண, சினிமா & வணிக புகைப்பட ஸ்டுடியோ.",
      sub: "கேன்டிட் படங்கள், ஆல்பம் எடிட்டிங், ஷோரூம் & ஆவணப்படங்கள் — முரளிதரன் & குழுவினரின் நேரடி வழிகாட்டலில்.",
      ctaPrimary: "தேதி சரிபார்க்கவும்",
      ctaSecondary: "படைப்புகளைப் பார்க்கவும்",
      scroll: "கீழே நகர்த்தவும்",
      reviewsLabel: "மதிப்புரைகள்",
      onGoogle: "Google-இல்",
    },
    trust: {
      ratingTitle: "Google மதிப்பீடு",
      reviews: "மதிப்புரைகள்",
      albumsTitle: "கைவண்ண ஆல்பங்கள்",
      albumsSub: "ஸ்டுடியோவிலேயே கலர் கிரேடிங் & எடிட்டிங்",
      studioTitle: "முழுமையான ஸ்டுடியோ",
      studioSub: "திருமணம் முதல் வணிகம் வரை",
      hoursSub: "முன்பதிவு பரிந்துரைக்கப்படுகிறது",
    },
    portfolio: {
      eyebrow: "தேர்ந்தெடுக்கப்பட்ட படைப்புகள்",
      heading: "ஒளியில் பதிவான கதைகள்",
      sub: "திருமண சடங்குகள், இயல்பான கேன்டிட் சிரிப்புகள், வளைகாப்பு மற்றும் வணிக புகைப்படங்கள் — கோயம்புத்தூரிலிருந்து.",
      watchMoreTitle: "மேலும் சமீபத்திய திருமண வீடியோக்கள் & படங்களைப் பார்க்க வேண்டுமா?",
      watchMoreSub:
        "YouTube-இல் முழு வீடியோக்களையும் Instagram-இல் சமீபத்திய ரீல்ஸ்களையும் காணலாம்.",
      youtubeCta: "YouTube-இல் வீடியோக்கள் காண்க",
      instagramCta: "Instagram-இல் பின்தொடரவும்",
      categories: {
        All: "அனைத்தும்",
        "Weddings & Pre-Wedding": "திருமணம் & ப்ரீ-வெட்டிங்",
        Candid: "கேன்டிட்",
        "Maternity & Baby": "வளைகாப்பு & குழந்தை",
        "Showroom & Exhibition": "ஷோரூம் & கண்காட்சி",
        "Corporate & Product": "கார்ப்பரேட் & தயாரிப்பு",
        "Model & Artist Portfolio": "மாடல் & கலைஞர் போர்ட்ஃபோலியோ",
        "Nature & Documentary": "இயற்கை & ஆவணப்படம்",
        Films: "வீடியோக்கள்",
      } as Record<PortfolioCategory, string>,
    },
    services: {
      eyebrow: "எங்கள் சேவைகள்",
      heading: "குடும்ப விழாக்கள் & வணிகத்திற்கான சிறந்த பதிவு",
      sub: "ஒவ்வொரு நிகழ்விற்கும் தனிப்பட்ட கவனம், சரியான நேர வருகை மற்றும் தரமான ஆல்பம் வடிவமைப்பு.",
      getQuote: "விலை விவரம் கேட்க",
      seeWork: "படைப்புகளைப் பார்க்க",
      items: {
        wedding: {
          title: "திருமணம் & ப்ரீ-வெட்டிங்",
          description:
            "பாரம்பரிய மற்றும் சினிமாடிக் திருமண வீடியோக்கள், தம்பதியர் போர்ட்ரெய்ட்கள் மற்றும் பல நாள் நிகழ்வு பதிவுகள்.",
        },
        candid: {
          title: "கேன்டிட் & குடும்ப கொண்டாட்டங்கள்",
          description:
            "செயற்கைத்தனம் இல்லாத இயல்பான உணர்வுகள், நிச்சயதார்த்தம், வரவேற்பு மற்றும் காதுகுத்து விழாக்கள்.",
        },
        maternity: {
          title: "வளைகாப்பு, மகப்பேறு & குழந்தை",
          description:
            "தாய்மார்கள் மற்றும் குழந்தைகளின் சௌகரியத்திற்கு ஏற்ப அமைதியான ஸ்டுடியோ & வெளிப்புற படப்பிடிப்பு.",
        },
        showroom: {
          title: "ஷோரூம் & கண்காட்சி பதிவு",
          description:
            "கார் ஷோரூம்கள், புதிய கடை திறப்பு, வர்த்தகக் கண்காட்சிகள் மற்றும் வணிக அரங்குகளின் துல்லியமான படப்பிடிப்பு.",
        },
        commercial: {
          title: "கார்ப்பரேட், தயாரிப்பு & தொழில்",
          description:
            "கோயம்புத்தூர் நிறுவனங்களுக்கான தயாரிப்பு புகைப்படம், தொழிற்சாலை மற்றும் கார்ப்பரேட் நிகழ்வு பதிவு.",
        },
        model: {
          title: "மாடல் & கலைஞர் போர்ட்ஃபோலியோ",
          description:
            "மாடல்கள், நடிகர்கள் மற்றும் கலைஞர்களுக்கான நவீன ஸ்டுடியோ லைட்டிங் & ஃபேஷன் போர்ட்ரெய்ட்கள்.",
        },
        documentary: {
          title: "இயற்கை & ஆவணப்படங்கள்",
          description:
            "இயற்கை காட்சிகள், கலை மற்றும் உண்மைக் கதைகளை சினிமாடிக் தரத்தில் பதிவு செய்யும் ஆவணப்படங்கள்.",
        },
      } as Record<string, { title: string; description: string }>,
    },
    about: {
      eyebrow: "DSR அனுபவம்",
      heading: "தனிப்பட்ட கவனம், உயர்தர கலைநயம்",
      p1: "DSR Photo Point-இல் ஒவ்வொரு திருமணம், குடும்ப விழா மற்றும் வணிக நிகழ்வும் முரளிதரனின் நேரடி மேற்பார்வையில் நடைபெறும். முதல் அழைப்பிலிருந்து இறுதி ஆல்பம் வரை எங்களுடன் நேரடியாகப் பேசலாம்.",
      p2: "விரைவான பதில், படப்பிடிப்பு நாளில் அமைதியான அணுகுமுறை, மற்றும் ஸ்டுடியோவிலேயே செய்யப்படும் நுணுக்கமான கலர் கிரேடிங் & ஆல்பம் வடிவமைப்புக்காக சாய்பாபா காலனி மற்றும் கோயம்புத்தூர் வாடிக்கையாளர்கள் எங்களைத் தேர்வு செய்கின்றனர்.",
      steps: [
        {
          step: "01",
          title: "திட்டமிடல்",
          detail: "உங்கள் தேதி மற்றும் தேவைகளை அழைப்பு அல்லது WhatsApp-இல் பகிருங்கள்.",
        },
        {
          step: "02",
          title: "படப்பிடிப்பு",
          detail: "நிகழ்வு இடத்தில் அல்லது ஸ்டுடியோவில் அமைதியான, நேர்த்தியான பதிவு.",
        },
        {
          step: "03",
          title: "வடிவமைப்பு",
          detail: "கலர் கிரேடிங், எடிட்டிங் மற்றும் தரமான ஆல்பம் தயாரிப்பு.",
        },
      ],
      beforeAfterEyebrow: "கலர் கிரேடிங்",
      beforeAfterHeading: "எடிட்டிங் மாற்றத்தை நேரடியாகப் பாருங்கள்",
      beforeAfterHint: "இடது/வலது இழுத்து ஒப்பிட்டுப் பார்க்கவும்",
    },
    reviews: {
      eyebrow: "வாடிக்கையாளர் நம்பிக்கை",
      heading: "கோயம்புத்தூர் முழுவதும் நம்பப்படும் ஸ்டுடியோ",
      viewListing: "Google பக்கத்தைப் பார்க்க",
      onGoogleMaps: "Google Maps மதிப்புரைகள்",
    },
    booking: {
      eyebrow: "தேதி சரிபார்க்க",
      heading: "உங்கள் நிகழ்வு தேதியை முன்பதிவு செய்யுங்கள்",
      sub: "கீழே விவரங்களை நிரப்பி WhatsApp-இல் அனுப்பினால் முரளிதரனிடமிருந்து உடனடி பதில் கிடைக்கும்.",
      nameLabel: "உங்கள் பெயர்",
      phoneLabel: "மொபைல் எண்",
      shootTypeLabel: "நிகழ்வு வகை",
      shootTypeHint: "(ஒன்று அல்லது அதற்கு மேல் தேர்ந்தெடுக்கவும்)",
      dateLabel: "நிகழ்வு தேதி",
      dateNotFixed: "தேதி இன்னும் முடிவு செய்யவில்லை",
      durationLabel: "கால அளவு",
      durationPlaceholder: "கால அளவைத் தேர்ந்தெடுக்கவும் (விருப்பம்)",
      deliverablesLabel: "தேவையானவை",
      optional: "(விருப்பம்)",
      addOptionalDetails: "கூடுதல் விவரங்கள் சேர்க்க (கால அளவு & ஆல்பம்)",
      hideOptionalDetails: "கூடுதல் விவரங்களை மறை",
      notesLabel: "மண்டபம் / கூடுதல் குறிப்பு",
      notesPlaceholder:
        "கோயம்புத்தூர் மண்டபம், நேரம் அல்லது பிற விவரங்கள்...",
      previewTitle: "WhatsApp செய்தி முன்னோட்டம்",
      copyBtn: "செய்தியை நகலெடு",
      copiedBtn: "நகலெடுக்கப்பட்டது!",
      sendWhatsApp: "WhatsApp-இல் அனுப்பவும்",
      sendInquiry: "விசாரணை அனுப்பவும்",
      saving: "சேமிக்கிறது...",
      visitStudio: "ஸ்டுடியோ முகவரி",
      addressLabel: "முகவரி",
      getDirections: "வழித்தடம் காண்க",
      hoursLabel: "நேரம்",
      sundayClosed: "ஞாயிறு விடுமுறை",
      phoneTitle: "தொலைபேசி",
      shootTypes: {
        Wedding: "திருமணம்",
        "Pre-Wedding": "ப்ரீ-வெட்டிங்",
        Candid: "கேன்டிட்",
        "Baby Shower": "வளைகாப்பு",
        "Maternity / Newborn": "மகப்பேறு / குழந்தை",
        "Showroom / Exhibition": "ஷோரூம் / கண்காட்சி",
        Corporate: "கார்ப்பரேட்",
        "Product / Industrial": "தயாரிப்பு / தொழில்",
        "Model / Artist Portfolio": "மாடல் / கலைஞர்",
        "Nature / Documentary": "இயற்கை / ஆவணப்படம்",
      } as Record<ShootType, string>,
    },
    footer: {
      directContact: "நேரடி தொடர்பு",
      findUsOnline: "ஆன்லைன் இணைப்புகள்",
      mapsDirections: "Google Maps வழித்தடம்",
      youtubeFilms: "YouTube வீடியோக்கள்",
      justdialProfile: "Justdial பக்கம்",
      googleReviews: "Google மதிப்புரைகள்",
      rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    },
    mobileBar: {
      callStudio: "அழைக்கவும்",
      whatsapp: "WhatsApp",
    },
  },
} as const;
