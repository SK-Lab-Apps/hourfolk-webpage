/**
 * check-overflow.ts — opens every built page in Chrome at 375 and 768 pixels
 * wide and fails if the page scrolls sideways, or anything sticks out past the
 * edge of the screen. Things inside a box that scrolls by itself (a table, the
 * strip of screenshots) are allowed to be wider than the screen.
 *
 * While it has every page open it checks two more things that only a real
 * browser can show, under the same headers production sends:
 *   - that the page asks no other origin for anything at all, and
 *   - that it logs no error (a blocked request, a broken script).
 *
 * Needs a built dist/ and a local Chrome.
 *
 *   bun run check-overflow
 */
import { builtPages, launch, requireChrome } from './lib/chrome';
import { finish } from './lib/repo';
import { startServer } from './serve';

const chrome = requireChrome('check-overflow');
const paths = await builtPages();
const port = 4396;
const origin = `http://localhost:${port}`;
const server = startServer(port);
const browser = await launch(chrome);
const problems: string[] = [];

try {
  for (const width of [375, 768]) {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 900, deviceScaleFactor: 1, isMobile: width < 700, hasTouch: width < 700 });
    let current = '';
    page.on('request', (request) => {
      const url = request.url();
      if (!url.startsWith(origin) && !url.startsWith('data:') && !url.startsWith('blob:')) problems.push(`${current} @${width}: asks another origin for ${url.slice(0, 100)}`);
    });
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(`${current} @${width}: logs an error: ${message.text().slice(0, 160)}`);
    });
    page.on('pageerror', (error) => problems.push(`${current} @${width}: a script failed: ${String((error as Error).message ?? error).slice(0, 160)}`));

    for (const path of paths) {
      current = path;
      const response = await page.goto(origin + path, { waitUntil: 'load' });
      // The 404 page is served with a 404, as it should be: that is not an error of the page's.
      if (!response || (response.status() !== 200 && !(path === '/404' && response.status() === 404))) problems.push(`${path} @${width}: answered ${response?.status()}`);
      const result = await page.evaluate(() => {
        const screen = document.documentElement.clientWidth;
        const sticking: string[] = [];
        for (const el of Array.from(document.querySelectorAll<HTMLElement>('body *'))) {
          // Inside a box that scrolls by itself, or inside a drawing, width is the box's business.
          if (el.parentElement?.closest('.table-wrap, .shots') || el.closest('svg, [hidden], .sr-only, .skip-link')) continue;
          const box = el.getBoundingClientRect();
          if (box.width > 0 && (box.right > screen + 1 || box.left < -1)) sticking.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 3).join('.')} (${Math.round(box.left)} to ${Math.round(box.right)})`);
        }
        return { scroll: document.documentElement.scrollWidth, screen, sticking: sticking.slice(0, 3) };
      });
      if (result.scroll > result.screen + 1 || result.sticking.length) problems.push(`${path} @${width}: is ${result.scroll} wide on a screen of ${result.screen}; ${result.sticking.join(', ')}`);
    }
    await page.close();
  }
} finally {
  await browser.close();
  await server.stop(true);
}

finish('check-overflow', problems, `${paths.length} pages at 375 and 768 pixels: nothing scrolls sideways, nothing is asked of another origin, and no page logs an error`);
