/**
 * screens.ts — the six screenshots of the app that the site shows, in the
 * order of the App Store listing (the captions come from the listing itself,
 * through the sync: src/data/app/store.json).
 *
 * They were taken on 2026-12-31 by running the app itself at the size of the
 * App Store's 6.9-inch iPhone, 1320 by 2868: scripts/app-screens/README.md
 * says how, from what village, and what they are not (there is no status bar,
 * and the plain text is in a PC's typeface). When the listing's own six exist,
 * taken on an iPhone or in the simulator, save them over these under the same
 * file names (`bun scripts/app-screens/take-in.ts <picture> <number>` does it
 * and checks the copy) and bring each `alt` up to date with what its picture
 * shows.
 *
 * `placeholder: true` is for a screenshot that does not exist yet: the file is
 * then a drawn stand-in that says so on its face (bun run gen:placeholders),
 * and `bun run check-launch` fails. None is one now.
 *
 * These are the only pictures of the village on the site, and they are whole
 * screens of the app: nothing is ever cut out of them (CLAUDE.md, "Pictures").
 */
export type Screen = {
  /** Its number in the App Store listing, 1 to 6. */
  n: number;
  /** The file in src/assets/screenshots/. */
  file: string;
  /** A short name, for scripts and for a placeholder's face. */
  name: string;
  /** True while the file is a drawn placeholder. */
  placeholder: boolean;
  /** What the picture shows, for someone who cannot see it. */
  alt: string;
};

export const SCREENS: readonly Screen[] = [
  {
    n: 1,
    file: '1-home.png',
    name: 'Home, by day',
    placeholder: false,
    alt: 'The Hourfolk home screen by day: a pixel village around the Great Lantern, with a fountain, a windmill, an orchard, a pond and a row of beds, and six of the folk about. Above it, the Glow counter, a streak of 3 days, 0 of 60 minutes today, and the village mood, Bright. Below, a button to light the lantern.',
  },
  {
    n: 2,
    file: '2-lantern.png',
    name: 'Lantern mode',
    placeholder: false,
    alt: 'Lantern mode in Hourfolk: the same village at dusk, its lamps and campfire lit, the folk at work around the Great Lantern. A timer reads 22:28, with 21 Glow earned so far, and there is one button, to hold to end early.',
  },
  {
    n: 3,
    file: '3-payday.png',
    name: 'Payday',
    placeholder: false,
    alt: "Payday in Hourfolk after a 25-minute session: the lit Great Lantern under a counter of 3,383 Glow, and the words The lantern burned bright today. Then the sums: 550 Glow for the minutes, 55 for seeing it through, 80 for the village's mood, 685 earned in all, and what three of the folk did meanwhile.",
  },
  {
    n: 4,
    file: '4-villager.png',
    name: "A villager's card",
    placeholder: false,
    alt: "A villager's card in Hourfolk: Barley, having a quiet moment, with five hearts out of five, a few lines in Barley's own words about where they came from and why they stay, a mood of 93 out of 100, and the first of their needs.",
  },
  {
    n: 5,
    file: '5-shop.png',
    name: 'The shop',
    placeholder: false,
    alt: 'The shop in Hourfolk, open over the village on things for fun: a swing for 300 Glow, a campfire ring for 400, a game table for 800 and a bandstand for 2,000, with 2,698 Glow to spend.',
  },
  {
    n: 6,
    file: '6-stats.png',
    name: 'Stats',
    placeholder: false,
    alt: 'The stats screen in Hourfolk: 25 of 60 minutes today, a streak of 3 days, 37 hours 11 minutes focused in all, 74,638 Glow earned in all, and bars of the minutes focused on each of the last 14 days and in each of the last 8 weeks.',
  },
];

/** The size of a screenshot, in pixels: the App Store's 6.9-inch iPhone. */
export const SCREEN_SIZE = { width: 1320, height: 2868 } as const;
