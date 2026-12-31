# Codex's plan for Arthaat, and where we stand

Codex wrote this plan in its chat (2027-01-01), never as a file. The user gave it to us: "pick almost everything". Status: 2027-01-01.

| # | Codex's step | Status |
|---|---|---|
| 1 | Audit, teaching standards | done: [WRITING-LESSONS](WRITING-LESSONS.md) and the tests |
| 2-4 | Pilots: 1.1, 2.4, 10.1 | done by Codex, brought over |
| 5 | Refine laptop and phone design | the pilots' lesson page is in. The wider redesign is only a sketch, and the look is approved: don't change it without a preview |
| 6 | Marathi-speaking learners try it (3 per chapter; 2 of 3 can explain it a week later) | not started |
| 7 | Apply the improvements to chapters 1-8 | speaking step: in every lesson. Shorter openings and "try before you learn": 1.1 and 2.4 only |
| 8 | Chapters 9-14 | 9-13 written, 14 next |
| 9 | Notebook, mistakes, writing | not built (below) |
| 10 | Audio | paused by the user until the writing is finished and checked |
| 11 | Final check and launch | not started. Ask before every upload |
| 12 | Advanced course | not started (below) |

## Fixes it found
- A strict marking mode for commas in `f` and `s` exercises (the marker ignores them; chapter 9 uses choices instead): open.
- The end of the course (the last test asks for a chapter 15; the start page always says that more is coming): do it with chapter 14.
- Keep the learner's first writing safe, so that lesson 60 can show then and now; needs a fallback for a new device or a skipped chapter 1: with chapter 14.
- A way to back up progress and bring it back: open. `npm run check` pointed at a missing file: removed.

## Features (P1 first)
- **माझी शब्दवही**: the eight word partners of each finished lesson: meaning, example, own example, bookmark.
- **माझ्या चुका**: mistakes already return on their days; add one page that groups them ("since", used for a length of time) with a short exercise.
- **माझं लेखन**: first writing, chapter pieces, final piece, side by side.
- Revision after 14 and 30 days too, mixed with things that went right. Now: 1, 3, 7.
- Later: ऐका आणि बोला (practice by situation; needs voices), आजचा विचार (one thought a day, three ways), a search for "हे इंग्रजीत कसं म्हणायचं?".

## Arthaat Advanced: 10 chapters, 5 lessons each, after the first 60
| Chapter | Topic | What to teach |
|---|---|---|
| 15 | Precision and vocabulary | assume, presume, suspect, infer; effective, efficient, productive; imply, suggest; concern, reservation, objection |
| 16 | Advanced sentences | inversion, mixed conditionals, reduced relative clauses, rhythm, hedging (cleft sentences: started in 9.1) |
| 17 | Persuasion and negotiation | challenge an argument, recommend, handle objections, disagree with a senior |
| 18 | Business communication | executive summaries, reports, persuasive emails |
| 19 | Public speaking and storytelling | |
| 20 | Native and international speech | accents, implied meaning, emotional tone, original scenes (needs real voices) |
| 21 | Reading difficult English | |
| 22 | Clarity and elegance in writing | opinion pieces, cutting words, a style of one's own |
| 23 | Wit, irony and humour | understatement, exaggeration, wordplay, laughing at oneself, timing, when a joke is wrong |
| 24 | Real conversations | |

Decide after real learners have used the first course.

## Avoid
Sign-up, AI features, leaderboards, points, streaks, heavy animation, stock pictures, difficult words for show, calling every Indian expression wrong, every lesson in the same mechanical pattern, promising "C1".
