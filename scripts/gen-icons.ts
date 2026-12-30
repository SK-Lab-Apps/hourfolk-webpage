/**
 * gen-icons.ts — the favicons, the touch icon, the two manifest icons and
 * site.webmanifest, from the app's icon (src/assets/brand/icon.png, copied by
 * `bun run sync`). The icon is the owner's own drawing, not from the art packs.
 *
 *   bun run gen:icons        # what it writes in public/ is committed
 *
 * The icon is pixel art: 32 squares each way. Every size made here is a whole
 * number of pixels for each square, so no square is ever smoothed:
 *   favicon.svg            the 32 by 32 squares as paths: crisp at any size
 *   favicon.ico            32 px, one pixel a square
 *   apple-touch-icon.png   180 px: five pixels a square, with a rim of the icon's own edge colour
 *   icon-192.png           six pixels a square
 *   icon-512.png           sixteen pixels a square
 */
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { DOMAIN, SITE_NAME, STORE_NAME, TAGLINE } from '../src/config';
import { PUBLIC, SRC } from './lib/repo';

const GRID = 32;
const source = join(SRC, 'assets', 'brand', 'icon.png');
const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
if (info.width !== info.height || info.width % GRID !== 0) throw new Error(`[gen-icons] the icon is ${info.width} by ${info.height}: expected a square of ${GRID} squares each way`);
const cell = info.width / GRID;
const at = (x: number, y: number) => {
  const i = (y * info.width + x) * 4;
  return [data[i]!, data[i + 1]!, data[i + 2]!, data[i + 3]!] as const;
};

// The 32 by 32 squares. Each must be one flat colour, or this is not the pixel art it is taken for.
const grid = Buffer.alloc(GRID * GRID * 4);
const hex: string[][] = [];
for (let gy = 0; gy < GRID; gy++) {
  hex.push([]);
  for (let gx = 0; gx < GRID; gx++) {
    const colour = at(gx * cell + (cell >> 1), gy * cell + (cell >> 1));
    for (const [dx, dy] of [[0, 0], [cell - 1, 0], [0, cell - 1], [cell - 1, cell - 1]] as const) {
      const corner = at(gx * cell + dx, gy * cell + dy);
      if (corner.some((channel, i) => channel !== colour[i])) throw new Error(`[gen-icons] square ${gx},${gy} of the icon is not one flat colour: is it still ${GRID} squares each way?`);
    }
    grid.set(colour, (gy * GRID + gx) * 4);
    hex[gy]!.push('#' + colour.slice(0, 3).map((channel) => channel.toString(16).padStart(2, '0')).join(''));
  }
}
const squares = () => sharp(grid, { raw: { width: GRID, height: GRID, channels: 4 } });
const png = (size: number) => squares().resize(size, size, { kernel: 'nearest' }).png({ compressionLevel: 9, palette: true });

await png(GRID * 6).toFile(join(PUBLIC, 'icon-192.png'));
await png(GRID * 16).toFile(join(PUBLIC, 'icon-512.png'));

// 180 is not a whole number of squares, so: five pixels a square (160) and a rim of ten in the icon's own corner colour.
const rim = hex[0]![0]!;
await squares()
  .resize(160, 160, { kernel: 'nearest' })
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: rim })
  .png({ compressionLevel: 9, palette: true })
  .toFile(join(PUBLIC, 'apple-touch-icon.png'));

// favicon.ico: one 32 by 32 PNG inside an ICO wrapper (every current browser reads it).
const png32 = await png(GRID).toBuffer();
const header = Buffer.alloc(6 + 16);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // an icon
header.writeUInt16LE(1, 4); // one picture
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // no palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // planes
header.writeUInt16LE(32, 12); // bits a pixel
header.writeUInt32LE(png32.length, 14); // size
header.writeUInt32LE(22, 18); // where it starts
await writeFile(join(PUBLIC, 'favicon.ico'), Buffer.concat([header, png32]));

// favicon.svg: one path for each colour, each run of squares along a row one rectangle.
const paths = new Map<string, string>();
for (let y = 0; y < GRID; y++) {
  for (let x = 0; x < GRID; ) {
    const colour = hex[y]![x]!;
    let end = x;
    while (end < GRID && hex[y]![end] === colour) end++;
    paths.set(colour, (paths.get(colour) ?? '') + `M${x} ${y}h${end - x}v1h-${end - x}z`);
    x = end;
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${GRID} ${GRID}" shape-rendering="crispEdges">${[...paths].map(([fill, d]) => `<path fill="${fill}" d="${d}"/>`).join('')}</svg>\n`;
await writeFile(join(PUBLIC, 'favicon.svg'), svg);

const manifest = {
  name: STORE_NAME,
  short_name: SITE_NAME,
  description: `${TAGLINE}. Every minute you stay focused becomes Glow for a small pixel village.`,
  start_url: '/',
  scope: '/',
  id: `${DOMAIN}/`,
  display: 'browser',
  background_color: '#141a2e',
  theme_color: '#0e1323',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
};
await writeFile(join(PUBLIC, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`[gen-icons] the icon is ${GRID} squares each way in ${paths.size} colours; wrote favicon.svg (${svg.length} bytes), favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png and site.webmanifest`);
