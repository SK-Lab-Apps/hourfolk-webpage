/**
 * config.ts — the single source of truth for everything that names, links or
 * dates this site. Nothing else in the repo hard codes a domain, a store link,
 * an e-mail address, a legal date or the words about price; they all read from
 * here. This file imports nothing, so astro.config.ts and the scripts can read
 * it too.
 *
 * Items marked TODO(you) are listed in the README's pre-launch checklist.
 */

/**
 * The production origin. www is the main address: the host's domain settings
 * redirect the bare domain to it, so this repo must never redirect www (or
 * link canonically) to the bare domain.
 */
export const DOMAIN = 'https://www.hourfolk.app';

export const SITE_NAME = 'Hourfolk';

/**
 * TODO(you): the app's name as App Store Connect has it. This is the one the
 * listing in the app's store/metadata.md was written for; if you took plain
 * "Hourfolk" there, put that here.
 */
export const STORE_NAME = 'Hourfolk: Cozy Focus Timer';

export const TAGLINE = 'A focus timer with a village inside it';

/** Who publishes the app and this site. */
export const PUBLISHER = 'Kshitiz Sachan';

/** The mailbox shown on /privacy, /terms and /support. */
export const CONTACT_EMAIL = 'sklabs1905@gmail.com';

/**
 * The place whose laws govern the Terms, for example 'England and Wales'.
 * While it is null the Terms use a clause that names no country (see
 * src/content/legal.ts). The owner accepted the Terms with that clause
 * (LEGAL_ACCEPTED below), so this is a choice left open, not a thing to do.
 */
export const GOVERNING_LAW: string | null = null;

/** The "Last updated" date shown on /privacy and /terms (ISO date). */
export const LEGAL_UPDATED = '2026-12-30';

/**
 * The day the owner read /privacy and /terms and accepted them as they stand,
 * the clause that names no country included (ISO date); null if they have not.
 * No lawyer has reviewed either page: that is the owner's choice to make, and
 * this records that it was made. When the words of either page change,
 * LEGAL_UPDATED moves past this date, and `bun run check-launch` asks for
 * them to be read again.
 */
export const LEGAL_ACCEPTED: string | null = '2026-12-31';

/**
 * What /privacy was last read against: the fingerprints, from
 * src/data/app/privacy.json, of the app's own privacy notes (store/privacy.md)
 * and of its list of everything it can send (src/content/analytics.ts). When
 * the app changes either, `bun run sync` writes new ones and
 * `bun run check-content` fails. Then: read /privacy against both, change
 * what is no longer true, move LEGAL_UPDATED if the words changed, and only
 * then copy the new pair here.
 */
export const PRIVACY_READ_AGAINST = { notes: 'a4f22763d69d042d', sent: '7e9570c573f51102' } as const;

/**
 * TODO(you): the app's number in App Store Connect (App Information > Apple
 * ID), as a string of digits. While it is null every store button reads
 * COMING_SOON and is not a link, there is no Smart App Banner and no QR code.
 * Setting it turns them all on.
 */
export const APP_STORE_ID: string | null = null;

/**
 * TODO(you): the App Store Connect provider token (Analytics > Campaigns: the
 * `pt=` in a campaign link). While it is null, store links are the plain link
 * with no campaign.
 */
export const APP_STORE_PROVIDER_TOKEN: string | null = null;

/**
 * The Google Play listing, once there is one. While it is null there is no
 * Play button anywhere and the site never says Android is coming.
 */
export const GOOGLE_PLAY_URL: string | null = null;

/** What a store button says until APP_STORE_ID is set. */
export const COMING_SOON = 'Coming soon to the App Store';

/**
 * The words about price. Each is true of the app (the app's build prompt,
 * section 2, rule 1; its store/metadata.md, "Nothing to buy"). One edit here
 * changes them everywhere, the structured data included.
 */
export const IS_FREE = true;
export const PRICE_LINE = 'Free. No ads. Nothing to buy.';

/** The credit the art packs' maker is given, in the footer. */
export const ART_CREDIT = 'Pixel art in the app from the Cozy packs by shubibubi.';

/** The plain App Store link, or null until the app has its number. */
export const APP_STORE_URL: string | null = APP_STORE_ID ? `https://apps.apple.com/app/id${APP_STORE_ID}` : null;

/** Where on the site a store link sits (`ct` in a campaign link is made from this). */
export type Campaign =
  | 'home-hero'
  | 'home-final'
  | 'nav'
  | 'footer'
  | 'how-it-works'
  | 'timer'
  | `timer-${number}`
  | 'guides'
  | `guide-${string}`
  | 'glossary'
  | 'support';

/**
 * The `ct` App Store Connect reports on (40 characters at most). Placements
 * are grouped into three, so the report answers one question: what sends
 * people to the store, the timer, the guides or the rest of the site?
 */
export function campaignToken(ct: Campaign): 'website-timer' | 'website-guides' | 'website-pages' {
  if (ct === 'timer' || ct.startsWith('timer-')) return 'website-timer';
  if (ct === 'guides' || ct.startsWith('guide-') || ct === 'glossary') return 'website-guides';
  return 'website-pages';
}

/** Every store link on the site goes through this. Null until the app has its number. */
export function storeLink(ct: Campaign): string | null {
  if (!APP_STORE_ID) return null;
  if (!APP_STORE_PROVIDER_TOKEN) return APP_STORE_URL;
  return `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}?pt=${encodeURIComponent(APP_STORE_PROVIDER_TOKEN)}&ct=${encodeURIComponent(campaignToken(ct))}&mt=8`;
}

/** Apple's standard licence for apps, which licenses the iOS app (linked from /terms). */
export const APPLE_STANDARD_EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

/** The one service the app sends anything to, as /privacy names it. */
export const ANALYTICS_PROVIDER = { name: 'PostHog', country: 'the United States', privacyUrl: 'https://posthog.com/privacy' } as const;

/** Site routes, so links never hard code a path. */
export const ROUTES = {
  home: '/',
  howItWorks: '/how-it-works',
  timer: '/focus-timer',
  timers: '/timer',
  learn: '/learn',
  glossary: '/glossary',
  support: '/support',
  privacy: '/privacy',
  terms: '/terms',
} as const;

export const guidePath = (slug: string) => `${ROUTES.learn}/${slug}`;
export const timerPath = (minutes: number) => `${ROUTES.timers}/${minutes}`;
export const absoluteUrl = (path: string) => `${DOMAIN}${path === '/' ? '/' : path}`;

/** The three addresses the app and App Store Connect point at. They answer 200, with no redirect, for ever. */
export const APP_LINKS = {
  EXPO_PUBLIC_PRIVACY_URL: absoluteUrl(ROUTES.privacy),
  EXPO_PUBLIC_TERMS_URL: absoluteUrl(ROUTES.terms),
  EXPO_PUBLIC_SUPPORT_URL: absoluteUrl(ROUTES.support),
} as const;
