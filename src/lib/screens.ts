/**
 * screens.ts — the screenshots of the app, as pictures a page can show
 * (src/content/screens.ts says which there are; the files are in
 * src/assets/screenshots/). Each comes with the caption the App Store listing
 * gives it, through the sync.
 *
 * The widths here are the ones a screenshot is ever shown at: whole fractions
 * of its 1320 pixels on the screen's own pixels, so the app's pixel art lands
 * on whole pixels (src/components/PhoneFrame.astro). `preloadFor` gives the
 * <link rel="preload"> of a screenshot shown above the fold, for the same
 * files the frame will ask for.
 */
import { statSync } from 'node:fs';
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { SCREENS, type Screen } from '@/content/screens';
import store from '@/data/app/store.json';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/screenshots/*.png', { eager: true });

export type Shot = Screen & { src: ImageMetadata; caption: string };

/**
 * For `bun run dev` only. There, a picture is served from an address made of
 * its file name and size, which stays the same when the file is replaced, and
 * the browser is told to keep what it gets for a year. So a screenshot saved
 * over another of the same name went on showing as the old one: on 2026-12-31
 * the app's real screens went in and the browser kept the placeholders.
 *
 * Here the address is given the moment the file last changed, so a new picture
 * has a new address and is fetched. The built site needs none of this, and
 * gets none: there every picture's file name is made from its contents.
 */
function fresh(image: ImageMetadata): ImageMetadata {
  if (!import.meta.env.DEV) return image;
  const path = (image as ImageMetadata & { fsPath?: string }).fsPath;
  if (!path) return image;
  try {
    const changed = Math.round(statSync(path).mtimeMs);
    return { ...image, src: `${image.src}${image.src.includes('?') ? '&' : '?'}v=${changed}` };
  } catch {
    return image;
  }
}

export function shot(n: number): Shot {
  const screen = SCREENS.find((each) => each.n === n);
  if (!screen) throw new Error(`There is no screenshot ${n}: src/content/screens.ts lists ${SCREENS.length}`);
  const file = files[`/src/assets/screenshots/${screen.file}`];
  if (!file) throw new Error(`src/assets/screenshots/${screen.file} is missing: run \`bun run gen:placeholders\``);
  const caption = store.screens.find((each) => each.n === n)?.caption;
  if (!caption) throw new Error(`The App Store listing has no caption for screenshot ${n}: run \`bun run sync\``);
  return { ...screen, src: fresh(file.default), caption };
}

export const shots = (): Shot[] => SCREENS.map((screen) => shot(screen.n));

/** The widths the files are made at. */
export const SHOT_WIDTHS = [220, 440, 660, 880, 1320];

/** The width a frame of each size shows its screenshot at, for the browser to pick the file that fits exactly. */
export const shotSizes = (size: 'small' | 'large'): string =>
  size === 'large' ? '(min-width: 64rem) 440px, (min-resolution: 3dppx) 293.33px, 220px' : '(min-width: 64rem) 220px, (min-resolution: 3dppx) 293.33px, 220px';

/** What to preload for a screenshot above the fold: the AVIF files the frame's <picture> offers first. */
export async function preloadFor(src: ImageMetadata, size: 'small' | 'large') {
  const image = await getImage({ src, format: 'avif', widths: SHOT_WIDTHS, sizes: shotSizes(size) });
  return { href: image.src, imagesrcset: image.srcSet.attribute, imagesizes: shotSizes(size), type: 'image/avif' };
}
