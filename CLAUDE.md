# Hourfolk website: rules for every session

This repository is the website for **Hourfolk**, an iPhone focus timer with a pixel village inside it, at
https://www.hourfolk.app. If a session was opened somewhere else, this file was not loaded by itself:
read it first.

## Where things are, and what may be touched

- **The site is this folder** (`apps\hourfolk\hourfolk-webpage`). Everything made for the site goes here:
  code, content, docs, `node_modules`, screenshots.
- **The app is `../hourfolk` and is read-only from here.** Never edit, move or delete anything in it, or
  anywhere else outside this folder. Reading it is fine, and `bun run sync` does.
- **The app's `assets/packs/` is not to be read for images at all** (see "Pictures"). Only
  `scripts/check-art.ts` opens it, to compare, and keeps nothing but hashes.
- This is its own git repository, separate from the app's. Before each commit, check that
  `git rev-parse --show-toplevel` names this folder. Small commits. Never add a remote and never push:
  the owner does that.
- Begin every shell command by going here (`cd "C:/Users/kshit/OneDrive/Desktop/apps/hourfolk/hourfolk-webpage" && ...`):
  the shell may go back to where the session started between commands.
- **Git Bash rewrites an argument that starts with a slash** into a Windows path. Name a page to a script
  without one: `bun run screenshots home timer/25`, not `/timer/25`.

## What the site is for, in this order

1. Hold the three pages the app and the App Store link to: `/privacy`, `/terms`, `/support`. They answer
   200 with no redirect, for ever, and they are true to what the app really does.
2. Send people to the app. Every page has a clear, calm way to the App Store.
3. Be found, by answering properly what people ask about focusing, with a timer they can use in the
   browser. No tricks: no thin pages, no keyword stuffing, no made-up claims.

## Stack and ground rules

- Astro (static output), TypeScript strict, Tailwind CSS v4 (`@tailwindcss/vite`), MDX, `@astrojs/sitemap`,
  `astro:assets` with sharp. **No UI framework.** Interactive pieces are small vanilla TypeScript
  `<script>` blocks. Every page reads fully with JavaScript off.
- **Bun** is the package manager and the runtime: scripts run Astro, `astro check` and ESLint with
  `bunx --bun`. **Never change the machine's Node version.** Every dependency is pinned to an exact
  version; `.npmrc` pins the public npm registry.
- **Zero third-party requests at runtime.** Fonts, the App Store badge, icons, the chime and QR codes are
  self-hosted or made at build. No Google Fonts, no analytics, no pixels, no embeds, no CDN, and no
  cookie banner because there are no cookies. **Nothing is kept in the browser either**: no cookie, no
  local storage. `/privacy` promises all of this; `check-dist` and the header in `vercel.json` enforce it.
- **One file is the source of truth: `src/config.ts`**, for the domain, the store id and link, the
  campaign-link builder, the publisher, the contact e-mail, the governing law, the legal dates and the
  words about price. Nothing else hard codes any of them.
- **Numbers about the app come from the app.** `bun run sync` reads the app's content files and writes
  `src/data/app/*.json`. Pages read those through `src/lib/app-data.ts`. **No count is typed by hand**, and
  no rule of the app's is worked out again here: what a session pays is a table made by the app's own
  functions. What the sync writes is committed, because Vercel has only this repository.
- URLs are lower-case with no trailing slash.
- This machine is Windows 11. Scripts use `node:path` for every path and must run the same on Vercel's
  Linux. Text files are kept with LF endings (`.gitattributes`).

## Voice and scope (they apply to every page)

- The reader wants to get something done and keeps picking up their phone. Speak to them as a kind friend
  who has read the research: warm, plain, specific. US English. No hype, no emoji in text.
- **Never guilt, never fear.** No shaming of phone use. The app's rule is that nothing scolds, and the
  site keeps it.
- **No promises about results.** Say what the app does and what research suggests, and how sure anyone is.
- **No medical ground.** Nothing that diagnoses, treats or advises on a condition. A guide may say that
  some people find focusing hard for reasons a timer does not touch, and that a doctor or another
  qualified professional is the right person to ask. Only `/terms` and `/support` say "not medical advice".
- **Every claim about how minds work is sourced on its page**, from the research itself or an institution
  that reports it faithfully, never from another blog and never from Wikipedia. Where good sources
  disagree or a popular idea is weakly supported, say so. Date anything that may change. **Log every
  sourced fact in `CONTENT_REVIEW.md`**, with the day it was checked. Read the paper's own abstract or
  text before writing about it: summaries of it elsewhere are sometimes the wrong way round.
- **Original words only.** Never copy or closely paraphrase a source.
- No ratings, review counts, user counts, testimonials, "#1" or "best", and no `aggregateRating` in
  structured data. The only numbers about the app are counts of what is in it.
- Do not name or compare other focus apps.
- **Never say Android is coming**, or mention Android at all, unless `GOOGLE_PLAY_URL` is set.
- **The name of the 25-minute technique is a registered trademark.** It is never used to describe
  Hourfolk, in a title as our brand, or as a label on the timer. The owner's rule is that a guide may
  explain the technique by name, once, with its originator credited. That is read as narrowly as it can
  be: the word is used once on the whole site, in the body of `/learn/the-25-minute-method`, in a passage
  that names Francesco Cirillo and says the name is his registered trademark. It is never in a title, a
  description or an answer. Everywhere else it appears only in the exact title of a source we cite.
  `check-content` and `check-dist` enforce this (`scripts/lib/banned.ts`).
- "Free" is true and may be said: the words are `PRICE_LINE` in `src/config.ts`.
- The banned phrases are in `scripts/lib/banned.ts`; `bun run check-content --list` prints them.

## Look

- **The app's colours** (the app's `src/ui/theme.ts`): night `#141a2e`, deeper night `#0e1323`, panel
  `#1f2742`, ink `#f2ead6`, soft ink `#b9c0d4`, amber `#f3c56b`, deep amber `#e09a3d`. A dark site. The
  tokens are in `src/styles/global.css`. Faint ink passes AA on the two night colours only: never set
  small text in it on a panel.
- **Headings in Pixelify Sans Medium**, self-hosted, in the app's own file (it has the font's joined
  letters switched off). Body text in the system face. One weight for every heading: the app's other
  file, the Bold, is not used, because in it the opening of the capital C is a hairline and "Coming soon"
  reads as "Ooming soon" at any size. `check-art` refuses a font whose C does not read as one.
- **The pixel face is for headings (20 pixels and up) and the small headings over them (`.label`), and
  for nothing a visitor presses or finds their way by.** Buttons, the menu, breadcrumbs, table headings,
  captions and the e-mail address are in the plain face. The app does the same, having tried the pixel
  face on its buttons and put it back (its `src/ui/Button.tsx` says why).
- **Numerals are never set in Pixelify Sans**: its 5 reads as an S ("25:00" as "2S:00"). The digits are
  left out of the font's range in CSS, so they fall through to the system face everywhere, as the app's
  numbers do. Pictures made at build draw their own digits (`scripts/lib/type.ts`).
- **Its capital B reads as a G and its capital Z as a 2, and below about 24 pixels its capital C reads
  as an O and its G as a 6.** So small labels are not forced into capitals, no heading begins with a
  capital B or Z where another word does as well, and a small heading or label does not begin with a
  capital C or G either ("Pick a length", not "Choose a length").
- Pixel art drawn here is kept as rows of letters (`src/lib/pixels.ts`, `src/content/art.ts`), drawn as
  inline SVG at whole-number scales, and never smoothed.
- **Figures** are inline SVG drawn for the site (`src/figures/`), 360 units wide, blocky, with the two
  chart colours (`--color-chart-warm`, `--color-chart-cool`, checked as a pair for colour-blind
  separation). Words in a figure wear ink, never a series colour. A figure that is an illustration and not
  data says so on its face.

### Pictures (a hard rule)

The village's pixel art comes from art packs the owner bought (the Cozy packs by shubibubi). Their licence
allows the art in the app and forbids passing the files on, changed or not.

- **Never** copy anything from the app's `assets/packs/`, in any form: no sprite sheet, no single sprite,
  no cut-out, no recoloured copy.
- The village appears on the site **only as whole screenshots of the app**, inside a phone frame
  (`src/content/screens.ts`, `PhoneFrame.astro`). Nothing is ever cut out of one.
- The six were taken by running the app itself, at an iPhone's size, and saved as the app drew them:
  nothing drawn on afterwards (no status bar, no touching up). `scripts/app-screens/README.md` says how,
  from what village, and what they are not. Taking them again means building the app's web version, and
  that build holds a copy of the art: it is made in a folder **outside both repositories** and deleted
  when the pictures are done.
- Everything else is drawn for the site, in code. The app icon (`assets/app/icon.png`) is the owner's own
  and may be used. So may the keepsake pictures, which are drawn in code in the app and come through the
  sync.
- Credit in the footer: "Pixel art in the app from the Cozy packs by shubibubi."
- No stock photos, no AI-generated images, no other apps' screens.
- **Every picture file must be accounted for** in `PROVENANCE` in `scripts/check-art.ts`. The build fails
  on a picture nobody can account for, and on any that matches a file in the packs.

## SEO and technical rules

- Every page: a unique `<title>` of 60 characters or fewer, a meta description of 120 to 155, canonical,
  robots, Open Graph and Twitter tags with an image made at build, `lang="en-US"`, exactly one `<h1>`,
  visible breadcrumbs with `BreadcrumbList`.
- Structured data: home = `WebSite` + `Organization` + `MobileApplication` (iOS; an offer of price 0; no
  ratings); guides = `Article` with real dates; glossary = `DefinedTermSet`; the home FAQ and `/support` =
  `FAQPage`; timer pages = `WebApplication`.
- Internal links: every guide links three guides and a timer page; every timer page links two guides;
  hubs link everything; nothing is more than three clicks from home. A link is only ever drawn to a page
  that exists.
- The sitemap carries real modification dates: a guide's and a timer page's from its own `dateModified`,
  the other pages' from `src/content/plan.ts`. **Change the date when you change the page.**
- Speed: mobile Lighthouse 95 or more in every category on `/`, a guide and a timer page. The largest
  picture above the fold is preloaded, the rest lazy, with width and height always set. No layout shift.
  Article pages ship under about 30 KB of JavaScript.
- Accessibility: WCAG AA, a skip link, visible focus, everything usable from the keyboard, real alt text,
  a reduced-motion path.
- Until `APP_STORE_ID` is set, every store button reads "Coming soon to the App Store" and is not a link,
  and there is no Smart App Banner and no QR code. Setting it in `src/config.ts` turns them all on.
- www is the main address. The host's domain settings redirect the bare domain to www; **`vercel.json`
  must never hold a host redirect**, or the two can loop.
- No Universal Links file: the app has no screen a web address opens.

## The timer

- It counts from the moment it will end, never by ticking, so it stays right in a background tab. The
  time left is in the tab's title. Space starts and pauses; R resets. It respects reduced motion.
- The sound is off until the visitor presses its button, and is not even fetched before then.
- What a session would have earned in the app is said only when the timer ends, in the page, never as a
  pop-up, with the app's own figures from the sync. The script knows none of the rule.
- With JavaScript off the page still makes sense: the controls are not shown, and a line says why.
- `bun run check-timer` uses it in Chrome the way a visitor would. Run it after any change to it.

## Checks to run before finishing any change

```sh
bun run check          # typecheck, lint, check-content, check-brand, check-art
bun run build          # gen:og, astro build, check-dist, check-art
bun run check-chrome   # check-overflow, check-a11y, check-timer, lighthouse (needs local Chrome)
```

All of them must pass before a change is called done. `bun run screenshots` takes the pages at 375 and
1440 pixels into `.screenshots/` (the timer also running and done): look at them after any change to
layout. `bun run check-launch` lists what is still open before launch.

## Adding content

- **A guide:** `src/content/guides/<slug>.mdx`, with the frontmatter in `src/content.config.ts`. 1,200 to
  1,800 words; a direct answer of 40 to 60 words; at least four H2s, every one a real question; two or
  three `<Figure>`s drawn for the site (components in `src/figures/`); one `<AppCard />` about 40% of the
  way down; `<Cite n={1} />` after each sourced claim, pointing at the numbered `sources`; `related`
  naming at least three guides (written, or planned in `src/content/plan.ts`); `timer` naming a length that
  has a timer page. Log every sourced fact in `CONTENT_REVIEW.md`. Run `bun run check-content guides/<slug>`.
- **A timer page:** `src/content/timers/<minutes>.mdx`. Something true and specific about that length; a
  line in `src/content/lengths.ts` if the app offers it at a tap.
- **A glossary term:** an entry in `src/content/glossary.ts`, in its group: a definition of one or two
  sentences and the guide that explains it. If the definition says what research found, it says no more
  than that guide does, because the guide is where the source is; change the two together. A term is set
  in the plain face, not the pixel one.
- **`/how-it-works`** takes every number from the sync, like the home page. A sentence there about how
  the app behaves is checked against the app's code or its store listing, and logged in
  `CONTENT_REVIEW.md`.
- **A new page written as code:** give it a date in `src/content/plan.ts`, and a link in
  `src/content/nav.ts` once it exists.
- **A grid that holds a list in columns, a table or a figure** gets `grid-template-columns:
  minmax(0, 1fr)`, or the widest of them sets the width of the page on a phone.
- **Lists in a page's own styles need `list-style` set:** the reset takes the numbers and bullets off.
- **After the app changes:** `bun run sync`, then read the diff in `src/data/app/`. The sync also takes a
  fingerprint of the app's `store/privacy.md` and of its list of everything it can send
  (`src/content/analytics.ts`). When either has moved, `check-content` fails until `/privacy` has been
  read against both (the list is the code; the notes are the owner's words about it, and have been wrong
  in a detail before), what is no longer true has been changed, and the new pair has been copied into
  `PRIVACY_READ_AGAINST` in `src/config.ts`. The page and the app must never disagree. The site also
  says in words how the app is set until someone changes it (usage sharing on, the daily note off, the
  screen dimming, the length the lantern opens on); those come through the sync too, and `check-content`
  fails when one of them stops being true.

## Layout rules learned the hard way

- Use rem (not ch) for widths that wrap text; give grid tracks `minmax(0, 1fr)` when they hold pictures
  or tables; keep tables inside `.table-wrap`; give anything above the fold a size that does not depend
  on what is inside it.
- A plaque's outline is four hard shadows, so it needs a gap of one border round it (`padding: var(--px)`
  on the grid that holds it).
- A screenshot is only ever shown at a width that is a whole fraction of its 1320 pixels on the screen's
  own pixels: 440 or 220 CSS pixels, and on a phone with three device pixels to the CSS pixel, two thirds
  of full size (`PhoneFrame.astro`).
- The stars in the deep bands keep to the margins either side of the page's column, so none lands in a
  line of text.
