/**
 * legal.ts — the Terms of Use as data, driven by the constants in
 * src/config.ts. The privacy policy is src/pages/privacy.astro.
 *
 * Both were drafted from what the app does (its code and its store/privacy.md,
 * at the commit in src/data/app/meta.json). No lawyer has reviewed either: the
 * README's pre-launch checklist says so.
 *
 * A paragraph may use the small markup of src/lib/text.ts: [words](https://…).
 */
import { APPLE_STANDARD_EULA_URL, ART_CREDIT, CONTACT_EMAIL, DOMAIN, GOVERNING_LAW, LEGAL_UPDATED, PUBLISHER, ROUTES, SITE_NAME } from '@/config';

export type LegalBlock = { p: string } | { list: string[] } | { email: string };
export type LegalSection = { id: string; heading: string; blocks: LegalBlock[] };

/**
 * While GOVERNING_LAW is null the clause names no country: the law of the
 * place where the publisher is established, without taking away the right
 * people have to bring a dispute at home.
 */
const governingLaw = GOVERNING_LAW
  ? `These Terms are governed by the laws of ${GOVERNING_LAW}, without regard to its conflict-of-law rules. A dispute that cannot be settled between us will be brought in the courts there, except where the law of the country you live in gives you the right to bring it at home, or protects you in ways these Terms cannot take away.`
  : `These Terms are governed by the laws of the place where the publisher is established, without regard to its conflict-of-law rules. A dispute that cannot be settled between us will be brought in the courts there, except where the law of the country you live in gives you the right to bring it at home, or protects you in ways these Terms cannot take away.`;

export const terms: { title: string; updated: string; intro: string; sections: LegalSection[] } = {
  title: 'Terms of Use',
  updated: LEGAL_UPDATED,
  intro: `These Terms cover the ${SITE_NAME} app for iPhone (the "app") and this website at ${DOMAIN.replace('https://', '')} (the "site"), including the timer on it. By installing or using the app, or by using the site, you agree to them. Please read them with the [Privacy Policy](${ROUTES.privacy}), which says what the app shares and how to switch that off.`,
  sections: [
    {
      id: 'publisher',
      heading: `Who publishes ${SITE_NAME}`,
      blocks: [{ p: `${SITE_NAME} is published by ${PUBLISHER} ("we", "us"), an independent developer. You can reach us at:` }, { email: CONTACT_EMAIL }],
    },
    {
      id: 'what-it-is',
      heading: 'What it is, and what it is not',
      blocks: [
        { p: `${SITE_NAME} is a timer and a game. You set a length of time, and the minutes you stay with it become Glow, which is spent on a small pixel village. The site has a timer that runs in your browser and guides about focusing.` },
        { p: `It is not medical, psychological or professional advice of any kind, and it is not a treatment for anything. The guides describe what research suggests and say how sure anyone is; they are general information, not advice about your own situation. If something about your attention, your sleep or your mood worries you, a doctor or another qualified professional is the right person to ask.` },
        { p: `We promise no result. The app counts minutes and looks after a village. Whether those minutes change anything for you is yours to find out.` },
      ],
    },
    {
      id: 'license',
      heading: 'Your license to use the app',
      blocks: [
        { p: `The app is licensed to you, not sold, under Apple's [Licensed Application End User License Agreement](${APPLE_STANDARD_EULA_URL}) (the "Standard EULA"). These Terms cover what the Standard EULA does not, such as the site. If the two disagree about the license to the app itself, the Standard EULA decides.` },
        { p: `Within that license, you may use the app on iPhones you own or control, for your own personal, non-commercial use.` },
      ],
    },
    {
      id: 'nothing-sold',
      heading: 'No account, and nothing sold',
      blocks: [
        { p: `The app is free. It has no purchases, no subscription and no advertising, and there is no account to make. Nothing in the app or on the site asks for payment or for payment details.` },
        { p: `If that ever changes, these Terms will change first, and this page will say so.` },
      ],
    },
    {
      id: 'glow',
      heading: 'Glow, and the things in your village',
      blocks: [
        { p: `Glow is the app's own counter of focused minutes. It comes only from using the timer in the app. It has no value outside the app: it cannot be bought, sold, transferred, exchanged or redeemed for money or for anything else, and neither can anything it is spent on in the village, or the keepsakes the villagers give you.` },
        { p: `The figure the site's timer shows when it ends ("would have been … Glow") is a description of what the app would have paid. It is not Glow, and it is not owed to anyone.` },
      ],
    },
    {
      id: 'your-village',
      heading: 'Your village is kept on your phone',
      blocks: [
        { p: `Your village, your history and your settings are stored in the app on your iPhone. We hold no copy, so we cannot restore a village that is lost, for example when the app is deleted or "Start over" is used in Settings. A backup of your iPhone is yours to keep and is not something we can reach.` },
      ],
    },
    {
      id: 'ownership',
      heading: 'What belongs to whom',
      blocks: [
        { p: `The app, its words, its villagers' stories, the drawings made for this site and the guides were written and made for ${SITE_NAME}, and we own them or use them under license. You may read them and quote short passages with credit; you may not copy, republish or sell them, or build a product on them, without our written permission.` },
        { p: `${ART_CREDIT} That art is licensed to us for use in the app, and the license does not let anyone copy it out of the app or out of the pictures of the app on this site. The headings are set in Pixelify Sans, under the SIL Open Font License; the license is [beside the font files](/fonts/OFL.txt). The app's sounds are recordings in the public domain or under CC0.` },
        { p: `Apple, iPhone and App Store are trademarks of Apple Inc. ${SITE_NAME} is not affiliated with or endorsed by Apple or by anyone else named on this site.` },
      ],
    },
    {
      id: 'acceptable-use',
      heading: 'Fair use of the app and the site',
      blocks: [
        { p: 'When using the app or the site, you agree not to:' },
        {
          list: [
            'copy the art, the words or the code out of them in bulk, by hand or with software, or republish them;',
            'reverse-engineer, decompile or tamper with the app, except where the law gives you that right whatever these Terms say;',
            'use them for anything unlawful, or in a way that gets in the way of other people using them.',
          ],
        },
      ],
    },
    {
      id: 'as-is',
      heading: 'Provided as it is',
      blocks: [
        { p: `The app and the site are provided "as is" and "as available". To the fullest extent the law allows, we make no warranties of any kind, express or implied, including that they will be uninterrupted or free of error, that a timer will be exact to the second on every device, or that anything in the guides is complete or current. We fix mistakes when we learn of them.` },
        { p: `Nothing in these Terms limits rights that consumer law gives you and that cannot be excluded.` },
      ],
    },
    {
      id: 'liability',
      heading: 'Limit of liability',
      blocks: [
        { p: `To the fullest extent the law allows, ${PUBLISHER} is not liable for indirect, incidental, special, consequential or punitive damages, or for loss of data, profits or goodwill, arising from your use of the app or the site, from not being able to use them, or from anything you decide on the strength of what they say. That includes the loss of a village.` },
        { p: `Some places do not allow some of these limits. Where they are not allowed, our liability is limited to the smallest amount the law permits.` },
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to the app and these Terms',
      blocks: [
        { p: `We may add to, change or remove parts of the app and the site, and we may update these Terms. When we do, the date at the top of this page changes. If a change to the Terms matters, we will say so in the app or on the site before it takes effect. Using the app or the site after a change takes effect means you accept the updated Terms.` },
        { p: `You can end these Terms at any time by deleting the app and no longer using the site. We may end your right to use them if you break these Terms.` },
      ],
    },
    {
      id: 'governing-law',
      heading: 'Governing law',
      blocks: [{ p: governingLaw }],
    },
    {
      id: 'contact',
      heading: 'Contact',
      blocks: [{ p: `Questions about these Terms go to ${PUBLISHER} at:` }, { email: CONTACT_EMAIL }],
    },
  ],
};
