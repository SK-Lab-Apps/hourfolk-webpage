/**
 * check-launch.ts — what is still open before the site can go live as
 * finished. It is not part of the build: the site is complete and publishable
 * without the App Store number, and says "coming soon" until it has one. This
 * lists what is left, in one place, and fails while anything is.
 *
 *   bun run check-launch
 *
 * Things only the owner can do are marked TODO(you) in the code and listed in
 * the README's pre-launch checklist; this finds the ones a script can see.
 */
import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { APP_STORE_ID, APP_STORE_PROVIDER_TOKEN, GOVERNING_LAW, LEGAL_ACCEPTED, LEGAL_UPDATED, STORE_NAME } from '../src/config';
import { PLANNED_GUIDES } from '../src/content/plan';
import { SCREENS } from '../src/content/screens';
import meta from '../src/data/app/meta.json';
import session from '../src/data/app/session.json';
import store from '../src/data/app/store.json';
import { APP, SRC, appIsHere } from './lib/repo';

const yours: string[] = [];
const mine: string[] = [];
/** Decided by the owner: said, so that nobody takes them for forgotten, and not counted as open. */
const settled: string[] = [];

if (!APP_STORE_ID) yours.push('APP_STORE_ID is not set (src/config.ts): every store button says "coming soon", and there is no Smart App Banner and no QR code');
if (!APP_STORE_PROVIDER_TOKEN) yours.push('APP_STORE_PROVIDER_TOKEN is not set (src/config.ts): store links will carry no campaign, so App Store Connect cannot say which part of the site sent people');
if (STORE_NAME !== store.name) yours.push(`STORE_NAME is "${STORE_NAME}" and the app's store listing says "${store.name}": which is right?`);
const placeholders = SCREENS.filter((screen) => screen.placeholder);
if (placeholders.length) yours.push(`${placeholders.length} of the ${SCREENS.length} screenshots of the app are drawn placeholders (src/content/screens.ts): ${placeholders.map((screen) => screen.file).join(', ')}`);
// The legal pages: open until the owner has accepted them as they stand, and open again if they change after that.
if (!LEGAL_ACCEPTED) {
  if (!GOVERNING_LAW) yours.push('GOVERNING_LAW is not set (src/config.ts): the Terms use a clause that names no country');
  yours.push('no lawyer has reviewed /privacy or /terms, and you have not said they will do as they are (LEGAL_ACCEPTED in src/config.ts; README, "Pre-launch checklist")');
} else if (LEGAL_UPDATED > LEGAL_ACCEPTED) {
  yours.push(`/privacy or /terms changed on ${LEGAL_UPDATED}, after you accepted them on ${LEGAL_ACCEPTED}: read them again, then move LEGAL_ACCEPTED (src/config.ts)`);
} else {
  settled.push(`/privacy and /terms: accepted by you as they stand on ${LEGAL_ACCEPTED}. No lawyer has reviewed them${GOVERNING_LAW ? '' : ', and the Terms name no country (GOVERNING_LAW is not set)'}.`);
}

const has = (dir: string, file: string) => existsSync(join(SRC, dir, file));
const missingGuides = PLANNED_GUIDES.filter((slug) => !has(join('content', 'guides'), `${slug}.mdx`));
if (missingGuides.length) mine.push(`${missingGuides.length} of the ${PLANNED_GUIDES.length} planned guides are not written: ${missingGuides.join(', ')}`);
const missingTimers = session.quickLengths.filter((minutes) => !has(join('content', 'timers'), `${minutes}.mdx`));
if (missingTimers.length) mine.push(`no timer page yet for ${missingTimers.join(', ')} minutes`);
for (const [page, what] of [
  ['how-it-works.astro', '/how-it-works'],
  ['glossary.astro', '/glossary'],
] as const) {
  if (!has('pages', page)) mine.push(`${what} is not built`);
}
const guides = existsSync(join(SRC, 'content', 'guides')) ? (await readdir(join(SRC, 'content', 'guides'))).filter((file) => file.endsWith('.mdx')).length : 0;

if (appIsHere()) {
  const head = Bun.spawnSync(['git', '--no-optional-locks', '-C', APP, 'rev-parse', 'HEAD']).stdout.toString().trim();
  if (head && head !== meta.appCommit) mine.push(`the app has moved on since the last sync (it is at ${head.slice(0, 7)}, the site's figures are from ${meta.appCommit.slice(0, 7)}): run \`bun run sync\`, and read /privacy against the app's store/privacy.md`);
}

console.log(`[check-launch] ${guides} guide(s) written; the app's figures are from commit ${meta.appCommit.slice(0, 7)}, synced on ${meta.syncedOn}\n`);
if (yours.length) console.log(`Yours to do (${yours.length}):\n${yours.map((item) => `  - ${item}`).join('\n')}\n`);
if (settled.length) console.log(`Settled by you (${settled.length}):\n${settled.map((item) => `  - ${item}`).join('\n')}\n`);
if (mine.length) console.log(`Still to build (${mine.length}):\n${mine.map((item) => `  - ${item}`).join('\n')}\n`);
if (yours.length || mine.length) process.exit(1);
console.log('[check-launch] ok: nothing is left');
