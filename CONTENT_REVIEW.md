# Hourfolk website: content review

The fact log for this site. Every claim about how minds work, and every other fact that is not about the
app itself, is listed here by page, with the source it was checked against and the day it was checked.

**What is not in this file:** facts about the app (session lengths, what a session pays, counts of what
is in it). Those are not typed anywhere on the site. They come from the app's own code through
`bun run sync`, and `src/data/app/meta.json` says which commit of the app they were taken from.

**Status:** ✅ checked against the source itself · ⚠️ flagged, with what was done about it.

**How sources were read.** The publishers' own pages and PubMed turn automated readers away, so the
abstracts were read through the services made for programs to read them: Europe PMC's public API for
anything indexed in PubMed, and the publisher's own XML where the paper is open access. Where a detail
is not in the abstract, the row says where it came from. Nothing here rests on a blog, a news site's
summary or an encyclopedia.

**Rules these rows follow** (CLAUDE.md, "Voice and scope"): a claim is sourced on its own page, from the
research itself or an institution that reports it faithfully; where the evidence is thin or one study
wide, the page says so; no claim promises a result; nothing diagnoses, treats or advises on a condition.

---

## Source key

| Short name | Source | How it was read |
|---|---|---|
| Biwer 2023 | Biwer F, Wiradhany W, oude Egbrink MGA, de Bruin ABH. Understanding effort regulation: Comparing 'Pomodoro' breaks and self-regulated breaks. *British Journal of Educational Psychology* 93 Suppl 2: 353–367. https://doi.org/10.1111/bjep.12593 | Abstract, Europe PMC (PMID 36859717) |
| Ariga & Lleras 2011 | Ariga A, Lleras A. Brief and rare mental "breaks" keep you focused: Deactivation and reactivation of task goals preempt vigilance decrements. *Cognition* 118(3): 439–443. https://doi.org/10.1016/j.cognition.2010.12.007 | Abstract, Europe PMC (PMID 21211793) |
| Illinois 2011 | University of Illinois News Bureau, "Brief diversions vastly improve focus, researchers find" (8 February 2011), the university's own release about Ariga & Lleras 2011. https://news.illinois.edu/brief-diversions-vastly-improve-focus-researchers-find/ | The page itself |
| Bradbury 2016 | Bradbury NA. Attention span during lectures: 8 seconds, 10 minutes, or more? *Advances in Physiology Education* 40(4): 509–513. https://doi.org/10.1152/advan.00109.2016 | Abstract, Europe PMC (PMID 28145268). An editorial that reviews the literature, not a new experiment; the page calls it "a 2016 paper" |
| Albulescu 2022 | Albulescu P, Macsinga I, Rusu A, Sulea C, Bodnaru A, Tulbure BT. "Give me a break!" A systematic review and meta-analysis on the efficacy of micro-breaks for increasing well-being and performance. *PLOS ONE* 17(8): e0272460. https://doi.org/10.1371/journal.pone.0272460 | Abstract, Europe PMC (PMID 36044424); the definition of a micro-break from the paper's own XML at journals.plos.org (open access) |
| Sievertsen 2016 | Sievertsen HH, Gino F, Piovesan M. Cognitive fatigue influences students' performance on standardized tests. *PNAS* 113(10): 2621–2624. https://doi.org/10.1073/pnas.1516947113 | Abstract, Europe PMC (PMID 26884183) |
| Dunlosky 2013 | Dunlosky J, Rawson KA, Marsh EJ, Nathan MJ, Willingham DT. Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest* 14(1): 4–58. https://doi.org/10.1177/1529100612453266 | Abstract, Europe PMC (PMID 26173288) |
| Cepeda 2006 | Cepeda NJ, Pashler H, Vul E, Wixted JT, Rohrer D. Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin* 132(3): 354–380. https://doi.org/10.1037/0033-2909.132.3.354 | Abstract, Europe PMC (PMID 16719566) |
| StatPearls, sleep stages | Patel AK, Reddy V, Shumway KR, Araujo JF. Physiology, Sleep Stages. *StatPearls* (StatPearls Publishing, on the NCBI Bookshelf), updated 2024. https://pubmed.ncbi.nlm.nih.gov/30252388/ | Abstract, Europe PMC (PMID 30252388). A reference text for students, reviewed by its publisher, not a study |
| Neubauer 1995 | Neubauer AC, Freudenthaler HH. Ultradian rhythms in cognitive performance: no evidence for a 1.5-h rhythm. *Biological Psychology* 40(3): 281–298. https://doi.org/10.1016/0301-0511(95)05121-p | Abstract, Europe PMC (PMID 7669837) |

---

## /learn/how-long-should-a-study-session-be

Checked 2026-12-30.

| Claim on the page | Source | Status |
|---|---|---|
| A 2023 study of 87 university students in the Netherlands; each studied for a day under one of three plans: a 6-minute break after every 24 minutes (25 students), a 3-minute break after every 12 (27 students), or breaks at moments of their own choosing (35 students) | Biwer 2023, abstract ("Eighty-seven bachelor's and master's students from a Dutch University"; "real-life study sessions for 1 day"; n = 35, 25, 27) | ✅ |
| The students who chose for themselves studied in longer stretches and took longer breaks, and reported more tiredness and distraction and less concentration and motivation than both timed groups | Biwer 2023, abstract ("longer study sessions and breaks when self-regulating… higher levels of fatigue and distractedness, and lower levels of concentration and motivation compared to those in the systematic conditions") | ✅ Later papers summarize this result both ways round; the abstract itself is unambiguous, and the page follows it |
| All three groups got through about the same amount of work, and the timed groups appeared to do it in less time | Biwer 2023, abstract ("no difference between groups in invested mental effort or task completion"; "appeared to have efficiency benefits (i.e., similar task completion in shorter time)") | ✅ "appeared" is the authors' own hedge and is kept |
| The study did not show that 24 minutes beats 12, or that either beats 40 | Biwer 2023, abstract: the comparison reported is self-regulated against the two systematic conditions | ✅ A statement of what the study did not test |
| The figure "Three plans": the first two rows are to scale; the third is an example | Biwer 2023 gives no lengths for the self-chosen sessions in its abstract | ⚠️ The third row is marked "an example" on the figure and in its caption, so it claims no data |
| People get worse at a monotonous task the longer they keep at it (the vigilance decrement), and the usual explanation was that attention runs down like fuel | Ariga & Lleras 2011, abstract ("the pervasive view that vigilance decrements are due to a depletion of attentional resources") | ✅ |
| A 2011 experiment at the University of Illinois: 84 people, a repetitive computer task of 50 minutes; most got steadily worse; one group, interrupted twice briefly, did not drop at all | Illinois 2011 ("The 84 study subjects were divided into four groups"; "the 50-minute task"; "most participants' performance declined significantly"; "two brief breaks"; "those in the switch group saw no drop in their performance over time") | ✅ The numbers are from the university's release, not the abstract |
| The researchers' reading: attention had not run out; the goal had gone stale, and setting it down and picking it up again kept it fresh | Ariga & Lleras 2011, abstract ("goal habituation"; "momentarily deactivating this goal (via a switch in tasks) would prevent the activation level of the vigilance goal from ever habituating") | ✅ Given as the researchers' account, and the page adds that it is one laboratory and one kind of task |
| The claim that attention lasts only 10 to 15 minutes rests on thin evidence: much discussion, few studies that measured attention, the most-cited source hardly discusses attention, many studies had weak methods; the available data do not support a 10-to-15-minute limit | Bradbury 2016, abstract ("many discussions referring to prior studies but scant few primary investigations"; "the most often cited source… barely discusses student attention at all"; "many suffer from methodological flaws"; "the available primary data do not support the concept of a 10- to 15-min attention limit") | ✅ |
| The largest differences in how well students attended came from the teacher, not the format | Bradbury 2016, abstract ("the greatest variability in student attention arises from differences between teachers and not from the teaching format itself") | ✅ |
| A 2022 analysis pooled 22 groups of people, 2,335 in all, on breaks of ten minutes or less | Albulescu 2022, abstract ("22 independent study samples (N = 2335)"); definition of a micro-break ("no longer than 10 minutes") from the paper's text | ✅ |
| Short breaks left people with more energy and less fatigue; the effects were small and statistically reliable | Albulescu 2022, abstract ("statistically significant but small effects of micro-breaks in boosting vigor (d = .36)… reducing fatigue (d = .35)") | ✅ |
| The effect on performance was too small to be sure of, showed up only for less demanding tasks, and grew with longer breaks; recovery from hard mental work may need more than ten minutes | Albulescu 2022, abstract ("a non-significant effect on increasing overall performance (d = .16, p = .116)"; "significant effects only for tasks with less cognitive demands"; "the longer the break, the greater the boost"; "recovering from highly depleting tasks may need more than 10-minute breaks") | ✅ |
| Standardized tests taken by every child in Danish public schools over four school years; the hour of a test depended on the timetable and on when computers were free | Sievertsen 2016, abstract ("all children attending Danish public schools between school years 2009/10 and 2012/13"; "Test time is determined by the weekly class schedule and computer availability") | ✅ 2009/10 to 2012/13 is four school years |
| For every hour later in the day scores were a little lower; after a break of 20 to 30 minutes they were higher by nearly twice that | Sievertsen 2016, abstract (−0.9% of a standard deviation an hour; +1.7% after a 20- to 30-minute break) | ✅ 1.7 ÷ 0.9 = 1.9, written as "nearly twice". The figure gives both numbers, in hundredths of a standard deviation |
| A large review of ten study techniques rated two as the most useful, for learners of different ages and abilities and across many kinds of test: testing yourself and distributed practice. Rereading and highlighting, which most students say they rely on, were rated low | Dunlosky 2013, abstract ("Practice testing and distributed practice received high utility assessments because they benefit learners of different ages and abilities and have been shown to boost students' performance across many criterion tasks"; "Most students report rereading and highlighting, yet these techniques do not consistently boost students' performance") | ✅ |
| An analysis of 317 experiments: the longer the wait before the test, the longer the best gap between sessions | Cepeda 2006, abstract ("839 assessments of distributed practice in 317 experiments located in 184 articles"; "the ISI producing maximal retention increased as retention interval increased") | ✅ |
| Four sessions of 25 minutes on four days take as long as one of 100 minutes; for material you need to keep, the evidence favors the four | Arithmetic; and Dunlosky 2013 on distributed practice | ✅ The figure that draws it says on its face that it is an example, not a measurement |
| "We could not find an experiment that put sessions of 20, 40, 60 and 90 minutes side by side" | Our own search on 2026-12-30, and the reviews above, which report none | ⚠️ A statement about what we found, worded as that ("we could not find"), not as a fact about the literature |
| The advice at the end (about 25 minutes then five; decide the stop in advance; lengthen when the work asks; one longer break; split across days) | Each point carries the citation it rests on; the page says the numbers are a first guess and that nothing shows a longer block is better or worse in itself | ✅ No result is promised |

The page says that some people find it hard to stay with a task for reasons no timer touches, and that a
doctor or another qualified professional is the right person to ask. It names no condition.

H2 phrasing checked on 2026-12-30 against web searches for: "how long should a study session be before
taking a break", "is it better to study in short bursts or long sessions", "how long should a study break
be", "why 25 minutes".

## /timer/25

Checked 2026-12-30.

| Claim on the page | Source | Status |
|---|---|---|
| Nobody has found that 25 minutes works better than 20 or 30 | Our own search on 2026-12-30; Biwer 2023 compared timed breaks with untimed ones, not one length with another | ⚠️ Worded as an absence ("not that anyone has shown") |
| A 2023 study: 87 university students each spent a day studying on one of three plans; on 24 minutes of study and a 6-minute break, students reported less tiredness and less distraction than those who chose their own moments to stop, and got through about as much work; 12 minutes and then 3 did as well | Biwer 2023, abstract (as above) | ✅ |
| Breaks of ten minutes or less leave people a little less tired and a little more energetic; they do not reliably make the next stretch of work go better; hard mental work may need a longer rest | Albulescu 2022, abstract (as above) | ✅ |

The page does not name the technique that made 25 minutes a custom: the name is a registered trademark,
and the owner has yet to say which one guide may explain it by name (CLAUDE.md, "Voice and scope"). The
name appears on the page only in the title of the paper it cites.

## /timer/10

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| Ten minutes is the shortest session the app allows, and the shortest length offered at a tap | The app, through the sync (`session.minMinutes`, `session.quickLengths`) | ✅ `check-content` fails if the app's shortest session stops being ten minutes |
| A large review of ten study techniques rated two as the most useful; one was spreading the study of the same material over several sessions | Dunlosky 2013, abstract (as above) | ✅ |
| In a 2023 study, students on 12-minute blocks with 3-minute breaks got through about as much as students on blocks twice as long, and both groups reported less tiredness than students who stopped when they chose | Biwer 2023, abstract ("no difference between groups in… task completion"; "higher levels of fatigue… when self-regulating… compared to those in the systematic conditions") | ✅ |

## /timer/15

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| A 2023 study of 87 university students: one group studied for 12 minutes and stopped for 3, over and over (a round of 15 minutes); they reported less tiredness and less distraction than students who chose their own moments to stop, and got through about as much work; a group on rounds twice as long did as well | Biwer 2023, abstract (as above) | ✅ "A round of 15 minutes" is arithmetic: 12 + 3 |
| "Short rounds did no harm that the study could see" | Biwer 2023: no difference in task completion between the groups | ✅ Worded as what one study saw, not as a rule |
| Breaks of ten minutes or less leave people a little less tired and a little more energetic, and do not reliably make the next stretch of work go better | Albulescu 2022, abstract (as above) | ✅ |

## /timer/45

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| The claim that attention gives out after 10 to 15 minutes does not hold up: a 2016 paper found very few studies that measured attention directly and concluded the data do not support such a limit | Bradbury 2016, abstract (as above) | ✅ |
| In a 2011 experiment, people doing a dull, repetitive task for 50 minutes got steadily worse; a group interrupted twice, briefly, did not drop at all | Illinois 2011 (as above) | ✅ |
| "About the length of a lesson" | A comparison, not a measurement; no figure is given for how long lessons are | ⚠️ Left as a loose comparison on purpose |
| Breaks of ten minutes or less help people feel better more reliably than they help the next stretch of work; harder work seems to need a longer rest | Albulescu 2022, abstract ("recovering from highly depleting tasks may need more than 10-minute breaks") | ✅ |

## /timer/60

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| Standardized tests of every child in Danish public schools over four school years; the time of a test was set by the timetable; each hour later in the day, scores slightly lower; after a break of 20 to 30 minutes, higher by nearly twice as much | Sievertsen 2016, abstract (as above) | ✅ |
| Breaks of ten minutes or less make people feel better without reliably making the next stretch of work go better, and longer breaks help more | Albulescu 2022, abstract ("the longer the break, the greater the boost was") | ✅ |
| "After an hour, twenty minutes away from the desk is a fair trade" | Our suggestion, resting on the two rows above | ⚠️ Advice, worded as that; no result is promised |

## /timer/90

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| A night's sleep runs in cycles that average about 90 minutes each | StatPearls, sleep stages, abstract ("cycles through all stages approximately 4 to 6 times each night, averaging 90 minutes for each cycle") | ✅ |
| In one test, 60 people did a short thinking task every 10 minutes for 9 hours; neither their performance nor their ratings of alertness showed a 90-minute rhythm; the researchers concluded that some earlier reports of one may have come from lenient statistics | Neubauer 1995, abstract ("Sixty subjects were tested every 10 min for 9 h"; "no significant 90-min periodicity for any of the variables"; "several positive reports for the BRAC might be due to lack of conservatism in statistical methods") | ✅ |
| "The suggestion that the waking mind keeps the same beat is much less secure" | Neubauer 1995, which also says the idea "has received some empirical support" in earlier studies | ✅ Worded as less secure, not as disproved |

## /timer/120

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| Two hours is the longest session the app allows | The app, through the sync (`session.maxMinutes`) | ✅ `check-content` fails if the app's longest session stops being two hours |
| In a 2011 experiment, people doing a repetitive task got steadily worse over 50 minutes unless briefly interrupted along the way | Illinois 2011 (as above) | ✅ |
| A large review rated spreading study over several sessions as one of the two most useful things a learner can do; four half-hours on four days are likely to hold better than one long evening | Dunlosky 2013, abstract (as above) | ✅ "Likely", because the review is about distributed practice in general, not about these exact lengths |
| In a study of school tests, a break of 20 to 30 minutes did more good than an hour of the day did harm | Sievertsen 2016, abstract (+1.7 against −0.9, in hundredths of a standard deviation) | ✅ |

## Pages with nothing to log

`/`, `/focus-timer`, `/learn`, `/support`, `/privacy`, `/terms` and `/404` make no claim about how minds
work. What they say about the app comes from the sync; what `/privacy` says comes from the app's
`store/privacy.md` as it stood at the commit in `src/data/app/meta.json`.
