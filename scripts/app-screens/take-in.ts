/**
 * take-in.ts — brings one finished screenshot of the app into the site, whole.
 *
 *   bun scripts/app-screens/take-in.ts <a picture in the work folder> <its number, 1 to 6>
 *
 * It is saved under the name src/content/screens.ts gives that number, packed
 * as small as a PNG goes without losing anything, and then read back and
 * compared with the picture it came from, pixel for pixel: the copy in the site
 * is the screen as the app drew it, or this fails. A picture of the wrong size
 * is refused. What the picture shows (`alt`) is yours to write in screens.ts.
 */
import { join } from 'node:path';
import sharp from 'sharp';
import { SCREENS, SCREEN_SIZE } from '../../src/content/screens';
import { SRC, rel } from '../lib/repo';

const [from, number] = process.argv.slice(2);
const screen = SCREENS.find((each) => each.n === Number(number));
if (!from || !screen) {
  console.error('usage: bun scripts/app-screens/take-in.ts <a picture in the work folder> <its number, 1 to 6>');
  process.exit(2);
}

const pixels = async (file: string) => sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

const taken = await pixels(from);
if (taken.info.width !== SCREEN_SIZE.width || taken.info.height !== SCREEN_SIZE.height) {
  console.error(`[take-in] ${from} is ${taken.info.width} by ${taken.info.height}; a screenshot is ${SCREEN_SIZE.width} by ${SCREEN_SIZE.height}`);
  process.exit(1);
}

const to = join(SRC, 'assets', 'screenshots', screen.file);
await sharp(from).png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(to);

const kept = await pixels(to);
if (kept.info.width !== taken.info.width || kept.info.height !== taken.info.height || !kept.data.equals(taken.data)) {
  console.error(`[take-in] ${rel(to)} is not the picture it was made from, pixel for pixel: do not use it`);
  process.exit(1);
}
console.log(`[take-in] ${rel(to)}: screenshot ${screen.n} (${screen.name}), ${Math.round(Bun.file(to).size / 1024)} KB, the same pixels as ${from}`);
