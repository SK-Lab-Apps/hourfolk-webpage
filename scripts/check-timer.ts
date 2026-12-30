/**
 * check-timer.ts — uses the timer the way a visitor would, in Chrome, and
 * checks that it does what the site says it does.
 *
 *   bun run check-timer
 *
 * It lights the lantern from the keyboard, then moves the browser's clock on
 * by ten minutes at a stroke. A timer that counted ticks would not notice; one
 * that counts from the moment it will end shows ten minutes fewer at once. It
 * pauses (and the clock moving on must then change nothing), resumes, runs to
 * the end, and reads what the page then says a session would have earned in
 * the app against the figures of the sync. It resets with R. Every other
 * timer page is then opened, run to its end and read against the app's
 * figures for its own length. It picks other lengths on /focus-timer. It checks that the chime is not even fetched until
 * the sound button is pressed, that nothing is ever asked of another origin,
 * and that nothing is kept in the browser. Last, it loads the page with
 * JavaScript off and checks that the controls are gone and the words are not.
 *
 * Needs a built dist/ and a local Chrome.
 */
import type { Page } from 'puppeteer-core';
import { COMING_SOON } from '../src/config';
import glow from '../src/data/app/glow.json';
import session from '../src/data/app/session.json';
import { clock } from '../src/lib/text';
import { builtPages, launch, requireChrome } from './lib/chrome';
import { finish } from './lib/repo';
import { startServer } from './serve';

const chrome = requireChrome('check-timer');
const port = 4395;
const origin = `http://localhost:${port}`;
const server = startServer(port);
const browser = await launch(chrome);
const problems: string[] = [];
const expect = (ok: boolean, what: string) => {
  if (!ok) problems.push(what);
};

const MINUTE = 60_000;
const text = (page: Page, selector: string) => page.$eval(selector, (el) => (el.textContent ?? '').replace(/\s+/g, ' ').trim());
const shown = (page: Page, selector: string) => page.$eval(selector, (el) => !(el as HTMLElement).hidden && getComputedStyle(el).display !== 'none');
const phase = (page: Page) => page.$eval('[data-timer]', (el) => (el as HTMLElement).dataset.phase);
/** Moves the page's clock on, as if that much time had passed, and lets the timer look. */
const pass = async (page: Page, ms: number) => {
  await page.evaluate((by) => {
    const w = window as unknown as { __ahead?: number; __now?: () => number };
    w.__now ??= Date.now.bind(Date);
    w.__ahead = (w.__ahead ?? 0) + by;
    Date.now = () => w.__now!() + w.__ahead!;
  }, ms);
  await new Promise((done) => setTimeout(done, 700));
};
const pays = (minutes: number) => glow.pays.find((row) => row.minutes === minutes)!;
const number = (n: number) => n.toLocaleString('en-US');

try {
  const timerPages = (await builtPages()).filter((path) => path.startsWith('/timer/'));
  expect(timerPages.length > 0, 'there is no /timer/<minutes> page to check');
  // The long walk-through is done on the length the app's own lantern opens on (it needs a length that
  // is still running after two jumps of ten minutes); the other pages get a shorter look below.
  const lengthOf = (page: string) => Number(page.split('/').pop());
  const opening = `/timer/${session.defaults.sessionMinutes}`;
  const path = timerPages.includes(opening) ? opening : (timerPages.find((each) => lengthOf(each) > 20 && lengthOf(each) < 60) ?? timerPages[0]!);
  const minutes = lengthOf(path);
  expect(minutes > 20 && minutes < 60, `${path}: the walk-through needs a timer page of more than 20 minutes and less than an hour`);

  // ── a page for one length ───────────────────────────────────────────────────
  const page = await browser.newPage();
  const asked: string[] = [];
  page.on('request', (request) => asked.push(request.url()));
  page.on('pageerror', (error) => problems.push(`${path}: a script failed: ${String((error as Error).message ?? error)}`));
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(origin + path, { waitUntil: 'networkidle0' });
  const title = await page.title();

  expect((await text(page, '[data-time]')) === `${minutes}:00`, `${path}: opens on "${await text(page, '[data-time]')}", not ${minutes}:00`);
  expect((await phase(page)) === 'idle', `${path}: does not start idle`);
  expect(!(await shown(page, '[data-done]')), `${path}: what a session would have earned is shown before the timer has run`);
  expect(!asked.some((url) => url.includes('/sounds/')), `${path}: the chime was fetched before anyone asked for sound`);

  await page.keyboard.press('Space');
  await new Promise((done) => setTimeout(done, 400));
  expect((await phase(page)) === 'running', `${path}: Space does not start the timer`);
  expect((await page.title()).includes(' · ') && (await page.title()) !== title, `${path}: the time left is not in the tab's title while it runs ("${await page.title()}")`);
  expect(await page.$eval('[data-lantern]', (el) => el.classList.contains('is-lit')), `${path}: the lantern is not lit while the timer runs`);

  await pass(page, 10 * MINUTE);
  const afterTen = await text(page, '[data-time]');
  expect(new RegExp(`^${minutes - 10}:00$|^${minutes - 11}:5\\d$`).test(afterTen), `${path}: ten minutes on, it shows "${afterTen}": it is counting ticks, not counting from the moment it will end`);
  expect((await page.title()).startsWith(afterTen.slice(0, 3)), `${path}: the tab's title did not follow the time ("${await page.title()}")`);

  await page.keyboard.press('Space');
  await new Promise((done) => setTimeout(done, 300));
  expect((await phase(page)) === 'paused', `${path}: Space does not pause the timer`);
  expect((await page.title()).startsWith('Paused'), `${path}: the tab's title does not say it is paused`);
  const paused = await text(page, '[data-time]');
  await pass(page, 10 * MINUTE);
  expect((await text(page, '[data-time]')) === paused, `${path}: time went on passing while it was paused`);

  await page.keyboard.press('Space');
  await new Promise((done) => setTimeout(done, 300));
  expect((await phase(page)) === 'running', `${path}: Space does not resume the timer`);
  await pass(page, minutes * MINUTE);
  expect((await phase(page)) === 'done', `${path}: the timer did not finish when its time was up`);
  expect(await shown(page, '[data-done]'), `${path}: nothing is said when the timer ends`);
  const said = await text(page, '[data-done]');
  const due = pays(minutes);
  expect(said.includes(number(due.least)) && said.includes(number(due.most)), `${path}: at the end it says "${said.slice(0, 160)}"; the app would have paid ${number(due.least)} to ${number(due.most)}`);
  expect(said.includes(COMING_SOON) || /App Store/.test(said), `${path}: the way to the App Store is not offered when the timer ends`);
  expect((await page.title()).startsWith('Done'), `${path}: the tab's title does not say it is done`);
  expect((await text(page, '[data-time]')) === '0:00', `${path}: it ends on "${await text(page, '[data-time]')}", not 0:00`);

  await page.keyboard.press('r');
  await new Promise((done) => setTimeout(done, 300));
  expect((await phase(page)) === 'idle' && (await text(page, '[data-time]')) === `${minutes}:00`, `${path}: R does not reset the timer`);
  expect(!(await shown(page, '[data-done]')), `${path}: what was earned is still shown after a reset`);
  expect((await page.title()) === title, `${path}: the tab's title is not put back after a reset`);

  // The sound is fetched only once it is asked for.
  await page.click('[data-sound]');
  await new Promise((done) => setTimeout(done, 800));
  expect(asked.some((url) => url.includes('/sounds/chime.wav')), `${path}: pressing the sound button did not fetch the chime`);
  expect((await page.$eval('[data-sound]', (el) => el.getAttribute('aria-pressed'))) === 'true', `${path}: the sound button does not say it is on`);

  expect(asked.every((url) => url.startsWith(origin) || url.startsWith('data:') || url.startsWith('blob:')), `${path}: asked another origin for ${asked.find((url) => !url.startsWith(origin))}`);
  const kept = await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length, cookie: document.cookie }));
  expect(kept.local === 0 && kept.session === 0 && kept.cookie === '', `${path}: something was kept in the browser: ${JSON.stringify(kept)}`);
  await page.close();

  // ── every other timer page: its own length, and the app's figures for it at the end ──
  for (const each of timerPages.filter((other) => other !== path)) {
    const length = lengthOf(each);
    const tab = await browser.newPage();
    tab.on('pageerror', (error) => problems.push(`${each}: a script failed: ${String((error as Error).message ?? error)}`));
    await tab.setViewport({ width: 1280, height: 900 });
    await tab.goto(origin + each, { waitUntil: 'networkidle0' });
    expect((await text(tab, '[data-time]')) === clock(length * 60), `${each}: opens on "${await text(tab, '[data-time]')}", not ${clock(length * 60)}`);
    expect(!(await shown(tab, '[data-done]')), `${each}: what a session would have earned is shown before the timer has run`);
    await tab.keyboard.press('Space');
    await new Promise((done) => setTimeout(done, 300));
    await pass(tab, length * MINUTE);
    expect((await phase(tab)) === 'done', `${each}: the timer did not finish when its time was up`);
    const end = await text(tab, '[data-done]');
    expect(end.includes(number(pays(length).least)) && end.includes(number(pays(length).most)), `${each}: at the end it says "${end.slice(0, 160)}"; the app would have paid ${number(pays(length).least)} to ${number(pays(length).most)}`);
    await tab.close();
  }

  // ── the timer of any length ─────────────────────────────────────────────────
  const any = await browser.newPage();
  any.on('pageerror', (error) => problems.push(`/focus-timer: a script failed: ${String((error as Error).message ?? error)}`));
  await any.setViewport({ width: 1280, height: 900 });
  await any.goto(`${origin}/focus-timer`, { waitUntil: 'networkidle0' });
  const other = session.quickLengths.find((length) => length !== session.defaults.sessionMinutes && length < 60)!;
  await any.click(`input[name="length"][value="${other}"]`);
  expect((await text(any, '[data-time]')) === `${other}:00`, `/focus-timer: choosing ${other} minutes shows "${await text(any, '[data-time]')}"`);
  expect(new URL(any.url()).searchParams.get('m') === String(other), '/focus-timer: the chosen length is not kept in the address');
  await any.type('input[name="other"]', '37');
  await any.keyboard.press('Enter');
  expect((await text(any, '[data-time]')) === '37:00', `/focus-timer: typing 37 minutes shows "${await text(any, '[data-time]')}"`);
  await any.$eval('input[name="other"]', (el) => ((el as HTMLInputElement).value = ''));
  await any.type('input[name="other"]', String(session.minMinutes - 5));
  await any.keyboard.press('Enter');
  expect((await text(any, '[data-time]')) === '37:00', `/focus-timer: a length shorter than the app allows was accepted`);
  await any.goto(`${origin}/focus-timer?m=90`, { waitUntil: 'networkidle0' });
  expect((await text(any, '[data-time]')) === '1:30:00', `/focus-timer?m=90 opens on "${await text(any, '[data-time]')}", not 1:30:00`);
  await any.click('[data-go]');
  await pass(any, 90 * MINUTE);
  const ninety = await text(any, '[data-done]');
  expect(ninety.includes(number(pays(90).least)) && ninety.includes(number(pays(90).most)), `/focus-timer: at the end of 90 minutes it says "${ninety.slice(0, 160)}"`);
  await any.close();

  // ── with JavaScript off ─────────────────────────────────────────────────────
  const plain = await browser.newPage();
  await plain.setJavaScriptEnabled(false);
  await plain.goto(origin + path, { waitUntil: 'load' });
  expect(!(await shown(plain, '.timer-controls')), `${path}: with JavaScript off, buttons that cannot work are still shown`);
  expect((await text(plain, '[data-time]')) === `${minutes}:00`, `${path}: with JavaScript off, the length is not shown`);
  expect((await plain.$('noscript')) !== null, `${path}: with JavaScript off, nothing says why the timer does not run`);
  const words = await plain.$eval('main', (el) => (el.textContent ?? '').split(/\s+/).length);
  expect(words > 250, `${path}: with JavaScript off, the page says too little to make sense (${words} words)`);
  await plain.close();
} finally {
  await browser.close();
  await server.stop(true);
}

finish('check-timer', problems, 'the timer counts from the moment it will end, pauses, resumes, resets, ends every length on the app\'s own figures, fetches its sound only when asked, keeps nothing, and reads with JavaScript off');
