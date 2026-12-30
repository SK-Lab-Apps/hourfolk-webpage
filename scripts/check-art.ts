/**
 * check-art.ts — the art rule, enforced. Run by `bun run check` and by
 * `bun run build`.
 *
 * The village's pixel art comes from art packs the owner bought. Their licence
 * allows the art in the app and forbids passing the files on, changed or not.
 * So nothing from the app's assets/packs/ may be in this site in any form: no
 * sprite sheet, no single sprite, no cut-out, no recoloured copy. The village
 * appears here only as whole screenshots of the app.
 *
 * What this checks:
 *
 *   1. Where every picture came from. Each image file in src/ and public/
 *      must be one this script knows the origin of (PROVENANCE below). A
 *      picture nobody can account for fails, wherever it came from.
 *   2. That every screenshot is a whole screen: exactly the size of the App
 *      Store's 6.9-inch iPhone. A piece cut out of one would not be.
 *   3. That no picture here is a file from the packs: not byte for byte, and
 *      not pixel for pixel after decoding (which catches a copy that was only
 *      saved again in another format). This is done for src/, public/ and,
 *      when there is one, dist/. It needs the app beside the site
 *      (../hourfolk, or HOURFOLK_APP_DIR); on Vercel, where there is only
 *      this repository, it says it was skipped.
 *   4. That the heading font is the app's own two files, with the joined
 *      letters switched off (src/assets/fonts and public/fonts).
 *
 * The packs are opened here only to be compared against: nothing is kept but
 * a hash of each file, in .cache/ (not committed), so the next run is quick.
 */
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import opentype from 'opentype.js';
import sharp from 'sharp';
import wawoff2 from 'wawoff2';
import { SCREEN_SIZE } from '../src/content/screens';
import { LEAST_OPENING_OF_C, ligaLookups, openingOfC } from './lib/fonts';
import { APP, DIST, PACKS, PUBLIC, REPO, SRC, appIsHere, finish, rel, walk } from './lib/repo';

const IMAGE = /\.(png|jpe?g|webp|avif|gif|svg|ico|bmp|tiff?)$/i;
const RASTER = /\.(png|jpe?g|webp|avif|gif|bmp|tiff?)$/i;

/** Every picture in the repository, and where it came from. A new picture needs a line here, and a true one. */
const PROVENANCE: readonly { match: RegExp; from: string }[] = [
  { match: /^src\/assets\/brand\/icon\.png$/, from: "the app's icon (its assets/app/icon.png): the owner's own drawing, copied by `bun run sync`" },
  { match: /^src\/assets\/screenshots\/\d-[a-z]+\.png$/, from: 'a whole screenshot of the app, or the placeholder drawn for it by `bun run gen:placeholders` (src/content/screens.ts)' },
  { match: /^public\/(favicon\.(ico|svg)|apple-touch-icon\.png|icon-(192|512)\.png)$/, from: 'made from the app icon by `bun run gen:icons`' },
  { match: /^public\/og\.png$/, from: "drawn by `bun run gen:og` from the site's own lantern and words" },
  { match: /^public\/og\/.+\.png$/, from: "drawn by `bun run gen:og` from the site's own lantern and words" },
  { match: /^public\/badges\/download-on-the-app-store\.svg$/, from: "Apple's own App Store badge, unmodified" },
];

const problems: string[] = [];
const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
/** A hash of what a picture looks like: its size and every pixel, whatever format it was saved in. */
async function pixels(file: string): Promise<string | null> {
  try {
    const { data, info } = await sharp(file, { pages: 1 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    return `${info.width}x${info.height}:${sha(data)}`;
  } catch {
    return null; // not a picture sharp can read (an .ico, an .svg): compared byte for byte only
  }
}

// ── 1. where every picture came from ────────────────────────────────────────────
const ours = [...(await walk(SRC)), ...(await walk(PUBLIC))].filter((file) => IMAGE.test(file));
for (const file of ours) {
  const where = rel(file);
  if (!PROVENANCE.some((entry) => entry.match.test(where))) problems.push(`${where}: nobody knows where this picture came from. If it is yours to use, say so in PROVENANCE (scripts/check-art.ts); if it is from the app's art packs, it may not be here`);
}

// ── 2. every screenshot is a whole screen ───────────────────────────────────────
for (const file of await walk(join(SRC, 'assets', 'screenshots'))) {
  if (!RASTER.test(file)) continue;
  const { width, height } = await sharp(file).metadata();
  if (width !== SCREEN_SIZE.width || height !== SCREEN_SIZE.height) problems.push(`${rel(file)}: is ${width} by ${height}; a screenshot of the app is a whole screen, ${SCREEN_SIZE.width} by ${SCREEN_SIZE.height}`);
}

// ── 3. nothing here is a file from the packs ────────────────────────────────────
let compared = 'the comparison with the art packs was skipped: the app is not beside the site (on Vercel it never is)';
if (appIsHere() && existsSync(PACKS)) {
  type Entry = { size: number; mtime: number; bytes: string; pixels: string | null };
  const cacheFile = join(REPO, '.cache', 'packs.json');
  const cache: Record<string, Entry> = existsSync(cacheFile) ? JSON.parse(await readFile(cacheFile, 'utf8')) : {};
  const fresh: Record<string, Entry> = {};
  const byBytes = new Map<string, string>();
  const byPixels = new Map<string, string>();
  const packFiles = await walk(PACKS);
  for (const file of packFiles) {
    const key = rel(file, APP);
    const info = await stat(file);
    const kept = cache[key];
    const entry: Entry = kept && kept.size === info.size && kept.mtime === info.mtimeMs ? kept : { size: info.size, mtime: info.mtimeMs, bytes: sha(await readFile(file)), pixels: RASTER.test(file) ? await pixels(file) : null };
    fresh[key] = entry;
    byBytes.set(entry.bytes, key);
    if (entry.pixels) byPixels.set(entry.pixels, key);
  }
  await mkdir(join(REPO, '.cache'), { recursive: true });
  await writeFile(cacheFile, JSON.stringify(fresh));

  const built = existsSync(DIST) ? (await walk(DIST)).filter((file) => IMAGE.test(file)) : [];
  for (const file of [...ours, ...built]) {
    const where = rel(file);
    const same = byBytes.get(sha(await readFile(file)));
    if (same) {
      problems.push(`${where}: is the same file, byte for byte, as the app's ${same}. The art packs may not be passed on`);
      continue;
    }
    const look = RASTER.test(file) ? await pixels(file) : null;
    const twin = look ? byPixels.get(look) : undefined;
    if (twin) problems.push(`${where}: is the same picture, pixel for pixel, as the app's ${twin}. The art packs may not be passed on`);
  }
  compared = `none of ${ours.length + built.length} pictures is one of the ${packFiles.length} files in the art packs`;
}

// ── 4. the heading font is the app's own, with its joined letters off and a C that reads as one ──
const fontFiles = [...(await walk(join(SRC, 'assets', 'fonts'))), ...(await walk(join(PUBLIC, 'fonts')))].filter((file) => /\.(ttf|otf|woff2)$/i.test(file));
if (fontFiles.length === 0) problems.push('no font files in src/assets/fonts or public/fonts: run `bun run sync`');
for (const file of fontFiles) {
  const read = await readFile(file);
  const bytes = extname(file).toLowerCase() === '.woff2' ? await wawoff2.decompress(read) : read;
  const font = opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer);
  const joins = ligaLookups(font);
  if (joins > 0) problems.push(`${rel(file)}: still joins letters (its "liga" feature points at ${joins} lookup(s)), so "fi" would be drawn as one shape that reads as a capital A. Use the app's own font files: run \`bun run sync\``);
  const opening = openingOfC(font);
  if (opening < LEAST_OPENING_OF_C) problems.push(`${rel(file)}: the opening of its capital C is ${(opening * 100).toFixed(1)}% of the letter's size, so "Coming soon" would read as "Ooming soon". The site uses the app's Medium file only, never the Bold: take this file out`);
  if (!existsSync(join(file, '..', 'OFL.txt'))) problems.push(`${rel(file)}: its licence (OFL.txt) is not beside it`);
}

finish('check-art', problems, `every picture is accounted for; ${compared}; ${fontFiles.length} font files have their joined letters off and a capital C that reads as one`);
