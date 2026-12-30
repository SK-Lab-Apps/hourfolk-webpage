# Hourfolk website: content review

The fact log for this site. Every claim about how minds work, and every other fact that is not about the
app itself, is listed here by page, with the source it was checked against and the day it was checked.

**What is not in this file:** facts about the app (session lengths, what a session pays, counts of what
is in it). Those are not typed anywhere on the site. They come from the app's own code through
`bun run sync`, and `src/data/app/meta.json` says which commit of the app they were taken from.

**Status:** ✅ checked against the source itself · ⚠️ flagged, with what was done about it.

**How sources were read.** The publishers' own pages and PubMed turn automated readers away, so the
abstracts were read through the services made for programs to read them: Europe PMC's public API for
anything indexed in PubMed; for papers that are not, the abstract the publisher deposited, as OpenAlex,
Semantic Scholar or IDEAS/RePEc serve it; and the publisher's own XML where the paper is open access.
Where a detail is not in the abstract, the row says where it came from. Nothing here rests on a blog, a
news site's summary or an encyclopedia.

**Left out on purpose.** Ariely and Wertenbroch, "Procrastination, deadlines, and performance:
self-control by precommitment" (*Psychological Science*, 2002), is often cited on deadlines. Its PubMed
record carried the type "Retracted Publication" when it was read on 2026-12-31, so nothing on the site
rests on it. Wohl, Pychyl and Bennett (2010), on forgiving oneself for procrastinating, is not used
either: its abstract could not be read from any of the services above, and the site does not describe
a paper it has not read.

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
| Cirillo, official site | Francesco Cirillo, "What is The Pomodoro® Technique", the official site of the technique. https://www.pomodorotechnique.com/what-is-the-pomodoro-technique.php | The page itself, read 2026-12-31 |
| Smits 2025 | Smits EJC, Wenzel N, de Bruin A. Investigating the Effectiveness of Self-Regulated, Pomodoro, and Flowtime Break-Taking Techniques Among Students. *Behavioral Sciences* 15(7): 861. https://doi.org/10.3390/bs15070861 | Abstract, Europe PMC (PMID 40723645) |
| Ward 2017 | Ward AF, Duke K, Gneezy A, Bos MW. Brain Drain: The Mere Presence of One's Own Smartphone Reduces Available Cognitive Capacity. *Journal of the Association for Consumer Research* 2(2): 140–154. https://doi.org/10.1086/691462 | Abstract, OpenAlex |
| UT Austin 2017 | The University of Texas at Austin, UT News, "The Mere Presence of Your Smartphone Reduces Brain Power, Study Shows" (26 June 2017), the university's own release about Ward 2017. https://news.utexas.edu/2017/06/26/the-mere-presence-of-your-smartphone-reduces-brain-power/ | The page itself, read 2026-12-31 |
| Ruiz Pardo 2022 | Ruiz Pardo AC, Minda JP. Reexamining the "brain drain" effect: A replication of Ward et al. (2017). *Acta Psychologica* 230: 103717. https://doi.org/10.1016/j.actpsy.2022.103717 | Abstract, Europe PMC (PMID 36007374) |
| Parry 2023 | Parry DA. Does the Mere Presence of a Smartphone Impact Cognitive Performance? A Meta-Analysis of the "Brain Drain Effect". *Media Psychology* 27(5): 737–762. https://doi.org/10.1080/15213269.2023.2286647 | Abstract, OpenAlex |
| Böttger 2023 | Böttger T, Poschik M, Zierer K. Does the Brain Drain Effect Really Exist? A Meta-Analysis. *Behavioral Sciences* 13(9): 751. https://doi.org/10.3390/bs13090751 | Abstract, Europe PMC (PMID 37754029) |
| Stothart 2015 | Stothart C, Mitchum A, Yehnert C. The attentional cost of receiving a cell phone notification. *Journal of Experimental Psychology: Human Perception and Performance* 41(4): 893–897. https://doi.org/10.1037/xhp0000100 | Abstract, Europe PMC (PMID 26121498) |
| Milyavskaya 2017 | Milyavskaya M, Inzlicht M. What's So Great About Self-Control? Examining the Importance of Effortful Self-Control and Temptation in Predicting Real-Life Depletion and Goal Attainment. *Social Psychological and Personality Science* 8(6): 603–611. https://doi.org/10.1177/1948550616679237 | Abstract, OpenAlex |
| Duckworth 2016 | Duckworth AL, Gendler TS, Gross JJ. Situational Strategies for Self-Control. *Perspectives on Psychological Science* 11(1): 35–55. https://doi.org/10.1177/1745691615623247 | Abstract, Europe PMC (PMID 26817725) |
| Skowronek 2023 | Skowronek J, Seifert A, Lindberg S. The mere presence of a smartphone reduces basal attentional performance. *Scientific Reports* 13: 9363. https://doi.org/10.1038/s41598-023-36256-4 | Abstract, Europe PMC (PMID 37291199) |
| Tanil 2020 | Tanil CT, Yong MH. Mobile phones: The effect of its presence on learning and memory. *PLOS ONE* 15(8): e0219233. https://doi.org/10.1371/journal.pone.0219233 | Abstract, Europe PMC (PMID 32790667) |
| Newport, book page | Cal Newport, "Deep Work: Rules for Focused Success in a Distracted World", the author's own page for the book (published January 2016). https://calnewport.com/deep-work-rules-for-focused-success-in-a-distracted-world/ | The page itself, read 2026-12-31 |
| Leroy 2009 | Leroy S. Why is it so hard to do my work? The challenge of attention residue when switching between work tasks. *Organizational Behavior and Human Decision Processes* 109(2): 168–181. https://doi.org/10.1016/j.obhdp.2009.04.002 | Abstract, as IDEAS/RePEc reproduces it (ideas.repec.org/a/eee/jobhdp/v109y2009i2p168-181.html) |
| González 2004 | González VM, Mark G. "Constant, constant, multi-tasking craziness": managing multiple working spheres. *Proceedings of CHI 2004*: 113–120. https://doi.org/10.1145/985692.985707 | Abstract, OpenAlex |
| Mark 2005 | Mark G, González VM, Harris J. No task left behind? Examining the nature of fragmented work. *Proceedings of CHI 2005*: 321–330. https://doi.org/10.1145/1054972.1055017 | Abstract, OpenAlex |
| Mark 2008 | Mark G, Gudith D, Klocke U. The cost of interrupted work: more speed and stress. *Proceedings of CHI 2008*: 107–110. https://doi.org/10.1145/1357054.1357072 | Abstract, OpenAlex |
| Mark 2012 | Mark G, Voida S, Cardello A. "A pace not dictated by electrons": an empirical study of work without email. *Proceedings of CHI 2012*: 555–564. https://doi.org/10.1145/2207676.2207754 | Abstract, OpenAlex |
| Ericsson 1993 | Ericsson KA, Krampe RT, Tesch-Römer C. The role of deliberate practice in the acquisition of expert performance. *Psychological Review* 100(3): 363–406. https://doi.org/10.1037/0033-295X.100.3.363 | Abstract, OpenAlex. The full paper was not read |
| Macnamara 2014 | Macnamara BN, Hambrick DZ, Oswald FL. Deliberate practice and performance in music, games, sports, education, and professions: a meta-analysis. *Psychological Science* 25(8): 1608–1618. https://doi.org/10.1177/0956797614535810 | Abstract, Europe PMC (PMID 24986855) |
| Steel 2007 | Steel P. The nature of procrastination: a meta-analytic and theoretical review of quintessential self-regulatory failure. *Psychological Bulletin* 133(1): 65–94. https://doi.org/10.1037/0033-2909.133.1.65 | Abstract, Europe PMC (PMID 17201571) |
| Sirois 2013 | Sirois F, Pychyl T. Procrastination and the Priority of Short-Term Mood Regulation: Consequences for Future Self. *Social and Personality Psychology Compass* 7(2): 115–127. https://doi.org/10.1111/spc3.12011 | Abstract, OpenAlex. A review that argues a position, and the page says "one influential account" |
| Gollwitzer 1997 | Gollwitzer PM, Brandstätter V. Implementation intentions and effective goal pursuit. *Journal of Personality and Social Psychology* 73(1): 186–199. https://doi.org/10.1037/0022-3514.73.1.186 | Abstract, OpenAlex |
| Gollwitzer 2006 | Gollwitzer PM, Sheeran P. Implementation Intentions and Goal Achievement: A Meta-analysis of Effects and Processes. *Advances in Experimental Social Psychology* 38: 69–119. https://doi.org/10.1016/S0065-2601(06)38002-1 | Abstract, Semantic Scholar |
| Kämpfe 2011 | Kämpfe J, Sedlmeier P, Renkewitz F. The impact of background music on adult listeners: A meta-analysis. *Psychology of Music* 39(4): 424–448. https://doi.org/10.1177/0305735610376261 | Abstract, OpenAlex |
| Vasilev 2018 | Vasilev MR, Kirkby JA, Angele B. Auditory Distraction During Reading: A Bayesian Meta-Analysis of a Continuing Controversy. *Perspectives on Psychological Science* 13(5): 567–597. https://doi.org/10.1177/1745691617747398 | Abstract, Europe PMC (PMID 29958067) |
| Salamé 1989 | Salamé P, Baddeley A. Effects of Background Music on Phonological Short-Term Memory. *The Quarterly Journal of Experimental Psychology Section A* 41(1): 107–122. https://doi.org/10.1080/14640748908402355 | Abstract, OpenAlex |
| Perham 2011 | Perham N, Vizard J. Can preference for background music mediate the irrelevant sound effect? *Applied Cognitive Psychology* 25(4): 625–631. https://doi.org/10.1002/acp.1731 | Abstract, OpenAlex |
| Gonzalez 2019 | Gonzalez MF, Aiello JR. More than meets the ear: Investigating how music affects cognitive task performance. *Journal of Experimental Psychology: Applied* 25(3): 431–444. https://doi.org/10.1037/xap0000202 | Abstract, Europe PMC (PMID 30688499) |
| Mehta 2012 | Mehta R, Zhu R, Cheema A. Is Noise Always Bad? Exploring the Effects of Ambient Noise on Creative Cognition. *Journal of Consumer Research* 39(4): 784–799. https://doi.org/10.1086/665048 | Abstract, OpenAlex |
| Van Hedger 2019 | Van Hedger SC, Nusbaum HC, Clohisy L, Jaeggi SM, Buschkuehl M, Berman MG. Of cricket chirps and car horns: The effect of nature sounds on cognitive performance. *Psychonomic Bulletin & Review* 26(2): 522–530. https://doi.org/10.3758/s13423-018-1539-1 | Abstract, Europe PMC (PMID 30367351) |
| Helton 2015 | Helton WS, Russell PN. Rest is best: the role of rest and task interruptions on vigilance. *Cognition* 134: 165–173. https://doi.org/10.1016/j.cognition.2014.10.001 | Abstract, Europe PMC (PMID 25460389) |
| Kang 2019 | Kang S, Kurtzberg TR. Reach for your cell phone at your own risk: The cognitive costs of media choice for breaks. *Journal of Behavioral Addictions* 8(3): 395–403. https://doi.org/10.1556/2006.8.2019.21 | Abstract, Europe PMC (PMID 31418586) |
| Blasche 2018 | Blasche G, Szabo B, Wagner-Menghin M, Ekmekcioglu C, Gollner E. Comparison of rest-break interventions during a mentally demanding task. *Stress and Health* 34(5): 629–638. https://doi.org/10.1002/smi.2830 | Abstract, Europe PMC (PMID 30113771) |
| Berman 2008 | Berman MG, Jonides J, Kaplan S. The cognitive benefits of interacting with nature. *Psychological Science* 19(12): 1207–1212. https://doi.org/10.1111/j.1467-9280.2008.02225.x | Abstract, Europe PMC (PMID 19121124) |
| Ohly 2016 | Ohly H, White MP, Wheeler BW, Bethel A, Ukoumunne OC, Nikolaou V, Garside R. Attention Restoration Theory: A systematic review of the attention restoration potential of exposure to natural environments. *Journal of Toxicology and Environmental Health, Part B* 19(7): 305–343. https://doi.org/10.1080/10937404.2016.1196155 | Abstract, Europe PMC (PMID 27668460) |
| Kim 2017 | Kim S, Park Y, Niu Q. Micro-break activities at work to recover from daily work demands. *Journal of Organizational Behavior* 38(1): 28–44. https://doi.org/10.1002/job.2109 | Abstract, OpenAlex |
| Abuhamdeh 2020 | Abuhamdeh S. Investigating the "Flow" Experience: Key Conceptual and Operational Issues. *Frontiers in Psychology* 11: 158. https://doi.org/10.3389/fpsyg.2020.00158 | Abstract, Europe PMC (PMID 32116954), and the paper's own text at frontiersin.org (open access) |
| Fong 2015 | Fong CJ, Zaleski DJ, Leach JK. The challenge–skill balance and antecedents of flow: A meta-analytic investigation. *The Journal of Positive Psychology* 10(5): 425–446. https://doi.org/10.1080/17439760.2014.967799 | Abstract, OpenAlex |
| Csikszentmihalyi 1989 | Csikszentmihalyi M, LeFevre J. Optimal experience in work and leisure. *Journal of Personality and Social Psychology* 56(5): 815–822. https://doi.org/10.1037/0022-3514.56.5.815 | Abstract, Europe PMC (PMID 2724069) |
| Harris 2021 | Harris D, Allen K, Vine SJ, Wilson M. A systematic review and meta-analysis of the relationship between flow states and performance. *International Review of Sport and Exercise Psychology* 16(1): 693–721. https://doi.org/10.1080/1750984X.2021.1929402 | Abstract, OpenAlex |
| Silverman 2023 | Silverman J, Barasch A. On or Off Track: How (Broken) Streaks Affect Consumer Decisions. *Journal of Consumer Research* 49(6): 1095–1117. https://doi.org/10.1093/jcr/ucac029 | Abstract, OpenAlex |
| Lally 2010 | Lally P, van Jaarsveld CHM, Potts HWW, Wardle J. How are habits formed: Modelling habit formation in the real world. *European Journal of Social Psychology* 40(6): 998–1009. https://doi.org/10.1002/ejsp.674 | Abstract, OpenAlex |
| Singh 2024 | Singh B, Murphy A, Maher C, Smith AE. Time to Form a Habit: A Systematic Review and Meta-Analysis of Health Behaviour Habit Formation and Its Determinants. *Healthcare* 12(23): 2488. https://doi.org/10.3390/healthcare12232488 | Abstract, Europe PMC (PMID 39685110) |
| Buyalskaya 2023 | Buyalskaya A, Ho H, Milkman KL, Li X, Duckworth AL, Camerer C. What can machine learning teach us about habit formation? Evidence from exercise and hygiene. *PNAS* 120(17): e2216115120. https://doi.org/10.1073/pnas.2216115120 | Abstract, Europe PMC (PMID 37068252), and the published correction (PMID 37590420; PNAS 120(34): e2312763120), read through NCBI's BioC service |
| Sharif 2017 | Sharif MA, Shu SB. The Benefits of Emergency Reserves: Greater Preference and Persistence for Goals that Have Slack with a Cost. *Journal of Marketing Research* 54(3): 495–509. https://doi.org/10.1509/jmr.15.0231 | Abstract, OpenAlex |
| Wood 2016 | Wood W, Rünger D. Psychology of Habit. *Annual Review of Psychology* 67: 289–314. https://doi.org/10.1146/annurev-psych-122414-033417 | Abstract, Europe PMC (PMID 26361052) |
| Monsell 2003 | Monsell S. Task switching. *Trends in Cognitive Sciences* 7(3): 134–140. https://doi.org/10.1016/S1364-6613(03)00028-7 | Abstract, Europe PMC (PMID 12639695) |
| Rubinstein 2001 | Rubinstein JS, Meyer DE, Evans JE. Executive control of cognitive processes in task switching. *Journal of Experimental Psychology: Human Perception and Performance* 27(4): 763–797. https://doi.org/10.1037/0096-1523.27.4.763 | Abstract, Europe PMC (PMID 11518143) |
| Altmann 2014 | Altmann EM, Trafton JG, Hambrick DZ. Momentary interruptions can derail the train of thought. *Journal of Experimental Psychology: General* 143(1): 215–226. https://doi.org/10.1037/a0030986 | Abstract, Europe PMC (PMID 23294345) |
| Watson 2010 | Watson JM, Strayer DL. Supertaskers: Profiles in extraordinary multitasking ability. *Psychonomic Bulletin & Review* 17(4): 479–485. https://doi.org/10.3758/PBR.17.4.479 | Abstract, Europe PMC (PMID 20702865) |
| Sanbonmatsu 2013 | Sanbonmatsu DM, Strayer DL, Medeiros-Ward N, Watson JM. Who multi-tasks and why? Multi-tasking ability, perceived multi-tasking ability, impulsivity, and sensation seeking. *PLOS ONE* 8(1): e54402. https://doi.org/10.1371/journal.pone.0054402 | Abstract, Europe PMC (PMID 23372720) |
| Ophir 2009 | Ophir E, Nass C, Wagner AD. Cognitive control in media multitaskers. *PNAS* 106(37): 15583–15587. https://doi.org/10.1073/pnas.0903620106 | Abstract, Europe PMC (PMID 19706386) |
| Wiradhany 2017 | Wiradhany W, Nieuwenstein MR. Cognitive control in media multitaskers: Two replication studies and a meta-analysis. *Attention, Perception, & Psychophysics* 79(8): 2620–2641. https://doi.org/10.3758/s13414-017-1408-4 | Abstract, Europe PMC (PMID 28840547). A correction (PMID 29238911) concerns the number of people in one group of the first study, and changes nothing the page says |
| Lavie 1979 | Lavie P. Ultradian rhythms in alertness - a pupillometric study. *Biological Psychology* 9(1): 49–62. https://doi.org/10.1016/0301-0511(79)90022-X | Abstract, Europe PMC (PMID 534670) |
| Okawa 1984 | Okawa M, Matousek M, Petersén I. Spontaneous vigilance fluctuations in the daytime. *Psychophysiology* 21(2): 207–211. https://doi.org/10.1111/j.1469-8986.1984.tb00206.x | Abstract, OpenAlex (PMID 6539480) |
| Hayashi 1994 | Hayashi M, Sato K, Hori T. Ultradian rhythms in task performance, self-evaluation, and EEG activity. *Perceptual and Motor Skills* 79(2): 791–800. https://doi.org/10.2466/pms.1994.79.2.791 | Abstract, Europe PMC (PMID 7870505) |
| Rodrigues 2022 | Rodrigues L, Pereira FD, Toda AM, Palomino PT, Pessoa MSP, Carvalho LSG, Fernandes D, Oliveira E, Cristea AI, Isotani S. Gamification suffers from the novelty effect but benefits from the familiarization effect: Findings from a longitudinal study. *International Journal of Educational Technology in Higher Education* 19: 13. https://doi.org/10.1186/s41239-021-00314-6 | Abstract, OpenAlex |
| Hamari 2014 | Hamari J, Koivisto J, Sarsa H. Does Gamification Work? A Literature Review of Empirical Studies on Gamification. *Proceedings of the 47th Hawaii International Conference on System Sciences*: 3025–3034. https://doi.org/10.1109/HICSS.2014.377 | Abstract, OpenAlex |
| Sailer 2020 | Sailer M, Homner L. The Gamification of Learning: a Meta-analysis. *Educational Psychology Review* 32(1): 77–112. https://doi.org/10.1007/s10648-019-09498-w | Abstract, OpenAlex |
| Deci 1999 | Deci EL, Koestner R, Ryan RM. A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin* 125(6): 627–668. https://doi.org/10.1037/0033-2909.125.6.627 | Abstract, Europe PMC (PMID 10589297) |
| Cerasoli 2014 | Cerasoli CP, Nicklin JM, Ford MT. Intrinsic motivation and extrinsic incentives jointly predict performance: a 40-year meta-analysis. *Psychological Bulletin* 140(4): 980–1008. https://doi.org/10.1037/a0035661 | Abstract, Europe PMC (PMID 24491020) |
| Etkin 2016 | Etkin J. The Hidden Cost of Personal Quantification. *Journal of Consumer Research* 42(6): 967–984. https://doi.org/10.1093/jcr/ucv095 | Abstract, OpenAlex |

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

## /learn/the-25-minute-method

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| In the 1980s Francesco Cirillo, then at university, challenged himself to concentrate for two minutes, with a kitchen timer shaped like a tomato; the experiment grew into a method | Cirillo, official site ("began developing the Pomodoro® Technique in the 80's, while preparing for a university examination. He challenged himself to concentrate for just two minutes, using a tomato-shaped kitchen timer… that simple experiment grew into a complete method") | ✅ Other sites give ten minutes; the originator's own site says two, and the page follows it |
| The name is his registered trademark | Cirillo, official site ("Pomodoro® is a registered trademark") | ✅ The one use of the name in our own words on the whole site; `check-content` and `check-dist` hold it to one |
| As most people use it: 25 minutes on one thing, a break of about five, and round again | Smits 2025, abstract ("students took 5 min breaks after every 25 min of studying") | ✅ The originator's site speaks of "25-minute sessions" and does not give the break's length, so the five minutes rest on Smits |
| Cirillo presents it as a way of planning work and looking back on it, in which the timed session is one part | Cirillo, official site ("much more than a sequence of 25-minute sessions. It connects attention and breaks with planning, effort estimation, recording, reflection and teamwork") | ✅ In our words |
| "We could not find a study that put 25-minute sessions beside sessions of 20 or 30 and found a winner" | Our own search on 2026-12-31 | ⚠️ Worded as what we found |
| 2023: 87 students, a day; rounds of 24 and 6, and of 12 and 3; no advantage reported for either size; both timed groups set against students who chose | Biwer 2023, abstract (as above) | ✅ The abstract compares the self-regulated group with "the systematic conditions" together |
| 2023: timed rounds, less tiredness and distraction, more concentration and motivation; about the same work, apparently in less time | Biwer 2023, abstract (as above) | ✅ |
| 2025: 94 students, two hours; a five-minute break after every 25 minutes, or breaks of their own choosing, or stopping when they chose with the break's length set by how long they had worked | Smits 2025, abstract (n = 36, 25, 33; "Flowtime… break duration was determined based on prior study duration") | ✅ |
| 2025: on 25-minute rounds, tiredness rose faster and motivation fell faster than with self-chosen breaks; over the whole session no difference in tiredness, motivation or work done | Smits 2025, abstract ("a faster increase in fatigue… a faster decrease in motivation compared with self-regulated breaks; however, these differences did not result in overall differences… no differences were found in productivity levels, task completion, and flow") | ✅ The abstract says motivation fell faster in the Flowtime group as well; the page speaks only of the 25-minute group, which is true of it |
| The two studies are from the same research group in the Netherlands | Both papers have de Bruin as their last author; Biwer 2023's abstract says "a Dutch University" | ✅ |
| 2011 experiment: 50 minutes of a repetitive task; most got steadily worse; a group interrupted twice, briefly, did not; the researchers' account of a goal gone stale | Illinois 2011; Ariga & Lleras 2011, abstract (as above) | ✅ The figure "Stays level" says on its face that it draws the pattern, not the data |
| "It is an explanation that fits what was found, and not one that either study set out to test" (the timer settles the decision in advance) | Our reading of Biwer 2023 | ⚠️ Said to be an explanation, not a finding |
| 2022: 22 groups pooled; breaks of ten minutes or less left people a little more energetic and less tired, did not reliably improve performance; hard work may need longer; longer breaks did more for performance | Albulescu 2022, abstract (as above) | ✅ |
| Students who stopped when they chose and rested in proportion got as much done as those on fixed rounds | Smits 2025, abstract (no differences in productivity or task completion) | ✅ |
| Cirillo's advice: be gentle with yourself; watch your energy and difficulties without blame | Cirillo, official site ("Be Gentle with Yourself: Observe your energy and difficulties without blaming yourself") | ✅ Attributed to him |

H2 phrasing checked on 2026-12-31 against a web search for: "why is the pomodoro technique 25 minutes does it work".

## /learn/how-to-study-with-your-phone-in-the-room

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| 2017: experiments with nearly 800 smartphone users; phones placed at random on the desk face down, in a pocket or bag, or in another room | UT Austin 2017 ("conducted experiments with nearly 800 smartphone users"; "randomly instructed to place their smartphones either on the desk face down…") | ✅ |
| People with phones in another room did significantly better than those with phones on the desk, and slightly better than those with phones in a pocket or bag | UT Austin 2017 ("significantly outperformed those with their phones on the desk"; "also slightly outperformed those… in a pocket or bag") | ✅ The figure shows the order only, and says so |
| The authors' explanation: a phone within reach takes up some of a limited supply of attention; the cost was largest for those most dependent on their phones | Ward 2017, abstract ("may occupy limited-capacity cognitive resources, thereby leaving fewer resources available for other tasks"; "highest for those highest in smartphone dependence") | ✅ |
| The idea being tested: a phone's presence would cost working memory and reasoning on new problems | Parry 2023, abstract (the hypothesis "posits that smartphone presence will impair working memory capacity and fluid intelligence") | ✅ "Reasoning needed for new problems" is our plain wording of fluid intelligence |
| 2022: a repeat of the second experiment, planned in public beforehand, same tasks and places; no difference between the places | Ruiz Pardo 2022, abstract ("pre-registered direct replication"; "the 'brain drain' effect did not replicate: there was no difference between smartphone location conditions") | ✅ |
| One pooling: 56 studies, 7,093 people, six pooled analyses; only working memory showed an effect, smaller than claimed; studies varied in method and were mostly too small | Parry 2023, abstract ("six meta-analyses (k = 56, n = 7093)"; "only a single statistically significant pooled effect"; "smaller than theorized"; "substantial methodological heterogeneity and generally poor statistical power") | ✅ |
| The other pooling: 22 studies; a negative effect overall; it counted phone use with mere presence; results differed by kind of thinking | Böttger 2023, abstract ("a significant overall negative effect of smartphone use and presence"; "22 studies"; "not all cognitive domains are equally affected") | ✅ |
| 2023: adults aged 20 to 34 did worse on a concentration test with a phone present | Skowronek 2023, abstract | ✅ |
| 119 undergraduates remembered less with their phones with them; the more a student reported thinking about the phone, the less they recalled | Tanil 2020, abstract ("those without smartphones had higher recall accuracy"; "significant negative relationship between phone conscious thought… and memory recall") | ✅ |
| "As things stood in December 2026": a silent phone in view may take a small toll on some kinds of thinking, or none; the first study's effect has not been matched | Our summary of the five rows above | ⚠️ Dated on the page, because it may change |
| 2015: notifications alone disrupted an attention-demanding task though nobody picked the phone up, by about as much as using a phone for a call or a text | Stothart 2015, abstract | ✅ |
| The explanation: a notification prompts thoughts unrelated to the task | Stothart 2015, abstract ("can prompt task-irrelevant thoughts, or mind wandering") | ✅ |
| People followed through a semester: how often they met temptations predicted reaching their goals; how hard they resisted did not | Milyavskaya 2017, abstract | ✅ |
| Changing the situation early tends to work better than fighting an impulse once it is strong; the review's example of the student who goes to the library without a phone | Duckworth 2016, abstract | ✅ |
| In the 2017 study it made no difference whether the phone was on or off, or face up or face down | UT Austin 2017 ("it didn't matter whether a person's smartphone was turned on or off, or whether it was lying face up or face down on a desk") | ✅ |
| Hourfolk asks you to leave it open, and is still a phone | The app (leaving it for more than ten seconds ends a session: `session.graceSeconds` in the sync) | ✅ Said plainly, with the browser timer offered instead |

H2 phrasing checked on 2026-12-31 against a web search for: "does having your phone nearby affect studying where to put phone while studying".

## /learn/what-is-deep-work

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| The term is Cal Newport's, the title of a book in 2016; he uses it for concentrating, with no distraction, on a task that takes real mental effort | Newport, book page ("the act of focusing without distraction on a cognitively demanding task"; the page says the book "will be published on January 5th", and was itself published in November 2015) | ✅ In our words, not quoted |
| "Shallow work is the usual name for the rest" | The term as it is commonly used; the page fetched does not define it | ⚠️ Given as a usual name, with no definition attributed to anyone |
| 2009, two experiments: people who moved on from an unfinished task did worse on the next and had not stopped thinking about the first; "attention residue" | Leroy 2009, abstract ("it is difficult for people to transition their attention away from an unfinished task and their subsequent task performance suffers") | ✅ |
| Finishing was not enough; finishing under time pressure helped people let go and do better on the next task | Leroy 2009, abstract ("Being able to finish one task before switching to another is, however, not enough… Time pressure while finishing a prior task is needed to disengage from the first task… and it contributes to higher performance on the next task") | ✅ "A firm end lets the mind put a task down" is given as one reading |
| 2008: interrupted people finished in less time and no worse, working faster, at the price of more stress, frustration, time pressure and effort | Mark 2008, abstract | ✅ |
| 2004: about three minutes on a task before switching; about twelve minutes in one area of work | González 2004, abstract ("average about three minutes on a task"; "about 12 minutes in a working sphere") | ✅ "Area of work" is our word for "working sphere" |
| 24 workers watched; 57 percent of areas of work interrupted; more than two other activities before returning | Mark 2005, abstract | ✅ |
| Thirteen office workers without e-mail for five working days: fewer switches between windows, longer in each, lower stress on a heart-rate measure | Mark 2012, abstract | ✅ |
| "The figure you will see most often is about four hours… usually traced to a 1993 study… The published summary of that study states no daily limit, and we have not been able to check the claim against the full paper" | Ericsson 1993, abstract, which gives no daily figure; the full paper was not read | ⚠️ Passed on as something often said, in those words |
| Deliberate practice: effortful activity designed to improve performance, kept up over years | Ericsson 1993, abstract ("effortful activities (deliberate practice) designed to optimize improvement"; "intense practice extended for a minimum of 10 years") | ✅ |
| 2014 pooling: practice explained 26% of differences in games, 21% in music, 18% in sports, 4% in education, under 1% in professions; important, but not as important as argued | Macnamara 2014, abstract | ✅ The figure gives the same five numbers |
| Nobody has tested whether a fixed number of deep hours a day changes how work turns out over months | Our own search on 2026-12-31 | ⚠️ Worded as an absence |

The figure "A morning, two ways" says on its face that it is an example, not a measurement.

H2 phrasing checked on 2026-12-31 against a web search for: "what is deep work how many hours of deep work per day deep work vs shallow work".

## /learn/why-is-starting-so-hard

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| One influential account: putting a task off is a way of managing how you feel; mood now, cost passed to a later self | Sirois 2013, abstract ("procrastination has a great deal to do with short-term mood repair and emotion regulation"; "the consequences… are typically borne by the future self") | ✅ Given as an account, not as settled |
| A review pooled 691 measured links; strong and consistent: how unpleasant the task seems, how far off its reward or deadline is, confidence, acting on impulse; weak: proneness to worry, rebelliousness, thrill-seeking | Steel 2007, abstract ("691 correlations"; "task aversiveness, task delay, self-efficacy, and impulsiveness"; "neuroticism, rebelliousness, and sensation seeking show only a weak connection") | ✅ The traits are put in plain words, and the figure's caption says so. The abstract also lists conscientiousness and its facets among the strong predictors; the page leaves them out for length |
| The review's author ties them together: we weigh a task by how much we expect from it and how soon | Steel 2007, abstract ("temporal motivation theory, an integrative hybrid of expectancy theory and hyperbolic discounting") | ✅ In plain words |
| Waiting does not improve anything on the list except the nearness of the deadline | Our reasoning from Steel 2007 ("task delay") | ⚠️ Given as what the list shows, not as a separate finding |
| 1997: people who had attached when-and-where plans to difficult goals completed them about three times as often; that study only observed; in a second, half were told to make a plan and the result was much the same | Gollwitzer 1997, abstract ("In correlational Study 1, difficult goal intentions were completed about 3 times more often…"; "In experimental Study 2… half were instructed to form implementation intentions. The beneficial effects… paralleled those of Study 1") | ✅ |
| 94 tests pooled: an effect of medium to large size; the plans helped with getting started | Gollwitzer 2006, abstract ("94 independent tests… medium-to-large magnitude (d = .65)"; "effective in promoting the initiation of goal striving") | ✅ |
| The explanation offered: the plan hands the decision to the situation, and the moment is the cue | Gollwitzer 2006, abstract ("enhanced the accessibility of specified opportunities and automated respective goal-directed responses") | ✅ |
| A very small first step: "reasoning from the findings above more than a finding of its own" | Our reasoning | ⚠️ The page says so in those words |
| The 25-minute method began with its inventor challenging himself to concentrate for two minutes | Cirillo, official site (as above) | ✅ |
| Temptations met predicted reaching goals; effort at resisting did not | Milyavskaya 2017, abstract (as above) | ✅ |
| Changing the situation early tends to work better than fighting the impulse later | Duckworth 2016, abstract (as above) | ✅ |
| Feeling bad about not starting adds one more unpleasant feeling to the task | Our reasoning from Sirois 2013 | ⚠️ Given as a practical reason to go easy on oneself |

The page says that if getting started has been hard across most of a life for a long time, a doctor or
another qualified professional is the right person to ask. It names no condition. The figure of three
times as often is drawn as two bars, one three times the other, with the study named in the caption.

H2 phrasing checked on 2026-12-31 against a web search for: "why is it so hard to start a task even when I want to do it how to start studying when you don't feel like it".

## /learn/does-music-help-you-focus

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| A 2011 pooling of studies of background music found no overall effect, hiding opposite ones: it disturbed reading, did small harm to memory, improved mood and helped in sport | Kämpfe 2011, abstract ("A global analysis shows a null effect… most probably due to averaging out specific effects"; "disturbs the reading process, has some small detrimental effects on memory, but has a positive impact on emotional reactions and improves achievements in sports") | ✅ |
| The tempo of music tends to set the tempo of what is done to it | Kämpfe 2011, abstract ("the tempo of the music influences the tempo of activities") | ✅ |
| 2018: 65 studies of reading pooled; noise, speech and music each did small but reliable harm; understandable speech and music with lyrics did the most | Vasilev 2018, abstract | ✅ |
| 1989: music with singing disrupted memory for digits more than instrumental music; steady noise was no different from silence; the explanation is a store built for speech | Salamé 1989, abstract ("vocal music being more disruptive than instrumental music"; "the noise condition did not differ from silence"; "a phonological short-term store that excludes non-speechlike sounds") | ✅ The figure shows the order only, and says so. Speech and singing are drawn together: the experiments compared each with instrumental music, not with each other |
| The 1989 paper builds on earlier findings that unattended speech disrupts memory for words even in a foreign language | Salamé 1989, abstract (its opening sentence) | ✅ Given as earlier findings, not as that paper's own |
| "Covering it with a steady sound that has no words in it is a reasonable thing to try" | Our reasoning from Salamé 1989 and Vasilev 2018 | ⚠️ The page says it is our reasoning and was not tested |
| People recalled lists worse with liked and with disliked music alike than in quiet | Perham 2011, abstract ("performance to be poorer for both music conditions… compared to quiet"; "preference does not affect serial recall performance") | ✅ One experiment, and the page says so |
| 2019: music generally made hard tasks go worse; easy tasks went better with complex music; the person mattered | Gonzalez 2019, abstract ("(a) music generally impaired complex task performance, (b) complex music facilitated simple task performance, and (c) preference for external stimulation moderated these effects") | ✅ |
| 2012, five experiments: creative tasks did better at 70 decibels than at 50; 85 hurt; the researchers' explanation | Mehta 2012, abstract | ✅ The abstract does not say whether the high level did worse than the low one, so the figure draws those two the same height and says so |
| 2019: people tested on directed attention before and after listening to natural or city sounds; the natural-sound group improved; the city-sound group did not change; "initial evidence" | Van Hedger 2019, abstract | ✅ Said to be about listening before work, not during it |
| "We found no study of rain, in particular, playing while people worked"; "no pooled evidence about any one kind" of music such as lo-fi | Our own search on 2026-12-31 | ⚠️ Worded as what we found |
| Hourfolk offers rain, a fireplace, night sounds and a lo-fi tune, and starts on silence | The app, through the sync (`session.sounds`, `session.defaults.sound`) | ✅ `check-content` fails if either changes. The page makes no claim that any of them improves work |

H2 phrasing checked on 2026-12-31 against a web search for: "does listening to music help you focus while studying or is silence better lyrics vs instrumental".

## /learn/breaks-that-rest-your-attention

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| 2015, two experiments: after an interruption, people who had a complete rest kept watch best, those who carried on worst, those given a different task in between, depending on the task; the researchers' reading about shared resources | Helton 2015, abstract ("Vigilance performance post-interruption was best for rest, worst for continuous, and varied for the other interruption tasks"; "domain specific interference when the primary task and activities during a break make use of the same resources") | ✅ The figure shows the order only |
| "For most desk work, that means getting away from words and screens" | Our application of the row above | ⚠️ Advice |
| 2022: 22 groups pooled; breaks of ten minutes or less: more energy, less tiredness; performance effect too small to be sure of and only after less demanding tasks; longer breaks helped more; hard work may need more than ten minutes | Albulescu 2022, abstract (as above) | ✅ |
| Danish school tests: each hour later, slightly lower; after a 20-to-30-minute break, higher by nearly twice as much | Sievertsen 2016, abstract (as above) | ✅ |
| 2019: 414 people, anagrams, a break in the middle choosing items for a shopping list on a phone, a computer or paper, or no break; phone users then took longer and solved fewer than those who used the other two | Kang 2019, abstract | ✅ The page reports the comparison the abstract reports (phone against the other kinds of break) and says nothing about the no-break group |
| Office workers over ten working days: breaks spent relaxing or chatting softened the effect of a demanding day on end-of-day feelings; breaks filled with more thinking made it worse | Kim 2017, abstract ("relaxation and social activities reduced the effects of work demands on end-of-workday negative affect"; "cognitive activities aggravated") | ✅ |
| "One plain possibility is that a phone is never only one thing" | Our suggestion | ⚠️ The page says neither study explains it |
| 2018: 66 students, four-hour classes; twenty minutes after an ordinary break, more energy than with no break; with exercise, more still and less tired; with relaxation, more energy and least tired | Blasche 2018, abstract | ✅ The page adds that the study measured how people felt, not what they did |
| 2008, two experiments: better on tests of directed attention after a walk in nature, or pictures of nature, than after the city equivalents | Berman 2008, abstract | ✅ |
| 2016 review: 31 studies; 3 of 13 pooled analyses showed a benefit for attention, 10 did not show much of one; small studies, inconsistent measures; uncertain which aspects of attention are affected | Ohly 2016, abstract ("significant positive effects… for three measures"; "The remaining 10 meta-analyses did not show marked beneficial effects") | ✅ 3 + 10 = 13 |
| "Nothing in this research says you must" take a break when the work is going well | A statement of what the studies above did not test | ⚠️ Worded as an absence |

H2 phrasing checked on 2026-12-31 against a web search for: "what is the best thing to do on a study break how long should a break be is scrolling your phone a real break".

## /learn/what-is-flow

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| Csikszentmihalyi introduced flow in 1975; its defining feature is intense attention on the task; a merging of action and awareness and a loss of self-consciousness are commonly reported | Abuhamdeh 2020, text ("Csikszentmihalyi (1975) introduced the concept of 'flow'"; "the defining feature of flow is intense attentional focus on the task at hand"; "commonly mentioned features of flow in Csikszentmihalyi's early interviews") | ✅ |
| The experience is rewarding in itself | Fong 2015, abstract ("an intrinsically motivating state of consciousness") | ✅ |
| Whether a changed sense of time is a reliable part of flow is still listed as an open question | Abuhamdeh 2020, text ("is the distortion of time a consistent component of optimal experience?") | ✅ |
| Flow as its originator meant it is exceptional; everyday absorption is far more common, and one researcher argues the two should not share a name | Abuhamdeh 2020, abstract and text ("more mundane instances of goal-directed engagement are better conceived… as variations in task involvement rather than variations in flow") | ✅ |
| Three proposed conditions: a clear goal, quick feedback, a balance of challenge and skill | Abuhamdeh 2020, text ("clear goals, immediate feedback, and a balance of challenge and skill") | ✅ |
| 2015: 28 studies pooled; the challenge–skill match related to flow to a moderate degree; clear goals and a sense of control held up beside it; weaker in work and education | Fong 2015, abstract | ✅ |
| 1989: 78 working adults asked at random moments through a week; most flow moments came at work, not leisure; people felt more motivated at leisure; nearly every measure of how good a moment felt depended more on flow than on work or leisure, except relaxation and motivation | Csikszentmihalyi 1989, abstract | ✅ "One plain reading" of the mismatch is marked as ours |
| "Deep work is something you arrange… Flow is something that may happen inside it" | Our distinction, from the two definitions (Newport, book page; Abuhamdeh 2020) | ⚠️ A distinction of terms, not a finding |
| 2021: 22 studies of sport and gaming; flow and performance linked to a medium degree (0.31); direction of the link unknown | Harris 2021, abstract ("r = 0.31"; "unable to determine the causal direction") | ✅ The figure gives 0.31 on a line from 0 to 1 |
| "You will read that it takes fifteen or twenty minutes, and we could not trace that figure to a study" | Our own search on 2026-12-31 | ⚠️ Worded as what we found |
| A notification that was not answered disrupted a demanding task; so an interruption is likely to restart the count | Stothart 2015, abstract (as above); the second half is our reasoning | ⚠️ The page says it is reasoning from what flow is |
| Students on fixed 25-minute rounds and on self-chosen breaks reported the same flow | Smits 2025, abstract ("no differences were found in productivity levels, task completion, and flow") | ✅ |
| 42 studies over five years measured flow in 24 different ways; the field does not agree on what flow is | Abuhamdeh 2020, abstract | ✅ The figure's 18 is 42 − 24 |

The figure of challenge against skill says on its face that it is a drawing of the idea, not of data.
The areas beside the band are labeled "too hard for now" and "too easy"; the usual labels name a
feeling that this site does not write about.

H2 phrasing checked on 2026-12-31 against a web search for: "what is a flow state how to get into flow state how long does it take to get into flow".

## /learn/do-streaks-help-habits

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| 2023, seven studies: a log showing an unbroken run made people more likely to do the thing again than a log showing a break, whatever they had really done; keeping the streak becomes a goal of its own | Silverman 2023, abstract ("independent of actual past behavior and depends solely on how that behavior is represented within the log"; "consumers consider maintaining a logged streak to be a meaningful goal in and of itself") | ✅ |
| The drop after a broken run was larger when people blamed themselves and smaller when they could repair the streak | Silverman 2023, abstract ("amplified when consumers attribute a break in the streak to themselves rather than to external factors, and attenuated when consumers can 'repair' a broken streak") | ✅ |
| Habits form when people repeat the same action in the same context while going after something they want | Wood 2016, abstract ("habits form as people pursue goals by repeating the same responses in a given context") | ✅ |
| 2010: 96 volunteers, something daily in the same setting, twelve weeks; for those whose progress fitted a curve, 18 to 254 days to get close to their own ceiling | Lally 2010, abstract ("ranged from 18 to 254 days") | ✅ The often-quoted average of 66 days is not in the abstract, so the page does not attribute it to this study |
| Missing one chance to do the thing did not materially affect how the habit formed | Lally 2010, abstract ("Missing one opportunity to perform the behaviour did not materially affect the habit formation process") | ✅ The figure says on its face that it draws the finding, not the data |
| 2024 review: 20 studies of health habits; median 59 to 66 days, mean 106 to 154, individuals 4 to 335; most studies at high risk of bias; morning practices and self-chosen habits tended to be stronger | Singh 2024, abstract (11 of 20 studies rated high risk of bias) | ✅ |
| Gym visits and hospital handwashing, millions of records: the gym habit typically took two to three months and the handwashing habit weeks; no magic number of days | Buyalskaya 2023, abstract, and its published correction ("68 to 78 d, or about 2 to 3 mo"; the paper as first printed said 4 to 7 months) | ✅ The corrected figure is the one used |
| "21 days is the one most often passed around" | Common knowledge about what is said, not a finding | ⚠️ The page gives it as a number people repeat and tells the reader to let it go |
| Goals with an emergency reserve were preferred and, in a task over time, kept at for longer; people try not to spend the reserve | Sharif 2017, abstract (Studies 1, 4, 5 and 6) | ✅ |
| The streak in Hourfolk forgives one missed day each week | The app, through the sync (`session.goal.forgivenEveryDays`) | ✅ `check-content` fails if the app changes it |

H2 phrasing checked on 2026-12-31 against a web search for: "do streaks help build habits what happens when you break a streak how long does it take to form a habit 21 days 66 days".

## /learn/why-task-switching-costs-so-much

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| 2010: 200 people drove in a simulator while doing a demanding memory task by ear; the vast majority did worse than at each task alone; 5 of them (2.5%) lost nothing on either | Watson 2010, abstract ("the vast majority of participants showed significant performance decrements in dual-task conditions… 2.5% of the sample showed absolutely no performance decrements") | ✅ 2.5% of 200 is 5. The figure's legend says "most of them clearly worse" of the other 195, since the abstract says "the vast majority" and not "all" |
| "The exception is a task that needs none": walking and talking | Ordinary examples; no study is claimed for them | ⚠️ Given as examples, not findings |
| A model supported by four experiments in 2001: change the goal, then load the new task's rules; every switch cost time; more with complex rules, less with a cue | Rubinstein 2001, abstract ("switching-time costs that increased with rule complexity but decreased with task cuing"; "goal-shifting and rule-activation stages") | ✅ The figure says it is a diagram of the model |
| Right after a switch people respond substantially more slowly and usually with more errors; preparation reduces the cost and does not remove it | Monsell 2003, abstract | ✅ |
| "Each cost is small when it is measured in the laboratory" | Monsell 2003 describes the tasks as simple; no size is given on the page | ✅ No number is stated, because the abstract gives none |
| 2014: in a task of ordered steps, interruptions averaging 2.8 seconds doubled the rate of losing one's place and 4.4 seconds tripled it; errors of other kinds did not rise | Altmann 2014, abstract | ✅ The figure draws bars of one, two and three units |
| 2009: attention residue; finishing was not enough; finishing under time pressure cleared it best | Leroy 2009, abstract (as above) | ✅ |
| "You will often see 23 minutes. We could not find that number in the published summaries of the studies it is credited to" | The abstracts of Mark 2005 and Mark 2008, read 2026-12-31, which do not contain it | ⚠️ Worded as what we found; the full papers were not read |
| 24 office workers: 57 percent of areas of work interrupted; most resumed the same day, after more than two other activities | Mark 2005, abstract (as above) | ✅ |
| Interrupted people finished sooner by working faster, with more stress, frustration and effort | Mark 2008, abstract (as above) | ✅ |
| Those who multitask most are not the most able to; they rate their ability far above their results; some multitask because they find it hard to shut out distractions | Sanbonmatsu 2013, abstract | ✅ |
| 2009: people who used several media at once were more easily distracted on laboratory tests and worse at switching | Ophir 2009, abstract | ✅ |
| 2017: two repeats and a pooling; 5 of 14 tests came out the same way, 2 held under a stricter analysis; the pooled link was weak and disappeared after correcting for small studies; the link is in doubt | Wiradhany 2017, abstract | ✅ |
| "No solid evidence that it wears your attention down for good" | Our summary of the two rows above | ⚠️ Worded as an absence of solid evidence |

H2 phrasing checked on 2026-12-31 against a web search for: "why is multitasking bad how long does it take to refocus after switching tasks is multitasking a myth". A figure of 40 percent of productive time lost to switching is widely quoted from the American Psychological Association; that page would not load for us, so the figure is not on the site.

## /learn/is-90-minutes-a-natural-rhythm

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| A night's sleep repeats its cycle four to six times, each averaging about 90 minutes | StatPearls, sleep stages, abstract (as above) | ✅ The figure draws five cycles and says a night has four to six |
| Kleitman proposed that arousal goes on rising and falling about every hour and a half through the day: the basic rest-activity cycle | Neubauer 1995, abstract ("Kleitman's notion of a basic rest-activity cycle (BRAC), which states an approximate 1.5-h rhythm of arousal") | ✅ Kleitman's own 1982 paper has no abstract in the services we use, so it is not listed as a source |
| 1979: eight young adults, pupils measured every 15 minutes for ten hours; cycles of 75 to 125 minutes in the steadiness of the pupil; sleepiness ratings did not follow consistently | Lavie 1979, abstract ("75 to 125 min rhythms"; "no consistent correspondence between Stanford Sleepiness Scores and pupillary activity") | ✅ "Steadiness of the pupil" is our plain wording for the range of pupillary motility |
| 1984: nine people, repeated brain-wave recordings through an ordinary day; a period of 60 to 110 minutes; individual patterns unstable when retested weeks later | Okawa 1984, abstract | ✅ |
| 1994: ten students tested every 15 minutes for nine hours; performance and mood moved together at twelve cycles a day, one every two hours | Hayashi 1994, abstract ("12 cycles per day") | ✅ 24 hours ÷ 12 is 2 hours. The abstract calls this the basic rest-activity cycle; the page gives the number |
| 1995: sixty people, a short thinking task every ten minutes for nine hours; strict statistics; no 90-minute rhythm in performance, alertness or mood; slower swings instead; looser reanalysis brought the rhythm out; earlier reports may reflect lenient methods | Neubauer 1995, abstract (as above) | ✅ |
| "What has not been shown is… that your ability to do mental work peaks and dips on a 90-minute schedule" | Our summary of the four studies | ⚠️ Worded as not shown, not as disproved |
| The claim about expert performers and 90-minute sessions: the 1993 study's summary says nothing about session length; the full paper was not checked | Ericsson 1993, abstract (as above) | ⚠️ Neither confirmed nor contradicted, and the page says so |
| A monotonous 50-minute task: worse over time unless briefly interrupted | Illinois 2011 (as above) | ✅ |
| A break of 20 to 30 minutes did more good than an hour of the day did harm | Sievertsen 2016, abstract (as above) | ✅ |
| "We did not find a large modern test of whether work done in 90-minute blocks comes out better" | Our own search on 2026-12-31 | ⚠️ Worded as what we found |

H2 phrasing checked on 2026-12-31 against a web search for: "is the 90 minute focus cycle real ultradian rhythm 90 minute work blocks science".

## /learn/does-making-focus-a-game-work

Checked 2026-12-31.

| Claim on the page | Source | Status |
|---|---|---|
| Gamification: using the parts of a game somewhere that is not a game | Rodrigues 2022, abstract ("using game elements outside games") | ✅ |
| An early review: gamification produces positive effects, which depend greatly on the setting and the users | Hamari 2014, abstract | ✅ |
| 2020 pooling of gamified learning: small positive effects on learning (0.49), motivation (0.36) and behavior (0.25); in the most rigorous studies the first held and the other two were less stable; fiction, and competition combined with collaboration, helped behavior | Sailer 2020, abstract | ✅ The figure gives the three numbers |
| "We did not find a pooled analysis of timers or focus apps, ours included" | Our own search on 2026-12-31 | ⚠️ Worded as what we found |
| 756 students, 14 weeks of programming courses, a gamified and a plain version; the advantage shrank from about week four for two to six weeks, then partly recovered between weeks six and ten; novelty and familiarity | Rodrigues 2022, abstract | ✅ The figure says it draws the pattern, not the data |
| 1999 pooling of 128 experiments: rewards for taking part, for finishing and for doing well each reduced carrying on by choice (−0.40, −0.36, −0.28); praise raised it (+0.33) | Deci 1999, abstract | ✅ The figure gives the four numbers |
| "The experiments were about things people already liked doing" | Deci 1999: the measure is intrinsic motivation for the activity | ✅ The caution that it says less about tasks nobody enjoys is ours, and is worded as a caution |
| 40 years of research: wanting to do a thing for its own sake predicted how well people did it; incentives predicted how much; the two are not necessarily opposed | Cerasoli 2014, abstract | ✅ |
| Six experiments, 2016: measuring an activity made people do more of it and enjoy it less; it felt more like work; some then gave it up sooner | Etkin 2016, abstract | ✅ |
| How Hourfolk is built: Glow only from focused minutes; nothing to buy; a happy village makes a session worth more; nobody leaves, nothing got with Glow breaks, nothing scolds | The app (its listing in `store/metadata.md`, its rules in the sync) | ✅ Stated as fact about the app; the page says nobody has tested whether it makes anyone focus more |

The page opens by saying that the site belongs to an app of this kind and has an interest in the answer.

H2 phrasing checked on 2026-12-31 against a web search for: "does gamification actually work for productivity and studying do gamified apps help you focus long term".

## /timer/25

Checked 2026-12-30.

| Claim on the page | Source | Status |
|---|---|---|
| Nobody has found that 25 minutes works better than 20 or 30 | Our own search on 2026-12-30; Biwer 2023 compared timed breaks with untimed ones, not one length with another | ⚠️ Worded as an absence ("not that anyone has shown") |
| A 2023 study: 87 university students each spent a day studying on one of three plans; on 24 minutes of study and a 6-minute break, students reported less tiredness and less distraction than those who chose their own moments to stop, and got through about as much work; 12 minutes and then 3 did as well | Biwer 2023, abstract (as above) | ✅ |
| Breaks of ten minutes or less leave people a little less tired and a little more energetic; they do not reliably make the next stretch of work go better; hard mental work may need a longer rest | Albulescu 2022, abstract (as above) | ✅ |

The page does not name the technique that made 25 minutes a custom: the name is a registered trademark,
and it is used once on the whole site, in `/learn/the-25-minute-method` (CLAUDE.md, "Voice and scope").
Here it appears only in the title of the paper the page cites.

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

## /glossary

Checked 2026-12-31.

The glossary's 55 entries are definitions, and each names the guide that explains the term. Where an
entry also says what research found, it says no more than that guide does, and the guide's rows above
are where the source is logged. The entries that carry a finding, and the row they rest on:

| Entry | Rests on |
|---|---|
| The 25-minute method; timed break; self-regulated break; flowtime; goal habituation | `/learn/the-25-minute-method` (Biwer 2023, Smits 2025, Ariga & Lleras 2011) |
| Micro-break; mental fatigue; directed attention; attention restoration theory | `/learn/breaks-that-rest-your-attention` (Albulescu 2022, Sievertsen 2016, Berman 2008, Ohly 2016) |
| Distributed practice; massed practice; practice testing; vigilance decrement; attention span; meta-analysis | `/learn/how-long-should-a-study-session-be` (Dunlosky 2013, Cepeda 2006, Ariga & Lleras 2011, Bradbury 2016) |
| Sleep cycle; ultradian rhythm; basic rest-activity cycle | `/learn/is-90-minutes-a-natural-rhythm` (StatPearls, Neubauer 1995) |
| Task switching; switch cost; attention residue; multitasking; media multitasking; supertasker | `/learn/why-task-switching-costs-so-much` (Monsell 2003, Rubinstein 2001, Leroy 2009, Wiradhany 2017, Watson 2010) |
| Deep work; shallow work; deliberate practice | `/learn/what-is-deep-work` (Newport, book page; Ericsson 1993; Macnamara 2014) |
| Flow; challenge and skill balance; experience sampling; correlation | `/learn/what-is-flow` (Abuhamdeh 2020, Fong 2015, Csikszentmihalyi 1989, Harris 2021) |
| Brain drain; situational strategy; working memory; replication; pre-registration | `/learn/how-to-study-with-your-phone-in-the-room` (Ward 2017, Ruiz Pardo 2022, Duckworth 2016, Parry 2023) |
| Irrelevant sound effect; ambient noise | `/learn/does-music-help-you-focus` (Salamé 1989, Perham 2011, Mehta 2012) |
| Procrastination; task aversiveness; self-efficacy; implementation intention; temporal motivation theory | `/learn/why-is-starting-so-hard` (Steel 2007, Sirois 2013, Gollwitzer 1997 and 2006) |
| Habit; automaticity; streak; emergency reserve | `/learn/do-streaks-help-habits` (Wood 2016, Lally 2010, Silverman 2023, Sharif 2017) |
| Gamification; intrinsic motivation; extrinsic reward; undermining effect; novelty effect; effect size | `/learn/does-making-focus-a-game-work` (Rodrigues 2022, Deci 1999, Cerasoli 2014, Sailer 2020) |

⚠️ "Working memory", "sustained attention", "self-efficacy", "effect size", "correlation", "replication"
and "pre-registration" are defined in ordinary textbook terms; no single source is cited for a
definition. The 25-minute technique's trademarked name is not an entry.

## /how-it-works

Checked 2026-12-31. The page makes no claim about how minds work. Everything it says is about the app:

| Claim on the page | Where it comes from | Status |
|---|---|---|
| Every number: session lengths, the count, the grace, what each minute pays, the bonuses, the table of what a session pays, invitation costs, mood bands, lantern levels and costs, streak milestones, prices, counts | The sync (`src/data/app/*.json`), read through `src/lib/app-data.ts`; none is typed on the page | ✅ |
| A session ended early pays the whole minutes finished and neither bonus | The app's `src/sim/session.ts` (a session not completed has both bonuses at 0) and `src/sim/glow.ts` ("Part-minutes pay nothing"), read 2026-12-31 | ✅ The home page's and `/support`'s wording was corrected to match on the same day |
| The mood bonus is nothing at a village mood of 40 or below and rises steadily to its most at 80 | The app's `src/sim/session.ts` ("0 at an average mood of 40, rising in a straight line to the maximum at 80") | ✅ |
| Hearts fill as you focus, faster for folk in good spirits; a granted wish and something new to wear count; each heart brings a keepsake or a piece of the villager's story | The app's `src/sim/hearts.ts` (its opening comment) | ✅ |
| A wish not granted costs nothing and is not mentioned again | The app's `src/sim/wish.ts` and `src/content/wishes.ts` | ✅ |
| What the folk build is paid for in focused minutes, every minute counting whether the session was finished or not; each finished one leaves a keepsake | The app's `src/content/projects.ts` | ✅ |
| A streak that ends takes nothing back | The app's `src/content/milestones.ts` | ✅ |
| Nobody leaves; nothing bought breaks; things can be moved or put away; widgets and a Live Activity; no account; works offline | The app's `store/metadata.md` (the listing's description) | ✅ |
| The traits' one-line descriptions | The app's own words, through the sync (`village.traits`) | ✅ |

## Pages with nothing to log

`/`, `/focus-timer`, `/learn`, `/support`, `/privacy`, `/terms` and `/404` make no claim about how minds
work. What they say about the app comes from the sync; what `/privacy` says comes from the app's
`store/privacy.md` and its list of events, as they stood at the fingerprints in `src/config.ts`
(`PRIVACY_READ_AGAINST`).
