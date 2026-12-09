# DSR Photo Point — Website 2027

Production-ready, static-exportable single-page marketing website for **DSR Photo Point** (`DSR Photos & Videos`), a wedding, candid, and commercial photography studio in Saibaba Colony / K. K. Pudur, Coimbatore, led by **Muralidharan**.

## Tech Stack

- **Framework:** Next.js App Router + TypeScript (`output: "export"` static export)
- **Styling:** Tailwind CSS v4 with contrast-checked colour tokens derived from the DSR logo
- **Typography:** `next/font/google` — **Fraunces** (modern optical-size editorial serif for headings) + **Plus Jakarta Sans** (clean geometric UI/body sans), `display: swap`
- **Motion:** `motion` (Framer Motion) with global `<MotionConfig reducedMotion="user">`
- **Icons:** `lucide-react` + inline SVG brand marks for WhatsApp & Instagram
- **Testing:** Vitest + React Testing Library + jsdom

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Useful Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server (Turbopack) |
| `npm run build` | Build static production bundle into `out/` |
| `npm run lint` | Run ESLint (`core-web-vitals` + TypeScript rules) |
| `npm run typecheck` | Run TypeScript strict type checking (`tsc --noEmit`) |
| `npm run test` | Run Vitest unit & component test suite |
| `npm audit` | Verify zero known dependency vulnerabilities |

## Where to Edit Content

All studio data is centralised so nothing is hard-coded twice:

- **Business facts** (name, phones, address, hours, rating, social/map links, domain): `src/content/site.ts`
- **Portfolio photos, YouTube films & categories:** `src/content/portfolio.ts` (images live in `public/images/`; add YouTube videos by setting `mediaType: "video"` and `youtubeId` to an 11-character video ID or any YouTube URL)
- **Services & booking pre-selection:** `src/content/services.ts`
- **Client highlights / reviews:** `src/content/testimonials.ts`
- **WhatsApp message template:** `src/lib/whatsapp.ts`

## Placeholders to Replace Before Launch

Search the codebase for `// PLACEHOLDER:` (or `// TODO: confirm category`) to find every item:

1. **Production domain (`NEXT_PUBLIC_SITE_URL`)** — `src/content/site.ts` (set in Vercel environment variables).
2. **Exact studio GPS coordinates** — `src/content/site.ts` (`geo.latitude` / `geo.longitude`).
3. **Portfolio placeholders & category verification** — `src/content/portfolio.ts`:
   - 2 Maternity & Baby Unsplash placeholders (`maternity-placeholder-1`, `maternity-placeholder-2`)
   - 1 Corporate Unsplash placeholder (`corporate-placeholder-1`)
   - Local `gallery-01`..`gallery-09` category assignments marked `// TODO: confirm category`.
4. **Before / After colour-grading pair** — `src/content/portfolio.ts` & `src/components/BeforeAfter.tsx` (currently uses a flat-filtered copy of `process-couple-laughing.jpg` until an authentic RAW vs graded pair is supplied).
5. **Client review quotes** — `src/content/testimonials.ts` (currently shows factual theme summaries with no fabricated quotes; populate `quote`, `name`, `event` once reviewer consent is obtained).
6. **Optional form backend** — `submitInquiry()` in `src/components/Booking.tsx`.

## Connecting a Form Service (Optional)

WhatsApp is the primary enquiry channel and works with zero backend. To also receive enquiries by email via **Formspree** or **Web3Forms**:

1. Open `src/components/Booking.tsx` and locate `submitInquiry(data)`.
2. Uncomment the `fetch(...)` block and paste your Formspree/Web3Forms endpoint.
3. Update the `connect-src` directive in `vercel.json` to allow your form service domain (e.g. `https://formspree.io`).
4. Update the confirmation message in `Booking.tsx` to `"Received — we'll get back to you on +91 ..."`.

## Security Hardening Included

- **Zero npm vulnerabilities** verified via `npm audit`.
- **HTTP security headers** in `vercel.json`: strict `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy`.
- **XSS-safe JSON-LD** via `safeJsonLd()` escaping `<`, `>`, `&`, and line separators.
- **Allowlisted WhatsApp navigation** (`openWhatsAppSafely`) enforcing `https://wa.me/...` and `noopener,noreferrer`.
- **Hardened Google Maps iframe** with `sandbox`, `referrerPolicy`, and `loading="lazy"`.
- **Form spam protection & sanitization** via a hidden honeypot field, strict Indian mobile regex (`^[6-9]\d{9}$`), max-length caps, and control-character stripping.

## Deploying to Vercel

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add environment variable `NEXT_PUBLIC_SITE_URL` once your custom domain is live (e.g. `https://dsrphotopoint.in`). On preview/default `*.vercel.app` deployments, `src/content/site.ts` resolves the active Vercel URL automatically.
4. Deploy — Vercel automatically detects Next.js, runs `src/proxy.ts` for per-request nonce CSP and cross-origin isolation headers, and serves optimized AVIF/WebP images.

## DNS & Custom Domain Security (`dsrphotopoint.in`)

Email authentication and Certificate Authority Authorization must be configured at the DNS registrar / DNS provider for `dsrphotopoint.in` (they cannot be set in Next.js or on `*.vercel.app`):

| Record Type | Host / Name | Value | Purpose |
|---|---|---|---|
| `TXT` | `@` | `v=spf1 -all` | Block unauthorized senders when the domain has no mail servers (or replace with your mail host's `include:` if email is added later) |
| `TXT` | `_dmarc` | `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s` | Reject spoofed email claiming to originate from the domain |
| `CAA` | `@` | `0 issue "letsencrypt.org"` | Restrict SSL certificate issuance to Let's Encrypt (used by Vercel) |
