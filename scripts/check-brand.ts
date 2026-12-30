/**
 * check-brand.ts — nothing from the owner's other apps, and no leftover
 * placeholder, may be in this repository.
 *
 *   bun run check-brand
 *
 * This site was built to the pattern of another of the owner's sites. The
 * approach was copied; none of its content may be: not its names, not its
 * nouns, not its colours. This scans every text file here (everything but
 * node_modules, build output, caches and the lockfile) for:
 *
 *   - the names and catchphrases of the sibling apps, and of the site this one
 *     was patterned on, with that site's own nouns;
 *   - the colours of both;
 *   - leftover placeholders: {{TOKEN}}, lorem ipsum, a domain of example.com,
 *     the capital-letter markers of unfinished work, and any TODO that is not
 *     a TODO(you). TODO(you) is the one marker this
 *     repository uses, for the things only the owner can do; each is listed
 *     in the README's pre-launch checklist.
 *
 * Words a focus site needs are not banned for sounding like one of those
 * (a phone in "airplane mode" is fine).
 */
import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { REPO, finish, rel, walk } from './lib/repo';

const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', '.astro', '.screenshots', '.lighthouse', '.cache', '.vercel', 'og']);
const SKIP_FILES = new Set(['bun.lock', 'check-brand.ts']);
const BINARY = /\.(png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|wav|mp3|ogg|pdf|zip|gz|mp4)$/i;

/** The sibling apps' names and catchphrases, as the site this one was patterned on bans them. */
const SIBLINGS = ['pistonpath', 'piston path', 'gearhead', 'garage', 'primp', 'rate my fit', 'dopamine menu', 'doomscroll'];
/** That site's own name (and the misspelling it guards against), and the nouns it calls its things by. */
const PATTERNED_ON = ['planeology', 'planelogy', 'boarding pass', 'daily departure', 'hangar', 'aviation', 'aircraft', 'airliner', 'avgeek'];
const PLACEHOLDERS = ['example.com', 'lorem ipsum'];
const BANNED_STRINGS = [...SIBLINGS, ...PATTERNED_ON, ...PLACEHOLDERS];
/** Markers of something left unfinished: whole words, in capitals only ("fill in" is also plain English). */
const UNFINISHED = /\b(FILL IN|FILL ME IN|TBD|XXX|CHANGEME|FIXME)\b/;

/** The sibling apps' palette, then the palette of the site this one was patterned on. */
const BANNED_COLOURS = [
  '#00E5FF', '#FF6B35', '#00FF87', '#FF4757', '#0D0D11', '#141418', '#1A1A22',
  '#12233F', '#1C3160', '#0A1529', '#F5F2EA', '#ECE7DB', '#DDD5C4', '#E8E2D4', '#4B5872', '#5E677B',
  '#B0156E', '#8B0F57', '#2459C4', '#F6B800', '#7A5300', '#18794E', '#C81E3A', '#FFC72C', '#8C9BB5', '#C9D2E3', '#8A5E00',
];

const problems: string[] = [];
let scanned = 0;
for (const file of await walk(REPO, SKIP_DIRS)) {
  const name = basename(file);
  if (SKIP_FILES.has(name) || BINARY.test(name)) continue;
  const where = rel(file);
  const text = await readFile(file, 'utf8');
  const lower = text.toLowerCase();
  scanned++;
  for (const banned of BANNED_STRINGS) {
    const at = lower.indexOf(banned);
    if (at >= 0) problems.push(`${where}: contains "${banned}" near "${text.slice(Math.max(0, at - 24), at + banned.length + 24).replace(/\s+/g, ' ')}"`);
  }
  for (const colour of BANNED_COLOURS) {
    if (lower.includes(colour.toLowerCase())) problems.push(`${where}: contains ${colour}, a colour of another of the owner's apps`);
  }
  // A leftover {{TOKEN}}. An object written inside braces in a component ({{ a: 1 }}) is not one.
  const token = text.match(/\{\{\s*[A-Z_][A-Z0-9_]*\s*\}\}/);
  if (token) problems.push(`${where}: leftover placeholder ${token[0]}`);
  const unfinished = text.match(UNFINISHED);
  if (unfinished) problems.push(`${where}: leftover marker "${unfinished[0]}"`);
  // The one marker here is TODO(you). Any other TODO is a note that should have been finished or taken out.
  for (const match of text.matchAll(/\bTODO\b(?!\(you\))/g)) {
    const line = text.slice(0, match.index).split('\n').length;
    problems.push(`${where}:${line}: a TODO that is not a TODO(you)`);
  }
}

finish('check-brand', problems, `${scanned} text files, nothing from another app and no leftover placeholder`);
