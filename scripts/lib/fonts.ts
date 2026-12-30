/**
 * fonts.ts — one question about a font file: does it still join letters?
 *
 * Pixelify Sans, as it comes, swaps "fi" for one joined shape that reads as a
 * capital A. The app's two files have that switched off inside them: the font's
 * "liga" feature is left pointing at no lookups. The site must ship those
 * files and no others (scripts/check-art.ts holds it to that).
 */
import type opentype from 'opentype.js';

type Gsub = { features?: { tag: string; feature: { lookupListIndexes: number[] } }[] };

/** How many lookups the font's "liga" feature still points at. 0 means letters are not joined. */
export function ligaLookups(font: opentype.Font): number {
  const features = (font.tables.gsub as Gsub | undefined)?.features ?? [];
  return features.filter((feature) => feature.tag === 'liga').reduce((n, feature) => n + feature.feature.lookupListIndexes.length, 0);
}
