/**
 * scene.ts — the site's lantern as plain SVG, for the pictures made at build
 * (the Open Graph cards, the screenshot placeholders). The same drawing the
 * pages show (src/content/art.ts), with its rings of glow.
 */
import { FLAME, FLAME_INKS, GLASS_AT, LANTERN, LANTERN_INKS } from '../../src/content/art';
import { discPath, pixelPaths, pixelSize } from '../../src/lib/pixels';

/**
 * The lit lantern with its glow, as a <g> whose glass is centred on (cx, cy).
 * `unit` is the size of one square of the drawing, in the picture's pixels.
 */
export function lantern(cx: number, cy: number, unit: number, light = 1): string {
  const art = pixelSize(LANTERN);
  const glassY = GLASS_AT.y + FLAME.length / 2;
  // As on the pages (src/components/Lantern.astro): three rings that lift the night toward blue, and one of amber.
  const rings = [20, 16, 12, 8]
    .map((radius, i) => `<path fill="${i === 3 ? '#f3c56b' : '#4f5f99'}" fill-opacity="${(i === 3 ? 0.05 + light * 0.13 : 0.07 + light * 0.09).toFixed(3)}" d="${discPath(art.w / 2, glassY, radius)}"/>`)
    .join('');
  const body = pixelPaths(LANTERN, LANTERN_INKS)
    .map((path) => `<path fill="${path.fill}" d="${path.d}"/>`)
    .join('');
  const flame = pixelPaths(FLAME, FLAME_INKS, GLASS_AT.x, GLASS_AT.y)
    .map((path) => `<path fill="${path.fill}" d="${path.d}"/>`)
    .join('');
  return `<g transform="translate(${cx - (art.w / 2) * unit} ${cy - glassY * unit}) scale(${unit})" shape-rendering="crispEdges">${rings}${body}${flame}</g>`;
}

/** A few stars: small squares of soft ink, in places that are the same every time, and none inside `clear`. */
export function stars(width: number, height: number, unit: number, count = 28, clear?: { x: number; y: number; width: number; height: number }): string {
  let seed = 20261230;
  const next = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = Math.floor((next() * width) / unit) * unit;
    const y = Math.floor((next() * height) / unit) * unit;
    const opacity = (0.25 + next() * 0.45).toFixed(2);
    if (clear && x >= clear.x && x <= clear.x + clear.width && y >= clear.y && y <= clear.y + clear.height) continue;
    out += `<rect x="${x}" y="${y}" width="${unit}" height="${unit}" fill="${i % 5 === 0 ? '#f3c56b' : '#b9c0d4'}" fill-opacity="${opacity}"/>`;
  }
  return out;
}
