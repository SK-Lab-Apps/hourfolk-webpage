/**
 * gen-placeholders.ts — a drawn stand-in for each screenshot of the app that
 * has not been supplied yet (src/content/screens.ts), at the size of the real
 * thing, so that the layout, the picture pipeline and the checks are all
 * exercised before the screenshots arrive.
 *
 *   bun run gen:placeholders
 *
 * It only ever writes a file whose entry says `placeholder: true`: a real
 * screenshot is never touched. Each placeholder says on its face that it is
 * one. What it draws is the site's own lantern; nothing comes from the app.
 */
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { SCREENS, SCREEN_SIZE } from '../src/content/screens';
import store from '../src/data/app/store.json';
import { SRC, rel } from './lib/repo';
import { lantern, stars } from './lib/scene';
import { fit, textPaths } from './lib/type';

const { width: W, height: H } = SCREEN_SIZE;
const out = join(SRC, 'assets', 'screenshots');
await mkdir(out, { recursive: true });

let made = 0;
for (const screen of SCREENS) {
  if (!screen.placeholder) continue;
  const caption = store.screens.find((each) => each.n === screen.n)?.caption ?? '';
  const captionLines = fit('bold', caption, [84, 72, 60], W - 240, 3);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="#141a2e"/>
    <rect y="${H * 0.62}" width="${W}" height="${H * 0.38}" fill="#0e1323"/>
    ${stars(W, H * 0.6, 12, 40)}
    ${lantern(W / 2, H * 0.36, 24, 0.9)}
    ${textPaths('medium', [`Screenshot ${screen.n} of ${SCREENS.length}  ·  placeholder`], W / 2, 250, 50, '#f3c56b', { tracking: 2, align: 'center' })}
    ${textPaths('bold', [screen.name], W / 2, H * 0.66, 110, '#f2ead6', { align: 'center' })}
    ${textPaths('bold', captionLines.lines, W / 2, H * 0.66 + 190, captionLines.size, '#b9c0d4', { align: 'center' })}
    ${textPaths('medium', ['The real screen of the app goes here'], W / 2, H - 330, 46, '#7f89a6', { tracking: 2, align: 'center' })}
    <rect x="30" y="30" width="${W - 60}" height="${H - 60}" fill="none" stroke="#39446b" stroke-width="12" stroke-dasharray="48 36"/>
  </svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(join(out, screen.file));
  made++;
  console.log(`[gen-placeholders] ${rel(join(out, screen.file))}`);
}
console.log(`[gen-placeholders] ${made} placeholder(s) drawn; ${SCREENS.length - made} real screenshot(s) left alone`);
