/**
 * glossary.ts — the terms on /glossary: words about focus and attention, each
 * defined in a sentence or two and tied to the guide that explains it.
 *
 * A definition here says what a word means. Where it also says what research
 * found, the guide it names is where that finding is sourced, and the entry
 * must say no more than the guide does: change the two together. Entries are
 * listed by group, in the order they are shown.
 *
 * scripts/check-content.ts holds this file to forty to sixty terms, each with
 * an id that is its own, a definition of 6 to 45 words, and a guide that
 * exists; the banned phrases apply here as everywhere.
 *
 * The 25-minute technique's trademarked name is not a term here: it is used
 * once on the whole site, in the guide about it (CLAUDE.md).
 */
import type { PlannedGuide } from './plan';

export const GLOSSARY_GROUPS = {
  sessions: 'Sessions and breaks',
  attention: 'Attention',
  surroundings: 'The phone and the room',
  starting: 'Starting and habits',
  games: 'Games and rewards',
  studies: 'How studies are described',
} as const;
export type GlossaryGroup = keyof typeof GLOSSARY_GROUPS;

export type Term = {
  /** The fragment of the address: /glossary#<id>. Lower-case letters, digits and hyphens. */
  id: string;
  term: string;
  /** One or two sentences. */
  says: string;
  group: GlossaryGroup;
  /** The guide that explains it, and carries the sources. */
  guide: PlannedGuide;
};

export const GLOSSARY: readonly Term[] = [
  // ── sessions and breaks ──────────────────────────────────────────────────────
  { id: 'focus-session', term: 'Focus session', group: 'sessions', guide: 'how-long-should-a-study-session-be', says: 'A stretch of time given to one task, with a start and an end decided before you begin.' },
  { id: 'the-25-minute-method', term: 'The 25-minute method', group: 'sessions', guide: 'the-25-minute-method', says: 'Working in rounds of 25 minutes, each followed by a short break. The number is a custom, and no study has shown it to be better than 20 or 30.' },
  { id: 'timed-break', term: 'Timed break', group: 'sessions', guide: 'the-25-minute-method', says: 'A break taken at a moment set in advance, such as after every 25 minutes, and not whenever you feel like one.' },
  { id: 'self-regulated-break', term: 'Self-regulated break', group: 'sessions', guide: 'the-25-minute-method', says: 'A break you take when you choose to. In one study, students who worked this way reported more tiredness than students whose breaks were timed. In a later one, there was no overall difference.' },
  { id: 'flowtime', term: 'Flowtime', group: 'sessions', guide: 'the-25-minute-method', says: 'A pattern in which you stop when you choose, and then rest for a time set by how long you have just worked.' },
  { id: 'micro-break', term: 'Micro-break', group: 'sessions', guide: 'breaks-that-rest-your-attention', says: 'A break of ten minutes or less. Pooled studies find that such breaks restore energy more reliably than they improve the work that follows.' },
  { id: 'mental-fatigue', term: 'Mental fatigue', group: 'sessions', guide: 'breaks-that-rest-your-attention', says: 'The tiredness that builds up over hours of mental work. In a large study of school tests, scores fell slightly with each hour of the day and rose again after a break.' },
  { id: 'distributed-practice', term: 'Distributed practice', group: 'sessions', guide: 'how-long-should-a-study-session-be', says: 'Spreading the study of the same material over several sessions on different days. It is also called spaced practice.' },
  { id: 'massed-practice', term: 'Massed practice', group: 'sessions', guide: 'how-long-should-a-study-session-be', says: 'Doing all the study of something in one sitting. The everyday word for it is cramming.' },
  { id: 'practice-testing', term: 'Practice testing', group: 'sessions', guide: 'how-long-should-a-study-session-be', says: 'Testing yourself on what you are learning, instead of reading it again. A large review rated it one of the two most useful study techniques.' },
  { id: 'vigilance-decrement', term: 'Vigilance decrement', group: 'sessions', guide: 'how-long-should-a-study-session-be', says: 'The way people get worse at a monotonous task the longer they keep at it.' },
  { id: 'goal-habituation', term: 'Goal habituation', group: 'sessions', guide: 'the-25-minute-method', says: 'One explanation of the vigilance decrement: a goal held in mind for too long goes stale, and putting it down for a moment makes it fresh.' },
  { id: 'attention-span', term: 'Attention span', group: 'sessions', guide: 'how-long-should-a-study-session-be', says: 'How long someone can keep their attention on one thing. The often-quoted limit of 10 to 15 minutes is not supported by the studies cited for it.' },
  { id: 'sleep-cycle', term: 'Sleep cycle', group: 'sessions', guide: 'is-90-minutes-a-natural-rhythm', says: 'One pass through the stages of sleep. A night has four to six of them, each averaging about 90 minutes.' },
  { id: 'ultradian-rhythm', term: 'Ultradian rhythm', group: 'sessions', guide: 'is-90-minutes-a-natural-rhythm', says: 'Any rhythm of the body that repeats more than once a day.' },
  { id: 'basic-rest-activity-cycle', term: 'Basic rest-activity cycle', group: 'sessions', guide: 'is-90-minutes-a-natural-rhythm', says: 'The proposal that arousal rises and falls about every 90 minutes through the day, as sleep does through the night. The evidence for it in waking hours is mixed.' },

  // ── attention ────────────────────────────────────────────────────────────────
  { id: 'sustained-attention', term: 'Sustained attention', group: 'attention', guide: 'how-long-should-a-study-session-be', says: 'Keeping your attention on one thing over a stretch of time.' },
  { id: 'directed-attention', term: 'Directed attention', group: 'attention', guide: 'breaks-that-rest-your-attention', says: 'Attention you aim on purpose and have to hold in place, as distinct from attention that something simply catches.' },
  { id: 'attention-restoration-theory', term: 'Attention restoration theory', group: 'attention', guide: 'breaks-that-rest-your-attention', says: 'The idea that natural surroundings hold attention gently, and so let directed attention recover. A review found support for it in three of thirteen pooled analyses.' },
  { id: 'working-memory', term: 'Working memory', group: 'attention', guide: 'how-to-study-with-your-phone-in-the-room', says: 'What you can hold in mind and work with at one moment, such as a number you are about to add to another.' },
  { id: 'task-switching', term: 'Task switching', group: 'attention', guide: 'why-task-switching-costs-so-much', says: 'Moving from one task to another. Right after a switch, people are slower and make more mistakes.' },
  { id: 'switch-cost', term: 'Switch cost', group: 'attention', guide: 'why-task-switching-costs-so-much', says: 'The extra time and the extra errors that follow a change of task. It grows when the tasks have complex rules.' },
  { id: 'attention-residue', term: 'Attention residue', group: 'attention', guide: 'why-task-switching-costs-so-much', says: 'The part of your attention that stays with an unfinished task after you have moved on to another.' },
  { id: 'multitasking', term: 'Multitasking', group: 'attention', guide: 'why-task-switching-costs-so-much', says: 'Trying to do two things at once. When both need thought, it is usually going back and forth between them, and each crossing has a cost.' },
  { id: 'media-multitasking', term: 'Media multitasking', group: 'attention', guide: 'why-task-switching-costs-so-much', says: 'Using more than one kind of media at a time, such as messaging while watching something. A claimed link with being easily distracted has not held up well.' },
  { id: 'supertasker', term: 'Supertasker', group: 'attention', guide: 'why-task-switching-costs-so-much', says: 'A name researchers gave to the few people who can do two demanding things together with no loss. In one study they were 5 in 200.' },
  { id: 'deep-work', term: 'Deep work', group: 'attention', guide: 'what-is-deep-work', says: 'Undistracted time spent on something mentally hard. The term is Cal Newport\'s.' },
  { id: 'shallow-work', term: 'Shallow work', group: 'attention', guide: 'what-is-deep-work', says: 'The usual name for work that can be done with half a mind: messages, forms, bookings, filing.' },
  { id: 'deliberate-practice', term: 'Deliberate practice', group: 'attention', guide: 'what-is-deep-work', says: 'Effortful activity designed to make you better at something, kept up over years. It explains a good share of skill in games and music, and much less in ordinary professions.' },
  { id: 'flow', term: 'Flow', group: 'attention', guide: 'what-is-flow', says: 'A state of complete absorption in a task, in which your attention is wholly on what you are doing and the doing is rewarding in itself.' },
  { id: 'challenge-skill-balance', term: 'Challenge and skill balance', group: 'attention', guide: 'what-is-flow', says: 'A match between how hard a task is and how able you are. It is one of the conditions that make flow more likely.' },
  { id: 'experience-sampling', term: 'Experience sampling', group: 'attention', guide: 'what-is-flow', says: 'A way of studying daily life by asking people, at random moments, what they are doing and how they feel.' },

  // ── the phone and the room ───────────────────────────────────────────────────
  { id: 'brain-drain', term: 'Brain drain', group: 'surroundings', guide: 'how-to-study-with-your-phone-in-the-room', says: 'The claim that a phone within reach takes up attention even when nobody is using it. A direct repeat of the original experiment did not find the effect.' },
  { id: 'situational-strategy', term: 'Situational strategy', group: 'surroundings', guide: 'how-to-study-with-your-phone-in-the-room', says: 'Arranging your surroundings so that a temptation does not come up, instead of resisting it when it does. Leaving the phone in another room is one.' },
  { id: 'irrelevant-sound-effect', term: 'Irrelevant sound effect', group: 'surroundings', guide: 'does-music-help-you-focus', says: 'The way background sound, speech above all, disrupts memory for things held in order, even when you are not listening to it.' },
  { id: 'ambient-noise', term: 'Ambient noise', group: 'surroundings', guide: 'does-music-help-you-focus', says: 'The background sound of a place. In one set of experiments a moderate level suited creative tasks better than a low one, and a high level hurt.' },

  // ── starting and habits ──────────────────────────────────────────────────────
  { id: 'procrastination', term: 'Procrastination', group: 'starting', guide: 'why-is-starting-so-hard', says: 'Putting off something you meant to do. One influential account ties it to how a task feels more than to how well time is managed.' },
  { id: 'task-aversiveness', term: 'Task aversiveness', group: 'starting', guide: 'why-is-starting-so-hard', says: 'How unpleasant a task seems. It is among the things most strongly tied to putting a task off.' },
  { id: 'self-efficacy', term: 'Self-efficacy', group: 'starting', guide: 'why-is-starting-so-hard', says: 'Your confidence that you can do a particular thing.' },
  { id: 'implementation-intention', term: 'Implementation intention', group: 'starting', guide: 'why-is-starting-so-hard', says: 'A plan that names when and where you will act, such as "After dinner on Tuesday, I will open the essay."' },
  { id: 'temporal-motivation-theory', term: 'Temporal motivation theory', group: 'starting', guide: 'why-is-starting-so-hard', says: 'An account of motivation in which the pull of a task depends on what you expect from it and how soon. A reward that is weeks away counts for little today.' },
  { id: 'habit', term: 'Habit', group: 'starting', guide: 'do-streaks-help-habits', says: 'Something you do without having to decide to, because the setting calls it up. Habits form by repeating an action in the same context.' },
  { id: 'automaticity', term: 'Automaticity', group: 'starting', guide: 'do-streaks-help-habits', says: 'How little thought an action takes. Studies of habit use it to measure how far a habit has formed.' },
  { id: 'streak', term: 'Streak', group: 'starting', guide: 'do-streaks-help-habits', says: 'A count of days in a row on which something was done. Seeing one unbroken makes people more likely to carry on, and seeing one broken makes them less likely.' },
  { id: 'emergency-reserve', term: 'Emergency reserve', group: 'starting', guide: 'do-streaks-help-habits', says: 'A small number of misses that a goal allows for in advance. In experiments, goals built this way were kept at for longer.' },

  // ── games and rewards ────────────────────────────────────────────────────────
  { id: 'gamification', term: 'Gamification', group: 'games', guide: 'does-making-focus-a-game-work', says: 'Using the parts of a game, such as points, levels or a story, in something that is not a game.' },
  { id: 'intrinsic-motivation', term: 'Intrinsic motivation', group: 'games', guide: 'does-making-focus-a-game-work', says: 'Wanting to do something for its own sake.' },
  { id: 'extrinsic-reward', term: 'Extrinsic reward', group: 'games', guide: 'does-making-focus-a-game-work', says: 'Something given for doing a task that is separate from the task itself: money, points, a prize.' },
  { id: 'undermining-effect', term: 'Undermining effect', group: 'games', guide: 'does-making-focus-a-game-work', says: 'The finding that rewarding people for an activity they already enjoy can leave them less inclined to do it by choice afterward.' },
  { id: 'novelty-effect', term: 'Novelty effect', group: 'games', guide: 'does-making-focus-a-game-work', says: 'The early lift that comes from something being new, and that fades as it becomes familiar.' },

  // ── how studies are described ────────────────────────────────────────────────
  { id: 'meta-analysis', term: 'Meta-analysis', group: 'studies', guide: 'how-long-should-a-study-session-be', says: 'A study that pools the results of many earlier studies to see what they show together. The guides on this site call it a pooled analysis.' },
  { id: 'effect-size', term: 'Effect size', group: 'studies', guide: 'does-making-focus-a-game-work', says: 'How large a difference is, as distinct from whether there is a difference at all.' },
  { id: 'correlation', term: 'Correlation', group: 'studies', guide: 'what-is-flow', says: 'How closely two things go together, from 0 for no link to 1 for a perfect one. It does not say which of them causes the other.' },
  { id: 'replication', term: 'Replication', group: 'studies', guide: 'how-to-study-with-your-phone-in-the-room', says: 'Running a study again to see whether its result holds.' },
  { id: 'pre-registration', term: 'Pre-registration', group: 'studies', guide: 'how-to-study-with-your-phone-in-the-room', says: 'Publishing the plan for a study before any data come in, so that the analysis cannot be chosen afterward to suit the result.' },
];
