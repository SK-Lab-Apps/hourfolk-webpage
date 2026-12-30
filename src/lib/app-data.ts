/**
 * app-data.ts — typed access to the snapshot of the app in src/data/app/
 * (written by scripts/sync-from-app.ts). Every number about the app that a page
 * shows comes through here; none is typed by hand.
 */
import metaJson from '@/data/app/meta.json';
import sessionJson from '@/data/app/session.json';
import glowJson from '@/data/app/glow.json';
import villageJson from '@/data/app/village.json';
import shopJson from '@/data/app/shop.json';
import keepsakesJson from '@/data/app/keepsakes.json';
import countsJson from '@/data/app/counts.json';
import storeJson from '@/data/app/store.json';

/** What a session of one length pays: before any bonus, and seen through at its least and its most. */
export type Pays = { minutes: number; base: number; least: number; most: number };
export type Keepsake = { id: string; name: string; source: 'gift' | 'streak' | 'project'; rows: string[]; inks: Record<string, string> };

export const appMeta = metaJson;
export const session = sessionJson;
export const glow = glowJson;
export const village = villageJson;
export const shop = shopJson;
export const keepsakes = keepsakesJson as unknown as Keepsake[];
export const counts = countsJson;
export const store = storeJson;

const paysByMinutes = new Map<number, Pays>(glow.pays.map((row) => [row.minutes, row]));

/** What a session of this many minutes pays, by the app's own rule. */
export function paysFor(minutes: number): Pays {
  const row = paysByMinutes.get(minutes);
  if (!row) throw new Error(`A session cannot be ${minutes} minutes: the app allows ${session.minMinutes} to ${session.maxMinutes}.`);
  return row;
}

export const isSessionLength = (minutes: number): boolean => paysByMinutes.has(minutes);

const keepsakeById = new Map(keepsakes.map((each) => [each.id, each]));
export function getKeepsake(id: string): Keepsake {
  const found = keepsakeById.get(id);
  if (!found) throw new Error(`Unknown keepsake: ${id}`);
  return found;
}

/** How bright the lantern is in a given minute, 0 to 1: the share of the most a minute can pay. */
export const lanternLight = (minute: number): number => Math.min(glow.rule.cap, glow.rule.firstMinute + (minute - 1) * glow.rule.stepPerMinute) / glow.rule.cap;
