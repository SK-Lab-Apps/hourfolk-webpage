/**
 * fonts.ts — two questions about a font file: does it still join letters, and
 * can its capital C be told from an O?
 *
 * Pixelify Sans, as it comes, swaps "fi" for one joined shape that reads as a
 * capital A. The app's files have that switched off inside them: the font's
 * "liga" feature is left pointing at no lookups.
 *
 * Its capital C is an O with a piece taken out of the right-hand side, and in
 * the Bold that piece is 3% of the letter's size: a hairline, so "Coming soon"
 * reads as "Ooming soon" at every size. In the Medium it is twice as wide,
 * which is why the site ships the app's Medium file and no other
 * (scripts/check-art.ts holds it to both).
 */
import type opentype from 'opentype.js';

type Gsub = { features?: { tag: string; feature: { lookupListIndexes: number[] } }[] };

/** The least the opening of a capital C may be, as a share of the em, for the letter to read as a C. */
export const LEAST_OPENING_OF_C = 0.05;

/** The opening on the right of the capital C, as a share of the em: the gap between its two ends. */
export function openingOfC(font: opentype.Font): number {
  const glyph = font.charToGlyph('C');
  const box = glyph.getBoundingBox();
  // The heights at which the outline touches the letter's right edge: the two ends, and the gap between them.
  const ys = [...new Set(glyph.path.commands.flatMap((c) => ('x' in c && Math.abs(c.x - box.x2) < 1 ? [c.y] : [])))].sort((a, b) => a - b);
  let widest = 0;
  for (let i = 1; i < ys.length - 1; i += 2) widest = Math.max(widest, ys[i + 1]! - ys[i]!);
  return widest / font.unitsPerEm;
}

/** How many lookups the font's "liga" feature still points at. 0 means letters are not joined. */
export function ligaLookups(font: opentype.Font): number {
  const features = (font.tables.gsub as Gsub | undefined)?.features ?? [];
  return features.filter((feature) => feature.tag === 'liga').reduce((n, feature) => n + feature.feature.lookupListIndexes.length, 0);
}
