import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "images");
const OUT_DIR = path.join(ROOT, "public", "images");
const PUBLIC_DIR = path.join(ROOT, "public");
const APP_DIR = path.join(ROOT, "src", "app");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_DIR, { recursive: true });
fs.mkdirSync(APP_DIR, { recursive: true });

const SKIP = new Set([
  "bucket_list_map_1770112665671.png",
  "logo.png",
  "logo_alone.png",
  "logo_transparent.png",
  "logo_upgrade.png",
]);

const SPECIAL_NAMES = new Map([
  ["gallery_ (2).jpg", "gallery-baby-purple.webp"],
  ["gallery_ (3).jpg", "gallery-beach-sunset.webp"],
  ["gallery-02.jpg", "gallery-baby-purple.webp"],
  ["gallery-03.jpg", "gallery-beach-sunset.webp"],
]);

const WIDE_HERO_NAMES = new Set([
  "hero-couple-grass.webp",
  "slider-wedding.webp",
  "slider-fashion.webp",
  "slider-portrait.webp",
]);

const PUBLIC_ONLY_SOURCES = [
  "bride_pulls_groom_funny01.jpg",
  "car01.jpg",
  "isha_lordshiva.jpg",
  "murali_01.jpg",
];

function toWebpName(filename) {
  if (SPECIAL_NAMES.has(filename)) {
    return SPECIAL_NAMES.get(filename);
  }
  const base = path.basename(filename, path.extname(filename));

  // Handle patterns like "gallery_ (3).webp" -> "gallery-03.webp"
  const parenMatch = base.match(/^([a-zA-Z0-9]+)[_\s-]*\((\d+)\)$/);
  if (parenMatch) {
    const prefix = parenMatch[1].toLowerCase();
    const num = parenMatch[2].padStart(2, "0");
    return `${prefix}-${num}.webp`;
  }

  return (
    base
      .toLowerCase()
      .replace(/[_\s]+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") + ".webp"
  );
}

async function processLogosAndIcons() {
  // 1. Dark-surface logo from logo_transparent.png
  const darkSrc = path.join(SRC_DIR, "logo_transparent.png");
  const darkOut = path.join(OUT_DIR, "logo-dark.webp");
  await sharp(darkSrc)
    .trim()
    .resize({ height: 128, withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(darkOut);

  const darkMeta = await sharp(darkOut).metadata();
  const darkKb = (fs.statSync(darkOut).size / 1024).toFixed(1);
  console.log(`logo-dark.webp: ${darkMeta.width}x${darkMeta.height} (${darkKb} KB)`);

  // 2. Light-surface logo from logo_upgrade.png
  const lightSrc = path.join(SRC_DIR, "logo_upgrade.png");
  const lightOut = path.join(OUT_DIR, "logo-light.webp");
  const { data, info } = await sharp(lightSrc)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels = Buffer.from(data);
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    if (r > 242 && g > 242 && b > 242) {
      pixels[i + 3] = 0;
    } else if (r > 225 && g > 225 && b > 225) {
      const avg = (r + g + b) / 3;
      const factor = Math.max(0, Math.min(1, (242 - avg) / 17));
      pixels[i + 3] = Math.round(pixels[i + 3] * factor);
    }
  }

  await sharp(pixels, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim()
    .resize({ height: 128, withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(lightOut);

  const lightMeta = await sharp(lightOut).metadata();
  const lightKb = (fs.statSync(lightOut).size / 1024).toFixed(1);
  console.log(`logo-light.webp: ${lightMeta.width}x${lightMeta.height} (${lightKb} KB)`);

  // 3. App & PWA icons on midnight navy background (#0C1932)
  const iconSpecs = [
    { size: 64, markSize: 52, out: path.join(APP_DIR, "icon.png") },
    { size: 180, markSize: 148, out: path.join(APP_DIR, "apple-icon.png") },
    { size: 192, markSize: 156, out: path.join(PUBLIC_DIR, "icon-192.png") },
    { size: 512, markSize: 416, out: path.join(PUBLIC_DIR, "icon-512.png") },
  ];

  for (const spec of iconSpecs) {
    const resizedMark = await sharp(darkSrc)
      .trim()
      .resize({ width: spec.markSize, height: spec.markSize, fit: "inside" })
      .toBuffer();

    await sharp({
      create: {
        width: spec.size,
        height: spec.size,
        channels: 4,
        background: { r: 12, g: 25, b: 50, alpha: 1 },
      },
    })
      .composite([{ input: resizedMark, gravity: "center" }])
      .png({ compressionLevel: 9 })
      .toFile(spec.out);
  }

  console.log("Generated icon.png (64), apple-icon.png (180), icon-192.png (192), icon-512.png (512)");
}

async function generateOgImage() {
  const ogSvg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B0F17"/>
      <stop offset="55%" stop-color="#0C1932"/>
      <stop offset="100%" stop-color="#1F3E73"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#1A5FCC"/>
      <stop offset="100%" stop-color="#35E7FD"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="80" y="76" width="48" height="6" rx="3" fill="url(#accent)"/>
  <text x="142" y="86" fill="#25A4F0" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="5">DSR PHOTO POINT</text>
  <rect x="820" y="54" width="300" height="46" rx="23" fill="#0C1932" fill-opacity="0.7" stroke="#25A4F0" stroke-opacity="0.4"/>
  <path d="M848 68l3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3 1.2-6.9-5-4.9 6.9-1z" fill="#C6A25E"/>
  <text x="870" y="83" fill="#F5F2EB" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="600">5.0 on Google · 14 reviews</text>
  <text x="80" y="250" fill="#FAF8F5" font-family="Georgia, serif" font-size="68" font-weight="600">Framing Moments</text>
  <text x="80" y="330" fill="#FAF8F5" font-family="Georgia, serif" font-size="68" font-weight="600">That Outlive Time.</text>
  <text x="80" y="395" fill="#CBD5E1" font-family="Segoe UI, Arial, sans-serif" font-size="26">Wedding, candid &amp; commercial photography &amp; films in</text>
  <text x="80" y="432" fill="#CBD5E1" font-family="Segoe UI, Arial, sans-serif" font-size="26">Saibaba Colony, Coimbatore — Muralidharan &amp; team.</text>
  <line x1="80" y1="510" x2="1120" y2="510" stroke="#C6A25E" stroke-opacity="0.35" stroke-width="1"/>
  <text x="80" y="556" fill="#94A3B8" font-family="Segoe UI, Arial, sans-serif" font-size="20">Saibaba Colony · K. K. Pudur · Coimbatore</text>
  <text x="1120" y="556" text-anchor="end" fill="#35E7FD" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600">+91 93451 43445</text>
</svg>`;

  const ogOut = path.join(PUBLIC_DIR, "og-image.png");
  await sharp(Buffer.from(ogSvg))
    .png({ compressionLevel: 9, palette: true })
    .toFile(ogOut);

  const ogKb = (fs.statSync(ogOut).size / 1024).toFixed(1);
  console.log(`Generated public/og-image.png (1200x630, ${ogKb} KB)`);
}

async function encodeWebpUnderLimit(inputBuffer, outPath, maxWidth) {
  const attempts = [
    { width: maxWidth, quality: 75 },
    { width: maxWidth, quality: 64 },
    { width: Math.min(maxWidth, 840), quality: 60 },
  ];

  for (const attempt of attempts) {
    await sharp(inputBuffer)
      .rotate()
      .resize({ width: attempt.width, withoutEnlargement: true })
      .webp({ quality: attempt.quality, effort: 6 })
      .toFile(outPath);

    const bytes = fs.statSync(outPath).size;
    if (bytes <= 165 * 1024) {
      break;
    }
  }
}

async function processPhotos() {
  const sources = [];

  for (const file of fs.readdirSync(SRC_DIR).sort()) {
    if (SKIP.has(file)) continue;
    const srcPath = path.join(SRC_DIR, file);
    if (!fs.statSync(srcPath).isFile()) continue;
    sources.push({ file, srcPath });
  }

  for (const file of PUBLIC_ONLY_SOURCES) {
    const srcPath = path.join(OUT_DIR, file);
    if (fs.existsSync(srcPath)) {
      sources.push({ file, srcPath });
    }
  }

  const manifest = [];

  for (const { file, srcPath } of sources) {
    const inputBuffer = fs.readFileSync(srcPath);
    const meta = await sharp(inputBuffer).metadata();
    if (!meta.width || !meta.height || meta.width < 250 || meta.height < 200) {
      console.log(`Skipping tiny image: ${file} (${meta.width}x${meta.height})`);
      continue;
    }

    const outName = toWebpName(file);
    const outPath = path.join(OUT_DIR, outName);
    const maxWidth = WIDE_HERO_NAMES.has(outName) ? 1280 : 960;

    await encodeWebpUnderLimit(inputBuffer, outPath, maxWidth);

    const outMeta = await sharp(outPath).metadata();
    const kb = Number((fs.statSync(outPath).size / 1024).toFixed(1));
    manifest.push({
      original: file,
      file: outName,
      width: outMeta.width,
      height: outMeta.height,
      kb,
    });
  }

  // Remove old .jpg/.jpeg files from public/images/ now that all are .webp
  for (const file of fs.readdirSync(OUT_DIR)) {
    if (file.endsWith(".jpg") || file.endsWith(".jpeg")) {
      fs.unlinkSync(path.join(OUT_DIR, file));
      console.log(`Removed superseded JPEG: public/images/${file}`);
    }
  }

  console.log("\nOptimized WebP images:");
  for (const item of manifest) {
    console.log(`  ${item.file} (${item.width}x${item.height}, ${item.kb} KB) <- ${item.original}`);
  }
}

await processLogosAndIcons();
await generateOgImage();
await processPhotos();
