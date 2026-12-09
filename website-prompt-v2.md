# Build Brief: DSR Photo Point — Website 2027

You are a senior front-end engineer and editorial web designer. Build a production-ready, single-page marketing website for **DSR Photo Point** (also listed as **DSR Photos & Videos**), a wedding and commercial photography studio in Saibaba Colony / K. K. Pudur, Coimbatore, Tamil Nadu, led by owner **Muralidharan**.

**The goal of the site is enquiries.** Every section should make it easier for a couple or a business on a phone to check a date and message the studio on WhatsApp or by phone. Treat visual polish as serving that goal, not replacing it.

---

## 0. Ground rules (read first)

1. **Use only the facts in this brief.** Do not invent awards, years in business, number of weddings shot, team size, prices, packages, client names, or review quotes. Where a section needs content we don't have, use a clearly marked placeholder (see §9).
2. **All business facts live in one file** (`src/content/site.ts`): name, phones, address, hours, rating, review count, links. Components read from it; nothing is hard-coded twice.
3. **No backend in v1.** The inquiry form must work with no server (see §5H). Leave a single, clearly commented integration point for a form service later.
4. **Mobile first.** Design and test at 375 px width before desktop. Most visitors arrive from Instagram on a phone.
5. Ship working code, not a mockup: it must `npm run build` with zero TypeScript or ESLint errors.

---

## 1. Tech stack

| Concern | Choice |
|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript**, static export friendly (`output: "export"` must work) |
| Styling | **Tailwind CSS v4**, design tokens defined as CSS variables / `@theme` |
| Animation | **Framer Motion** (`motion` package) |
| Icons | **lucide-react** (use a simple inline SVG for the WhatsApp and Instagram brand marks; Lucide has no brand icons) |
| Fonts | **`next/font/google`**: *Cormorant Garamond* (headings, 500–600) + *Plus Jakarta Sans* (body/UI, 400–600). `display: swap`, no layout shift |
| Images | **`next/image`** everywhere, with `sizes`, `placeholder="blur"` for local images, and `priority` only on the first hero image |
| Hosting target | Vercel |

Do not add a UI kit (shadcn, MUI, etc.) or a carousel library. Build the carousel, lightbox and slider with Framer Motion and plain React.

### Suggested structure
```
src/
  app/            layout.tsx, page.tsx, globals.css, opengraph-image, sitemap.ts, robots.ts
  components/     Navbar, Hero, TrustStrip, Portfolio, Lightbox, Services, About,
                  BeforeAfter, Testimonials, Booking, Footer, WhatsAppFab, ui/*
  content/        site.ts, portfolio.ts, services.ts, testimonials.ts
  lib/            whatsapp.ts, motion.ts (shared variants)
public/images/    (from the existing /images folder, renamed — see §8)
```

---

## 2. Visual direction

**Theme:** editorial luxury in the studio's own colours — ivory pages, midnight-navy dark sections, and the electric blue of the DSR logo as the signature accent. Generous whitespace, large serif headlines, thin rules, photography doing the talking. Restraint over decoration.

### Brand source: the DSR logo
The palette is taken from the existing logo (`images/logo_upgrade.png`, `images/logo_transparent.png`): a black camera body with a blue aperture, the letters **DSR** in a blue → cyan gradient, and **Photo Point** in white on a navy bar. The website must feel like the same brand as this logo, so:
- **Blue is the brand accent, not gold.** Gold appears only as a tiny secondary detail (rating stars and optional hairline rules on dark sections), never on buttons.
- The logo's cyan glow is for **dark backgrounds only** — on ivory it is unreadable.
- Use gradients sparingly: one place only (the "DSR" wordmark / hero accent line), echoing the logo's blue → cyan.

### Colour tokens (sampled from the logo, contrast-checked)
| Token | Hex | From the logo | Use |
|---|---|---|---|
| `ivory` | `#FAF8F5` | — | Main background |
| `midnight` | `#0C1932` | dark end of the "Photo Point" bar | Dark sections (trust strip, about, lightbox, drawer, footer) |
| `navy` | `#1F3E73` | middle of the "Photo Point" bar | Card borders and surfaces on dark, hover states |
| `brand` | `#1A5FCC` | "DSR" letters (slightly deepened) | **Primary buttons** (white text, 5.9:1), links, active tab underline, focus ring on ivory |
| `royal` | `#012DA2` | letter outlines | Section eyebrows and small blue text on ivory (10.4:1) |
| `sky` | `#25A4F0` | "S" / swoosh | Accent text and icons **on midnight only** (6.4:1) |
| `cyan` | `#35E7FD` | bright base of the letters | Glows, focus ring and highlights **on midnight only** (11.7:1) |
| `gold` | `#C6A25E` | — (kept from the original brief) | Rating stars and hairline rules on midnight only |
| `ink` | `#0B0F17` | camera body | Darkest shade, overlays on photos |
| `espresso` | `#1F1D1B` | — | Body text on ivory (15.9:1) |
| `pearl` | `#F5F2EB` | — | Body text on midnight (15.6:1) |

Contrast rules:
- Primary buttons: `brand` background, **white** text. Hover: deepen to `royal`, with a faint `cyan` outer glow (a nod to the logo glow).
- Never put `sky` or `cyan` text on ivory (2.6:1 and below — fails).
- All body text must meet **WCAG AA (4.5:1)**; the ratios above are already checked.
- WhatsApp green (`#25D366`) is the only colour outside this palette, used only on WhatsApp buttons.

### Type scale
- H1: `clamp(2.5rem, 6vw, 5rem)`, Cormorant, tight leading (1.05), slight negative tracking.
- Section eyebrows: Plus Jakarta, 12 px, uppercase, `0.2em` letter-spacing, `royal` on ivory / `sky` on midnight.
- Body: 16–18 px, line-height 1.7, max line length ~65ch.

---

## 3. Page sections (in order)

### A. Navbar (sticky, glass)
- Transparent over the hero; after 40 px of scroll it gains `backdrop-blur`, an ivory/80 background and a hairline bottom border.
- **Left:** the logo. Over the dark hero use `logo_transparent.png` (it has a real transparent background, built for dark surfaces); on the ivory scrolled navbar use the version from `logo_upgrade.png` with its white background removed. Better: ask a designer for a clean **SVG** with a dark and a light variant and swap via the scroll state. Render at ~40 px tall on mobile, ~48 px on desktop. Don't redraw or restyle the logo.
- **Centre (≥ lg):** Portfolio · Services · About · Reviews · Contact — smooth scroll with offset for the nav height; the link of the section in view is highlighted (IntersectionObserver).
- **Right:** phone icon (`tel:+919345143445`, `aria-label="Call DSR Photo Point"`) + `brand`-blue **Book a Shoot** button → `#booking`.
- **Mobile:** hamburger opens a full-screen `midnight` drawer: large serif links, both phone numbers, WhatsApp button. Locks body scroll, closes on link tap and on `Esc`, traps focus while open.

### B. Hero (full viewport, `min-h-[100svh]`)
- 3-slide crossfade (6 s each) using local images `hero_couple_grass.jpg`, `slider_wedding.jpg`, `slider_portrait.jpg`, with a slow Ken Burns scale (1 → 1.08). Dark gradient overlay (bottom-heavy) so text always passes contrast.
- **Trust pill** (glass): `★ 5.0 on Google · 14 reviews · Saibaba Colony, Coimbatore` — values read from `site.ts`.
- **H1:** *Framing Moments That Outlive Time.*
- **Sub:** *Wedding, candid and commercial photography & films in Coimbatore — crafted personally by Muralidharan & team.*
- **CTAs:** primary `brand`-blue **Check Date Availability** → `#booking`; secondary glass outline **Explore Portfolio** → `#portfolio`. On mobile they stack full-width, min height 48 px.
- Animated scroll cue at the bottom (hidden when `prefers-reduced-motion`).
- With reduced motion: no Ken Burns, no auto-advance; show the first slide only.

### C. Trust strip (`midnight`)
Four items, 2×2 on mobile, 4 columns on desktop, thin `navy` dividers, icons in `sky`, numbers in `pearl`:
1. **5.0 ★ Google rating** — 14 reviews
2. **Handcrafted albums** — in-house post-processing
3. **Full-service studio** — weddings to industrial
4. **Mon–Sat, 9 AM–9 PM** — appointments recommended

### D. Portfolio (filterable masonry + lightbox) — `#portfolio`
- **Filter tabs:** All · Weddings & Pre-Wedding · Candid · Maternity & Baby · Events & Corporate. Active tab has a `brand`-blue underline that animates between tabs with `layoutId`. Tabs scroll horizontally on mobile.
- **Grid:** CSS columns masonry (1 col < 640 px, 2 cols < 1024 px, 3 cols above). Items animate in/out with `AnimatePresence` + `layout` when filtering.
- **Hover (pointer devices only):** image scales to 1.04, gradient overlay reveals title + category. On touch, show the caption permanently in a subtle bottom bar instead.
- Data from `content/portfolio.ts`: `{ src, alt, title, category, width, height }`. Every image needs meaningful `alt` text.
- **Lightbox:** opens on click/Enter; full-screen `midnight` backdrop; Prev/Next buttons, `←`/`→`/`Esc` keys, swipe on touch; image counter ("4 / 12"); focus trapped and returned to the thumbnail on close; body scroll locked; preloads neighbouring images. Navigates only within the active filter.

### E. Services (bento grid) — `#services`
Five cards; on desktop the first (Weddings) spans two columns. Each card: icon, title, 1–2 line description, **Get Quote →** link. Hover: lift 4 px, `brand` border, soft blue shadow.

1. **Wedding & Pre-Wedding** — traditional and cinematic wedding films, couple portraits, multi-day coverage.
2. **Candid Photography & Videography** — unscripted storytelling and highlight reels.
3. **Maternity, Newborn & Baby Showers** — warm, comfortable studio and outdoor sessions.
4. **Events & Family Celebrations** — receptions, engagements, birthdays and milestones.
5. **Product, Industrial & Corporate** — precise commercial photography for Coimbatore businesses, plus album post-processing.

**Get Quote** scrolls to `#booking` and pre-selects the matching shoot-type pill(s) (e.g. Wedding card → *Wedding* + *Pre-Wedding*). Implement with shared state (React context or URL hash like `#booking?type=wedding`), not DOM hacks.

### F. The DSR Experience — `#about`
- Split layout: portrait image left (`philosophy_bride_portrait.jpg` or `process_couple_laughing.jpg`), story right. Stacks on mobile, image first.
- Copy themes (write fresh, ~120 words, no invented facts): Muralidharan is personally involved in every shoot; the team is quick to reply and easy to work with; signature **handcrafted album post-processing**.
- A 3-step mini process: **Plan** (call / WhatsApp) → **Shoot** → **Craft** (editing + album).
- **Before / After colour-grading slider:** two aligned images of the same frame (use a CSS-filter-flattened copy as "before" for now, flagged as a placeholder until the studio provides a real raw/graded pair). Draggable handle, also operable by keyboard: implement the handle as an `input[type=range]` or a `role="slider"` with `aria-valuenow`, arrow-key support, and visible labels "Before" / "After".

### G. Client love — `#reviews`
- Section on `midnight` (so the gold stars read clearly). Large **5.0 / 5** with five gold stars and "14 reviews on Google Maps", linking to the Google Maps listing.
- 3-card carousel (swipe on mobile, arrows + dots on desktop, auto-advance paused on hover/focus and off under reduced motion). Card themes: **premium album quality**, **responsive, friendly team**, **stress-free shoot day**.
- ⚠️ **Do not fabricate reviews.** Until real Google review text and first names are supplied (with the reviewers' consent), each card shows the theme as a heading plus a one-line summary, with no quote marks and no reviewer name. Structure `testimonials.ts` so real `{ quote, name, event }` entries can be dropped in later.

### H. Booking & inquiry — `#booking`
Split layout (form first on mobile, studio details second).

**Left — studio details:** address, hours, both phones (`tel:` links), WhatsApp, Instagram, and a Google Maps **iframe** (`loading="lazy"`, title attribute) for "DSR Photo Point Saibaba Colony K K Pudur Coimbatore 641038", plus a **Get Directions** link.

**Right — form fields:**
| Field | Control | Rules |
|---|---|---|
| Name | text | required, 2+ chars |
| Phone | tel, `inputMode="numeric"`, `+91` prefix shown | required, 10-digit Indian mobile (`^[6-9]\d{9}$`) |
| Shoot type | pill toggles (multi-select): Wedding, Pre-Wedding, Candid, Baby Shower, Maternity / Newborn, Product / Industrial, Corporate | at least one |
| Event date | native `input[type=date]`, `min` = today | optional ("Not fixed yet" checkbox) |
| Duration | select: Half day · Full day · Multi-day | optional |
| Deliverables | checkboxes: Printed luxury album, Cinematic reel, Edited photos, Raw footage | optional |
| Message | textarea, 500-char limit with counter | optional |

- Inline, accessible validation (`aria-invalid`, `aria-describedby`); errors appear on blur and on submit, never while the user is still typing.
- **Primary action — Send via WhatsApp** (most reliable channel, make it the visually dominant button): build the message in `lib/whatsapp.ts`, encode with `encodeURIComponent`, open `https://wa.me/919345143445?text=…` in a new tab. Message template:
  ```
  Hi DSR Photo Point! I'd like to check availability.
  Name: {name}
  Phone: +91 {phone}
  Shoot: {types}
  Date: {date | "Not fixed yet"} ({duration})
  Deliverables: {deliverables | "To discuss"}
  Note: {message}
  ```
  Omit lines for empty optional fields.
- **Secondary action — Send inquiry:** validate, then call one function `submitInquiry(data)` with a `// TODO: connect Formspree / Web3Forms / server action` comment, and show an animated success state. Don't claim delivery while no service is connected: in v1 the success copy is "Thanks, {name}! For the fastest reply, please also send this on WhatsApp." with the WhatsApp button repeated. Once a service is wired up, switch to "Received — we'll get back to you on +91 {phone}."
- Honeypot field for spam.

### I. Footer + floating actions
- Studio name (both names), full address, hours (Mon–Sat 9:00 AM–9:00 PM, Sunday closed, appointments recommended), both phones, Instagram, Justdial, Google Maps links, © year (computed).
- **Floating WhatsApp button** bottom-right (56 px, green `#25D366`, gentle pulse every few seconds, off under reduced motion). Respects `env(safe-area-inset-bottom)`. Hidden while the booking section is in view so it doesn't cover the form buttons.
- **Mobile only:** a slim sticky bottom bar appears after scrolling past the hero with two buttons — **Call** and **WhatsApp**. The floating button hides when this bar is visible (show one or the other, never both).

---

## 4. Motion
- Shared variants in `lib/motion.ts`: `fadeUp` (y 24 → 0, opacity 0 → 1, 0.6 s, ease `[0.22, 1, 0.36, 1]`), `stagger` (0.08 s).
- Sections reveal once with `whileInView`, `viewport={{ once: true, amount: 0.2 }}`.
- Primary blue CTA: subtle light sheen sweep on hover (like light across the logo's glossy letters); optional magnetic effect on desktop pointer only.
- Respect `prefers-reduced-motion` globally via `MotionConfig reducedMotion="user"` plus the specific cases above.
- Animate only `transform` and `opacity`.

---

## 5. Accessibility (must pass)
- Semantic landmarks, one `h1`, logical heading order, skip-to-content link.
- Every interactive element reachable and usable by keyboard with a visible focus ring (`brand` on ivory, `cyan` on midnight).
- Touch targets ≥ 44 × 44 px.
- Lightbox, drawer and carousel follow WAI-ARIA patterns (dialog / carousel).
- `lang="en-IN"` on `<html>`.

## 6. Performance targets
- Lighthouse mobile: **Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100**.
- LCP < 2.5 s on 4G, CLS < 0.05. Only the first hero image is `priority`; all others lazy-load. Convert local JPGs to WebP/AVIF via `next/image`.
- Map iframe loads lazily (or only after the user scrolls near it).

## 7. SEO & local search
- Metadata: title `DSR Photo Point | Wedding & Candid Photographer in Coimbatore`; description ~155 chars mentioning wedding, candid, maternity and commercial photography in Saibaba Colony, Coimbatore.
- Open Graph + Twitter card image (1200×630, generated via `opengraph-image`).
- **JSON-LD `LocalBusiness` / `PhotographyBusiness`** with name, alternateName, address, geo placeholder, telephone (both), openingHours `Mo-Sa 09:00-21:00`, `sameAs` (Instagram, Justdial), and `aggregateRating` 5.0 / 14 read from `site.ts`.
- `sitemap.ts`, `robots.ts`, canonical URL from an env var `NEXT_PUBLIC_SITE_URL`.

## 8. Assets
- Use the studio's existing images in `/images` first: copy them to `public/images/`, renamed to kebab-case without spaces or brackets (e.g. `gallery_ (3).webp` → `gallery-03.webp`). Assign categories in `portfolio.ts`; mark any guesses with `// TODO: confirm category`.
- Use Unsplash only to fill gaps (e.g. maternity, corporate), loaded via `images.unsplash.com` in `next.config` `remotePatterns`, each tagged `// PLACEHOLDER: replace with studio photo`.
- Logo: `logo_transparent.png` for dark backgrounds — compress it (it is 2.2 MB; target < 60 KB WebP at 2× display size). Don't use `logo.png` / `logo_alone.png` on the site (low resolution, and `logo.png` has an email address baked in). Generate the favicon and app icons from the camera mark.
- Skip `bucket_list_map_*.png` (unrelated).

## 9. Placeholders
Mark every placeholder in code with `// PLACEHOLDER:` so it can be found with one search, and list them in the README. Expected ones: testimonial quotes, before/after pair, some portfolio images, map coordinates, form-service key, production domain.

## 10. Business facts (`src/content/site.ts`)
```ts
export const site = {
  name: "DSR Photo Point",
  alternateName: "DSR Photos & Videos",
  owner: "Muralidharan",
  address: {
    street: "Village Complex, 2, 6th Street (Maniam Velappar 6th Street), Saibaba Colony, K. K. Pudur",
    city: "Coimbatore", region: "Tamil Nadu", postalCode: "641038", country: "IN",
  },
  phones: ["+91 93451 43445", "+91 98436 19091"],
  whatsapp: "919345143445",
  hours: "Monday–Saturday, 9:00 AM–9:00 PM (appointments recommended)",
  rating: { value: 5.0, count: 14, source: "Google Maps" },
  links: {
    instagram: "https://www.instagram.com/dsr.photopoint/",
    justdial: "https://www.justdial.com/Coimbatore/Dsr-Photos-Videos-KK-Pudur-back-to-kannan-department-store-Saibaba-Colony/0422PX422-X422-110224152524-D6N5_BZDET",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=DSR+Photo+Point+Saibaba+Colony+Coimbatore",
  },
} as const;
```

## 11. Definition of done
- [ ] `npm run build` (with `output: "export"`) succeeds with no errors or warnings.
- [ ] Looks correct at 360, 390, 768, 1024, 1440 px; no horizontal scroll at any width.
- [ ] Every CTA lands on the right place; **Get Quote** pre-selects the right shoot type.
- [ ] WhatsApp link opens with a correctly formatted, fully encoded message (test with Tamil characters and `&` in the message).
- [ ] Lightbox, drawer and slider fully keyboard-operable; reduced-motion respected.
- [ ] Lighthouse targets in §6 met.
- [ ] README covers: setup, where to edit content, placeholder list, how to connect a form service, how to deploy to Vercel.

Build section by section, starting with `site.ts`, layout, Navbar and Hero; confirm they render before moving on.
