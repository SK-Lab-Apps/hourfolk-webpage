/**
 * check-dist.ts — checks the built site in dist/. Run by `bun run build`, so a
 * build that breaks a rule fails, here and on Vercel.
 *
 * Every page: exactly one <h1>; a <title> of 60 characters or fewer and a
 * description of 120 to 155, each like no other page's; canonical, robots,
 * lang, Open Graph and Twitter tags; an Open Graph picture that is really in
 * dist/; JSON-LD that parses, is of the right kinds for the page and makes no
 * rating or review claim; visible breadcrumbs with their BreadcrumbList;
 * pictures with their size and their alt text; links that lead somewhere,
 * lower-case, with no trailing slash; none of the banned phrases in what the
 * page really says (scripts/lib/banned.ts).
 *
 * The promise the privacy policy makes: no script, style, font, image, sound
 * or frame from any other origin, no address of another origin inside any
 * script, and no cookie and no browser storage.
 *
 * The site as a whole: the sitemap lists exactly the pages a search engine
 * may index, each with a real date; robots.txt points at it; every page is
 * within three clicks of home; every guide links three others and a timer;
 * every timer page links two guides; the hubs link everything (each minimum
 * counted against what exists); article pages ship under about 30 KB of
 * JavaScript; and the store buttons are all links, or all "coming soon",
 * according to APP_STORE_ID in src/config.ts.
 */
import { existsSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { APP_STORE_ID, COMING_SOON, DOMAIN, GOOGLE_PLAY_URL, IS_FREE } from '../src/config';
import { MEDICAL_ALLOWED_ROUTES, TRADEMARK_GUIDE, describeHit, findBanned } from './lib/banned';
import { DIST, finish, rel, walk } from './lib/repo';

const problems: string[] = [];
const fail = (where: string, message: string) => problems.push(`${where}: ${message}`);

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('[check-dist] dist/index.html is missing. Run `astro build` first.');
  process.exit(1);
}

const files = await walk(DIST);
const inDist = new Set(files.map((file) => '/' + rel(file, DIST)));
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const routeOf = (file: string) => '/' + rel(file, DIST).replace(/\.html$/, '').replace(/(^|\/)index$/, '');
const routes = new Set(htmlFiles.map(routeOf));

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1] ?? tag.match(new RegExp(`\\s${name}='([^']*)'`, 'i'))?.[1];
const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#(?:39|x27);/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
const foreign = (url: string) => /^(https?:)?\/\//i.test(url) && !url.startsWith(DOMAIN);

/** What a page says: its words, without its scripts, its styles and its list of sources (whose titles are other people's). */
function saidBy(html: string): string {
  const head = [html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '', attr(html.match(/<meta\s+name="description"[^>]*>/)?.[0] ?? '', 'content') ?? ''];
  const named = [...html.matchAll(/\s(?:alt|aria-label|title)="([^"]*)"/g)].map((match) => match[1]!);
  const body = html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<section class="srcs[\s\S]*?<\/section>/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decode([...head, ...named, body].join(' \n ')).replace(/\s+/g, ' ');
}

/** The JSON-LD of a page, every node of every graph. */
function structured(html: string, where: string): Record<string, unknown>[] {
  const nodes: Record<string, unknown>[] = [];
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const doc = JSON.parse(match[1]!) as Record<string, unknown>;
      if (/aggregateRating|ratingValue|reviewCount|"review"/.test(JSON.stringify(doc))) fail(where, 'JSON-LD must make no rating or review claim');
      nodes.push(...(Array.isArray(doc['@graph']) ? (doc['@graph'] as Record<string, unknown>[]) : [doc]));
    } catch (error) {
      fail(where, `JSON-LD does not parse: ${(error as Error).message}`);
    }
  }
  return nodes;
}

/** The kinds of structured data each kind of page must carry. */
function kindsFor(route: string): string[] {
  if (route === '/') return ['WebSite', 'Organization', 'MobileApplication', 'FAQPage'];
  if (route === '/404') return [];
  const kinds = ['BreadcrumbList'];
  if (route.startsWith('/learn/')) kinds.push('Article');
  if (route.startsWith('/timer/') || route === '/focus-timer') kinds.push('WebApplication');
  if (route === '/support') kinds.push('FAQPage');
  if (route === '/glossary') kinds.push('DefinedTermSet');
  return kinds;
}

const indexable = new Set<string>();
const titles = new Map<string, string>();
const descriptions = new Map<string, string>();
/** For each page, the pages of this site it links to. */
const links = new Map<string, Set<string>>();
const guideRoutes = [...routes].filter((route) => route.startsWith('/learn/'));
const timerRoutes = [...routes].filter((route) => route.startsWith('/timer/'));
let scriptBytesWorst = { route: '', bytes: 0 };

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const route = routeOf(file);
  const where = route;
  const absolute = `${DOMAIN}${route === '/' ? '/' : route}`;

  // ── the head ────────────────────────────────────────────────────────────────
  const h1s = html.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) fail(where, `expected exactly one <h1>, found ${h1s.length}`);

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  if (!title) fail(where, 'no <title>');
  else {
    if (title.length > 60) fail(where, `<title> is ${title.length} characters (60 at the most): "${title}"`);
    const before = titles.get(title);
    if (before) fail(where, `the same <title> as ${before}: "${title}"`);
    titles.set(title, where);
  }
  const description = decode(attr(html.match(/<meta\s+name="description"[^>]*>/)?.[0] ?? '', 'content') ?? '');
  if (!description) fail(where, 'no meta description');
  else {
    if (description.length < 120 || description.length > 155) fail(where, `the meta description is ${description.length} characters (120 to 155)`);
    const before = descriptions.get(description);
    if (before) fail(where, `the same meta description as ${before}`);
    descriptions.set(description, where);
  }
  const canonical = attr(html.match(/<link\s+rel="canonical"[^>]*>/)?.[0] ?? '', 'href');
  if (canonical !== absolute) fail(where, `canonical is ${canonical ?? 'missing'}; it should be ${absolute}`);
  const robots = attr(html.match(/<meta\s+name="robots"[^>]*>/)?.[0] ?? '', 'content') ?? '';
  if (!robots) fail(where, 'no robots meta');
  if (!/noindex/.test(robots)) indexable.add(absolute);
  if (!/<html[^>]*lang="en-US"/.test(html)) fail(where, 'the page must say lang="en-US"');

  for (const property of ['og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:image:alt']) {
    if (!attr(html.match(new RegExp(`<meta\\s+property="${property}"[^>]*>`))?.[0] ?? '', 'content')) fail(where, `no ${property}`);
  }
  for (const name of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!attr(html.match(new RegExp(`<meta\\s+name="${name}"[^>]*>`))?.[0] ?? '', 'content')) fail(where, `no ${name}`);
  }
  const og = attr(html.match(/<meta\s+property="og:image"[^>]*>/)?.[0] ?? '', 'content');
  if (og) {
    if (!og.startsWith(DOMAIN)) fail(where, `og:image must be on ${DOMAIN}: ${og}`);
    else if (!inDist.has(og.slice(DOMAIN.length))) fail(where, `og:image is not in dist/: ${og}`);
  }

  // ── structured data ─────────────────────────────────────────────────────────
  const nodes = structured(html, where);
  const kinds = new Set(nodes.map((node) => String(node['@type'])));
  for (const kind of kindsFor(route)) if (!kinds.has(kind)) fail(where, `no ${kind} in its JSON-LD`);
  for (const node of nodes) {
    if (node['@type'] === 'Article') {
      for (const key of ['datePublished', 'dateModified']) if (!/^\d{4}-\d{2}-\d{2}$/.test(String(node[key]))) fail(where, `the Article's ${key} is not a date`);
    }
    if (node['@type'] === 'MobileApplication') {
      if (node.operatingSystem !== 'iOS') fail(where, 'the MobileApplication must say operatingSystem iOS');
      const price = (node.offers as { price?: string } | undefined)?.price;
      if (IS_FREE ? price !== '0' : price !== undefined) fail(where, `the MobileApplication's offer does not match IS_FREE in src/config.ts`);
      if (!!node.installUrl !== !!APP_STORE_ID) fail(where, 'the MobileApplication has an installUrl only when the app has its App Store number');
    }
  }
  if (route !== '/' && route !== '/404' && !/<nav[^>]*aria-label="Breadcrumb"/.test(html)) fail(where, 'no visible breadcrumbs');

  // ── nothing from any other origin ───────────────────────────────────────────
  for (const tag of html.match(/<(script|link|img|source|iframe|video|audio|embed|object|track|input)\b[^>]*>/g) ?? []) {
    if (/^<link/.test(tag) && /canonical|alternate|sitemap/.test(attr(tag, 'rel') ?? '')) continue;
    for (const name of ['src', 'href', 'srcset', 'imagesrcset', 'poster', 'data']) {
      const value = attr(tag, name);
      if (!value) continue;
      const urls = name.includes('srcset') ? value.split(',').map((part) => part.trim().split(/\s+/)[0]!) : [value];
      for (const url of urls) if (foreign(url)) fail(where, `asks another origin for something: ${url.slice(0, 90)}`);
    }
  }
  if (/<iframe/i.test(html)) fail(where, 'no frames');
  for (const match of html.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) if (foreign(match[2]!)) fail(where, `a style asks another origin for something: ${match[2]!.slice(0, 90)}`);
  if (/@import\s/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fail(where, 'a style imports another stylesheet');

  // ── pictures ────────────────────────────────────────────────────────────────
  for (const tag of html.match(/<img\b[^>]*>/g) ?? []) {
    if (attr(tag, 'width') === undefined || attr(tag, 'height') === undefined) fail(where, `a picture has no width and height: ${tag.slice(0, 90)}`);
    if (attr(tag, 'alt') === undefined) fail(where, `a picture has no alt (use alt="" if it is decoration): ${tag.slice(0, 90)}`);
  }

  // ── links ───────────────────────────────────────────────────────────────────
  const to = new Set<string>();
  for (const tag of html.match(/<a\b[^>]*>/g) ?? []) {
    const href = decode(attr(tag, 'href') ?? '');
    if (!href.startsWith('/')) continue;
    const path = href.split('#')[0]!.split('?')[0]!;
    if (routes.has(path)) to.add(path);
    else if (!inDist.has(path)) fail(where, `a link leads nowhere: ${href}`);
    if (path !== path.toLowerCase() && !inDist.has(path)) fail(where, `a link is not lower-case: ${href}`);
    if (path.length > 1 && path.endsWith('/')) fail(where, `a link ends in a slash: ${href}`);
  }
  links.set(route, to);

  // ── the store: all links, or all "coming soon" ──────────────────────────────
  const storeLinks = (html.match(/<a\b[^>]*href="https:\/\/apps\.apple\.com[^"]*"/g) ?? []).length;
  const sockets = [...html.matchAll(/<span[^>]*data-coming-soon[^>]*>([^<]*)<\/span>/g)].map((match) => decode(match[1]!).trim());
  const banner = /<meta\s+name="apple-itunes-app"/.test(html);
  if (APP_STORE_ID) {
    if (sockets.length) fail(where, 'the app has its App Store number, and a store button still says it is coming soon');
    if (!banner) fail(where, 'no Smart App Banner, though the app has its App Store number');
    if (storeLinks === 0) fail(where, 'no way to the App Store on this page');
    for (const match of html.matchAll(/href="(https:\/\/apps\.apple\.com[^"]*)"/g)) if (!match[1]!.includes(`id${APP_STORE_ID}`)) fail(where, `a store link is not to the app: ${match[1]}`);
  } else {
    if (storeLinks) fail(where, 'a link to the App Store, though the app has no App Store number yet (APP_STORE_ID in src/config.ts)');
    if (banner) fail(where, 'a Smart App Banner, though the app has no App Store number yet');
    if (sockets.length === 0) fail(where, 'no store button on this page');
    for (const says of sockets) if (says !== COMING_SOON) fail(where, `a store button says "${says}", not "${COMING_SOON}"`);
  }

  // ── what the page says ──────────────────────────────────────────────────────
  for (const hit of findBanned(saidBy(html), MEDICAL_ALLOWED_ROUTES.has(route) ? ['medical'] : [], { play: !!GOOGLE_PLAY_URL, trademark: route === `/learn/${TRADEMARK_GUIDE}` ? 'once' : true })) fail(where, describeHit(hit));

  // ── the JavaScript it ships ─────────────────────────────────────────────────
  let bytes = 0;
  const scripts: { name: string; code: string }[] = [];
  for (const match of html.matchAll(/<script[^>]*\ssrc="([^"]+)"[^>]*>/g)) {
    const path = join(DIST, ...match[1]!.split('?')[0]!.split('/'));
    if (!existsSync(path)) {
      if (!foreign(match[1]!)) fail(where, `a script is not in dist/: ${match[1]}`);
      continue;
    }
    bytes += (await stat(path)).size;
  }
  for (const match of html.matchAll(/<script(?![^>]*\ssrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)) {
    bytes += match[1]!.length;
    scripts.push({ name: 'an inline script', code: match[1]! });
  }
  if (route.startsWith('/learn/')) {
    if (bytes > 30 * 1024) fail(where, `ships ${Math.round(bytes / 1024)} KB of JavaScript (about 30 KB at the most on an article page)`);
    if (bytes > scriptBytesWorst.bytes) scriptBytesWorst = { route, bytes };
  }
  for (const script of scripts) checkScript(script.code, `${where} (${script.name})`);
}

/** A script may name no address of another origin, and may keep nothing in the browser. */
function checkScript(code: string, where: string) {
  for (const match of code.matchAll(/https?:\/\/[^\s"'`)<>\\]+/g)) {
    const url = match[0];
    // The names of XML vocabularies are addresses that are never fetched.
    if (url.startsWith(DOMAIN) || /^https?:\/\/www\.w3\.org\//.test(url)) continue;
    fail(where, `names an address of another origin: ${url.slice(0, 90)}`);
  }
  const keeps = code.match(/\b(localStorage|sessionStorage|indexedDB|document\.cookie|cookieStore)\b/);
  if (keeps) fail(where, `uses ${keeps[1]}: the site keeps nothing in the browser, and the privacy policy says so`);
}
for (const file of files.filter((path) => /\.(js|mjs)$/.test(path))) checkScript(await readFile(file, 'utf8'), rel(file, DIST));
for (const file of files.filter((path) => path.endsWith('.css'))) {
  const text = await readFile(file, 'utf8');
  for (const match of text.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) if (foreign(match[2]!)) fail(rel(file, DIST), `asks another origin for something: ${match[2]!.slice(0, 90)}`);
  if (/@import\s/.test(text)) fail(rel(file, DIST), 'imports another stylesheet');
}

// ── the sitemap lists exactly the pages a search engine may index, each with a real date ──
const sitemaps = files.filter((file) => /sitemap-\d+\.xml$/.test(file));
if (!inDist.has('/sitemap-index.xml') || sitemaps.length === 0) fail('sitemap', 'sitemap-index.xml or sitemap-0.xml is missing');
const listed = new Set<string>();
for (const file of sitemaps) {
  const xml = await readFile(file, 'utf8');
  for (const match of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = match[1]!.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '';
    listed.add(loc);
    const lastmod = match[1]!.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (!lastmod) fail('sitemap', `${loc} has no date: give the page one in src/content/plan.ts, or in its own file's dateModified`);
    if (loc !== DOMAIN + '/' && (loc.endsWith('/') || loc !== loc.toLowerCase())) fail('sitemap', `${loc} is not a lower-case address with no trailing slash`);
  }
}
for (const url of indexable) if (!listed.has(url)) fail('sitemap', `a page that may be indexed is not in the sitemap: ${url}`);
for (const url of listed) if (!indexable.has(url)) fail('sitemap', `the sitemap lists a page that is noindex or does not exist: ${url}`);

const robotsTxt = inDist.has('/robots.txt') ? await readFile(join(DIST, 'robots.txt'), 'utf8') : '';
if (!robotsTxt.includes(`${DOMAIN}/sitemap-index.xml`)) fail('robots.txt', 'must point at the sitemap index');
if (/^Disallow:\s*\/\S*/m.test(robotsTxt)) fail('robots.txt', 'disallows something: a page that should stay out of search says so with a noindex tag instead');

// ── every page within three clicks of home ──────────────────────────────────────
const depth = new Map<string, number>([['/', 0]]);
for (const queue = ['/']; queue.length; ) {
  const from = queue.shift()!;
  for (const next of links.get(from) ?? []) {
    if (depth.has(next)) continue;
    depth.set(next, depth.get(from)! + 1);
    queue.push(next);
  }
}
for (const url of indexable) {
  const route = url === DOMAIN + '/' ? '/' : url.slice(DOMAIN.length);
  const clicks = depth.get(route);
  if (clicks === undefined) fail(route, 'no page links to it: it cannot be reached from home');
  else if (clicks > 3) fail(route, `is ${clicks} clicks from home (three at the most)`);
}

// ── the minimums of linking, counted against what exists ────────────────────────
for (const route of guideRoutes) {
  const to = links.get(route) ?? new Set();
  const others = [...to].filter((path) => path.startsWith('/learn/') && path !== route).length;
  const owed = Math.min(3, guideRoutes.length - 1);
  if (others < owed) fail(route, `links ${others} other guide(s): at least ${owed}`);
  if (timerRoutes.length && ![...to].some((path) => path.startsWith('/timer/'))) fail(route, 'links no timer page');
}
for (const route of timerRoutes) {
  const guides = [...(links.get(route) ?? [])].filter((path) => path.startsWith('/learn/')).length;
  const owed = Math.min(2, guideRoutes.length);
  if (guides < owed) fail(route, `links ${guides} guide(s): at least ${owed}`);
}
for (const guide of guideRoutes) if (!links.get('/learn')?.has(guide)) fail('/learn', `the hub does not link ${guide}`);
for (const timer of timerRoutes) if (!links.get('/focus-timer')?.has(timer)) fail('/focus-timer', `the hub does not link ${timer}`);

// ── what must always be there ───────────────────────────────────────────────────
for (const path of ['/privacy.html', '/terms.html', '/support.html', '/404.html', '/og.png', '/favicon.ico', '/favicon.svg', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/site.webmanifest', '/robots.txt', '/fonts/pixelify-sans-medium.woff2', '/fonts/OFL.txt', '/sounds/chime.wav', '/badges/download-on-the-app-store.svg']) {
  if (!inDist.has(path)) fail('dist', `${path} is missing`);
}
for (const file of files) {
  const path = '/' + rel(file, DIST);
  if (path.endsWith('.html') && path !== path.toLowerCase()) fail('dist', `${path} is not lower-case`);
}

const budget = scriptBytesWorst.route ? `; the heaviest article ships ${(scriptBytesWorst.bytes / 1024).toFixed(1)} KB of JavaScript` : '';
finish('check-dist', problems, `${htmlFiles.length} pages, ${indexable.size} in the sitemap, nothing asked of another origin, nothing kept in the browser${budget}`);
