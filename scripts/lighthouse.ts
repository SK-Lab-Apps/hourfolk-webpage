/**
 * lighthouse.ts — mobile Lighthouse on the built site, served as production
 * will serve it. The bar is 95 or more in every category on the home page, a
 * guide and a timer page; anything lower fails. The reports (HTML and JSON)
 * go to .lighthouse/ (not committed).
 *
 *   bun run lighthouse                     # /, the first guide, the first timer page
 *   bun run lighthouse home learn          # only these (no leading slash: see pageArg)
 *
 * Needs a built dist/, a local Chrome and Node (22.19 or later): Lighthouse is
 * the one tool here that is run on Node, not on Bun.
 */
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { builtPages, pageArg, pageName, requireChrome } from './lib/chrome';
import { REPO } from './lib/repo';
import { startServer } from './serve';

const BAR = 95;
const chrome = requireChrome('lighthouse');
const node = Bun.which('node');
if (!node) {
  console.error('[lighthouse] Node was not found. Lighthouse runs on Node (22.19 or later); the rest of the site needs only Bun.');
  process.exit(1);
}
const OUT = join(REPO, '.lighthouse');
await mkdir(OUT, { recursive: true });

const all = await builtPages();
const firstOf = (prefix: string) => all.find((path) => path.startsWith(prefix));
const asked = process.argv.slice(2);
const pages = asked.length ? asked.map((arg) => pageArg(arg, 'lighthouse')) : ['/', firstOf('/learn/'), firstOf('/timer/')].filter((path): path is string => !!path);

const port = 4398;
const server = startServer(port);
const cli = join(REPO, 'node_modules', 'lighthouse', 'cli', 'index.js');
let worst = 100;
const failed: string[] = [];
try {
  for (const path of pages) {
    const base = join(OUT, pageName(path));
    const run = Bun.spawn(
      [
        node,
        cli,
        `http://localhost:${port}${path}`,
        '--quiet',
        '--chrome-flags=--headless=new --no-sandbox --mute-audio',
        '--only-categories=performance,accessibility,best-practices,seo',
        '--form-factor=mobile',
        '--screenEmulation.mobile',
        '--output=json',
        '--output=html',
        `--output-path=${base}`,
      ],
      { env: { ...process.env, CHROME_PATH: chrome }, stdout: 'inherit', stderr: 'inherit' },
    );
    // Awaited, not blocked on: the server in this same process has to go on answering while Lighthouse runs.
    if ((await run.exited) !== 0) {
      failed.push(`${path}: Lighthouse did not finish`);
      continue;
    }
    const report = JSON.parse(await readFile(`${base}.report.json`, 'utf8')) as { categories: Record<string, { score: number | null }> };
    const scores = Object.entries(report.categories).map(([name, category]) => [name, Math.round((category.score ?? 0) * 100)] as const);
    console.log(`[lighthouse] ${path}: ${scores.map(([name, score]) => `${name} ${score}`).join(' · ')}`);
    for (const [name, score] of scores) {
      worst = Math.min(worst, score);
      if (score < BAR) failed.push(`${path}: ${name} is ${score} (the bar is ${BAR})`);
    }
  }
} finally {
  await server.stop(true);
}

if (failed.length) {
  for (const problem of failed) console.error(`  FAIL  ${problem}`);
  console.error(`\n[lighthouse] ${failed.length} problem(s); the reports are in .lighthouse/`);
  process.exit(1);
}
console.log(`[lighthouse] ok: ${pages.length} pages, lowest score ${worst}`);
