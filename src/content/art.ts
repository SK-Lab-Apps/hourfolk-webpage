/**
 * art.ts — the pictures drawn for this site, in rows of letters (src/lib/pixels.ts).
 *
 * Nothing here comes from the art packs the app's village is drawn with: their
 * licence forbids passing that art on, so the village itself appears on the site
 * only as whole screenshots of the app. These are the site's own: the lantern,
 * and the small signs beside headings.
 */
import type { Inks, PixelRows } from '@/lib/pixels';

/** The glass of the lantern, ten squares wide: `g` glass, `o` the flame, `y` its heart, `w` the wick. */
const pane = (glass: string) => `...fa${glass}af...`;

const TOP: PixelRows = [
  '........rrrr........',
  '.......r....r.......',
  '.......r....r.......',
  '........kkkk........',
  '.......cccccc.......',
  '.....cccccccccc.....',
  '...cccccccccccccc...',
  '..dddddddddddddddd..',
  '..cccccccccccccccc..',
  '...faaaaaaaaaaaaf...',
];
const FOOT: PixelRows = [
  '...faaaaaaaaaaaaf...',
  '..eeeeeeeeeeeeeeee..',
  '..bbbbbbbbbbbbbbbb..',
  '.....ssssssssss.....',
  '.....smmmmmmmms.....',
  '.....ssssssssss.....',
];

/** The lantern with no flame in it: twenty squares by twenty-seven. */
export const LANTERN: PixelRows = [...TOP, ...Array.from({ length: 11 }, () => pane('gggggggggg')), ...FOOT];

/** Where the glass begins, in the lantern's own squares, for laying a flame over it. */
export const GLASS_AT = { x: 5, y: TOP.length } as const;

/** The flame, as it stands and as it leans: eleven rows of the ten squares of glass, a dot where the glass shows. */
export const FLAME: PixelRows = ['..........', '..........', '....oo....', '...oooo...', '..oooooo..', '..ooyyoo..', '..oyyyyo..', '..oyyyyo..', '...yyyy...', '....ww....', '..........'];
export const FLAME_LEANING: PixelRows = ['..........', '.....o....', '....ooo...', '...oooo...', '..oooooo..', '..ooyyoo..', '..oyyyyo..', '..oyyyyo..', '...yyyy...', '....ww....', '..........'];

export const LANTERN_INKS: Inks = {
  r: '#8a8fa3',
  k: '#f3c56b',
  c: '#7a4b2c',
  d: '#9b6238',
  f: '#3b2f33',
  a: '#e09a3d',
  g: '#ffe9ad',
  b: '#7a4b2c',
  e: '#9b6238',
  s: '#3b2f33',
  m: '#8a8fa3',
};
export const FLAME_INKS: Inks = { o: '#ef8a3c', y: '#fff3cf', w: '#2a1d0a' };

/** Small signs, twelve squares at the most each way, beside the steps of a session and the things in the village. */
export const SIGNS = {
  /** The lantern, small: lighting it is how a session starts. */
  lantern: {
    rows: ['....kk....', '...cccc...', '..cccccc..', '.cccccccc.', '..faaaaf..', '..faoyaf..', '..foyyof..', '..faoyaf..', '..faaaaf..', '.bbbbbbbb.', '...ssss...'],
    inks: { k: '#f3c56b', c: '#7a4b2c', f: '#3b2f33', a: '#ffe9ad', o: '#ef8a3c', y: '#fff3cf', b: '#7a4b2c', s: '#3b2f33' },
  },
  /** A phone lying face down: the screen is not the point. */
  phone: {
    rows: ['..oooooo..', '.obbbbbbo.', '.obbbbbbo.', '.obbllbbo.', '.obbbbbbo.', '.obbbbbbo.', '.obbbbbbo.', '.obbbbbbo.', '.obbbbbbo.', '.obbbbbbo.', '.obbbbbbo.', '..oooooo..'],
    inks: { o: '#090d19', b: '#34416d', l: '#4f5f99' },
  },
  /** A mote of Glow. */
  glow: {
    rows: ['.....a.....', '.....a.....', '....aya....', '...ayyya...', 'aaayywyyaaa', '...ayyya...', '....aya....', '.....a.....', '.....a.....'],
    inks: { a: '#e09a3d', y: '#f3c56b', w: '#fff3cf' },
  },
  /** A little house with a lit window: the village. */
  house: {
    rows: ['.....rr.....', '....rrrr....', '...rrrrrr...', '..rrrrrrrr..', '.rrrrrrrrrr.', '..wwwwwwww..', '..wwyywwww..', '..wwyywddw..', '..wwwwwddw..', '..wwwwwddw..'],
    inks: { r: '#a94a3b', w: '#b9c0d4', y: '#f3c56b', d: '#7a4b2c' },
  },
  /** A heart of friendship. */
  heart: {
    rows: ['.oo...oo.', 'orroorrro', 'orhrrrrro', 'orrrrrrro', '.orrrrro.', '..orrro..', '...oro...', '....o....'],
    inks: { o: '#652a20', r: '#ee8d7c', h: '#f8eadf' },
  },
  /** A crescent moon: day and night in the valley. */
  moon: {
    rows: ['...oooo..', '..oyyo...', '.oyyo....', '.oyyo....', '.oyyo....', '.oyyyo..o', '..oyyyooy', '...oyyyyo', '....oooo.'],
    inks: { o: '#8f5c22', y: '#ffe9ad' },
  },
} as const satisfies Record<string, { rows: PixelRows; inks: Inks }>;

export type SignName = keyof typeof SIGNS;
