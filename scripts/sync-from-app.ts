/**
 * sync-from-app.ts — snapshot what the site says about the app, from the app.
 *
 *   bun run sync            # reads ../hourfolk, or HOURFOLK_APP_DIR
 *
 * It never writes to the app. It:
 *   1. imports the app's content files with Bun (plain TypeScript, relative
 *      imports) and its own two functions for what a session pays;
 *   2. writes JSON snapshots to src/data/app/, stamped with the app's commit;
 *   3. copies the three things of the app's that are the owner's to use: the
 *      icon, the heading font (with its licence) and the end-of-session chime.
 *
 * Commit what it writes: Vercel has only this repository, and the build must
 * work without the app beside it. Every number about the app that a page shows
 * comes from these files; none is typed by hand.
 *
 * Nothing under the app's assets/packs/ is ever read here. That art is
 * licensed for the app and may not be passed on (scripts/check-art.ts).
 */
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import wawoff2 from 'wawoff2';
import { APP, PACKS, PUBLIC, SRC, appIsHere, rel } from './lib/repo';

if (!appIsHere()) {
  console.error(`[sync] the Hourfolk app was not found at ${APP}. Set HOURFOLK_APP_DIR.`);
  process.exit(1);
}

/** A file of the app's, by its parts. Refuses anything inside the art packs. */
function inApp(...parts: string[]): string {
  const path = join(APP, ...parts);
  if (path === PACKS || path.startsWith(PACKS + sep)) throw new Error(`[sync] ${rel(path, APP)} is inside the art packs, which the site may not read`);
  return path;
}
const load = async (...parts: string[]) => (await import(pathToFileURL(inApp(...parts)).href)) as Record<string, unknown>;

// ── 1. the app's own content ────────────────────────────────────────────────────
type Balance = {
  glow: { firstMinute: number; stepPerMinute: number; cap: number; completionBonus: number; moodBonusMax: number; moodBonusStartsAtMood: number; moodBonusFullAtMood: number };
  session: { lengthChipsMinutes: number[]; minMinutes: number; maxMinutes: number; firstSparkMinutes: number; countdownSeconds: number; graceSeconds: number; endEarlyHoldSeconds: number; lanternFullAtMinute: number };
  needs: { bellyPerHour: number; restPerHourAwake: number; cheerPerHour: number; start: Record<string, number[]>; mood: Record<string, number>; awayFloor: { belly: number; cheer: number } };
  mood: { base: number; easePerHour: number; bands: { bright: number; steady: number; dim: number } };
  sleep: { bedtime: number; wake: number; groundRestPerHour: number };
  pantry: { holds: number };
  relations: { friendAt: number; rivalAt: number };
  episodes: { minutes: number[] };
  decor: { most: number };
  away: { capHours: number; cardAfterHours: number; highlightsMost: number; highlightsLeast: number };
  goal: { defaultMinutes: number; leastMinutes: number; mostMinutes: number; forgivenEveryDays: number; festivalEveryDays: number };
  story: { mostADay: number };
  hearts: { at: number[]; wishGranted: number; newClothes: number };
  notifications: { defaultHour: number };
  world: { sizeTiles: number; tilePixels: number };
  lantern: { levels: { cost: number; radiusTiles: number; uncovers: string }[] };
  villagers: { founders: number; max: number; diaryKeeps: number };
  start: { glow: number; porridge: number; founders: number; lanternLevel: number };
};
type Trait = { id: string; name: string; says: string; opposite?: string };
type Keepsake = { id: string; name: string; source: 'gift' | 'streak' | 'project'; rows: string[]; inks: Record<string, string> };
type Food = { id: string; name: string; price: number; belly: number };
type Item = { id: string; category: string; name: string; price: number; restPerHour?: number; cheer?: number; seats?: number; quiet?: boolean };
type Project = { id: string; name: string; what: string; minutes: number };
type Milestone = { days: number; name: string; keepsake: string; light?: string };
type Light = { id: string; name: string; swatch: string; streak: number };
type Thought = { text: string; mood: number; hours: number };
type WardrobeItem = { kind: string; variants: unknown[] };

const balance = (await load('src', 'content', 'balance.ts')).balance as Balance;
const { baseGlow, glowRate } = (await load('src', 'sim', 'glow.ts')) as { baseGlow: (minutes: number) => number; glowRate: (minute: number) => number };
const { completedBonus } = (await load('src', 'sim', 'session.ts')) as { completedBonus: (base: number, mood: number) => { glow: number } };
const traits = (await load('src', 'content', 'traits.ts')).traits as Trait[];
const keepsakes = (await load('src', 'content', 'keepsakes.ts')).keepsakes as Keepsake[];
const catalog = (await load('src', 'content', 'catalog.ts')) as { foods: Food[]; items: Item[]; inviteCosts: number[]; wardrobePrice: { least: number; most: number } };
const projects = (await load('src', 'content', 'projects.ts')).projects as Project[];
const milestones = (await load('src', 'content', 'milestones.ts')).milestones as Milestone[];
const lights = (await load('src', 'content', 'lights.ts')).lights as Light[];
const thoughts = (await load('src', 'content', 'thoughts.ts')).thoughts as Record<string, Thought>;
const wishShort = (await load('src', 'content', 'wishes.ts')).wishShort as Record<string, string>;
const focus = (await load('src', 'content', 'focus.ts')) as { FOCUS_KINDS: string[]; focusWords: Record<string, { chip: string }>; PULL_KINDS: string[]; pullWords: Record<string, { chip: string }> };
const seasons = (await load('src', 'content', 'seasons.ts')).SEASONS as string[];
const ambientNames = (await load('src', 'ui', 'words.ts')).AMBIENT_NAME as Record<string, string>;
// How a new village is set before its owner changes anything, and the sounds a session can have.
type Settings = { dimDuringSession: boolean; ambient: string; note: { enabled: boolean }; analytics: boolean; sessionMinutes: number; dailyGoalMinutes: number };
const saved = (await load('src', 'services', 'storage', 'snapshot.ts')) as { defaultSettings: Settings; AMBIENTS: string[] };
const events = (JSON.parse(await readFile(inApp('src', 'content', 'events.json'), 'utf8')) as { events: { id: string; title: string }[] }).events;
const wardrobe = (JSON.parse(await readFile(inApp('src', 'content', 'generated', 'wardrobe.json'), 'utf8')) as { items: WardrobeItem[] }).items.filter((item) => item.kind === 'wardrobe');
const appJson = (JSON.parse(await readFile(inApp('app.json'), 'utf8')) as { expo: { name: string; version: string; ios?: { bundleIdentifier?: string; supportsTablet?: boolean } } }).expo;
// The sounds to focus by: the app's own list, without "silence", under the app's own names. Each must be a
// loop the app really ships.
const shipped = new Set((await readdir(inApp('assets', 'audio', 'ambient'))).map((file) => file.replace(/\.wav$/, '')));
const ambient = saved.AMBIENTS.filter((id) => id !== 'silence').map((id) => {
  if (!shipped.has(id)) throw new Error(`[sync] the app lists the sound "${id}" and ships no assets/audio/ambient/${id}.wav`);
  return { id, name: ambientNames[id] ?? id };
});

// The App Store listing the owner drafted: its name, its subtitle and the six screens it shows, each with
// the caption it is given there. The site shows the same six, under the same words.
const listing = await readFile(inApp('store', 'metadata.md'), 'utf8');
const listed = (field: string): string => {
  const found = listing.match(new RegExp(`^\\|\\s*${field}\\s*\\|\\s*\`([^\`]+)\`\\s*\\|`, 'm'));
  if (!found) throw new Error(`[sync] the app's store/metadata.md has no "${field}" row any more`);
  return found[1]!;
};
const screens = [...listing.matchAll(/^\|\s*(\d)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/gm)].map((row) => ({
  n: Number(row[1]),
  caption: row[2]!.trim(),
  screen: row[3]!.replace(/\*\*/g, '').trim(),
}));
if (screens.length !== 6) throw new Error(`[sync] expected the six screenshots of the app's store/metadata.md, found ${screens.length}`);

// What the app tells its analytics service, as two fingerprints: one of the app's own privacy notes
// (store/privacy.md, which /privacy is written from) and one of the list of what it can send
// (src/content/analytics.ts). /privacy records the pair it was last read against; when either moves,
// scripts/check-content.ts fails until the page has been read against the app again.
const sha = (text: string) => createHash('sha256').update(text.replace(/\r\n/g, '\n')).digest('hex').slice(0, 16);
const analytics = (await load('src', 'content', 'analytics.ts')) as { events: Record<string, { properties: Record<string, unknown> }>; playerProperties: Record<string, unknown>; screens: Record<string, unknown> };
const sent = {
  events: Object.fromEntries(Object.keys(analytics.events).sort().map((name) => [name, Object.keys(analytics.events[name]!.properties).sort()])),
  aboutThePlayer: Object.keys(analytics.playerProperties).sort(),
  screens: Object.keys(analytics.screens).sort(),
};
const privacy = {
  notes: sha(await readFile(inApp('store', 'privacy.md'), 'utf8')),
  sent: sha(JSON.stringify(sent)),
  events: Object.keys(sent.events).length,
  aboutThePlayer: sent.aboutThePlayer.length,
};

const git = (...args: string[]): string => {
  // --no-optional-locks: looking at the app's repository must not write to it, not even its index.
  const run = Bun.spawnSync(['git', '--no-optional-locks', '-C', APP, ...args]);
  if (run.exitCode !== 0) throw new Error(`[sync] git ${args.join(' ')} failed: ${run.stderr.toString()}`);
  return run.stdout.toString().trim();
};
const commit = git('rev-parse', 'HEAD');
const commitDate = git('log', '-1', '--format=%cI');
const dirty = git('status', '--porcelain').length > 0;

// ── 2. snapshots ────────────────────────────────────────────────────────────────
const { glow: G, session: S } = balance;

/** What a finished session of each whole length pays, by the app's own functions. */
const pays = (minutes: number) => {
  const base = baseGlow(minutes);
  return {
    minutes,
    /** Before any bonus: also what the same minutes pay in a session that was cut short. */
    base,
    /** Seen through, with a village too glum for any mood bonus: the least a finished session pays. */
    least: base + completedBonus(base, G.moodBonusStartsAtMood).glow,
    /** Seen through, with a village happy enough for the whole mood bonus: the most. */
    most: base + completedBonus(base, G.moodBonusFullAtMood).glow,
  };
};
const lengths = Array.from({ length: S.maxMinutes - S.minMinutes + 1 }, (_, i) => S.minMinutes + i);
/** The first minute that pays the most a minute can. */
const capFromMinute = Array.from({ length: S.maxMinutes }, (_, i) => i + 1).find((minute) => glowRate(minute) >= G.cap) ?? S.maxMinutes;

const meta = {
  app: appJson.name,
  appVersion: appJson.version,
  appCommit: commit,
  appCommitDate: commitDate,
  appWorkingTreeDirty: dirty,
  // The day on this machine's own calendar, not UTC's.
  syncedOn: ((now) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`)(new Date()),
  source: 'scripts/sync-from-app.ts',
};

const session = {
  quickLengths: S.lengthChipsMinutes,
  minMinutes: S.minMinutes,
  maxMinutes: S.maxMinutes,
  firstSparkMinutes: S.firstSparkMinutes,
  countdownSeconds: S.countdownSeconds,
  graceSeconds: S.graceSeconds,
  endEarlyHoldSeconds: S.endEarlyHoldSeconds,
  lanternFullAtMinute: S.lanternFullAtMinute,
  goal: balance.goal,
  /**
   * How a new village is set until its owner says otherwise. The site says several of these in words
   * ("the screen dims by itself", "on unless you switch it off"); scripts/check-content.ts fails if the
   * app's defaults stop agreeing with them.
   */
  defaults: {
    sessionMinutes: saved.defaultSettings.sessionMinutes,
    dimDuringSession: saved.defaultSettings.dimDuringSession,
    sound: saved.defaultSettings.ambient,
    dailyNote: saved.defaultSettings.note.enabled,
    shareUsage: saved.defaultSettings.analytics,
  },
  sounds: ambient,
  focusOn: focus.FOCUS_KINDS.map((id) => ({ id, name: focus.focusWords[id]!.chip })),
  pulledBy: focus.PULL_KINDS.map((id) => ({ id, name: focus.pullWords[id]!.chip })),
};

const glow = {
  rule: {
    firstMinute: G.firstMinute,
    stepPerMinute: G.stepPerMinute,
    cap: G.cap,
    capFromMinute,
    completionBonus: G.completionBonus,
    moodBonusMax: G.moodBonusMax,
    moodBonusStartsAtMood: G.moodBonusStartsAtMood,
    moodBonusFullAtMood: G.moodBonusFullAtMood,
  },
  /** What each minute of a session pays, from the first to the first that pays the most. */
  rates: Array.from({ length: capFromMinute }, (_, i) => glowRate(i + 1)),
  /** Every length a session can be, with what it pays. */
  pays: lengths.map(pays),
};

const village = {
  start: balance.start,
  villagers: { founders: balance.villagers.founders, max: balance.villagers.max, diaryKeeps: balance.villagers.diaryKeeps },
  inviteCosts: catalog.inviteCosts,
  needs: {
    bellyPerHour: balance.needs.bellyPerHour,
    restPerHourAwake: balance.needs.restPerHourAwake,
    cheerPerHour: balance.needs.cheerPerHour,
    awayFloor: balance.needs.awayFloor,
  },
  mood: { base: balance.mood.base, bands: balance.mood.bands },
  traits: traits.map(({ id, name, says, opposite }) => ({ id, name, says, opposite: opposite ?? null })),
  relations: balance.relations,
  hearts: { count: balance.hearts.at.length, at: balance.hearts.at },
  wishes: Object.entries(wishShort).map(([id, says]) => ({ id, says })),
  lantern: balance.lantern.levels.map((level, i) => ({ level: i + 1, cost: level.cost, radiusTiles: level.radiusTiles, uncovers: level.uncovers })),
  lights: lights.map(({ id, name, swatch, streak }) => ({ id, name, swatch, streak })),
  milestones: milestones.map(({ days, name, keepsake, light }) => ({ days, name, keepsake, light: light ?? null })),
  projects: projects.map(({ id, name, what, minutes }) => ({ id, name, what, minutes })),
  seasons,
  away: balance.away,
  story: { mostADay: balance.story.mostADay, titles: events.map((event) => event.title) },
  thoughts: Object.entries(thoughts).map(([id, thought]) => ({ id, ...thought })),
  pantryHolds: balance.pantry.holds,
  map: balance.world,
};

const shop = {
  foods: catalog.foods.map(({ id, name, price, belly }) => ({ id, name, price, belly })),
  items: catalog.items.map(({ id, category, name, price, restPerHour, cheer, seats, quiet }) => ({ id, category, name, price, restPerHour: restPerHour ?? null, cheer: cheer ?? null, seats: seats ?? null, quiet: quiet ?? false })),
  wardrobe: {
    pieces: wardrobe.length,
    colourways: wardrobe.reduce((n, item) => n + item.variants.length, 0),
    priceLeast: catalog.wardrobePrice.least,
    priceMost: catalog.wardrobePrice.most,
  },
};

const counts = {
  quickLengths: S.lengthChipsMinutes.length,
  traits: traits.length,
  keepsakes: keepsakes.length,
  keepsakeGifts: keepsakes.filter((each) => each.source === 'gift').length,
  /** Everything Glow buys for the village itself: food and things for the map. Clothes are counted apart. */
  shopItems: catalog.foods.length + catalog.items.length,
  foods: catalog.foods.length,
  mapItems: catalog.items.length,
  wardrobePieces: shop.wardrobe.pieces,
  stories: events.length,
  lanternLevels: balance.lantern.levels.length,
  lanternLights: lights.length,
  hearts: balance.hearts.at.length,
  founders: balance.villagers.founders,
  villagersMax: balance.villagers.max,
  needs: Object.keys(balance.needs.start).length,
  projects: projects.length,
  streakMilestones: milestones.length,
  sounds: ambient.length,
  seasons: seasons.length,
};

const OUT = join(SRC, 'data', 'app');
await mkdir(OUT, { recursive: true });
const write = (name: string, data: unknown) => writeFile(join(OUT, name), JSON.stringify(data, null, 2) + '\n');
await write('meta.json', meta);
await write('session.json', session);
await write('glow.json', glow);
await write('village.json', village);
await write('shop.json', shop);
await write('keepsakes.json', keepsakes.map(({ id, name, source, rows, inks }) => ({ id, name, source, rows, inks })));
await write('counts.json', counts);
await write('privacy.json', privacy);
await write('store.json', { name: listed('Name'), subtitle: listed('Subtitle'), promotionalText: listed('Promotional text'), screens, iphoneOnly: appJson.ios?.supportsTablet === false });

// ── 3. the three things of the app's that are the owner's to use ────────────────
// The app icon: drawn for the app, not from the packs.
await mkdir(join(SRC, 'assets', 'brand'), { recursive: true });
await copyFile(inApp('assets', 'app', 'icon.png'), join(SRC, 'assets', 'brand', 'icon.png'));

// Pixelify Sans (SIL Open Font License 1.1), in the app's own file: it has the font's joined letters
// switched off, because its joined "fi" reads as a capital A. Of the app's two weights the site takes the
// Medium only: in the Bold the capital C is all but closed and reads as an O (src/styles/global.css). The
// TTF is kept for drawing the Open Graph images; the pages load the same file as WOFF2, which packs a font
// smaller without changing a glyph or a table in it. The licence travels with both.
await mkdir(join(SRC, 'assets', 'fonts'), { recursive: true });
await mkdir(join(PUBLIC, 'fonts'), { recursive: true });
const fonts = [['PixelifySans-Medium.ttf', 'pixelify-sans-medium.woff2']] as const;
for (const [ttf, woff2] of fonts) {
  const bytes = await readFile(inApp('assets', 'fonts', ttf));
  await writeFile(join(SRC, 'assets', 'fonts', ttf), bytes);
  await writeFile(join(PUBLIC, 'fonts', woff2), await wawoff2.compress(bytes));
}
for (const dir of [join(SRC, 'assets', 'fonts'), join(PUBLIC, 'fonts')]) await copyFile(inApp('assets', 'fonts', 'OFL.txt'), join(dir, 'OFL.txt'));

// The chime the app rings when a session is seen through: a public-domain recording
// (the app's assets/audio/SOURCES.md; this site's public/sounds/CREDITS.txt).
await mkdir(join(PUBLIC, 'sounds'), { recursive: true });
await copyFile(inApp('assets', 'audio', 'effects', 'chime.wav'), join(PUBLIC, 'sounds', 'chime.wav'));

const twentyFive = pays(25);
console.log(`[sync] app ${commit.slice(0, 7)}${dirty ? ' (uncommitted changes)' : ''}, version ${appJson.version}`);
console.log(`[sync] ${counts.traits} traits, ${counts.keepsakes} keepsakes, ${counts.shopItems} things in the shop, ${counts.stories} stories, ${counts.lanternLevels} lantern levels`);
console.log(`[sync] 25 minutes pays ${twentyFive.base} before any bonus, ${twentyFive.least} to ${twentyFive.most} seen through`);
console.log('[sync] wrote src/data/app/*.json, src/assets/{brand,fonts}, public/fonts, public/sounds');
