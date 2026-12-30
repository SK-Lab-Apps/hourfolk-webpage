/**
 * gen-og.ts — the Open Graph pictures (1200 by 630), drawn at build.
 *
 *   bun run gen:og            # also run by `bun run build`
 *
 *   public/og.png                 the site's own card (committed)
 *   public/og/focus-timer.png     the timer
 *   public/og/timer/<n>.png       each timer page: its length as a clock
 *   public/og/learn/<slug>.png    each guide: its title
 *
 * Everything on them is drawn here: the site's lantern (src/content/art.ts)
 * and words set in Pixelify Sans from src/assets/fonts, turned into paths so
 * that no system font is involved. Nothing comes from the app's art. The
 * public/og/ folder is not committed; `bun run build` makes it again.
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { PRICE_LINE, SITE_NAME, TAGLINE } from '../src/config';
import { clock } from '../src/lib/text';
import { PUBLIC, SRC } from './lib/repo';
import { lantern, stars } from './lib/scene';
import { fit, textPaths } from './lib/type';

const W = 1200;
const H = 630;
const NIGHT = '#141a2e';
const DEEP = '#0e1323';
const INK = '#f2ead6';
const SOFT = '#b9c0d4';
const AMBER = '#f3c56b';

/** The night, the stars (kept clear of where the words go), a strip of deeper night along the foot, and the lantern at the right. */
const backdrop = (light = 1) => `
  <rect width="${W}" height="${H}" fill="${NIGHT}"/>
  ${stars(W, H - 120, 6, 34, { x: 40, y: 70, width: 700, height: 440 })}
  <rect y="${H - 96}" width="${W}" height="96" fill="${DEEP}"/>
  ${lantern(940, 300, 12, light)}`;

/** The name of the site along the foot of every card. */
const foot = (says: string) => `
  ${textPaths('bold', [SITE_NAME], 72, H - 70, 40, AMBER)}
  ${textPaths('medium', [says], 300, H - 64, 27, SOFT, { tracking: 1 })}`;

async function card(file: string, inner: string): Promise<void> {
  await mkdir(join(file, '..'), { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${inner}</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(file);
}

/** A card with a small heading over a title of up to three lines. */
function titled(label: string, title: string, footSays: string): string {
  const { size, lines } = fit('bold', title, [76, 68, 60, 52], 640, 3);
  const top = 150 + (3 - lines.length) * size * 0.5;
  return `${backdrop()}
    ${textPaths('medium', [label], 72, top - 66, 32, AMBER, { tracking: 1 })}
    ${textPaths('bold', lines, 72, top, size, INK, { lineHeight: 1.14 })}
    ${foot(footSays)}`;
}

const front = (file: string, body: string): string => {
  const block = body.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
  if (!block) throw new Error(`[gen-og] ${file} has no frontmatter`);
  return block;
};
const field = (block: string, name: string): string | undefined => block.match(new RegExp(`^${name}:\\s*(.+?)\\s*$`, 'm'))?.[1]?.replace(/^(['"])(.*)\1$/, '$2').replace(/\\"/g, '"');

const og = join(PUBLIC, 'og');
let made = 0;

// The site's own card.
{
  const { size, lines } = fit('bold', TAGLINE, [76, 68, 60], 640, 3);
  await card(
    join(PUBLIC, 'og.png'),
    `${backdrop()}
     ${textPaths('medium', ['A focus timer for iPhone'], 72, 104, 32, AMBER, { tracking: 1 })}
     ${textPaths('bold', lines, 72, 170, size, INK, { lineHeight: 1.14 })}
     ${foot(PRICE_LINE)}`,
  );
  made++;
}

// The timer, and a card for each timer page.
await card(join(og, 'focus-timer.png'), titled('In your browser', 'A focus timer that keeps the time and nothing else', PRICE_LINE));
made++;
const timersDir = join(SRC, 'content', 'timers');
for (const file of existsSync(timersDir) ? await readdir(timersDir) : []) {
  if (!/^\d+\.mdx$/.test(file)) continue;
  const minutes = Number(file.replace(/\.mdx$/, ''));
  await card(
    join(og, 'timer', `${minutes}.png`),
    `${backdrop()}
     ${textPaths('medium', ['Focus timer'], 72, 146, 32, AMBER, { tracking: 1 })}
     ${textPaths('bold', [clock(minutes * 60)], 66, 196, minutes >= 60 ? 170 : 220, INK)}
     ${foot(`${minutes} minutes · ${PRICE_LINE}`)}`,
  );
  made++;
}

// A card for each guide.
const guidesDir = join(SRC, 'content', 'guides');
for (const file of existsSync(guidesDir) ? await readdir(guidesDir) : []) {
  if (!file.endsWith('.mdx') || file.startsWith('_')) continue;
  const block = front(file, await readFile(join(guidesDir, file), 'utf8'));
  const title = field(block, 'title');
  if (!title) throw new Error(`[gen-og] ${file} has no title`);
  await card(join(og, 'learn', `${file.replace(/\.mdx$/, '')}.png`), titled('A guide to focusing', title, 'Checked against the research'));
  made++;
}

console.log(`[gen-og] drew ${made} card(s): public/og.png and public/og/`);
