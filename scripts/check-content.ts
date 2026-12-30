/**
 * check-content.ts — the rules for what is written, enforced on the source.
 *
 *   bun run check-content                 # everything
 *   bun run check-content guides/<slug>   # one guide
 *   bun run check-content timers/<n>      # one timer page
 *   bun run check-content --list          # print the banned phrases
 *
 * A guide: 1,200 to 1,800 words; a direct answer of 40 to 60 words; a title
 * and a description within their limits and like no other page's; at least
 * four H2s, every one a question; two or three figures, each with real alt
 * text and a caption; exactly one card about the app, about 40% of the way
 * down; sources present, numbered, https and never Wikipedia; every <Cite>
 * pointing at a source and every source cited; real dates; links that lead
 * somewhere; and none of the banned phrases (scripts/lib/banned.ts).
 *
 * A timer page: its file named for its minutes; limits on its title and
 * description; something to say; sources if it cites any.
 *
 * Link minimums (three other guides from a guide, two guides from a timer
 * page) are counted against the guides that exist, so they bite as the guides
 * are written: with one guide there is nothing to link to yet. scripts/check-dist.ts
 * holds the built pages to the same minimums.
 */
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { PRIVACY_READ_AGAINST, SITE_NAME, STORE_NAME } from '../src/config';
import { GLOSSARY } from '../src/content/glossary';
import { LENGTH_SAYS } from '../src/content/lengths';
import { PAGES, PLANNED_GUIDES } from '../src/content/plan';
import { SCREENS } from '../src/content/screens';
import privacy from '../src/data/app/privacy.json';
import session from '../src/data/app/session.json';
import store from '../src/data/app/store.json';
import { MEDICAL_ALLOWED_FILES, TRADEMARK, TRADEMARK_GUIDE, TRADEMARK_ORIGINATOR, describeHit, findBanned, listBanned } from './lib/banned';
import { PUBLIC, SRC, finish, rel, walk } from './lib/repo';

if (process.argv.includes('--list')) {
  console.log(listBanned());
  process.exit(0);
}

const only = process.argv[2];
const problems: string[] = [];
const warnings: string[] = [];
const fail = (where: string, message: string) => problems.push(`${where}: ${message}`);
const warn = (where: string, message: string) => warnings.push(`${where}: ${message}`);

const TITLE_MAX = 60;
const SUFFIX = ` | ${SITE_NAME}`.length;
// A page's date is the day on its writer's calendar, and this may run on a machine whose clock is in
// another zone (Vercel's is UTC, hours behind a writer in Asia). So "the future" starts only after the
// latest date it is anywhere on Earth, which is fourteen hours ahead of UTC.
const TODAY = new Date(Date.now() + 14 * 60 * 60 * 1000).toISOString().slice(0, 10);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const words = (text: string) => text.split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word)).length;

/** The words a reader reads: no imports, no components, no markup, no link targets. */
const prose = (body: string) =>
  body
    .replace(/^import .*$/gm, '')
    .replace(/<Cite[^>]*\/>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_#>`]/g, ' ');

type Front = Record<string, unknown>;
type Source = { publisher?: string; title?: string; url?: string; year?: number };
async function load(file: string, where: string): Promise<{ front: Front; body: string } | null> {
  const raw = (await readFile(file, 'utf8')).replace(/\r\n/g, '\n');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    fail(where, 'no frontmatter');
    return null;
  }
  try {
    return { front: parseYaml(match[1]!) as Front, body: match[2]! };
  } catch (error) {
    fail(where, `the frontmatter is not valid YAML: ${(error as Error).message}`);
    return null;
  }
}

// ── what exists ─────────────────────────────────────────────────────────────────
const guidesDir = join(SRC, 'content', 'guides');
const timersDir = join(SRC, 'content', 'timers');
const list = async (dir: string) => (existsSync(dir) ? (await readdir(dir)).filter((file) => file.endsWith('.mdx') && !file.startsWith('_')) : []);
const guideFiles = await list(guidesDir);
const timerFiles = await list(timersDir);
const guideSlugs = new Set(guideFiles.map((file) => file.replace(/\.mdx$/, '')));
const timerLengths = new Set(timerFiles.map((file) => Number(file.replace(/\.mdx$/, ''))));
/** A guide may be named before it is written, if it is in the plan. A link is only drawn to one that exists. */
const knownGuides = new Set<string>([...guideSlugs, ...PLANNED_GUIDES]);
const publicFiles = new Set((await walk(PUBLIC)).map((file) => '/' + rel(file, PUBLIC)));
const staticRoutes = new Set(Object.keys(PAGES));

function linkOk(href: string): boolean {
  const path = href.split('#')[0]!.split('?')[0]!;
  if (path === '') return true;
  if (staticRoutes.has(path) || publicFiles.has(path)) return true;
  if (path.startsWith('/learn/')) return guideSlugs.has(path.slice('/learn/'.length));
  if (path.startsWith('/timer/')) return timerLengths.has(Number(path.slice('/timer/'.length)));
  return false;
}
function checkLinks(text: string, where: string): string[] {
  const hrefs = [...text.matchAll(/\]\((\/[^)\s]*)\)|href="(\/[^"]*)"/g)].map((match) => (match[1] ?? match[2])!);
  for (const href of hrefs) {
    if (!linkOk(href)) fail(where, `a link leads nowhere: ${href}`);
    if (href !== href.toLowerCase() && !publicFiles.has(href.split('#')[0]!)) fail(where, `a link is not lower-case: ${href}`);
    if (href.length > 1 && href.split('#')[0]!.endsWith('/')) fail(where, `a link ends in a slash: ${href}`);
  }
  return hrefs;
}

// A page's H1 and its <title> may say the same thing; no two pages may share either.
const titles = new Map<string, string>();
const seoTitles = new Map<string, string>();
const descriptions = new Map<string, string>();
function unique(seen: Map<string, string>, value: string, where: string, what: string) {
  const before = seen.get(value.toLowerCase());
  if (before) fail(where, `${what} is the same as ${before}'s: "${value}"`);
  else seen.set(value.toLowerCase(), where);
}

function checkHead(front: Front, where: string) {
  const str = (key: string) => (typeof front[key] === 'string' ? (front[key] as string) : '');
  if (!str('title')) fail(where, 'no title');
  unique(titles, str('title'), where, 'the title');
  const seoTitle = str('seoTitle');
  if (!seoTitle) fail(where, 'no seoTitle');
  if (seoTitle.length + SUFFIX > TITLE_MAX) fail(where, `seoTitle makes a <title> of ${seoTitle.length + SUFFIX} characters (${TITLE_MAX} at the most)`);
  unique(seoTitles, seoTitle, where, 'the seoTitle');
  const description = str('description');
  if (description.length < 120 || description.length > 155) fail(where, `the description is ${description.length} characters (120 to 155)`);
  unique(descriptions, description, where, 'the description');
  const published = str('datePublished');
  const modified = str('dateModified');
  if (!ISO.test(published) || !ISO.test(modified)) fail(where, 'datePublished and dateModified must be YYYY-MM-DD');
  else {
    if (modified < published) fail(where, `dateModified (${modified}) is before datePublished (${published})`);
    if (modified > TODAY || published > TODAY) fail(where, `a date is in the future (it is no later than ${TODAY} anywhere)`);
  }
}

function checkSources(front: Front, body: string, where: string, least: number) {
  const sources = (Array.isArray(front.sources) ? front.sources : []) as Source[];
  if (sources.length < least) fail(where, `needs at least ${least} sources (${sources.length})`);
  for (const source of sources) {
    if (!source.publisher || !source.title || !source.url) fail(where, `a source is missing its publisher, title or url: ${JSON.stringify(source)}`);
    else if (!source.url.startsWith('https://')) fail(where, `a source must be https: ${source.url}`);
    if (source.url && /wikipedia\.org/i.test(source.url)) fail(where, `Wikipedia is never a source: ${source.url}`);
  }
  const cited = [...body.matchAll(/<Cite\s+n=\{?"?(\d+)"?\}?\s*\/>/g)].map((match) => Number(match[1]));
  if ((body.match(/<Cite\b/g) ?? []).length !== cited.length) fail(where, 'a <Cite> is not written as <Cite n={1} />');
  for (const n of cited) if (n < 1 || n > sources.length) fail(where, `<Cite n={${n}} /> points at no source (there are ${sources.length})`);
  sources.forEach((source, i) => {
    if (!cited.includes(i + 1)) fail(where, `source ${i + 1} (${source.publisher}) is never cited: cite it or take it out`);
  });
  return sources;
}

/** The banned phrases, in everything of ours on the page. A cited paper's title is its own. */
function checkWords(text: string, where: string, medicalAllowed = false, trademark: boolean | 'once' = true) {
  for (const hit of findBanned(text, medicalAllowed ? ['medical'] : [], { play: false, trademark })) fail(where, describeHit(hit));
}

// ── guides ──────────────────────────────────────────────────────────────────────
for (const file of guideFiles) {
  const slug = file.replace(/\.mdx$/, '');
  const where = `guides/${slug}`;
  if (only && only !== where) continue;
  if (!/^[a-z0-9-]+$/.test(slug)) fail(where, 'the file name must be lower-case letters, digits and hyphens');
  const loaded = await load(join(guidesDir, file), where);
  if (!loaded) continue;
  const { front, body } = loaded;
  const str = (key: string) => (typeof front[key] === 'string' ? (front[key] as string) : '');
  const arr = (key: string) => (Array.isArray(front[key]) ? (front[key] as unknown[]).map(String) : []);

  checkHead(front, where);
  const answer = words(str('answer'));
  if (answer < 40 || answer > 60) fail(where, `the answer is ${answer} words (40 to 60)`);

  const text = prose(body);
  const count = words(text);
  if (count < 1200 || count > 1800) fail(where, `the body is ${count.toLocaleString('en-US')} words (1,200 to 1,800)`);
  if (only) console.log(`[check-content] ${where}: ${count.toLocaleString('en-US')} words, an answer of ${answer}`);

  const h2s = body.match(/^## .+$/gm) ?? [];
  if (h2s.length < 4) fail(where, `needs at least four H2s (${h2s.length})`);
  for (const h2 of h2s) if (!/\?\s*$/.test(h2)) fail(where, `an H2 is not a question: "${h2.slice(3)}"`);
  if (/^# /m.test(body)) fail(where, 'the body must not have an H1: the page draws it from the title');

  const figures = body.match(/<Figure\b[^>]*>/g) ?? [];
  if (figures.length < 2 || figures.length > 3) fail(where, `needs two or three figures (${figures.length})`);
  for (const figure of figures) {
    const alt = figure.match(/\balt="([^"]*)"/)?.[1] ?? '';
    const caption = figure.match(/\bcaption="([^"]*)"/)?.[1] ?? '';
    if (words(alt) < 8) fail(where, `a figure needs alt text that says what it shows (at least 8 words): "${alt}"`);
    if (words(caption) < 4) fail(where, 'a figure needs a caption');
    checkWords(`${alt} ${caption}`, where);
  }
  if (/<img\b/i.test(body)) fail(where, 'no <img> in a guide: figures are drawn for the site as inline SVG (src/figures/)');

  const cards = (body.match(/<AppCard\b/g) ?? []).length;
  if (cards !== 1) fail(where, `needs exactly one <AppCard /> (${cards})`);
  else {
    const before = words(prose(body.slice(0, body.indexOf('<AppCard'))));
    const at = before / count;
    if (at < 0.3 || at > 0.55) fail(where, `<AppCard /> should sit about 40% of the way down (it is at ${Math.round(at * 100)}%)`);
  }

  checkSources(front, body, where, 2);

  const timer = Number(front.timer);
  if (!Number.isInteger(timer) || timer < session.minMinutes || timer > session.maxMinutes) fail(where, `timer must be a session length, ${session.minMinutes} to ${session.maxMinutes}`);
  else if (!timerLengths.has(timer)) fail(where, `timer is ${timer}, and there is no /timer/${timer} page to send people to`);

  const related = arr('related');
  if (related.length < 3) fail(where, 'needs at least three related guides');
  for (const other of related) {
    if (other === slug) fail(where, 'related names the guide itself');
    else if (!knownGuides.has(other)) fail(where, `related names "${other}", which is neither written nor in the plan (src/content/plan.ts)`);
  }

  const hrefs = checkLinks(body, where);
  const linked = new Set([...hrefs.filter((href) => href.startsWith('/learn/')).map((href) => href.slice('/learn/'.length).split('#')[0]!), ...related.filter((other) => guideSlugs.has(other))]);
  linked.delete(slug);
  const owed = Math.min(3, guideSlugs.size - 1);
  if (linked.size < owed) fail(where, `links to ${linked.size} other guide(s): it must link at least ${owed}`);

  // The head of a guide never names the trademarked technique. The body of one guide may, once, crediting its originator.
  checkWords(`${str('title')} ${str('seoTitle')} ${str('description')} ${str('dek')} ${str('answer')} ${str('query')} ${arr('keywords').join(' ')}`, where);
  checkWords(text, where, false, slug === TRADEMARK_GUIDE ? 'once' : true);
  if (slug === TRADEMARK_GUIDE && new RegExp(TRADEMARK, 'i').test(text)) {
    const at = text.search(new RegExp(TRADEMARK, 'i'));
    const passage = text.slice(Math.max(0, at - 400), at + 400);
    if (!passage.includes(TRADEMARK_ORIGINATOR)) fail(where, `names the technique without crediting ${TRADEMARK_ORIGINATOR} beside it`);
    if (!/registered trademark/i.test(passage)) fail(where, 'names the technique without saying beside it that the name is a registered trademark');
  }
}

// ── timer pages ─────────────────────────────────────────────────────────────────
for (const file of timerFiles) {
  const name = file.replace(/\.mdx$/, '');
  const where = `timers/${name}`;
  if (only && only !== where) continue;
  const loaded = await load(join(timersDir, file), where);
  if (!loaded) continue;
  const { front, body } = loaded;
  const str = (key: string) => (typeof front[key] === 'string' ? (front[key] as string) : '');
  const minutes = Number(front.minutes);
  if (String(minutes) !== name) fail(where, `the file is named ${name} and says it is ${front.minutes} minutes: the two must agree`);
  if (!Number.isInteger(minutes) || minutes < session.minMinutes || minutes > session.maxMinutes) fail(where, `a session is ${session.minMinutes} to ${session.maxMinutes} whole minutes`);

  checkHead(front, where);
  const text = prose(body);
  const count = words(text);
  if (count < 150) fail(where, `says too little about its length to be a page of its own (${count} words; at least 150)`);
  if (/^# /m.test(body)) fail(where, 'the body must not have an H1');
  checkSources(front, body, where, 0);

  const guides = (Array.isArray(front.guides) ? front.guides : []).map(String);
  if (guides.length < 2) fail(where, 'needs at least two guides to link to');
  for (const guide of guides) if (!knownGuides.has(guide)) fail(where, `guides names "${guide}", which is neither written nor in the plan`);
  const hrefs = checkLinks(body, where);
  const linked = new Set([...hrefs.filter((href) => href.startsWith('/learn/')).map((href) => href.slice('/learn/'.length).split('#')[0]!), ...guides.filter((guide) => guideSlugs.has(guide))]);
  const owed = Math.min(2, guideSlugs.size);
  if (linked.size < owed) fail(where, `links to ${linked.size} guide(s): it must link at least ${owed}`);

  checkWords(`${str('title')} ${str('seoTitle')} ${str('description')} ${str('dek')} ${text}`, where);
}

// ── everything else that is written as data ─────────────────────────────────────
if (!only) {
  // The words kept as data (the questions and answers, the Terms, the lines about each length).
  for (const file of await walk(join(SRC, 'content'))) {
    if (!file.endsWith('.ts')) continue;
    const where = rel(file);
    const text = (await readFile(file, 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*(import\b.*|\/\/.*)$/gm, '');
    checkWords(text, where, MEDICAL_ALLOWED_FILES.has(where));
  }

  // What the site says in words about how the app is set until someone changes it. If the app's defaults
  // move, these pages are wrong, and one of them is the privacy policy.
  const defaults = session.defaults;
  if (defaults.shareUsage !== true) fail('the app', 'no longer shares anonymous usage unless switched off. /privacy (sections 1 and 4), the home page and the questions in src/content/faq.ts all say it does: rewrite them with the app\'s store/privacy.md');
  if (defaults.dailyNote !== false) fail('the app', 'now has the daily note on from the start. /support says it is off until it is turned on (src/content/faq.ts)');
  if (defaults.dimDuringSession !== true) fail('the app', 'no longer dims the screen during a session unless asked. The home page and /support say the screen dims by itself');
  // The privacy policy was written from two files of the app's. When either has changed since the page
  // was last read against it, nobody has yet looked at whether the page is still true.
  if (privacy.notes !== PRIVACY_READ_AGAINST.notes) fail('/privacy', 'the app\'s store/privacy.md has changed since this page was read against it. Read src/pages/privacy.astro against it, change what is no longer true (and LEGAL_UPDATED if the words change), then copy "notes" from src/data/app/privacy.json into PRIVACY_READ_AGAINST in src/config.ts');
  if (privacy.sent !== PRIVACY_READ_AGAINST.sent) fail('/privacy', 'the list of what the app can send (its src/content/analytics.ts) has changed since this page was read against it. Read section 1 of src/pages/privacy.astro against it, change what is no longer true (and LEGAL_UPDATED if the words change), then copy "sent" from src/data/app/privacy.json into PRIVACY_READ_AGAINST in src/config.ts');
  if (!session.quickLengths.includes(defaults.sessionMinutes)) warn('the app', `the lantern opens on ${defaults.sessionMinutes} minutes, which is not one of the lengths offered at a tap: /focus-timer opens on it all the same`);

  // Two timer pages say in words what their length is to the app: the shortest session and the longest.
  const SAYS_SHORTEST = 10;
  const SAYS_LONGEST = 120;
  if (timerLengths.has(SAYS_SHORTEST) && (session.minMinutes !== SAYS_SHORTEST || Math.min(...session.quickLengths) !== SAYS_SHORTEST)) fail(`timers/${SAYS_SHORTEST}`, `says ${SAYS_SHORTEST} minutes is the shortest session the app allows and the shortest offered at a tap; the app's shortest is now ${session.minMinutes}. Rewrite the page`);
  if (timerLengths.has(SAYS_LONGEST) && session.maxMinutes !== SAYS_LONGEST) fail(`timers/${SAYS_LONGEST}`, `says ${SAYS_LONGEST} minutes is the longest session the app allows; the app's longest is now ${session.maxMinutes}. Rewrite the page`);

  // The glossary: forty to sixty terms, each its own, each a sentence or two, each tied to a guide that is written.
  if (GLOSSARY.length < 40 || GLOSSARY.length > 60) fail('src/content/glossary.ts', `has ${GLOSSARY.length} terms (40 to 60)`);
  const termIds = new Set<string>();
  const termNames = new Set<string>();
  for (const term of GLOSSARY) {
    const where = `src/content/glossary.ts: "${term.term}"`;
    if (!/^[a-z0-9-]+$/.test(term.id)) fail(where, `its id "${term.id}" must be lower-case letters, digits and hyphens`);
    if (termIds.has(term.id)) fail(where, `the id "${term.id}" is used twice`);
    if (termNames.has(term.term.toLowerCase())) fail(where, 'the term is listed twice');
    termIds.add(term.id);
    termNames.add(term.term.toLowerCase());
    const length = words(term.says);
    if (length < 6 || length > 45) fail(where, `its definition is ${length} words (6 to 45: a sentence or two)`);
    if (!/[.!?"]$/.test(term.says.trim())) fail(where, 'its definition does not end as a sentence');
    if (!guideSlugs.has(term.guide)) fail(where, `names the guide "${term.guide}", which is not written`);
  }

  // What two guides say in words about the app.
  const soundIds = session.sounds.map((sound) => sound.id).join(', ');
  if (guideSlugs.has('does-music-help-you-focus') && (soundIds !== 'rain, fireplace, night, lofi' || defaults.sound !== 'silence')) fail('guides/does-music-help-you-focus', `says the app offers rain, a fireplace, night sounds and a lo-fi tune, and starts on silence; the app's sounds are now ${soundIds} and it starts on ${defaults.sound}. Rewrite the sentence`);
  if (guideSlugs.has('do-streaks-help-habits') && session.goal.forgivenEveryDays !== 7) fail('guides/do-streaks-help-habits', `says the app's streak forgives one missed day each week; the app now forgives one every ${session.goal.forgivenEveryDays} days. Rewrite the sentence`);

  // Every length the app offers at a tap has its line, and there is no line for a length it does not offer.
  for (const minutes of session.quickLengths) if (!LENGTH_SAYS[minutes]) fail('src/content/lengths.ts', `no line for ${minutes} minutes, which the app offers as a quick choice`);
  for (const minutes of Object.keys(LENGTH_SAYS).map(Number)) if (!session.quickLengths.includes(minutes)) fail('src/content/lengths.ts', `a line for ${minutes} minutes, which the app does not offer as a quick choice`);

  // The screenshots are the App Store listing's six.
  if (SCREENS.length !== store.screens.length) fail('src/content/screens.ts', `lists ${SCREENS.length} screenshots; the App Store listing has ${store.screens.length}`);
  for (const screen of SCREENS) {
    if (!existsSync(join(SRC, 'assets', 'screenshots', screen.file))) fail('src/content/screens.ts', `${screen.file} is missing from src/assets/screenshots/: run \`bun run gen:placeholders\``);
    if (words(screen.alt) < 6) fail('src/content/screens.ts', `screenshot ${screen.n} needs alt text that says what it shows`);
  }

  if (STORE_NAME !== store.name) warn('src/config.ts', `STORE_NAME is "${STORE_NAME}" and the app's store listing says "${store.name}"`);
  for (const planned of PLANNED_GUIDES) if (!guideSlugs.has(planned)) warn('guides', `planned and not yet written: ${planned}`);
  for (const minutes of session.quickLengths) if (!timerLengths.has(minutes)) warn('timers', `no page yet for ${minutes} minutes, which the app offers as a quick choice`);
}

finish('check-content', problems, `${guideFiles.length} guide(s), ${timerFiles.length} timer page(s), the questions, the Terms and the rest`, warnings);
