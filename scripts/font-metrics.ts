/**
 * font-metrics.ts — the numbers behind the fallback @font-face rules in
 * src/styles/global.css, so that text set in the fallback takes the room the
 * web font will take and nothing moves when it arrives.
 *
 *   bun scripts/font-metrics.ts
 *
 * For each of the two Pixelify Sans files it measures real English text against
 * a font every system has (Arial Bold, Arial), and prints the size-adjust and
 * the ascent, descent and line-gap overrides to write into the CSS. It also
 * says whether the digits are all one width (the timer needs to know) and
 * whether the font still has joined letters (the app's files must not).
 *
 * The system fonts are only measured, never copied. Run it again if the font
 * files change; nothing in the build depends on it.
 */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import opentype from 'opentype.js';
import { ligaLookups } from './lib/fonts';
import { SRC } from './lib/repo';

const SAMPLE =
  'A focus timer with a village inside it. How long should a study session be? Light the lantern, put the phone down, and every minute you stay becomes Glow for the folk. Twenty-five minutes, then a rest.';

const load = async (path: string) => {
  const bytes = await readFile(path);
  return opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer);
};
const firstThatExists = (paths: string[]) => paths.find((path) => existsSync(path));

/** Average advance of the sample, in ems. */
const width = (font: opentype.Font, text: string) => font.getAdvanceWidth(text, 1000) / 1000 / text.length;
const pct = (n: number) => `${(n * 100).toFixed(2)}%`;

const windows = process.env.WINDIR ? join(process.env.WINDIR, 'Fonts') : 'C:\\Windows\\Fonts';
const system = {
  'Arial Bold': firstThatExists([join(windows, 'arialbd.ttf'), '/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/usr/share/fonts/truetype/msttcorefonts/Arial_Bold.ttf']),
  Arial: firstThatExists([join(windows, 'arial.ttf'), '/System/Library/Fonts/Supplemental/Arial.ttf', '/usr/share/fonts/truetype/msttcorefonts/Arial.ttf']),
};

for (const [file, against] of [
  ['PixelifySans-Bold.ttf', 'Arial Bold'],
  ['PixelifySans-Medium.ttf', 'Arial'],
] as const) {
  const font = await load(join(SRC, 'assets', 'fonts', file));
  const os2 = font.tables.os2 as unknown as { sTypoAscender: number; sTypoDescender: number; sTypoLineGap: number; usWinAscent: number; usWinDescent: number; fsSelection: number };
  const hhea = font.tables.hhea as unknown as { ascender: number; descender: number; lineGap: number };
  const upm = font.unitsPerEm;
  // Browsers take hhea's figures unless the font asks for its typo figures (bit 7 of fsSelection).
  const typo = (os2.fsSelection & 0x80) !== 0;
  const ascent = (typo ? os2.sTypoAscender : hhea.ascender) / upm;
  const descent = Math.abs(typo ? os2.sTypoDescender : hhea.descender) / upm;
  const gap = (typo ? os2.sTypoLineGap : hhea.lineGap) / upm;

  const digits = '0123456789'.split('').map((d) => font.charToGlyph(d).advanceWidth ?? 0);
  const colon = font.charToGlyph(':').advanceWidth ?? 0;
  const joins = ligaLookups(font);

  console.log(`\n${file}`);
  console.log(`  units per em ${upm}; ascent ${ascent.toFixed(3)}, descent ${descent.toFixed(3)}, line gap ${gap.toFixed(3)} (${typo ? 'typo' : 'hhea'} figures)`);
  console.log(`  digits: ${new Set(digits).size === 1 ? `all ${digits[0]} units wide` : `widths differ: ${digits.join(' ')}`}; colon ${colon}`);
  console.log(`  joined letters: ${joins === 0 ? 'off, as they must be (the "liga" feature points at nothing)' : `ON, ${joins} lookup(s): these are not the app's files`}`);

  const path = system[against];
  if (!path) {
    console.log(`  ${against} was not found on this machine, so no fallback figures`);
    continue;
  }
  const fallback = await load(path);
  const adjust = width(font, SAMPLE) / width(fallback, SAMPLE);
  console.log(`  against ${against}: size-adjust ${pct(adjust)}; ascent-override ${pct(ascent / adjust)}; descent-override ${pct(descent / adjust)}; line-gap-override ${pct(gap / adjust)}`);
}
