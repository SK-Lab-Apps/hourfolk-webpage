/**
 * repo.ts — where things are, for every script. Paths are built with node:path
 * so the scripts run the same on Windows, a Mac and Vercel's Linux; anything
 * shown to a person or compared with a file name goes through `rel`, which
 * always writes forward slashes.
 */
import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';

/** The site folder (this repository). */
export const REPO = resolve(import.meta.dir, '..', '..');
export const SRC = join(REPO, 'src');
export const PUBLIC = join(REPO, 'public');
export const DIST = join(REPO, 'dist');

/**
 * The app, read-only: beside the site by default, or wherever HOURFOLK_APP_DIR
 * says. On Vercel it is not there at all, and nothing in the build needs it.
 */
export const APP = resolve(process.env.HOURFOLK_APP_DIR ?? join(REPO, '..', 'hourfolk'));
export const appIsHere = (): boolean => existsSync(join(APP, 'src', 'content', 'balance.ts'));

/** The art packs inside the app. Nothing in them may reach the site (scripts/check-art.ts). */
export const PACKS = join(APP, 'assets', 'packs');

/** A path relative to `from` (the site folder unless said), with forward slashes on every system. */
export const rel = (path: string, from: string = REPO): string => relative(from, path).split(sep).join('/');

/** Every file under `dir`, skipping folders named in `skip`. A folder that is not there has no files. */
export async function walk(dir: string, skip: ReadonlySet<string> = new Set(), out: string[] = []): Promise<string[]> {
  if (!existsSync(dir)) return out;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!skip.has(entry.name)) await walk(path, skip, out);
    } else if (entry.isFile()) out.push(path);
  }
  return out;
}

/** Ends a check: prints what is wrong and exits 1, or prints the one good line. */
export function finish(name: string, problems: readonly string[], ok: string, warnings: readonly string[] = []): void {
  for (const warning of warnings) console.warn(`  warn  ${warning}`);
  if (problems.length) {
    for (const problem of problems) console.error(`  FAIL  ${problem}`);
    console.error(`\n[${name}] ${problems.length} problem(s)${warnings.length ? `, ${warnings.length} warning(s)` : ''}`);
    process.exit(1);
  }
  console.log(`[${name}] ok: ${ok}${warnings.length ? ` (${warnings.length} warning(s))` : ''}`);
}
