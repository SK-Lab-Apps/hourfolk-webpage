/**
 * lengths.ts — one line about each of the lengths the app offers as a quick
 * choice, for the lists that send people to a timer of that length.
 *
 * The lengths themselves come from the app (src/data/app/session.json);
 * scripts/check-content.ts fails if a quick length has no line here, or a line
 * here is for a length the app does not offer. What each line says is about
 * what fits in the time, never about what it will do for anyone.
 */
export const LENGTH_SAYS: Readonly<Record<number, string>> = {
  10: 'For the days when starting is the hard part.',
  15: 'One small job, start to finish.',
  25: 'The classic block: long enough to get somewhere, short enough to begin.',
  45: 'About the length of a lesson.',
  60: 'An hour of steady work.',
  90: 'A long stretch, for work that needs a run-up.',
  120: 'Two hours: the longest the lantern burns in one go.',
};
