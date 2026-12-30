/**
 * check-a11y.ts — runs axe (the accessibility engine Lighthouse uses) on every
 * built page, at a phone's width and a desk's, and fails on anything it finds
 * against WCAG 2 A and AA: contrast, names, landmarks, headings, labels.
 * Lighthouse looks at three pages; this looks at them all.
 *
 * The timer is looked at twice: as it loads, and while it is running, because
 * its colours and its buttons change when the lantern is lit.
 *
 * It cannot judge everything (whether alt text is true, whether the order of
 * things makes sense): those are read by a person. Needs a built dist/ and a
 * local Chrome.
 *
 *   bun run check-a11y
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { builtPages, launch, requireChrome } from './lib/chrome';
import { REPO, finish } from './lib/repo';
import { startServer } from './serve';

const chrome = requireChrome('check-a11y');
const axe = await readFile(join(REPO, 'node_modules', 'axe-core', 'axe.min.js'), 'utf8');
const paths = await builtPages();
const port = 4397;
const server = startServer(port);
const browser = await launch(chrome);
const problems: string[] = [];

type Violation = { id: string; help: string; nodes: { target: string[]; failureSummary?: string }[] };
const run = async (page: Awaited<ReturnType<typeof browser.newPage>>, where: string) => {
  await page.evaluate(axe);
  const violations = (await page.evaluate(`axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }).then((r) => r.violations)`)) as Violation[];
  for (const violation of violations) {
    for (const node of violation.nodes.slice(0, 3)) problems.push(`${where}: ${violation.id} (${violation.help}) at ${node.target.join(' ')}`);
  }
};

try {
  for (const size of [
    { width: 375, height: 812, mobile: true },
    { width: 1280, height: 900, mobile: false },
  ]) {
    const page = await browser.newPage();
    await page.setViewport({ width: size.width, height: size.height, deviceScaleFactor: 1, isMobile: size.mobile, hasTouch: size.mobile });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    for (const path of paths) {
      await page.goto(`http://localhost:${port}${path}`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await run(page, `${path} @${size.width}`);
      if (await page.$('[data-timer] [data-go]')) {
        await page.click('[data-timer] [data-go]');
        await new Promise((done) => setTimeout(done, 300));
        await run(page, `${path} @${size.width}, lantern lit`);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
  await server.stop(true);
}

finish('check-a11y', problems, `${paths.length} pages at 375 and 1280 pixels, the timer both waiting and running: axe finds nothing against WCAG 2 A or AA`);
