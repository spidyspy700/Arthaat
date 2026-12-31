# Roj English (working name): design

← Back to [project notes](../../../NOTES.md)

**Status:** rewritten on 2026-12-31 around chapters, after the user chose a logical sequence with strong basics.
The look (old Marathi reader) is approved. The first complete lesson, 1.1, is waiting for the user's trial.
Lines marked *(my call)* are proposals to correct.

## 1. Why

The user already has good English and does not want very basic lessons. They want detailed lessons that
take them from good to precise, polished and witty, in half an hour a day. The website is in English,
with ample portions that explain meanings in Marathi. The user is the first learner. Their own goals:

- write and speak grammatically correct English
- form complex sentences
- improve corporate communication
- by the end, sound funny and sophisticated

It should be an online page that anyone can open.

**The idea** *(user, 2026-12-31)*: learning English in English is hard because it lacks the touch of the mother
tongue. Understand it in Marathi, then use it in English.

**Main learner** *(user, 2026-12-31)*: someone between their final year and their first job, in any field:
engineering, commerce, arts or a master's degree. The site bridges the gap from college to office.

**What it must teach** *(user, 2026-12-31)*: write complex emails, speak in a sophisticated way, sound like an
advanced English speaker, read with better understanding, and follow English serials and, in time, songs.

**Why the basics are in:** the user wants a strong base, and research supports it. In a study of 100 MBA students
in Pune (first language and school medium Marathi), only 19.9% of answers used "have been doing" correctly, and
48.6% followed the Marathi pattern ([Jadhav and Karekatti, 2017](https://journals.eltai.in/jelt/article/view/JELT590604)).

## 2. Goals, limits and what would make it fail

**Goals**
- Eleven chapters in a logical order, from the sentence to wit, in 60 portions of about 30 minutes.
- Basics taught to full depth: the simple rule, then where Marathi misleads, then what fluent speakers miss.
- Reading, writing and speaking in every chapter, from Chapter 1.
- Revision built in, so a learner who returns the next day starts by remembering.

**Not included**
- No AI in the website: no AI correction, chat or generated answers *(user's decision)*.
- No login, payments, leaderboard or app-store app *(my call)*.
- No scoring of speech or free writing: the site cannot judge them without AI. Learners record themselves,
  compare with a model and use a checklist *(my call)*.

**It has failed if**
- the grammar is thin, so the learner's time is wasted *(user, 2026-12-31)*
- it feels like a grammar textbook on a screen
- it marks a correct answer wrong and gives no way to say so
- a basic topic stops at the simple rule, so a good speaker learns nothing new
- a learner cannot explain the idea in their own words after "See" and "Understand"
- the whole site is in Marathi, or the Marathi sounds translated or like a government textbook

## 3. Approaches considered

| | Approach | Trade-off | Result |
|---|---|---|---|
| A | One 30-day course covering everything | Shortest, but everything is rushed | Rejected |
| B | Two 30-day parts, planned by day | Enough practice, but a day says nothing about what you master | Replaced |
| **D** | **Chapters in a logical order, 60 portions** | **Each chapter builds on the last** | **Chosen by the user, 2026-12-31** |
| C | Topic library in any order | Flexible, but easy to abandon | Rejected |

## 4. What the learner does

**First visit.** A short welcome, then a few writing prompts. The answers are saved and shown beside new answers
at the end, so progress is visible *(my call)*.

**Contents page (अनुक्रमणिका).** Eleven chapters. The current one shows its lessons and today's portion. A learner can
do more than one portion a day, or take longer than 60 days.

**A portion of about 30 minutes**

| Time | Step | What happens |
|---|---|---|
| 5 min | उजळणी, Revision | From the second visit on. See "Revision" below |
| 2 min | Quick test | 5 questions. All correct: offer to skip the ideas |
| 13 min | Two or three ideas | Each in four steps, below |
| 5 min | Read | A short story, email or conversation. Questions on meaning, sentence structure and tone |
| 5 min | Write or speak | They alternate. Lesson 1.1 has both, so the user can judge both |

**Every idea has four steps** *(agreed 2026-12-31, after the "a, an, the" preview confused the user)*
1. **See:** 3-4 similar sentences together, each with its meaning and Marathi.
2. **Understand (समजून घ्या):** why, in Marathi and English, with the threads as one still picture.
3. **Avoid (टाळा):** common mistakes, wrong and right, including one that fluent speakers make.
4. **Try (करून पहा):** about 4 exercises, one thing to change at a time.

**Revision (उजळणी)** *(user, 2026-12-31: people who return the next day must be able to revise)*
- It opens first when a learner returns on a later day, takes about 5 minutes, and can be skipped.
- **Remember:** a question about each idea of the last lesson. Answer aloud, then look. "I'd forgotten" brings it back.
- **Fresh sentences:** new sentences on the same ideas, never the ones already seen.
- **Old mistakes:** come back 1, 3 and 7 days later, up to 6 in one day, oldest first. An exercise leaves the list
  after a correct answer on all three. A mistake sends it back to the 1-day step.
- Every lesson keeps a one-minute summary that can be opened at any time.
- Later lessons reuse earlier ideas on purpose.

**Writing:** each task has a college version and a work version. Plan, write, compare with a model, then check
against a list. Tasks grow from one good paragraph to full complex emails.

**Speaking:** hear a plain answer and a polished one, record yourself, listen, compare. The recording stays on the
device and is never saved *(my call)*.

**Listening (ऐका)** *(user, 2026-12-31: learners should follow English serials and songs after the course)*
- Every chapter has a short "In serials, you'll hear" part on how its grammar sounds or shrinks in fast speech:
  "Sounds good", "You coming?", "should've", "gonna", joined-up words, then slang and accents.
- Scenes are written for this course. Real songs and shows are copyrighted, so never quote them.
- **Voices** *(user, 2026-12-31: the device voice did not sound natural; it should have a Marathi feel)*: every line with a
  Listen button is a ready-made recording. One Marathi speaker, Sanjay (the user's choice), reads the English and the
  Marathi. Made once on this computer with AI4Bharat Indic Parler-TTS (Apache 2.0), so the site itself uses no AI.
  Research supports a familiar accent for listeners ([Weber and Bali, 2009](https://www.isca-archive.org/interspeech_2009/weber09_interspeech.pdf)).
- Fast, joined-up speech and other accents still need real people or carefully chosen voices, from Chapter 2 *(open)*.
- Promise to learners: follow many serials with English subtitles, and need them less over time. Songs stay harder.

**End of a chapter:** a test on the whole chapter and one real final-year or first-job task. Below 70%, the site suggests
which lessons to repeat but blocks nothing. Missing a day has no penalty.

**People in the lessons:** a small group that returns and carries the running jokes: Tanvi (final-year engineering),
Sagar (commerce), Isha (literature, now in a content team), Meher (writing a master's thesis), Rohan (first job).

## 5. Exercises

| Type | Example | How it is marked |
|---|---|---|
| Arrange the parts | not only / did she / finish early | Matches an accepted order |
| Fill the gap | By Friday, we ___ the audit. (will have finished) | Matches an accepted answer |
| Choose the best | Which line raises the problem without blaming anyone? | One correct option, with a reason for every option |
| Fix the mistake | "Having read the report, the numbers looked wrong." | Matches an accepted answer |
| Join the sentences | "The team was small. It met every deadline." + despite | Matches an accepted answer |
| Marathi to English | त्यांना मेल मिळाला नसणार. | Matches an accepted answer |
| Write your own | An email asking for a delayed report | Not marked: model answer and checklist |

**Marking rules** *(my calls)*
- Ignore capitals, extra spaces, the final full stop and curly or straight quotes, unless the exercise
  is teaching that point. Treat "do not" and "don't" as the same.
- Every typed exercise lists all the reasonable correct answers its author can think of.
- If a typed answer does not match, show the closest accepted answer with the differences highlighted,
  plus a "Mine is also correct" button. That button counts the answer as correct.
- Every wrong answer gets a short reason in English, with the Marathi meaning when the difference is one of
  meaning.

## 6. Syllabus

Each chapter uses the ones before it. The last portion of each chapter is its test and real-life task.

| Chapter | Portions | Lessons |
|---|---|---|
| 1. The sentence | 4 | Place decides meaning · Questions inside sentences, and "there is" · Building a sentence outwards · Test |
| 2. Time | 7 | Habit, now and states · Finished time or not · "Have been doing", since, for, from · Ordering past events · The future in four ways · Tense in a story and a report · Test |
| 3. Certainty | 4 | can, may, might · must have, might have, should have · Tact and blame · Test |
| 4. Which one, how many | 5 | a, an, the · No article · few, a few, much, many · is or are · Test |
| 5. Words that go together | 5 | Verbs with no preposition · Verbs, adjectives and their prepositions · to do or doing · Natural pairs, and Indian English abroad · Test |
| 6. Complex sentences | 8 | How clauses join · although, despite, whereas · who, which, that, whose · Conditions · Mixed conditions · "Having reviewed..." · Reported speech · Test |
| 7. Emphasis and control | 5 | "What matters is..." · The passive: tactful or evasive · Parallel structure · Commas, semicolons, colons, dashes · Test |
| 8. Paragraphs | 4 | One idea, one paragraph · Linking without "moreover" · Arguing and editing · Test |
| 9. Tone | 5 | Formal, neutral, casual · Asking and reminding · Bad news and apologies · Disagreeing · Test |
| 10. College to office | 7 | Emails to professors and managers · Statements of purpose and cover letters · Interviews · Vivas and seminars · Meetings · Explaining numbers · Test |
| 11. Style and wit | 6 | Exact words · Cutting · Rhythm and strong endings · Understatement and comparison · Wordplay and a funny story · Final test and the first writing prompts again |

### Proposed changes after checking recognised syllabuses *(proposal, 2026-12-31: waiting for the user's yes)*

Compared with the contents of *English Grammar in Use* (supplementary exercises, 5th ed.), *Advanced Grammar in Use*
(3rd ed.) and Fergusson College's first-year English course. Tenses, modals, conditions, passive, reported speech,
articles, agreement, relative clauses, "to do or doing", linking and emphasis are covered. Missing or thin:

- **New chapter "Describing and comparing"**, 3 portions, after chapter 4: bored or boring, adjective and adverb position, "far
  better than", "the more..., the more...".
- **Chapter 5 to include** prepositions of time and place, and phrasal verbs. **Chapter 2:** used to, would. **Chapter 3:** "I
  wish". **Chapter 7:** "have it done", inversion ("Not only did...").
- To stay at 60 portions: chapters 6, 10 and 11 lose one portion each.
- **Words, in every lesson:** 8 useful words or natural pairs, learned inside sentences and brought back in revision. Films and
  TV need roughly the 3,000 most common word families for 95% coverage.

## 7. Language rules for lessons *(my calls unless marked)*

- **Every example passes one test** *(user, 2026-12-31: examples must be natural and keep the core idea)*: would a final-year
  student or a new joiner really say, write or hear this? No textbook sentences ("It's raining", who won a match).
- **Every idea says why it matters** in one line (कशासाठी?), before the examples.
- **Main language:** English, for the whole site: buttons, headings, explanations and instructions
  *(user, 2026-12-31)*.
- **Marathi, in ample portions** *(user, 2026-12-31)*: everyday spoken Marathi in Devanagari, visible
  without tapping. Use it for the meaning of important examples, for differences that Marathi makes
  clearer, for hard words, and for the point of a joke. About a quarter of each lesson *(my call)*.
- **Goal of every lesson** *(user, 2026-12-31)*: turn a good English speaker into an advanced one: precise,
  sophisticated, at ease with complex sentences, strong at work and witty. Correcting common slips supports
  that goal and never replaces it. The course is not built around one person's mistakes.
- **Level:** starts from the base and climbs. Every lesson goes from the simple rule, to where Marathi misleads, to
  something fluent speakers miss. Call things "the doer" and "the action" before using grammar terms.
- **English:** Indian and British spelling (organise, colour).
- **Situations:** college and work in Maharashtra: projects, vivas, placements, first weeks in a job, meetings, trains,
  family. Use invented companies and people, never the user's employer or data.
- **Humour:** safe for the office. No jokes about religion, caste, gender, looks or region.
- **Original:** all lessons, stories and jokes are written for this course, not copied.
- **Who writes and checks:** Claude drafts the lessons while building. The user checks the Marathi and
  whether each lesson feels useful. No lesson is shared publicly before that check.

## 8. How it is made *(my calls)*

- A plain website (HTML, CSS and JavaScript), with no framework, server or running cost.
- Works at 360 px wide, by touch and by keyboard. After the first visit it also works offline.
- Lesson content sits in separate data files, one per lesson, so fixing a sentence never touches the code.
- Progress is saved in the browser. Because there is no login, the settings page can save progress to a
  file and load it on another device.
- Audio is played from recorded files (see "Listening"). The device's own voice is only a fallback for a missing file.
- Free hosting. The choice of host and address waits until the site is ready to share, and nothing is
  made public without the user's yes.

**Checks before a lesson is used**
- Every lesson has all its steps and its revision, every exercise has an answer and a reason, and every accepted
  answer is marked correct by the site.
- Automatic tests cover marking, returning mistakes, and saving and loading progress.
- Each lesson is played through once at phone size.

## 9. Order of work

1. **Lesson 1.1**, complete, in the approved look. The user tries it as a learner.
2. **Chapter 1**, as a working site. 3-5 people from different fields try it. Can they explain the rule? Would they come
   back tomorrow? How long did it take?
3. **Chapters 2-11**, a chapter at a time, changed to match what those learners showed.
4. **Share**, after the user approves.

## 10. What success looks like

- After "See" and "Understand", a learner can explain the idea in their own words.
- A learner comes back the next day and does the revision.
- The writing at the end is clearly better than at the start: fewer errors, and complex sentences used naturally.
- The promise to learners stays modest: clearer, more precise English in 60 portions.

## 11. Left to the builder

File layout, the exact wording on buttons, animations, the highlight style for differences, and the
code structure.
