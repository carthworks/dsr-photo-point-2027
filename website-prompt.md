Build a modern, luxury editorial website for **DSR Photo Point** (also known as DSR Photos & Videos), a premier wedding and commercial photography studio in Coimbatore, Tamil Nadu, led by Muralidharan.

### 1. Tech Stack & Setup
- **Framework**: Next  with Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion for smooth scroll reveals, hover states, and modal transitions
- **Responsiveness**: Mobile-first design with thumb-friendly CTAs (crucial for wedding clients browsing on phones)

---

### 2. Visual Aesthetic & "Vibe"
- **Theme**: Editorial Luxury meets Warm South Indian Elegance.
- **Color Palette**:
  - Primary Background: Warm Ivory / Alabaster (`#FAF8F5`)
  - Dark Contrast Sections: Deep Obsidian / Charcoal (`#141414`)
  - Accent: Muted Antique Gold (`#C6A25E`) for buttons, borders, and highlights
  - Text: Rich Espresso (`#1F1D1B`) on light; Soft Pearl (`#F5F2EB`) on dark
- **Typography**:
  - Headings: Elegant high-contrast serif (`Playfair Display` or `Cormorant Garamond`)
  - Body & UI: Clean geometric sans-serif (`Plus Jakarta Sans` or `Inter`)
- **Imagery**: Use curated, high-resolution Unsplash placeholder photos representing Indian weddings, candid couples, maternity shoots, and studio lighting.

---

### 3. Page Architecture & Sections

#### A. Sticky Glassmorphic Navbar
- Left: Minimalist serif logo **"DSR Photo Point"** with subtle subtext *"Coimbatore"*.
- Center: Smooth-scroll links (`Portfolio`, `Services`, `About`, `Reviews`, `Contact`).
- Right: Primary Gold CTA button (**"Book a Shoot"**) + subtle click-to-call phone icon.
- Mobile: Sleek slide-out full-screen drawer menu.

#### B. Cinematic Hero Section (Full Viewport)
- Full-bleed dark-tinted background image with a slow, subtle **Ken Burns zoom animation** (or 3-slide crossfade carousel of wedding, candid, and cinematic moments).
- **Trust Pill**: Floating glass badge above the headline: `★ 5.0 Rated on Google (14 Reviews) • Saibaba Colony, Coimbatore`.
- **Headline**: *"Framing Moments That Outlive Time."*
- **Subheadline**: *"Luxury wedding, candid, and commercial photography & videography in Coimbatore—crafted with passion by Muralidharan & team."*
- **Dual CTAs**:
  1. Primary (Gold solid): **"Check Date Availability"** (scrolls smoothly to the booking form)
  2. Secondary (Glass outline): **"Explore Portfolio"** (scrolls to gallery)
- Subtle animated scroll-down indicator at the bottom.

#### C. Trust & Stats Strip
- Clean horizontal bar on dark charcoal background highlighting:
  - **5.0 ★ Google Rating** (14 Verified Reviews)
  - **Custom Handcrafted Albums** (Signature Post-Processing)
  - **Full-Service Studio** (Weddings to Industrial)
  - **Mon–Sat | 9 AM – 9 PM** (Saibaba Colony, K. K. Pudur)

#### D. Interactive Portfolio Showcase (Masonry Grid + Lightbox)
- **Category Filter Tabs** with animated active underline:
  `All` | `Weddings & Pre-Wedding` | `Candid` | `Maternity & Baby` | `Events & Corporate`
- **Grid**: Responsive masonry layout. On hover, images scale gently (`1.04x`) with a dark gradient overlay revealing the shoot title and category.
- **Lightbox Modal**: Clicking any photo opens a full-screen, keyboard-navigable lightbox with Next/Prev arrows and a close button.

#### E. Services Section (Bento Grid / Interactive Cards)
Create 5 elevated cards with subtle hover lift, gold accent borders on hover, and a **"Get Quote →"** link that pre-selects that service in the contact form:
1. **Wedding & Pre-Wedding** – Traditional & cinematic wedding films, couple portraits, and multi-day coverage.
2. **Candid Photography & Videography** – Unscripted, raw emotional storytelling and highlight reels.
3. **Maternity, Newborn & Baby Showers** – Warm, comfortable studio and outdoor sessions.
4. **Events & Family Celebrations** – Receptions, engagements, birthdays, and milestone gatherings.
5. **Product, Industrial & Corporate** – High-precision commercial photography for Coimbatore businesses, plus professional album post-processing.

#### F. The DSR Experience (About Muralidharan & Album Craft)
- Split-screen section: Editorial portrait/behind-the-scenes image on the left, story on the right.
- Highlight **owner Muralidharan's** personal involvement, team responsiveness, and signature **premium album post-processing**.
- Include an interactive **"Before / After Color Grading"** drag slider to visually showcase their post-processing quality.

#### G. Client Love (Testimonials Carousel)
- Showcase the **5.0 / 5 Google Maps rating** prominently.
- 3-card interactive slider highlighting real strengths from their reviews: *premium album quality*, *responsive and friendly team*, and *stress-free shoot experience*.

#### H. Smart Interactive Booking & Inquiry Section (High-Conversion CTA)
- Split layout: Studio details & embedded Google Map placeholder on the left; interactive booking form on the right.
- **Form Fields**:
  - Name & Phone Number
  - **Shoot Type** (Selectable pill buttons: Wedding, Pre-Wedding, Candid, Baby Shower, Maternity/Newborn, Product/Industrial, Corporate)
  - **Event Date & Duration** (Date picker + dropdown: Half Day, Full Day, Multi-Day)
  - **Deliverables Needed** (Multi-select checkboxes: Printed Luxury Albums, Cinematic Reels, Edited Photos, Raw Footage)
  - Optional Message
- **Dual Submit Actions**:
  1. **"Send Inquiry"** (Shows an animated confirmation toast/state)
  2. **"Send Details via WhatsApp"** (Dynamically compiles the selected shoot type, date, duration, and deliverables into a pre-filled `https://wa.me/919345143445?text=...` URL for instant booking).

#### I. Footer & Floating Action Buttons
- **Studio Info**:
  - **DSR Photo Point (DSR Photos & Videos)**
  - **Address**: Village Complex, 2, 6th St (Maniam Velappar 6th Street), Saibaba Colony, K. K. Pudur, Coimbatore, Tamil Nadu 641038
  - **Hours**: Monday – Saturday, 9:00 AM – 9:00 PM *(Appointments recommended)*
  - **Phone / Bookings**: `+91 93451 43445` | `+91 98436 19091` (clickable `tel:` links)
- **Social & Listing Links**:
  - Instagram: `https://www.instagram.com/dsr.photopoint/`
  - Justdial: `https://www.justdial.com/Coimbatore/Dsr-Photos-Videos-KK-Pudur-back-to-kannan-department-store-Saibaba-Colony/0422PX422-X422-110224152524-D6N5_BZDET`
- **Floating WhatsApp Button**: Bottom-right subtle pulsing WhatsApp icon for instant chat.

---

### 4. Micro-Interactions & Polish
- Smooth scroll-reveal fade-ups (`staggerChildren`) as sections enter the viewport.
- Magnetic or subtle sheen hover effect on primary Gold CTA buttons.
- Smooth tab transitions using Framer Motion `layoutId`.
- Ensure accessible contrast ratios and zero layout shift on mobile.