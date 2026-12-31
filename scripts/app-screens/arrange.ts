/**
 * arrange.ts — the village the screenshots are taken in.
 *
 * The app can write out a village that its own made-up player has lived in for
 * a month (`npx tsx scripts/soak.ts --keep`, in the app): real folk with a
 * month of history, real sessions, every rule of the app held at every move.
 * But that player buys and sets things down at random, and its village is 419
 * things in a heap: 65 lamps, 49 benches, 11 bandstands. Nobody's village
 * looks like that, and it is no picture for a home page.
 *
 * This takes that village and arranges it as a person would in the app's
 * Arrange mode: the things it owns are moved to where the plan below says, and
 * the ones the plan has no place for are gone. Every thing is put down through
 * the app's own rule (`canPlace` in its src/sim/village/ground.ts), one after
 * another, so a spot the app would refuse is refused here and the run stops.
 * Then the app itself opens the result, checks it as it checks any save, and
 * lives the hours since on it. What a screenshot shows is that.
 *
 *   (from the app's folder, so that its own tsx runs it)
 *   npx tsx ../hourfolk-webpage/scripts/app-screens/arrange.ts <kept.json> <out.json>
 *
 * Left as the made-up player left them: the folk, whose bed is whose, their
 * history, the sessions, the Glow.
 * Changed, besides where things stand: the village's name (the one the app
 * itself suggests when it asks for a name), what the folk call the player
 * (nothing), the daily goal (60 minutes, as it was for most of that month), the
 * color of the lantern's light (the one every village starts with), and a
 * pantry with food in it, paid for out of the village's Glow at the shop's
 * prices.
 *
 * This file is left out of the site's type check (tsconfig.json): it reads the
 * app's source, which is checked by the app's own settings, not the site's.
 * The paths below are for the app beside the site, in ../hourfolk.
 */
import fs from 'node:fs';

import { food, itemKind } from '../../../hourfolk/src/content/catalog';
import { canPlace, groundOf, isSolid, type PlacedItem } from '../../../hourfolk/src/sim/village/ground';
import { SIZE, getMap, tileIndex } from '../../../hourfolk/src/sim/world/map';

const [, , from, to] = process.argv;
if (!from || !to) throw new Error('usage: arrange.ts <kept.json> <out.json>');
const kept = JSON.parse(fs.readFileSync(from, 'utf8'));
const save = JSON.parse(kept.storage['hourfolk.snapshot']);
const sim = save.sim;
const map = getMap(sim.world.seed);
const level: number = sim.world.lanternLevel;

type Spot = readonly [tx: number, ty: number];
const K = {
  path: 'item.decor.path',
  flowers: 'item.decor.flowers',
  fence: 'item.decor.fence',
  bench: 'item.decor.bench',
  lamp: 'item.decor.lamp',
  swing: 'item.fun.swing',
  campfire: 'item.fun.campfire',
  gametable: 'item.fun.gametable',
  bandstand: 'item.fun.bandstand',
} as const;

/**
 * The plan is for the valley of made-up player 36 (the lantern in the middle
 * at 19 to 20, the pond in the west, the orchard in the north-east), and for
 * what an iPhone of 440 by 956 points shows of it on the home screen: columns
 * 10 to 30, rows 11 to 33 clear of the controls. Another player's valley has
 * its pond and orchard elsewhere, and wants a plan of its own.
 */

/** The beds that are somebody's, by the bed's own number: a quarter east of the lantern, a path down its middle. */
const BEDS: Record<number, Spot> = {
  16: [25, 21],
  19: [28, 21],
  98: [25, 23],
  10: [28, 23],
  57: [25, 25],
  88: [28, 25],
  132: [25, 27],
};

/**
 * What the village built for itself, moved, as Arrange allows: the fountain
 * into a little park north of the pantry (the folk had put it right behind the
 * Great Lantern, where the two read as one thing), the mill up by the orchard
 * (it stood on the way south and hid whoever walked behind it).
 */
const BUILT: Record<string, Spot> = {
  'item.project.fountain': [19, 12],
  'item.project.windmill': [25, 10],
};

/** Everything else, by kind. */
const LAYOUT: Record<string, readonly Spot[]> = {
  [K.bandstand]: [[12, 24]],
  [K.campfire]: [[11, 14]],
  [K.gametable]: [[21, 25]],
  [K.swing]: [[20, 31], [23, 31]],
  [K.bench]: [
    [28, 27], // the quarter
    [11, 28], [14, 28], // before the bandstand
    [11, 12], [11, 17], // by the fire, and between the fire and the pond
    [23, 13], // beside the fountain
    [27, 16], // under the orchard
    [21, 28], // by the game table
  ],
  [K.lamp]: [
    [26, 19], [28, 19], [26, 29], [28, 29], // the ends of the quarter's path
    [14, 15], // the fire
    [13, 20], // the pond
    [17, 12], [22, 12], // the park
    [16, 30], [18, 30], // the way south
  ],
  [K.path]: [
    [23, 20], [24, 20], [25, 20], [26, 20], [27, 20],
    [27, 21], [27, 22], [27, 23], [27, 24], [27, 25], [27, 26], [27, 27], [27, 28],
    [17, 25], [16, 25], [15, 25],
  ],
  [K.fence]: [[18, 11], [19, 11], [20, 11], [21, 11]],
  [K.flowers]: [
    [24, 21], [24, 23], [24, 25], [24, 27], [30, 21], [30, 23], [30, 25], [30, 27], // at the beds' ends
    [16, 24], [16, 26], [13, 28], // the bandstand
    [10, 13], [13, 13], [10, 16], [13, 16], // the fire
    [10, 20], [11, 20], [12, 20], [13, 18], // the pond
    [18, 12], [18, 13], [21, 12], [21, 13], [17, 13], [22, 13], // round the fountain
    [29, 13], [29, 12], [29, 14], [28, 13], [30, 13], // among the orchard's four trees
    [24, 11], [28, 11], // at the mill's foot
    [17, 27], [19, 27], [19, 26], [17, 28], // along the way south
    [21, 33], [22, 33], [24, 33], [25, 32], [26, 32], [26, 33], // a patch in the south-east meadow
    [12, 31], [13, 31], [13, 32], [14, 32], [11, 30], // and one in the south-west
  ],
};

const owned: PlacedItem[] = sim.items;
const placed: PlacedItem[] = [];
/** Where somebody is standing: nothing solid may be put there. */
const awake = sim.villagers.filter((villager: { activity: { kind: string } }) => villager.activity.kind !== 'sleep');
const standingOn = new Set<number>([...awake, ...(sim.wanderer ? [sim.wanderer] : [])].map((who: { x: number; y: number }) => tileIndex(Math.floor(who.x), Math.floor(who.y))));
const put = (item: PlacedItem, [tx, ty]: Spot) => {
  const kind = itemKind(item.kind);
  if (!canPlace(groundOf(map, level, placed), { tx, ty, w: kind.w, h: kind.h }, isSolid(item.kind), (index) => standingOn.has(index))) throw new Error(`the app would not let a ${kind.name} be put at ${tx},${ty}`);
  placed.push({ ...item, tx, ty });
};

// what the village built for itself
for (const item of owned.filter((each) => itemKind(each.kind).category === 'project')) put(item, BUILT[item.kind] ?? [item.tx, item.ty]);
// the beds that are somebody's
for (const item of owned.filter((each) => each.owner !== null)) {
  const spot = BEDS[item.id];
  if (!spot) throw new Error(`bed ${item.id} is somebody's and has no place in the plan`);
  put(item, spot);
}
// the rest: the first of each kind the village owns, in the order it bought them
for (const [kind, spots] of Object.entries(LAYOUT)) {
  const have = owned.filter((each) => each.kind === kind && each.owner === null);
  if (have.length < spots.length) throw new Error(`the plan wants ${spots.length} of ${kind} and the village owns ${have.length}`);
  spots.forEach((spot, n) => put(have[n] as PlacedItem, spot));
}
sim.items = placed.sort((a, b) => a.id - b.id);

// whoever is asleep lies in their bed where it now is (a sleeper is at the bed's corner plus one each way, as the app has it)
for (const villager of sim.villagers) {
  if (villager.activity.kind !== 'sleep') continue;
  const bed = placed.find((each) => each.id === villager.activity.bed);
  if (!bed) throw new Error(`${villager.name} is asleep in a bed that is not on the map`);
  villager.x = bed.tx + 1;
  villager.y = bed.ty + 1;
}
// nobody awake is standing inside something
const ground = groundOf(map, level, placed);
for (const who of awake) {
  if (!ground.walkable(Math.floor(who.x), Math.floor(who.y))) throw new Error(`${who.name} would be standing inside something at ${who.x},${who.y}`);
}

// the player's own choices
sim.world.name = 'Emberwick';
save.settings.callMe = '';
save.settings.dailyGoalMinutes = 60;
save.settings.light = 'amber';
save.settings.dimDuringSession = true;

// a pantry with something in it, bought with the village's Glow
const stock = { porridge: 4, stew: 6, pie: 2 } as const;
let cost = 0;
for (const [id, count] of Object.entries(stock)) cost += food(id as keyof typeof stock).price * count;
if (cost > sim.glow) throw new Error('the village cannot pay for that much food');
sim.pantry = { ...stock };
sim.glow -= cost;

fs.writeFileSync(to, JSON.stringify({ storage: { ...kept.storage, 'hourfolk.snapshot': JSON.stringify(save) }, facts: kept.facts }));
const count: Record<string, number> = {};
for (const item of placed) count[itemKind(item.kind).name] = (count[itemKind(item.kind).name] ?? 0) + 1;
console.log(`${placed.length} things on the map of ${SIZE} by ${SIZE}:`, count);
console.log(`pantry ${JSON.stringify(sim.pantry)} for ${cost} Glow; ${sim.glow} left; goal ${save.settings.dailyGoalMinutes} min; season ${save.settings.season}`);
