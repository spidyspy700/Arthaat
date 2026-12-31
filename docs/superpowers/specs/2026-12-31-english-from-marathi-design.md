# Roj English (working name): design

← Back to [project notes](../../../NOTES.md)

**Status:** approved by the user (2026-12-31). Nothing is built yet.
Lines marked *(my call)* were proposed by Claude and approved with the rest of the design.

## 1. Why

The user wants a tool that teaches English through Marathi. Half an hour a day of interactive lessons
should complete the basics in 30 days. The user is also the first learner. Their own goals:

- write and speak grammatically correct English
- form complex sentences
- improve corporate communication
- by the end, sound funny and sophisticated

It should be an online page that anyone can open.

## 2. Goals, limits and what would make it fail

**Goals**
- Part 1 (30 days): English basics and grammar, explained in Marathi.
- Part 2 (30 days): corporate communication, style and humour.
- About 30 minutes a day, and mostly doing rather than reading.

**Not included**
- No AI in the website: no AI correction, chat or generated answers *(user's decision)*.
- No login, payments, leaderboard or app-store app *(my call)*.
- No scoring of pronunciation. Learners can listen and read aloud *(my call)*.

**It has failed if**
- the grammar is thin, so the learner's time is wasted *(user, 2026-12-31)*
- it feels like a grammar textbook on a screen
- it marks a correct answer wrong and gives no way to say so
- someone who already knows a topic has to sit through it
- the Marathi sounds translated or like a government textbook

## 3. Approaches considered

| | Approach | Trade-off | Result |
|---|---|---|---|
| A | One 30-day course covering everything | Shortest, but everything is rushed | Rejected |
| **B** | **Two 30-day parts** | **60 days, but each part gets enough practice** | **Chosen by the user, 2026-12-31** |
| C | Topic library in any order | Flexible, but easy to abandon | Rejected |

## 4. What the learner does

**First visit.** A short Marathi welcome, then five writing prompts. The answers are saved and shown
beside new answers to the same prompts on Day 30 and Day 60, so progress is visible *(my call)*.

**Home page.** One large button, "Start today's lesson", and a map of the 60 days.

**A 30-minute day**

| Time | Step | What happens |
|---|---|---|
| 3 min | Quick test | 8 questions on today's topic. 7 or more correct: offer to skip the day |
| 10 min | The rule | Detailed explanation in Marathi: the full rule, why it works that way, exceptions, common mistakes and many examples with audio |
| 10 min | Practice | About 15 exercises, easiest first, including old mistakes that are due |
| 4 min | Reading | A short story, email or conversation with 3 questions |
| 3 min | Writing | 3 sentences, then a model answer and a checklist |

**Review and test days** *(my call)* have a different shape: old mistakes that are due (5 min), a mixed
test of 20 questions (15 min), then the wrong answers explained (10 min). A final test has 40 questions,
drawn from a pool of 60 so that a second attempt is not identical, plus the five writing prompts. Only
the 40 questions count towards the score, because the site cannot mark free writing.

**Moving through the course** *(my calls)*
- A day is complete when it is finished or its quick test is passed. The next day then opens at once,
  with no waiting for midnight. Finished days stay open.
- On a review and test day, below 70%, the site suggests which days to repeat but
  does not block the learner.
- Part 2 opens after Part 1's final test at 80%. The final test can be taken at any time, so a stronger
  learner can go straight to Part 2.
- Missing a day has no penalty.

## 5. Exercises

| Type | Example | How it is marked |
|---|---|---|
| Arrange the words | go / I / to school | Matches an accepted order |
| Fill the gap | She ___ to work by train. (goes) | Matches an accepted answer |
| Choose the best | Which reply is more polite? | One correct option, with a reason for every option |
| Fix the mistake | "He don't know." | Matches an accepted answer |
| Join the sentences | "It was raining. We went out." + although | Matches an accepted answer |
| Marathi to English | मला भूक लागली आहे. | Matches an accepted answer |
| Write your own | An email asking for a delayed report | Not marked: model answer and checklist |

**Marking rules** *(my calls)*
- Ignore capitals, extra spaces, the final full stop and curly or straight quotes, unless the exercise
  is teaching that point. Treat "do not" and "don't" as the same.
- Every typed exercise lists all the reasonable correct answers its author can think of.
- If a typed answer does not match, show the closest accepted answer with the differences highlighted,
  plus a "Mine is also correct" button. That button counts the answer as correct.
- Every wrong answer gets a one-line reason in Marathi.

**Old mistakes come back** 1, 3 and 7 days later, up to 6 in one day. If more
are due, the oldest come first. Mistakes in quick tests and review tests join the list too, even when the
day is skipped. An exercise leaves the list after it is answered correctly on all three. A mistake sends it back to the 1-day step.

## 6. Syllabus

### Part 1: Basics (Days 1-30)

| Day | Topic |
|---|---|
| 1 | Sentence order: subject, verb, object (Marathi puts the verb last) |
| 2 | Nouns, plurals and pronouns |
| 3 | is / am / are, have / has (मला भूक लागली आहे → I am hungry) |
| 4 | a / an / the: first mention and known things |
| 5 | When to use "the" and when to use nothing |
| 6 | Questions and negatives with do / does, and question words |
| 7 | **Review and test 1** |
| 8 | Simple present and present continuous (including "I know", not "I am knowing") |
| 9 | Simple past, irregular verbs, and did |
| 10 | Past continuous and "used to" |
| 11 | Present perfect compared with simple past |
| 12 | since / for, perfect continuous, past perfect |
| 13 | Talking about the future |
| 14 | **Review and test 2** |
| 15 | Prepositions of time and place |
| 16 | Prepositions of movement, and verbs with prepositions ("discuss it", not "discuss about it") |
| 17 | can, could, may, might |
| 18 | should, must, have to, and polite requests with would |
| 19 | Active and passive |
| 20 | Reported speech |
| 21 | **Review and test 3** |
| 22 | Adjectives, adverbs and comparisons |
| 23 | and, but, so, because; avoiding run-on sentences |
| 24 | although, while, whereas, unless |
| 25 | who, which, that |
| 26 | if sentences |
| 27 | "to do" or "doing" |
| 28 | Building complex sentences and a paragraph |
| 29 | Punctuation and mixed revision |
| 30 | **Final test 1** and the five writing prompts again |

### Part 2: Sounding good (Days 31-60)

| Day | Topic |
|---|---|
| 31 | Formal, neutral and casual English |
| 32 | Email subject lines, openings and closings |
| 33 | Asking for something clearly and politely |
| 34 | Follow-ups and reminders without sounding rude |
| 35 | Apologies and bad news |
| 36 | Status updates and short summaries |
| 37 | **Review and test 4** |
| 38 | Taking part in and leading a meeting |
| 39 | Giving opinions and disagreeing politely |
| 40 | Clarifying, interrupting and buying time |
| 41 | Presentations: opening, linking and closing |
| 42 | Explaining numbers, trends and forecasts |
| 43 | Feedback and negotiation |
| 44 | **Review and test 5** |
| 45 | Precise verbs instead of weak ones |
| 46 | Cutting needless words |
| 47 | Sounding confident, and softening when needed |
| 48 | Sentence length and rhythm |
| 49 | Matching structure and emphasis |
| 50 | Words that naturally go together |
| 51 | **Review and test 6** |
| 52 | Idioms: which to use and which to avoid |
| 53 | Understatement |
| 54 | Surprising comparisons and exaggeration |
| 55 | Lists of three and callbacks |
| 56 | Wordplay |
| 57 | Laughing at yourself, and judging when not to joke |
| 58 | **Review and test 7** |
| 59 | Telling a short, funny story |
| 60 | **Final test 2** and the five writing prompts again |

## 7. Language rules for lessons *(my calls)*

- **Marathi:** everyday spoken Marathi in Devanagari. Give each grammar term in English, with the
  Marathi term once: noun (नाम).
- **How much Marathi:** full explanations in Part 1. In Part 2, explain in simple English with Marathi
  help for hard words and for the point of a joke.
- **English:** Indian and British spelling (organise, colour).
- **Situations:** adult daily life and office life in Maharashtra: trains, banks, family, meetings.
  Use invented companies and people, never the user's employer or data.
- **Humour:** safe for the office. No jokes about religion, caste, gender, looks or region.
- **Original:** all lessons, stories and jokes are written for this course, not copied.
- **Who writes and checks:** Claude drafts the lessons while building. The user checks the Marathi and
  whether each lesson feels useful. No lesson is shared publicly before that check.

## 8. How it is made *(my calls)*

- A plain website (HTML, CSS and JavaScript), with no framework, server or running cost.
- Works at 360 px wide, by touch and by keyboard. After the first visit it also works offline.
- Lesson content sits in separate data files, one per day, so fixing a sentence never touches the code.
- Progress is saved in the browser. Because there is no login, the settings page can save progress to a
  file and load it on another device.
- English audio uses the device's built-in voice, preferring Indian then British English. If there is
  no English voice, the audio button is hidden.
- Free hosting. The choice of host and address waits until the site is ready to share, and nothing is
  made public without the user's yes.

**Checks before a lesson is used**
- Every lesson day has all five steps, every review and test day has its three parts, every exercise has an answer and a reason, and every accepted answer is
  marked correct by the site.
- Automatic tests cover marking, returning mistakes, unlocking days, and saving and loading progress.
- Each day is played through once at phone size.

## 9. Order of work

1. **Look:** show the home page and one lesson screen for the user to react to.
2. **Week 1:** the working site with Days 1-7. The user does every day in full, even when the quick test
   says "skip", and notes what is too easy, too long or unclear.
3. **Rest of Part 1:** Days 8-30, changed to match that feedback.
4. **Part 2:** Days 31-60.
5. **Share:** publish it for others, after the user approves.

Each stage gets its own plan. The first plan covers stages 1 and 2 only.

## 10. What success looks like

- The user finishes Week 1 in about 30 minutes a day and wants to continue.
- The user passes Final test 1 at 80% or more.
- The five writing answers on Day 60 are clearly better than those from the first visit: fewer errors,
  and complex sentences used naturally.

## 11. Left to the builder

File layout, the exact wording on buttons, animations, the highlight style for differences, and the
code structure.
