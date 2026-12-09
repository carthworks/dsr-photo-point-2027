import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "images");
const OUT_DIR = path.join(ROOT, "public", "images");
const APP_DIR = path.join(ROOT, "src", "app");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(APP_DIR, { recursive: true });

const SKIP = new Set([
  "bucket_list_map_1770112665671.png",
  "logo.png",
  "logo_alone.png",
  "logo_transparent.png",
  "logo_upgrade.png",
]);

function toKebabName(filename) {
  const ext = path.extname(filename).toLowerCase();
  const base = path.basename(filename, path.extname(filename));

  // Handle patterns like "gallery_ (3).webp" -> "gallery-03.webp"
  const parenMatch = base.match(/^([a-zA-Z0-9]+)[_\s-]*\((\d+)\)$/);
  if (parenMatch) {
    const prefix = parenMatch[1].toLowerCase();
    const num = parenMatch[2].padStart(2, "0");
    return `${prefix}-${num}${ext}`;
  }

  return (
    base
      .toLowerCase()
      .replace(/[_\s]+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") + ext
  );
}

async function processLogos() {
  // 1. Dark-surface logo from logo_transparent.png (< 60 KB WebP at 2x height ~128px)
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

  // 2. Light-surface logo from logo_upgrade.png (remove near-white background -> transparent WebP)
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
    // Soft alpha removal for near-white background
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

  // 3. Favicon (64x64) and Apple icon (180x180) on midnight navy background
  const resizedMark64 = await sharp(darkOut)
    .resize({ width: 52, height: 52, fit: "inside" })
    .toBuffer();

  await sharp({
    create: {
      width: 64,
      height: 64,
      channels: 4,
      background: { r: 12, g: 25, b: 50, alpha: 1 },
    },
  })
    .composite([{ input: resizedMark64, gravity: "center" }])
    .png()
    .toFile(path.join(APP_DIR, "icon.png"));

  const resizedMark180 = await sharp(darkOut)
    .resize({ width: 148, height: 148, fit: "inside" })
    .toBuffer();

  await sharp({
    create: {
      width: 180,
      height: 180,
      channels: 4,
      background: { r: 12, g: 25, b: 50, alpha: 1 },
    },
  })
    .composite([{ input: resizedMark180, gravity: "center" }])
    .png()
    .toFile(path.join(APP_DIR, "apple-icon.png"));

  console.log("Generated src/app/icon.png (64x64) and src/app/apple-icon.png (180x180)");
}

async function processPhotos() {
  const files = fs.readdirSync(SRC_DIR).sort();
  const manifest = [];

  for (const file of files) {
    if (SKIP.has(file)) continue;
    const srcPath = path.join(SRC_DIR, file);
    if (!fs.statSync(srcPath).isFile()) continue;

    const meta = await sharp(srcPath).metadata();
    if (!meta.width || !meta.height || meta.width < 250 || meta.height < 200) {
      console.log(`Skipping tiny image: ${file} (${meta.width}x${meta.height})`);
      continue;
    }

    const outName = toKebabName(file);
    const outPath = path.join(OUT_DIR, outName);

    // Copy / re-encode large JPGs cleanly while keeping original filename extension
    if (outName.endsWith(".jpg") || outName.endsWith(".jpeg")) {
      await sharp(srcPath)
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .jpeg({ quality: 82, progressive: true, mozjpeg: true })
        .toFile(outPath);
    } else if (outName.endsWith(".webp")) {
      await sharp(srcPath)
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(outPath);
    } else {
      fs.copyFileSync(srcPath, outPath);
    }

    const outMeta = await sharp(outPath).metadata();
    const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
    manifest.push({
      original: file,
      file: outName,
      width: outMeta.width,
      height: outMeta.height,
      kb: Number(kb),
    });
  }

  console.log("\nCopied & optimized images:");
  for (const item of manifest) {
    console.log(`  ${item.file} (${item.width}x${item.height}, ${item.kb} KB) <- ${item.original}`);
  }
}

await processLogos();
await processPhotos();
