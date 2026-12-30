/**
 * screens.ts — the six screenshots of the app that the site shows, in the
 * order of the App Store listing (the captions come from the listing itself,
 * through the sync: src/data/app/store.json).
 *
 * TODO(you): give me the six screenshots from the App Store listing (iPhone
 * 6.9-inch, 1320 by 2868). Each goes in src/assets/screenshots/ under the file
 * name below, over the placeholder that is there now; then `placeholder`
 * becomes false and `alt` says what the picture really shows. Until then each
 * is a drawn placeholder of the right size (bun run gen:placeholders), which
 * says on its face that it is one, and `bun run check-launch` fails.
 *
 * These are the only pictures of the village on the site, and they are whole
 * screens of the app: nothing is ever cut out of them (CLAUDE.md, "Pictures").
 */
export type Screen = {
  /** Its number in the App Store listing, 1 to 6. */
  n: number;
  /** The file in src/assets/screenshots/. */
  file: string;
  /** A short name, for scripts and for the placeholder's face. */
  name: string;
  /** True while the file is the drawn placeholder. */
  placeholder: boolean;
  /** What the picture shows, for someone who cannot see it. */
  alt: string;
};

export const SCREENS: readonly Screen[] = [
  { n: 1, file: '1-home.png', name: 'Home, by day', placeholder: true, alt: 'A placeholder where a screenshot of the Hourfolk home screen will be: the village by day' },
  { n: 2, file: '2-lantern.png', name: 'Lantern mode', placeholder: true, alt: 'A placeholder where a screenshot of lantern mode will be: the village at dusk with a timer' },
  { n: 3, file: '3-payday.png', name: 'Payday', placeholder: true, alt: 'A placeholder where a screenshot of payday will be: Glow rising from the lantern into the counter' },
  { n: 4, file: '4-villager.png', name: "A villager's card", placeholder: true, alt: "A placeholder where a screenshot of a villager's card will be: needs, mood and hearts" },
  { n: 5, file: '5-shop.png', name: 'The shop', placeholder: true, alt: 'A placeholder where a screenshot of the shop will be' },
  { n: 6, file: '6-stats.png', name: 'Stats', placeholder: true, alt: 'A placeholder where a screenshot of the stats screen will be: focus day by day' },
];

/** The size of a screenshot, in pixels: the App Store's 6.9-inch iPhone. */
export const SCREEN_SIZE = { width: 1320, height: 2868 } as const;
