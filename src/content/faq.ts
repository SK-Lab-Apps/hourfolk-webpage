/**
 * faq.ts — the home page's questions and the support page's, as data. The pages
 * draw them with <Faq> and emit the matching FAQPage JSON-LD.
 *
 * Every answer is true of the app as its code stands (the commit is in
 * src/data/app/meta.json) and says no more than the app's store listing and
 * its privacy notes do. The numbers come from the sync. An answer may use the
 * small markup of src/lib/text.ts: [words](/path), *emphasis*, **strong**.
 */
import { ANALYTICS_PROVIDER, CONTACT_EMAIL, PRICE_LINE, ROUTES, SITE_NAME } from '@/config';
import counts from '@/data/app/counts.json';
import session from '@/data/app/session.json';
import store from '@/data/app/store.json';
import { lengthInWords } from '@/lib/text';

export type FaqItem = { question: string; answer: string };

const least = lengthInWords(session.minMinutes);
const most = lengthInWords(session.maxMinutes);
const grace = `${session.graceSeconds} seconds`;
const sounds = session.sounds.map((sound) => sound.name.toLowerCase());
const soundList = `${sounds.slice(0, -1).join(', ')} and ${sounds[sounds.length - 1]}`;

export const homeFaq: FaqItem[] = [
  {
    question: `What is ${SITE_NAME}?`,
    answer: `${SITE_NAME} is a focus timer for iPhone with a small pixel village inside it. You choose a length from ${least} to ${most}, light the lantern and put the phone down. Every minute you stay focused becomes Glow, and Glow is what the village lives on: beds, food, a swing, a campfire, new clothes.`,
  },
  {
    question: 'Is it really free?',
    answer: `Yes. ${PRICE_LINE} Glow comes only from focused minutes and cannot be bought, and the app has no purchases and no subscription.`,
  },
  {
    question: 'What happens if I pick up my phone during a session?',
    answer: `Nothing, as long as ${SITE_NAME} stays open. If you leave the app, or lock the phone, the lantern flickers and you have ${grace} to come back. After that the session ends early and the minutes you finished are still paid; only the bonuses that come with seeing it through are missed. Nobody in the village scolds you for it.`,
  },
  {
    question: 'Do I need an account or an internet connection?',
    answer: `No. There is no account to make, and the app works with no connection. Your village lives on your phone.`,
  },
  {
    question: `What does ${SITE_NAME} know about me?`,
    answer: `Very little. Unless you switch it off, the app shares anonymous usage figures, such as which screens are opened and how sessions go, to help make it better. Never a name, or anything you typed. One switch in Settings turns it off. The [privacy policy](${ROUTES.privacy}) lists exactly what is sent.`,
  },
  {
    question: 'Can I use the timer without the app?',
    answer: `Yes. The [focus timer](${ROUTES.timer}) on this site runs in any browser, costs nothing and keeps nothing about you. The app adds the village.`,
  },
];

export const supportFaq: FaqItem[] = [
  {
    question: 'Why did my session end when I left the app?',
    answer: `A session only runs while ${SITE_NAME} is open on the screen, because the point is time away from everything else on the phone. Leave the app, or lock the phone, and the lantern flickers; come back within ${grace} and it stays lit. Any longer and the session ends early. The whole minutes you had finished are still paid, without the bonuses that come with seeing it through. Pulling down Control Center or a banner arriving does not count as leaving. So put the phone down with ${SITE_NAME} open: the screen dims by itself and stays on.`,
  },
  {
    question: 'Can I pause a session?',
    answer: `No. Once the lantern is lit there is one control, "Hold to end early", and holding it asks first whether you would like to stay a little longer. If you do end early, every finished minute is still paid.`,
  },
  {
    question: 'How do I move things, or put them away?',
    answer: `Tap **Arrange** at the foot of the home screen. Drag anything you have placed to move it, or tap it and choose **Put away** to send it to storage. Putting it back later costs nothing: it is waiting under Storage in the shop. Nothing you bought ever breaks or disappears.`,
  },
  {
    question: 'How do I add the widgets, and what is the Live Activity?',
    answer: `${SITE_NAME} has two widgets. On the Home Screen: touch and hold an empty spot, tap Edit, then Add Widget, and choose ${SITE_NAME} for the lantern, your streak, today's minutes and a word from the village. On the Lock Screen: touch and hold it, tap Customize, and add the ${SITE_NAME} streak widget. The Live Activity appears on the Lock Screen if you leave the app during a session: it counts down the ${grace} you have to come back.`,
  },
  {
    question: 'How do I turn the daily note on or off?',
    answer: `Open Menu, then Settings, and find **A note from the village**. Switched on, one of the folk sends one line a day at the time you choose, and never more than one. It is off until you turn it on, and the phone asks your permission first. The warning that the lantern is flickering is separate: it is sent whenever notifications are allowed.`,
  },
  {
    question: 'Which sounds are there, and do they follow the silent switch?',
    answer: `There are ${counts.sounds} sounds to focus by, ${soundList}, or silence; choose one as you light the lantern or in Settings. The small sounds, such as the chime when a session completes, follow the phone's silent switch. A sound you chose for a session plays even with the switch on, as music would. ${SITE_NAME} never stops another app's sound, so your own music keeps playing.`,
  },
  {
    question: 'How do I turn off usage sharing?',
    answer: `Open Menu, then Settings, then **Privacy**, and switch off **Share anonymous usage**. From then on the app sends nothing at all. The [privacy policy](${ROUTES.privacy}) says what is shared while it is on, and with whom (${ANALYTICS_PROVIDER.name}).`,
  },
  {
    question: 'How do I start over?',
    answer: `Open Menu, then Settings, and scroll to **Start over**. It asks twice, because it cannot be undone: it removes the village, the folk, everything bought, the streak and every session on record, and you begin again with a new village.`,
  },
  {
    question: 'Does it need the internet?',
    answer: `No. Sessions, the village, the shop and the widgets all work with no connection. If usage sharing is on, those anonymous figures are sent when there is a connection, and that is the only thing the app ever sends.`,
  },
  {
    question: 'Is my village backed up?',
    answer: `${SITE_NAME} keeps no copy of your village anywhere: there is no account and no server of ours for it to be on. It lives in the app's storage on your iPhone. A backup of the whole iPhone, to iCloud or to a computer, normally includes apps' data, so restoring the phone from one should bring the village back as it was on the day of the backup. Deleting the app deletes the village.`,
  },
  {
    question: 'Which devices does it run on?',
    answer: store.iphoneOnly ? `${SITE_NAME} is an iPhone app.` : `${SITE_NAME} is an app for iPhone and iPad.`,
  },
  {
    question: 'Something is wrong, or I have an idea.',
    answer: `Write to [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}). ${SITE_NAME} is made by one person, and every message is read. If something went wrong, it helps to say what you were doing when it did, and which iPhone you have.`,
  },
];
