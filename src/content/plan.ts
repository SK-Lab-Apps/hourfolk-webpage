/**
 * plan.ts — what the site is going to hold, and the dates of the pages that
 * are not content files.
 *
 * It imports nothing, so astro.config.ts and the scripts can read it.
 *
 * PLANNED_GUIDES are the first twelve guides. A guide's `related` list and a
 * timer page's `guides` list may name any of them before it is written; a
 * link is only ever drawn to one that exists, and `bun run check-launch`
 * fails until all twelve are there. The twelve after them are in the README.
 */
export const PLANNED_GUIDES = [
  'how-long-should-a-study-session-be',
  'the-25-minute-method',
  'how-to-study-with-your-phone-in-the-room',
  'what-is-deep-work',
  'why-is-starting-so-hard',
  'does-music-help-you-focus',
  'breaks-that-rest-your-attention',
  'what-is-flow',
  'do-streaks-help-habits',
  'why-task-switching-costs-so-much',
  'is-90-minutes-a-natural-rhythm',
  'does-making-focus-a-game-work',
] as const;

export type PlannedGuide = (typeof PLANNED_GUIDES)[number];

/**
 * The pages that are written as code, not as content files, each with the day
 * its words last changed. The sitemap's dates come from here (and, for guides
 * and timer pages, from their own files), so change the date when you change
 * the page. A page with `noindex` stays out of the sitemap.
 */
export const PAGES: Readonly<Record<string, { modified: string; noindex?: boolean }>> = {
  '/': { modified: '2026-12-31' },
  '/how-it-works': { modified: '2026-12-31' },
  '/focus-timer': { modified: '2026-12-30' },
  '/learn': { modified: '2026-12-31' },
  '/glossary': { modified: '2026-12-31' },
  '/support': { modified: '2026-12-31' },
  '/privacy': { modified: '2026-12-30' },
  '/terms': { modified: '2026-12-30' },
  '/404': { modified: '2026-12-30', noindex: true },
};
