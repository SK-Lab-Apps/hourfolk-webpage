/**
 * drive.mjs — runs the app's own browser driver (its scripts/dev/webshot.mjs)
 * for taking the website's screenshots, with three things changed. The app's
 * file is read, never written: the changed copy goes in the work folder, which
 * is outside both repositories.
 *
 *   node scripts/app-screens/drive.mjs <work folder> [the driver's options and steps]
 *
 * What is changed, and why:
 *
 *   1. The graphics card is used. The driver turns it off, which is right for
 *      checking layout; but then the browser draws with Windows' software
 *      renderer, and under that the shop's small pictures and the lantern on
 *      the payday screen stay blank (seen 2026-12-31). With the card they draw.
 *   2. No name outside this machine resolves, so whatever the build might try
 *      to reach, it cannot. (The build is made without the analytics key as
 *      well: see README.md here.)
 *   3. One more step, `until:<ms>:<text>`: wait, looking thirty times a second
 *      and scrolling nothing, until the page says <text>. The driver's own
 *      `expect:` scrolls to what it looks for and looks every 150 ms, which
 *      spoils a picture that has to be taken within a second (payday).
 *
 * Each change is made by finding one exact line of the driver. If the driver
 * has changed so that a line is no longer there, this stops and says which.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const app = path.resolve(process.env.HOURFOLK_APP_DIR ?? path.join(here, '..', '..', '..', 'hourfolk'));
const [work, ...rest] = process.argv.slice(2);
if (!work || rest.length === 0) {
  console.error('usage: node scripts/app-screens/drive.mjs <work folder> [the driver\'s options and steps]');
  process.exit(2);
}
const site = path.resolve(here, '..', '..');
const inside = (folder) => !path.relative(folder, path.resolve(work)).startsWith('..');
if (inside(site) || inside(app)) {
  console.error('The work folder must be outside the site and outside the app: the build in it holds the app\'s art, which may not be copied into either repository.');
  process.exit(2);
}

let driver = fs.readFileSync(path.join(app, 'scripts', 'dev', 'webshot.mjs'), 'utf8');
const change = (what, from, to) => {
  if (driver.split(from).length !== 2) {
    console.error(`The app's driver has changed: the line for "${what}" is not there exactly once. Read scripts/dev/webshot.mjs in the app and bring this file up to date.`);
    process.exit(1);
  }
  driver = driver.replace(from, to);
};

change('the graphics card', "'--headless=new', '--disable-gpu',", "'--headless=new', '--enable-gpu', '--ignore-gpu-blocklist', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost',");
change(
  'a step to add',
  "      } else if (verb === 'reload') {",
  `      } else if (verb === 'until') {
        const ms = Number(rest.slice(0, rest.indexOf(':')));
        const words = rest.slice(rest.indexOf(':') + 1);
        const until = Date.now() + ms;
        while (!(await evaluate('document.body.innerText.includes(' + JSON.stringify(words) + ')'))) {
          if (Date.now() > until) throw new Error('until: the page never said "' + words + '"');
          await sleep(30);
        }
      } else if (verb === 'reload') {`,
);

fs.mkdirSync(work, { recursive: true });
const copy = path.join(work, 'webshot.for-the-site.mjs');
fs.writeFileSync(copy, driver);
const ran = spawnSync(process.execPath, [copy, ...rest], { cwd: work, stdio: 'inherit' });
process.exit(ran.status ?? 1);
