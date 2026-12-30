/**
 * screenshots.ts — pictures of the built pages at 375 and 1440 pixels wide,
 * written to .screenshots/ (not committed). For each page: the whole page, and
 * the first screen alone, for judging what is above the fold. A page with the
 * timer on it is also taken with the lantern lit, twelve minutes in, and at
 * the end, when it says what the session would have earned. The first screens
 * are also laid side by side on two sheets, one for each width, for looking
 * over the whole site at a glance. Every figure in a guide is taken by itself
 * as a phone shows it, and the figures are laid side by side on a third sheet:
 * a figure is drawn by hand, and a label that runs into another shows there.
 * Needs a built dist/ and a local Chrome.
 *
 *   bun run screenshots                    # the pages that set the pattern
 *   bun run screenshots home timer/25      # only these (no leading slash: see pageArg)
 *   bun run screenshots all                # every page
 */
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { builtPages, launch, pageArg, pageName, requireChrome } from './lib/chrome';
import { REPO, rel } from './lib/repo';
import { startServer } from './serve';

const chrome = requireChrome('screenshots');
const OUT = join(REPO, '.screenshots');
await mkdir(OUT, { recursive: true });

const asked = process.argv.slice(2);
const all = await builtPages();
const firstOf = (prefix: string) => all.find((path) => path.startsWith(prefix));
const pattern = ['/', '/focus-timer', firstOf('/timer/'), '/learn', firstOf('/learn/'), '/support', '/privacy', '/terms', '/404'].filter((path): path is string => !!path);
const pages = asked.length === 0 ? pattern : asked[0] === 'all' ? all : asked.map((arg) => pageArg(arg, 'screenshots'));

const sizes = [
  { width: 375, height: 812, tag: 'mobile', mobile: true, scale: 2 },
  { width: 1440, height: 1000, tag: 'desktop', mobile: false, scale: 1 },
];

/** The first screens taken in this run, for the two sheets, and the figures, for theirs. */
const folds: Record<string, string[]> = { mobile: [], desktop: [] };
const figures: string[] = [];

/** Lays pictures of one size side by side, a few to a row, each `width` pixels wide. */
async function sheet(files: string[], out: string, width: number, columns: number, what = 'first screens') {
  if (files.length === 0) return;
  const gap = 24;
  const tiles = await Promise.all(files.map((file) => sharp(file).resize({ width }).png().toBuffer({ resolveWithObject: true })));
  const height = Math.max(...tiles.map((tile) => tile.info.height));
  const rows = Math.ceil(tiles.length / columns);
  await sharp({ create: { width: gap + columns * (width + gap), height: gap + rows * (height + gap), channels: 3, background: '#39446b' } })
    .composite(tiles.map((tile, i) => ({ input: tile.data, left: gap + (i % columns) * (width + gap), top: gap + Math.floor(i / columns) * (height + gap) })))
    .png()
    .toFile(out);
  console.log(`[screenshots] ${rel(out)}: ${files.length} ${what}`);
}

const port = 4399;
const server = startServer(port);
const browser = await launch(chrome);
try {
  for (const path of pages) {
    for (const size of sizes) {
      const page = await browser.newPage();
      await page.setViewport({ width: size.width, height: size.height, deviceScaleFactor: size.scale, isMobile: size.mobile, hasTouch: size.mobile });
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await page.goto(`http://localhost:${port}${path}`, { waitUntil: 'networkidle0' });
      // Pictures below the fold load lazily: ask for them all, so the whole page is in the capture.
      await page.evaluate(async () => {
        document.querySelectorAll('img[loading="lazy"]').forEach((img) => img.setAttribute('loading', 'eager'));
        await Promise.all(Array.from(document.images, (img) => (img.complete ? null : new Promise((done) => img.addEventListener('load', done, { once: true })))));
        await document.fonts.ready;
        await new Promise((done) => setTimeout(done, 250));
      });
      const base = join(OUT, `${pageName(path)}-${size.tag}`);
      await page.screenshot({ path: `${base}-fold.png`, fullPage: false });
      folds[size.tag]!.push(`${base}-fold.png`);
      await page.screenshot({ path: `${base}.png`, fullPage: true });
      console.log(`[screenshots] ${rel(base)}.png (and -fold)`);
      // Each figure by itself, as a phone shows it: the narrowest it will ever be drawn.
      if (size.mobile) {
        for (const [i, figure] of (await page.$$('figure.fig')).entries()) {
          const file = join(OUT, `${pageName(path)}-figure-${i + 1}.png`);
          await figure.screenshot({ path: file });
          figures.push(file);
        }
      }
      // The timer, running and done: the page's clock is moved on, which is all a timer that counts from its end needs.
      if (await page.$('[data-timer] [data-go]')) {
        const pass = async (minutes: number) => {
          await page.evaluate((ms) => {
            const w = window as unknown as { __ahead?: number; __now?: () => number };
            w.__now ??= Date.now.bind(Date);
            w.__ahead = (w.__ahead ?? 0) + ms;
            Date.now = () => w.__now!() + w.__ahead!;
          }, minutes * 60_000);
          await new Promise((done) => setTimeout(done, 700));
        };
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.click('[data-timer] [data-go]');
        await pass(12);
        await page.screenshot({ path: `${base}-running.png`, fullPage: false });
        folds[size.tag]!.push(`${base}-running.png`);
        await pass(120);
        await page.evaluate(() => document.querySelector('[data-done]')?.scrollIntoView({ block: 'center' }));
        await page.screenshot({ path: `${base}-done.png`, fullPage: false });
        folds[size.tag]!.push(`${base}-done.png`);
        console.log(`[screenshots] ${rel(base)}-running.png and -done.png`);
      }
      await page.close();
    }
  }
  await sheet(folds.mobile!, join(OUT, 'sheet-375.png'), 375, 7);
  await sheet(folds.desktop!, join(OUT, 'sheet-1440.png'), 720, 4);
  await sheet(figures, join(OUT, 'sheet-figures.png'), 560, 3, 'figures');
} finally {
  await browser.close();
  await server.stop(true);
}
