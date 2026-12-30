/**
 * pixels.ts — pixel art as the app keeps its small pictures: rows of letters,
 * each letter an ink, a dot for nothing (the app's src/content/keepsakes.ts).
 * A picture becomes one SVG path for each ink, made of whole squares, so it is
 * crisp at any whole-number scale and costs no request.
 *
 * Used by the pages (PixelArt.astro, Lantern.astro) and by the scripts that
 * draw the Open Graph images, the icons and the screenshot placeholders.
 */
export type PixelRows = readonly string[];
export type Inks = Readonly<Record<string, string>>;

export const pixelSize = (rows: PixelRows): { w: number; h: number } => ({ w: Math.max(0, ...rows.map((row) => row.length)), h: rows.length });

/** The path of every square of one letter: each run along a row is one rectangle. */
export function inkPath(rows: PixelRows, key: string, dx = 0, dy = 0): string {
  let d = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (row[x] !== key) {
        x++;
        continue;
      }
      let end = x;
      while (end < row.length && row[end] === key) end++;
      d += `M${x + dx} ${y + dy}h${end - x}v1h-${end - x}z`;
      x = end;
    }
  });
  return d;
}

/** One path for each ink that the picture uses, in the order the inks are listed. */
export function pixelPaths(rows: PixelRows, inks: Inks, dx = 0, dy = 0): { key: string; fill: string; d: string }[] {
  return Object.entries(inks)
    .map(([key, fill]) => ({ key, fill, d: inkPath(rows, key, dx, dy) }))
    .filter((path) => path.d !== '');
}

/** The picture as SVG markup (for the scripts, which have no components). `scale` is device pixels per square. */
export function pixelSvg(rows: PixelRows, inks: Inks, scale = 1): string {
  const { w, h } = pixelSize(rows);
  const paths = pixelPaths(rows, inks)
    .map((path) => `<path fill="${path.fill}" d="${path.d}"/>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * scale}" height="${h * scale}" shape-rendering="crispEdges">${paths}</svg>`;
}

/**
 * A blocky disc: every square whose middle lies within `radius` of the centre, as one path. Rings of these
 * in fading amber are the lantern's glow, stepped like everything else here.
 */
export function discPath(cx: number, cy: number, radius: number): string {
  let d = '';
  for (let y = Math.floor(cy - radius); y <= Math.ceil(cy + radius); y++) {
    let start: number | null = null;
    let end = 0;
    for (let x = Math.floor(cx - radius); x <= Math.ceil(cx + radius); x++) {
      if ((x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= radius * radius) {
        if (start === null) start = x;
        end = x + 1;
      }
    }
    if (start !== null) d += `M${start} ${y}h${end - start}v1h-${end - start}z`;
  }
  return d;
}
