/**
 * chrome.ts — finding a local Chrome, and the pages of the built site, for the
 * checks that drive a browser (check-overflow, check-a11y, screenshots,
 * lighthouse). They run on the machine the site is written on, not on Vercel.
 *
 * Chrome is taken from CHROME_PATH if that is set, or from the usual places on
 * Windows, a Mac and Linux. Edge will do where there is no Chrome: it is the
 * same engine.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import puppeteer, { type Browser } from 'puppeteer-core';
import { DIST, rel, walk } from './repo';

export function findChrome(): string | null {
  const env = process.env;
  const candidates = [
    env.CHROME_PATH,
    // Windows
    env.PROGRAMFILES && join(env.PROGRAMFILES, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    env['PROGRAMFILES(X86)'] && join(env['PROGRAMFILES(X86)'], 'Google', 'Chrome', 'Application', 'chrome.exe'),
    env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    env['PROGRAMFILES(X86)'] && join(env['PROGRAMFILES(X86)'], 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    env.PROGRAMFILES && join(env.PROGRAMFILES, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    // macOS
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    // Linux
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
  ];
  return candidates.find((path): path is string => !!path && existsSync(path)) ?? null;
}

/** The browser, or a clear word about why not. `name` is the script that asked. */
export function requireChrome(name: string): string {
  const chrome = findChrome();
  if (!chrome) {
    console.error(`[${name}] no Chrome was found. Install Chrome, or set CHROME_PATH to a Chrome, Chromium or Edge.`);
    process.exit(1);
  }
  if (!existsSync(join(DIST, 'index.html'))) {
    console.error(`[${name}] dist/ is missing. Run \`bun run build\` first.`);
    process.exit(1);
  }
  return chrome;
}

/** Headless, and silent: a page here may play the timer's chime, and nobody asked to hear it. */
export const launch = (chrome: string): Promise<Browser> =>
  puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--mute-audio', '--hide-scrollbars'] });

/** Every page of the built site, as the path it is served at: "/", "/privacy", "/timer/25". */
export async function builtPages(): Promise<string[]> {
  return (await walk(DIST))
    .filter((file) => file.endsWith('.html'))
    .map((file) => {
      const path = rel(file, DIST).replace(/\.html$/, '').replace(/(^|\/)index$/, '');
      return '/' + path;
    })
    .sort();
}

/**
 * A page named on the command line, as its path. "timer/25" and "/timer/25" both mean /timer/25, and
 * "home" means /. The form without the leading slash is the one to use in Git Bash on Windows, which
 * rewrites an argument that starts with a slash into a Windows path before the script ever sees it.
 */
export function pageArg(arg: string, name: string): string {
  if (/^[A-Za-z]:[\\/]/.test(arg)) {
    console.error(`[${name}] "${arg}" is a Windows path, not a page: this shell rewrote a leading slash. Name the page without one, as in \`timer/25\`, or \`home\` for the home page.`);
    process.exit(1);
  }
  return arg === 'home' ? '/' : '/' + arg.replace(/^\/+/, '');
}

/** A file name for a page: "home", "timer_25". */
export const pageName = (path: string): string => (path === '/' ? 'home' : path.replace(/^\//, '').replace(/[^a-z0-9-]+/gi, '_'));
