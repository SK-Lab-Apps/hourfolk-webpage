/**
 * type.ts — words as SVG paths, for the pictures made at build (the Open Graph
 * cards, the screenshot placeholders). The letters are taken from the font
 * files in src/assets/fonts with opentype.js, so the result is the same on
 * every machine and no system font is involved.
 *
 * Numerals are not taken from the font. Pixelify Sans draws its 5 almost
 * exactly like its S, so "25:00" reads as "2S:00". On the pages the digits
 * fall through to the system face (src/styles/global.css); a picture made at
 * build has no system face to fall through to, so the ten digits are drawn
 * here, for the site, on the font's own grid: seven squares tall like its
 * capitals, with the corners left square so each is plainly itself.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import opentype from 'opentype.js';
import { inkPath } from '../../src/lib/pixels';
import { SRC } from './repo';

const load = async (file: string) => {
  const bytes = await readFile(join(SRC, 'assets', 'fonts', file));
  return opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer);
};

export const fonts = {
  bold: await load('PixelifySans-Bold.ttf'),
  medium: await load('PixelifySans-Medium.ttf'),
};
export type FontKey = keyof typeof fonts;

/** The ten digits, six squares by seven. */
const DIGITS: Readonly<Record<string, readonly string[]>> = {
  '0': ['.####.', '##..##', '##..##', '##..##', '##..##', '##..##', '.####.'],
  '1': ['..##..', '.###..', '..##..', '..##..', '..##..', '..##..', '.####.'],
  '2': ['.####.', '##..##', '....##', '...##.', '..##..', '.##...', '######'],
  '3': ['#####.', '....##', '....##', '.####.', '....##', '....##', '#####.'],
  '4': ['...###', '..####', '.##.##', '##..##', '######', '....##', '....##'],
  '5': ['######', '##....', '##....', '#####.', '....##', '....##', '#####.'],
  '6': ['.####.', '##....', '##....', '#####.', '##..##', '##..##', '.####.'],
  '7': ['######', '....##', '...##.', '..##..', '..##..', '.##...', '.##...'],
  '8': ['.####.', '##..##', '##..##', '.####.', '##..##', '##..##', '.####.'],
  '9': ['.####.', '##..##', '##..##', '.#####', '....##', '....##', '.####.'],
};
const DIGIT_ROWS = 7;
/** A digit and the gap after it, in squares. */
const DIGIT_ADVANCE = 7;
const isDigit = (letter: string) => letter in DIGITS;

/** The size of one square of a digit: a seventh of the height of the font's capitals. */
function square(key: FontKey, size: number): number {
  const font = fonts[key];
  const capHeight = (font.tables.os2 as { sCapHeight?: number }).sCapHeight || font.ascender * 0.76;
  return ((capHeight / font.unitsPerEm) * size) / DIGIT_ROWS;
}

/** The text as runs of digits and runs of everything else. */
function runs(text: string): { text: string; digits: boolean }[] {
  const out: { text: string; digits: boolean }[] = [];
  for (const letter of text) {
    const digits = isDigit(letter);
    const last = out[out.length - 1];
    if (last && last.digits === digits) last.text += letter;
    else out.push({ text: letter, digits });
  }
  return out;
}

/** How wide a line is at a size, with `tracking` extra pixels between letters. */
export function measure(key: FontKey, text: string, size: number, tracking = 0): number {
  const width = runs(text).reduce((sum, run) => sum + (run.digits ? run.text.length * DIGIT_ADVANCE * square(key, size) : fonts[key].getAdvanceWidth(run.text, size)), 0);
  return width + tracking * Math.max(0, [...text].length - 1);
}

/** Breaks words into lines no wider than `maxWidth`. */
export function wrap(key: FontKey, text: string, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const trial = line ? `${line} ${word}` : word;
    if (!line || measure(key, trial, size) <= maxWidth) line = trial;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** The largest of `sizes` at which the text fits in `maxLines` lines of `maxWidth`, with its lines. */
export function fit(key: FontKey, text: string, sizes: readonly number[], maxWidth: number, maxLines: number): { size: number; lines: string[] } {
  for (const size of sizes) {
    const lines = wrap(key, text, size, maxWidth);
    if (lines.length <= maxLines) return { size, lines };
  }
  const size = sizes[sizes.length - 1]!;
  return { size, lines: wrap(key, text, size, maxWidth).slice(0, maxLines) };
}

/** SVG paths for lines of text whose top left is at (x, y). `align` centres each line on x instead. */
export function textPaths(key: FontKey, lines: readonly string[], x: number, y: number, size: number, fill: string, opts: { lineHeight?: number; tracking?: number; align?: 'left' | 'center' } = {}): string {
  const font = fonts[key];
  const { lineHeight = 1.12, tracking = 0, align = 'left' } = opts;
  const ascent = (font.ascender / font.unitsPerEm) * size;
  const unit = square(key, size);
  let out = '';
  lines.forEach((line, i) => {
    const baseline = y + ascent + i * size * lineHeight;
    let cx = align === 'center' ? x - measure(key, line, size, tracking) / 2 : x;
    for (const run of runs(line)) {
      // Letters go a run at a time, so the font's own spacing between them is kept, unless they are tracked apart.
      const pieces = run.digits || tracking !== 0 ? [...run.text] : [run.text];
      for (const piece of pieces) {
        if (run.digits) {
          out += `<path fill="${fill}" shape-rendering="crispEdges" transform="translate(${cx.toFixed(2)} ${(baseline - DIGIT_ROWS * unit).toFixed(2)}) scale(${unit.toFixed(4)})" d="${inkPath(DIGITS[piece]!, '#')}"/>`;
          cx += DIGIT_ADVANCE * unit + tracking;
        } else {
          out += `<path fill="${fill}" d="${font.getPath(piece, cx, baseline, size).toPathData(2)}"/>`;
          cx += font.getAdvanceWidth(piece, size) + tracking;
        }
      }
    }
  });
  return out;
}
