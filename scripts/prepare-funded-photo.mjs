#!/usr/bin/env node
/**
 * prepare-funded-photo.mjs
 *
 * Turns a raw deal photo into a web-ready, privacy-safe WebP for the
 * "Recently funded" cards.
 *
 * What it does:
 *   - Applies the camera's EXIF orientation, then drops ALL metadata
 *     (EXIF, GPS coordinates, camera/device info, XMP, IPTC, ICC comments).
 *     sharp writes no metadata unless .withMetadata()/.keepMetadata() is
 *     called, and this script never calls either.
 *   - Resizes to fit within 1600x1200 (never upscales).
 *   - Writes public/funded/<id>.webp
 *   - Re-reads the output and fails if any EXIF/XMP/IPTC block survived.
 *
 * Usage (from the repo root):
 *   node scripts/prepare-funded-photo.mjs <input-image> <deal-id>
 *
 * Example:
 *   node scripts/prepare-funded-photo.mjs ~/Downloads/IMG_1234.HEIC detroit-mi-2026-07
 *   -> public/funded/detroit-mi-2026-07.webp
 *
 * Then set on the matching entry in lib/data/funded-deals.ts:
 *   photo: '/funded/detroit-mi-2026-07.webp',
 *   alt: 'Duplex in Detroit, Michigan ...',
 *
 * BEFORE YOU PUBLISH A PHOTO: it must not show house numbers, street signs,
 * mailboxes with numbers, license plates, people, or anything else that
 * identifies the exact property or the borrower. Crop or choose another shot.
 *
 * Uses sharp, which is already installed as a dependency of Next.js; no paid
 * service or extra package is needed.
 */
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const MAX_WIDTH = 1600;
const MAX_HEIGHT = 1200;
const QUALITY = 80;

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function fail(message) {
  console.error(`Error: ${message}`);
  console.error('Usage: node scripts/prepare-funded-photo.mjs <input-image> <deal-id>');
  process.exit(1);
}

const [, , inputArg, idArg] = process.argv;
if (!inputArg || !idArg) fail('missing arguments.');
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(idArg)) {
  fail(`deal id "${idArg}" must be lowercase letters, numbers, and hyphens (e.g. detroit-mi-2026-07).`);
}

const inputPath = path.resolve(inputArg);
try {
  await stat(inputPath);
} catch {
  fail(`input file not found: ${inputPath}`);
}

const outDir = path.join(repoRoot, 'public', 'funded');
const outPath = path.join(outDir, `${idArg}.webp`);
await mkdir(outDir, { recursive: true });

const info = await sharp(inputPath, { failOn: 'error' })
  .rotate() // bake in EXIF orientation before the metadata is dropped
  .resize({ width: MAX_WIDTH, height: MAX_HEIGHT, fit: 'inside', withoutEnlargement: true })
  .webp({ quality: QUALITY, effort: 5 })
  .toFile(outPath);

// Verify nothing identifying survived.
const meta = await sharp(outPath).metadata();
const leaked = ['exif', 'xmp', 'iptc'].filter((key) => meta[key]);
if (leaked.length > 0) {
  fail(`metadata still present in output (${leaked.join(', ')}); not safe to publish.`);
}

console.log(`Wrote ${path.relative(repoRoot, outPath)} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB), metadata stripped.`);
console.log(`Set photo: '/funded/${idArg}.webp' on the matching entry in lib/data/funded-deals.ts.`);
console.log('Reminder: the photo must not show house numbers, street signs, plates, or people.');
