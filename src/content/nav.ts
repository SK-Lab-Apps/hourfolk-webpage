/**
 * nav.ts — the pages the header and the footer link to. A page is listed here
 * only once it exists: the build fails on a link that leads nowhere
 * (scripts/check-dist.ts).
 */
import { ROUTES } from '@/config';

export type NavKey = 'timer' | 'learn' | 'how' | 'glossary' | 'support';

/** The header, in order. */
export const NAV: readonly { href: string; label: string; key: NavKey }[] = [
  { href: ROUTES.howItWorks, label: 'How it works', key: 'how' },
  { href: ROUTES.timer, label: 'Timer', key: 'timer' },
  { href: ROUTES.learn, label: 'Guides', key: 'learn' },
  { href: ROUTES.support, label: 'Support', key: 'support' },
];

/** The footer's columns. */
export const FOOTER: readonly { heading: string; links: readonly { href: string; label: string }[] }[] = [
  {
    heading: 'Focus',
    links: [
      { href: ROUTES.timer, label: 'Focus timer' },
      { href: ROUTES.learn, label: 'Guides' },
      { href: ROUTES.glossary, label: 'Glossary' },
    ],
  },
  {
    heading: 'Hourfolk',
    links: [
      { href: ROUTES.howItWorks, label: 'How it works' },
      { href: ROUTES.support, label: 'Support' },
      { href: ROUTES.privacy, label: 'Privacy' },
      { href: ROUTES.terms, label: 'Terms' },
    ],
  },
];
