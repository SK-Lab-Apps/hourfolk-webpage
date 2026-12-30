/**
 * banned.ts — the words and phrases the site never uses, and where each rule
 * is relaxed. Used by scripts/check-content.ts (on what is written) and by
 * scripts/check-dist.ts (on what every built page really says).
 *
 *   bun run check-content --list      # prints this list
 *
 * The rules they enforce are in CLAUDE.md, "Voice and scope":
 *   guilt     never guilt, never fear, no shaming of phone use
 *   promise   no promises about results, no hype
 *   medical   no medical ground: nothing that diagnoses, treats or advises on a condition
 *   claim     no ratings, reviews, user counts or "best"; no Android; no other focus apps by name
 *   spelling  US English: the British spelling of a word is not used in what a reader reads
 *
 * A phrase is matched as whole words, in any case, with any space or hyphen
 * between its words. Add to a list freely; take from one only with a reason
 * written beside it.
 */
export type BannedKind = 'guilt' | 'promise' | 'medical' | 'claim' | 'spelling';

export const BANNED: Readonly<Record<BannedKind, readonly string[]>> = {
  guilt: [
    'wasting your life', 'waste your life', 'wasting your time', 'wasted your life',
    'lazy', 'laziness', 'no excuses', 'ashamed', 'shame on', 'guilty', 'pathetic', 'loser', 'weak-willed',
    'brain rot', 'rotting your brain', 'ruining your', 'destroying your', 'frying your', 'rewiring your brain',
    'hijack', 'hijacks', 'hijacked', 'hijacking', 'zombie', 'slave to',
    'addict', 'addicts', 'addicted', 'addiction', 'addictive',
    'toxic', 'epidemic', 'crisis', 'before it is too late', "before it's too late", 'falling behind', 'left behind',
  ],
  promise: [
    'guarantee', 'guarantees', 'guaranteed', 'proven to', 'scientifically proven', 'clinically proven',
    'will double', 'double your', 'triple your', '10x', 'supercharge', 'supercharged', 'skyrocket',
    'unlock your', 'unleash', 'hack', 'hacks', 'life-changing', 'change your life', 'transform your',
    'instantly', 'effortless', 'effortlessly', 'never procrastinate again', 'in just',
    'boost your productivity', 'laser focus', 'laser-focused', 'peak performance', 'superhuman',
    'miracle', 'magic bullet', 'game-changer', 'game-changing', 'revolutionary', 'ultimate', 'secret to',
  ],
  medical: [
    'adhd', 'attention deficit', 'anxiety', 'depression', 'depressed', 'insomnia', 'sleep disorder', 'disorder', 'disorders',
    'diagnose', 'diagnosed', 'diagnosis', 'treatment', 'treatments', 'therapy', 'therapist', 'therapeutic',
    'medication', 'medicine', 'medical', 'clinical', 'symptom', 'symptoms', 'cure', 'cures', 'cured',
    'mental illness', 'mental health', 'burnout', 'neurodivergent', 'neurotypical', 'autism', 'autistic', 'ocd', 'ptsd', 'bipolar', 'trauma',
  ],
  claim: [
    '#1', 'number one app', 'best focus app', 'best study app', 'best timer app', 'top-rated', 'award-winning',
    'five-star', '5-star', 'star rating', 'out of 5', 'user reviews', 'customer reviews', 'testimonial', 'testimonials',
    'users love', 'loved by', 'trusted by', 'join thousands', 'join millions', 'thousands of users', 'millions of users', 'million users', 'million downloads',
    // Other focus apps are never named or compared with.
    'focus keeper', 'pomofocus', 'tomato timer', 'marinara timer', 'pomodone', 'focusmate', 'habitica', 'rescuetime', 'cold turkey',
    'study bunny', 'flipd', 'focus plant', 'focus flight', 'screenzen', 'toggl', 'forest app', 'forest: stay focused',
  ],
  // The site is written in US English. (The app's own names for its things are the app's, and are not checked.)
  spelling: [
    'licence', 'licences', 'colour', 'colours', 'coloured', 'favour', 'favours', 'favourite', 'behaviour', 'neighbour', 'honour',
    'centre', 'centred', 'organise', 'organised', 'realise', 'realised', 'recognise', 'recognised', 'apologise', 'summarise', 'analyse', 'analysed',
    'programme', 'travelled', 'cancelled', 'labelled', 'modelling', 'judgement', 'grey', 'cosy', 'whilst', 'practise', 'practised',
    'defence', 'catalogue', 'fulfil', 'learnt', 'maths',
  ],
};

/**
 * Until there is a Play listing (GOOGLE_PLAY_URL in src/config.ts), Android is not mentioned at all: the
 * site never says it is coming. Once there is one, these two are allowed.
 */
export const PLAY_WORDS: readonly string[] = ['android', 'google play'];

/**
 * The name of the 25-minute technique is a registered trademark. It is never
 * used to describe Hourfolk, as a label on the timer, or as our brand in a
 * title. The owner's rule: "A guide may explain the technique by name, once,
 * with its originator credited." That is read here as narrowly as it can be:
 * one guide (TRADEMARK_GUIDE), one use of the word, in the body of the guide
 * and never in its title, description or answer, in a passage that names the
 * originator and says the name is a registered trademark. Everywhere else the
 * word appears only in the exact title of a source we cite, which has to be
 * given as it was published.
 */
export const TRADEMARK = 'pomodoro';
export const TRADEMARK_GUIDE = 'the-25-minute-method';
export const TRADEMARK_ORIGINATOR = 'Francesco Cirillo';

/** Where the medical list does not apply: the two pages that say what the app is not, and the Terms behind them. */
export const MEDICAL_ALLOWED_ROUTES: ReadonlySet<string> = new Set(['/terms', '/support']);
export const MEDICAL_ALLOWED_FILES: ReadonlySet<string> = new Set(['src/content/legal.ts', 'src/pages/support.astro']);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pattern = (phrase: string) => new RegExp(`(^|[^a-z0-9])(${phrase.split(/[\s-]+/).map(escape).join('[\\s-]+')})(?![a-z0-9])`, 'gi');
const PATTERNS = (Object.keys(BANNED) as BannedKind[]).flatMap((kind) => BANNED[kind].map((phrase) => ({ kind, phrase, re: pattern(phrase) })));
const PLAY_PATTERNS = PLAY_WORDS.map((phrase) => ({ kind: 'claim' as const, phrase, re: pattern(phrase) }));
const TRADEMARK_RE = new RegExp(TRADEMARK, 'gi');

export type Hit = { kind: BannedKind | 'trademark'; phrase: string; near: string };

/**
 * Every banned phrase in a stretch of text. `skip` leaves whole lists out (the medical one, on the pages
 * that may use it); `play: true` says there is a Play listing, so Android may be named.
 */
export function findBanned(text: string, skip: readonly BannedKind[] = [], opts: { trademark?: boolean | 'once'; play?: boolean } = {}): Hit[] {
  const hits: Hit[] = [];
  const near = (index: number, length: number) => text.slice(Math.max(0, index - 40), index + length + 40).replace(/\s+/g, ' ').trim();
  for (const { kind, phrase, re } of [...PATTERNS, ...(opts.play ? [] : PLAY_PATTERNS)]) {
    if (skip.includes(kind)) continue;
    re.lastIndex = 0;
    for (let m = re.exec(text); m; m = re.exec(text)) hits.push({ kind, phrase, near: near(m.index, m[0].length) });
  }
  if (opts.trademark !== false) {
    TRADEMARK_RE.lastIndex = 0;
    // 'once': the one guide that may name the technique. Its first use is the allowed one; any other is not.
    let allowed = opts.trademark === 'once' ? 1 : 0;
    for (let m = TRADEMARK_RE.exec(text); m; m = TRADEMARK_RE.exec(text)) {
      if (allowed > 0) allowed -= 1;
      else hits.push({ kind: 'trademark', phrase: TRADEMARK, near: near(m.index, m[0].length) });
    }
  }
  return hits;
}

export const describeHit = (hit: Hit): string =>
  hit.kind === 'spelling' ? `"${hit.phrase}" is the British spelling; the site is in US English. Near: …${hit.near}…` : hit.kind === 'trademark' ? `the trademarked name "${hit.phrase}" (allowed once, in the body of the guide ${TRADEMARK_GUIDE}, and in the titles of cited sources) near: …${hit.near}…` : `banned ${hit.kind} phrase "${hit.phrase}" near: …${hit.near}…`;

/** The whole list, for showing to a person. */
export function listBanned(): string {
  const lines = (Object.keys(BANNED) as BannedKind[]).map((kind) => `${kind} (${BANNED[kind].length}):\n  ${BANNED[kind].join(', ')}`);
  lines.push(`until there is a Play listing:\n  ${PLAY_WORDS.join(', ')}`);
  lines.push(`trademark:\n  ${TRADEMARK} (allowed once, in the body of the guide ${TRADEMARK_GUIDE}, with ${TRADEMARK_ORIGINATOR} credited; and in the titles of cited sources)`);
  lines.push(`the medical list is not applied to: ${[...MEDICAL_ALLOWED_ROUTES].join(', ')}`);
  return lines.join('\n\n');
}
