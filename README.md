# Hourfolk website

The website for **Hourfolk**, an iPhone focus timer with a pixel village inside it, at
https://www.hourfolk.app. It holds the three pages the app and the App Store link to (`/privacy`,
`/terms`, `/support`), sends people to the app, and answers what people ask about focusing: guides, a
glossary, and a focus timer that runs in the browser.

The app lives in `../hourfolk` and is read-only from here. `CLAUDE.md` has the rules every change must
follow. `CONTENT_REVIEW.md` is the log of every sourced fact.

**No lawyer has reviewed `/privacy` or `/terms`.** They were drafted from what the app's code does and
from its `store/privacy.md`. The owner read them and accepted them as they stand on 2026-12-31
(`LEGAL_ACCEPTED` in `src/config.ts`; the checklist below).

## Stack

| Concern | Choice |
|---|---|
| Framework | [Astro](https://astro.build) 7, static output, TypeScript strict |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`); tokens in `src/styles/global.css`, from the app's `src/ui/theme.ts` |
| Content | Guides as MDX in `src/content/guides/`; timer pages as MDX in `src/content/timers/`; the snapshot of the app in `src/data/app/` |
| Pictures | `astro:assets` with sharp for the screenshots; everything else is inline SVG drawn in code |
| Interactivity | Small vanilla TypeScript `<script>` blocks (the timer is the only one); every page reads with JavaScript off |
| SEO | `@astrojs/sitemap`, per-page meta and JSON-LD in `src/lib/seo.ts`, Open Graph pictures drawn at build |
| Hosting | Vercel (`vercel.json`); the output is plain static files, so any static host works |
| Package manager and runtime | Bun, pinned to the public npm registry by `.npmrc`; every dependency pinned to an exact version |

No UI framework. No request to any other origin at runtime, no cookie and nothing kept in the browser:
the font, the App Store badge, the chime and the QR codes are self-hosted or made at build.

**Runtime.** Every script runs on Bun (`bunx --bun astro …`). The machine's Node version does not matter
and never has to change. Only `bun run lighthouse` uses Node, and any Node from 22.19 works.

## Seeing it on this machine

In a terminal opened in this folder:

```sh
bun install              # once, and again after package.json changes
bun run dev              # then open http://localhost:4321
```

That is the site as you edit it: change a file and the page reloads. Stop it with Ctrl+C. To see the
site exactly as it will be served (built, checked, with the headers production sends):

```sh
bun run build            # builds into dist/ and runs the checks on what was built
bun run preview          # then open http://localhost:4321
```

## Commands

```sh
bun install
bun run dev              # the dev server, on http://localhost:4321
bun run build            # gen:og, astro build, check-dist, check-art
bun run preview          # serve dist/ as the host will, with the headers of vercel.json

bun run check            # typecheck, lint, check-content, check-brand, check-art
bun run check-chrome     # check-overflow, check-a11y, check-timer, lighthouse (needs local Chrome)
bun run check-launch     # what is still open before launch

bun run typecheck        # astro check
bun run lint             # eslint
bun run check-content    # the rules for what is written (add --list to print the banned phrases)
bun run check-brand      # nothing from another app, no leftover placeholder
bun run check-art        # every picture accounted for; nothing from the app's art packs
bun run check-dist       # the built site (run by build)
bun run check-overflow   # no page scrolls sideways at 375 or 768 px; no request to another origin
bun run check-a11y       # axe on every page, at two widths
bun run check-timer      # uses the timer as a visitor would
bun run lighthouse       # mobile Lighthouse on /, a guide and a timer page; 95 or more, or it fails
bun run screenshots      # .screenshots/ at 375 and 1440 px, and every figure by itself (add `all` for every page)

bun run sync             # snapshot the app's numbers, icon, font and chime (commit what it writes)
bun run gen:og           # the Open Graph pictures (also run by build)
bun run gen:icons        # favicons and the manifest, from the app icon
bun run gen:placeholders # a drawn stand-in for any screenshot marked `placeholder` in src/content/screens.ts (none is)
```

In Git Bash on Windows, name a page to a script without its leading slash (`bun run screenshots home
timer/25`): the shell rewrites an argument that starts with a slash into a Windows path.

## How it fits together

- **`src/config.ts`** is the single source of truth: the domain, the App Store id and link, the
  campaign-link builder (`storeLink(ct)`), the publisher, the contact e-mail, the governing law, the legal
  date and the words about price. Nothing else hard codes any of them.
- **`scripts/sync-from-app.ts`** reads the app (`HOURFOLK_APP_DIR`, or `../hourfolk`) and writes
  `src/data/app/*.json`: session lengths, what a session of every length pays (worked out by the app's
  own functions), the mood bonus, counts of traits, keepsakes, shop items, stories and lantern levels,
  the store listing's name and captions, how the app is set until someone changes it, a fingerprint of
  what it sends, and the app's git commit. It also copies the three things of the app's that are the
  owner's to use: the icon, the heading font with its license, and the chime. Pages
  read the data through `src/lib/app-data.ts`. **No count is typed by hand.** What it writes is committed,
  so the build works on Vercel, where the app is not there.
- **The timer** is `src/components/Timer.astro` and `src/scripts/timer.ts`. It counts from the moment it
  will end, so it stays right in a background tab; the time left is in the tab's title; Space starts and
  pauses and R resets. It asks no other origin for anything and keeps nothing. When it ends it says what
  the session would have earned in the app, from the sync's own table.
- **Guides** (`src/content/guides/<slug>.mdx`) use `<Figure>`, `<Cite>` and `<AppCard>`; the template at
  `src/pages/learn/[slug].astro` adds the direct answer, the way to a timer, what to read next and the
  numbered sources. **Timer pages** (`src/content/timers/<minutes>.mdx`) are the timer set to one length
  with something to say about it. The schemas are in `src/content.config.ts`.
- **The glossary** is data in `src/content/glossary.ts`: forty to sixty terms, each a sentence or two,
  each tied to the guide that explains it and carries the sources. `/glossary` shows them by group and
  marks them up as a `DefinedTermSet`.
- **`/how-it-works`** explains the app for someone deciding whether to install it. Every number on it
  comes from the sync, so it changes when the app does and `bun run sync` is run.
- **Pictures.** The village appears only as whole screenshots of the app (`src/content/screens.ts`), in a
  phone frame; how the six were taken, and how to take them again, is in `scripts/app-screens/README.md`. Everything else is drawn in code: the lantern and the small signs in `src/content/art.ts`,
  figures in `src/figures/`, the keepsakes from the app's own code through the sync. The art packs the
  app's village is drawn with may not be passed on, and `check-art` fails the build if a picture here
  cannot be accounted for or matches a file in them.
- **Legal.** `/privacy` is `src/pages/privacy.astro`, written from the app's `store/privacy.md` and from
  the list of everything it can send (the app's `src/content/analytics.ts`); `/terms` is data in
  `src/content/legal.ts`. When the app begins to send something new, or stops, `/privacy` changes with
  it, and a check sees to that: see "After the app changes".
- **Checks** run in `bun run check` (the source), `bun run build` (the built site) and
  `bun run check-chrome` (in a real browser, under the headers production sends). The Chrome checks run on
  this machine, not on Vercel.
- **Fonts.** Headings are Pixelify Sans Medium, in the app's own file; the app's Bold is not used (its
  capital C reads as an O), and buttons, the menu and other small interface words are in the plain face,
  as the app's buttons are. Numerals are never set in the pixel face (its 5 reads as an S): they fall
  through to the system one. A fallback with matched metrics (`scripts/font-metrics.ts` prints the
  figures) means nothing moves when the font arrives.

### Adding a guide

1. Create `src/content/guides/<slug>.mdx` with the frontmatter in `src/content.config.ts`: `seoTitle` of
   49 characters or fewer, `description` of 120 to 155, an `answer` of 40 to 60 words, a `topic`, the
   `query` it answers, real dates, a `timer` length that has a page, `related` (three or four guides),
   and numbered `sources`.
2. Write 1,200 to 1,800 words. H2s phrased as the questions people really type: check with a few
   searches. Two or three `<Figure>`s, each a component in `src/figures/<name>/`. One `<AppCard />` about
   40% of the way down. `<Cite n={1} />` after every sourced claim.
3. Read each source itself (its abstract at least) before writing about it, and log every sourced fact
   in `CONTENT_REVIEW.md` with the day it was checked.
4. Add links to it from the guides it belongs with. `bun run check-content guides/<slug>`, then all the
   checks.

### Adding a glossary term

Add an entry to `src/content/glossary.ts` in the group it belongs to: an `id` (the fragment of its
address), the term, a definition of one or two sentences, and the guide that explains it. If the
definition says what research found, it must say no more than that guide does, because the guide is
where the source is. `bun run check-content` holds the list to forty to sixty terms.

### After the app changes

```sh
bun run sync && bun run gen:icons && bun run check && bun run build
```

Read the diff in `src/data/app/`.

**If `check-content` then fails on `/privacy`**, the app's privacy notes or its list of what it sends has
changed since the page was last read against them. Read `src/pages/privacy.astro` against the app's
`src/content/analytics.ts` (the code) and its `store/privacy.md` (the notes), change what is no longer
true, move `LEGAL_UPDATED` if the words changed, and only then copy the new pair from
`src/data/app/privacy.json` into `PRIVACY_READ_AGAINST` in `src/config.ts`. The check cannot read the
page for you: it only knows that nobody has yet.

It also fails if the app stops being set the way the site says it is (usage sharing on until switched
off, the daily note off until switched on, the screen dimming during a session). The message names the
pages to rewrite.

## The guides

The first twelve are written, and `src/content/plan.ts` lists them. Twelve more, for later (each to be
checked against what people really search for before it is written):

1. Are attention spans really getting shorter?
2. How long does it take to refocus after an interruption?
3. How to read for longer without drifting
4. Does studying alongside someone else help?
5. Does time blocking work?
6. Do notifications break your focus even when you ignore them?
7. What to do when your mind wanders
8. Does background noise help you concentrate?
9. Is there a best time of day to focus?
10. How to plan a study week
11. Does writing things down free up your attention?
12. How to pick a streak back up after a missed day

## Deploy

1. **Vercel project.** Import the repository. Framework preset Astro; build command `bun run build`;
   output `dist`; install command `bun install`. Vercel installs with Bun because of `bun.lock`, and the
   build runs Astro on Bun, so the project's Node version setting does not matter. `vercel.json` sets
   clean URLs, long caching for hashed assets and fonts, and the security headers, the
   Content-Security-Policy among them. It contains no host redirects.
2. **Domains.** In Vercel, `www.hourfolk.app` serves Production and `hourfolk.app` redirects (308) to
   `www.hourfolk.app`. www is the main address: every canonical tag, Open Graph address and sitemap entry
   uses it (`DOMAIN` in `src/config.ts`). Never add a www-to-bare redirect to `vercel.json`: with the
   domain setting it would loop.
3. **DNS, at the registrar where hourfolk.app is held.** An `A` record for `@` to `76.76.21.21`, and a
   `CNAME` for `www` to `cname.vercel-dns.com`. Vercel shows the exact values it wants on the domain's
   page; use those if they differ. Remove any parking records on `@` and `www`. A `.app` domain is served
   over HTTPS only; Vercel issues the certificate by itself once the records resolve.
4. **Verify.**
   ```sh
   curl -I https://www.hourfolk.app/privacy     # 200, no Location header
   curl -I https://www.hourfolk.app/terms       # 200, no Location header
   curl -I https://www.hourfolk.app/support     # 200, no Location header
   curl -I https://hourfolk.app/support         # 308 to https://www.hourfolk.app/support
   curl -s https://www.hourfolk.app/robots.txt
   ```
5. **Search Console and Bing.** Add `hourfolk.app` as a Domain property in Google Search Console and
   verify it with the DNS `TXT` record it gives you; submit `https://www.hourfolk.app/sitemap-index.xml`.
   Do the same in Bing Webmaster Tools (it can import the Search Console property).
6. **App Store campaign links.** In App Store Connect, Analytics > Campaigns: the campaign link it
   generates contains your provider token (`pt=`). Put it in `APP_STORE_PROVIDER_TOKEN`. Every store link
   then carries `pt`, `mt=8` and one of three `ct` values (`campaignToken` in `src/config.ts`):
   `website-timer`, `website-guides` or `website-pages`.

## Pre-launch checklist

Everything here is something only you can do. Search the repository for `TODO(you)` to find each in the
code; `bun run check-launch` lists the ones a script can see.

- [x] **The six screenshots.** Taken on 2026-12-31 by running the app itself at the size of a 6.9-inch
      iPhone (1320 by 2868): whole screens, nothing drawn over them. How, and from what village, is in
      `scripts/app-screens/README.md`.
- [ ] **An iPhone's own screenshots, when you have them.** The six above were taken on a Windows PC, in
      the app's web build. They show no status bar (the band at the top is empty sky), and their plain
      text is in the PC's typeface where an iPhone uses its own. The site can go out with them. When the
      App Store listing's six exist (they have to come from an iPhone or the simulator), save them over
      the files in `src/assets/screenshots/` under the same names and bring the `alt` text in
      `src/content/screens.ts` up to date. Whole screenshots only: nothing cut out of one.
- [ ] **App Store number.** `APP_STORE_ID` in `src/config.ts` (App Store Connect > App Information >
      Apple ID). Until it is set, every store button reads "Coming soon to the App Store" and is not a
      link, and there is no Smart App Banner and no QR code. Setting it turns them all on.
- [ ] **Provider token.** `APP_STORE_PROVIDER_TOKEN` in `src/config.ts` (Deploy, step 6).
- [ ] **The app's name.** `STORE_NAME` in `src/config.ts` is "Hourfolk: Cozy Focus Timer", the name the
      store listing was drafted for. If you took plain "Hourfolk" in App Store Connect, change it there.
- [x] **The legal pages, accepted.** On 2026-12-31 you read `/privacy` and `/terms` and said they will
      do as they stand; `LEGAL_ACCEPTED` in `src/config.ts` records the day. That covers the clause in
      `/terms` that names no country (`GOVERNING_LAW` is `null`; set it if you ever choose one). No
      lawyer has reviewed either page. If you do ask one, the question to put in particular: the app
      shares anonymous usage figures unless the switch is turned off, without asking first; whether
      that will do everywhere the app is sold is theirs to say. When the words of either page change,
      move `LEGAL_UPDATED`; `bun run check-launch` then asks you to read them again and move
      `LEGAL_ACCEPTED`.
- [ ] **Read the twelve guides.** They say things about research under your name. Every fact in them is
      in `CONTENT_REVIEW.md` with the source it was checked against; the guides themselves are in
      `src/content/guides/`. Change anything you would not say.
- [ ] **Two choices made on your behalf, to confirm or change.** (1) Two words of another of your apps
      that a focus site might want are still banned here (the last two in `SIBLINGS` in
      `scripts/check-brand.ts`). No guide needed them. (2) The trademarked name of the 25-minute
      technique is used once on the whole site, in the body of `/learn/the-25-minute-method`, with its
      originator credited, which is the narrowest reading of your rule. If you want it in that guide's
      title as well, say so: it is one setting in `scripts/lib/banned.ts` and a new title.
- [ ] **The banned phrases.** `bun run check-content --list` prints the list the checks enforce. It is
      yours to change (`scripts/lib/banned.ts`).
- [ ] **A restore, tried once.** `/support` says a backup of the whole iPhone normally includes the
      village. Nobody has tried it. Restore a phone from a backup and see; if the village does not come
      back, the answer under "Is my village backed up?" in `src/content/faq.ts` must say so.
- [ ] **The chime.** `public/sounds/chime.wav` is the app's own (a public-domain recording). Nobody has
      listened to it on the site: press the sound button on `/focus-timer` and judge it.
- [ ] **Apple's badge.** `public/badges/download-on-the-app-store.svg` is Apple's own artwork,
      unmodified. Check it against the current one in Apple's marketing resources before launch.
- [ ] **Deploy and DNS.** Deploy, steps 1 to 4.
- [ ] **Search Console and Bing.** Deploy, step 5.
- [ ] **App Store Connect.** Support URL `https://www.hourfolk.app/support`, privacy policy URL
      `https://www.hourfolk.app/privacy`, marketing URL `https://www.hourfolk.app`.
- [ ] **The three addresses, in the app.** They go in the app's `eas.json` (inside `build.production.env`
      and `build.preview.env`) and in its `.env.local`, as its `docs/TESTFLIGHT.md` says in step 9:

```
EXPO_PUBLIC_PRIVACY_URL=https://www.hourfolk.app/privacy
EXPO_PUBLIC_TERMS_URL=https://www.hourfolk.app/terms
EXPO_PUBLIC_SUPPORT_URL=https://www.hourfolk.app/support
```
