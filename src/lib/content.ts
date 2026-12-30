/**
 * content.ts — the site's own pages, looked up: which guides and timer pages
 * exist, so that a link is only ever drawn to a page that is there. A guide's
 * `related` list and a timer page's `guides` list may name guides that are
 * planned but not written yet (src/content/plan.ts); those are simply left out
 * until they are.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { ROUTES, guidePath, timerPath } from '@/config';
import { readingMinutes, wordCount } from '@/lib/text';

export type Guide = CollectionEntry<'guides'>;
export type TimerPage = CollectionEntry<'timers'>;

const byTitle = (a: Guide, b: Guide) => a.data.title.localeCompare(b.data.title);

export async function allGuides(): Promise<Guide[]> {
  return (await getCollection('guides')).sort(byTitle);
}

/** The timer pages, shortest first. */
export async function allTimers(): Promise<TimerPage[]> {
  return (await getCollection('timers')).sort((a, b) => a.data.minutes - b.data.minutes);
}

/** Of these slugs, the guides that are written, in the order given. */
export async function writtenGuides(slugs: readonly string[]): Promise<Guide[]> {
  const guides = await getCollection('guides');
  return slugs.map((slug) => guides.find((guide) => guide.id === slug)).filter((guide): guide is Guide => !!guide);
}

/** Where a length's timer is: its own page if it has one, or the timer set to that length. */
export async function timerHref(minutes: number): Promise<string> {
  const timers = await getCollection('timers');
  return timers.some((timer) => timer.data.minutes === minutes) ? timerPath(minutes) : `${ROUTES.timer}?m=${minutes}`;
}

export const guideHref = (guide: Guide): string => guidePath(guide.id);

/**
 * How many words a guide is, as a reader meets it: the short answer and the body. The guide's own page, its
 * card and its structured data all ask here, so that a card never says six minutes of a guide that says seven.
 */
export const guideWords = (guide: Guide): number => wordCount(proseOf(guide.body)) + wordCount(guide.data.answer);
export const guideMinutes = (guide: Guide): number => readingMinutes(guideWords(guide));

/** The words of an MDX body, without its imports, its components and its markup: what a reader reads. */
export function proseOf(body: string | undefined): string {
  return (body ?? '')
    .replace(/^import .*$/gm, '')
    .replace(/<Cite[^>]*\/>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_#>`]/g, ' ');
}
