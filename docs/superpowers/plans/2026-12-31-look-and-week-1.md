# Roj English: Look and Week 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A working website with Days 1-7 of the course, which the user can use for seven days and give feedback on.

**Architecture:** A static site of plain ES modules. Marking, progress and lesson order are pure functions tested in Node; screens are thin and read lessons from one JSON file per day. Progress lives in `localStorage`, and a service worker makes the site work offline.

**Tech Stack:** HTML, CSS, JavaScript (ES modules), Node 26 built-in test runner. No npm dependencies.

**Spec:** [2026-12-31-english-from-marathi-design.md](../specs/2026-12-31-english-from-marathi-design.md)

← Back to [project notes](../../../NOTES.md)

> **Out of date since 2026-12-31.** Tasks 1-3 are done and stay valid. Do not build Tasks 4-9: the course changed from days
> to chapters. A new plan for Chapter 1 follows the user's trial of lesson 1.1.

> **Revised 2026-12-31** after the user approved the second look: English-first, advanced level, threads between the
> two languages.

## Global Constraints

- No AI features, login, server, payments or framework. No npm dependencies.
- Works at 360 px wide, by touch and by keyboard.
- The whole interface is in English. Marathi (everyday spoken, Devanagari) explains meaning, visibly, in about a quarter of each lesson.
- Upper-intermediate to advanced only. No basic grammar. English uses Indian/British spelling (organise, colour).
- Threads joining Marathi words to their English partners are the visual signature: on the home page and in every lesson.
- Situations come from office and college life in Maharashtra. Use invented companies and people, never the user's employer or data.
- No jokes about religion, caste, gender, looks or region. All content is original.
- Nothing is published or hosted without the user's explicit yes.
- Use system fonts, with no font download: `"Noto Sans Devanagari", "Nirmala UI", "Kohinoor Devanagari", system-ui, sans-serif`.
- Dates in saved progress are local dates as `YYYY-MM-DD`, never UTC timestamps.
- Render lesson text and learner text with `textContent`, never `innerHTML`.

**Not in this plan:** Days 8-60, final tests, the Day 30/60 writing comparison, and public hosting. The home map shows Days 8-60 as "Coming soon".

## Review Focus

1. The phone closes the page mid-lesson: reopening returns to the same question with earlier answers and the writing draft intact. (Test in Task 3, browser check in Task 6)
2. A phone keyboard adds curly quotes, a trailing or non-breaking space, or "can not" for "cannot": still marked correct. (Task 2)
3. A lesson is edited and an old mistake's exercise no longer exists: it is dropped quietly and the lesson opens. (Task 5)
4. The learner loads a wrong or damaged progress file: it is refused with a clear message and current progress stays. (Task 4)
5. A lesson is corrected after the site was saved offline: the learner sees the corrected lesson when next online. (Task 9)

## Files

| File | Responsibility |
|---|---|
| `index.html`, `css/style.css` | Page shell; all styling |
| `js/app.js` | Start-up and switching between screens |
| `js/marking.js` | Is this answer correct, and what differs? (pure) |
| `js/progress.js` | Days, mistakes, saved place (pure) |
| `js/storage.js` | Read, write, export and import progress |
| `js/session.js` | Ordered list of screens for a day; test results (pure) |
| `js/content.js` | Fetch and cache lesson files |
| `js/audio.js` | English speech |
| `js/dom.js`, `js/threads.js` | Small page helpers; the word-joining threads |
| `js/exercises.js` | Draw an exercise and return the learner's answer |
| `js/screens/{home,welcome,lesson,test,settings}.js` | One screen each, as `draw(page, app, params)` |
| `content/course.json`, `content/day-NN.json`, `content/writing-prompts.json` | Course content |
| `tools/serve.js`, `tools/check-content.js` | Local server; content checker |
| `sw.js`, `manifest.webmanifest` | Offline use, home-screen icon |
| `tests/*.test.js` | Tests, run with `npm test` |

## Shared data shapes

```js
// Exercise. id is "d04-p03": day, then q (quick test) / p (practice) / r (reading) / t (test) + number.
{ id, type: 'arrange'|'gap'|'choose'|'fix'|'join'|'translate', prompt,
  words: [string],                      // arrange only, already shuffled
  options: [{ text, reason }],          // choose only
  correct: 0,                           // choose only: index into options
  accepted: [string],                   // every type except choose; first is the best answer
  strict: false,                        // true: capitals and punctuation count
  reason, mr,                           // English reason; optional Marathi meaning
  marathi: '',                          // translate only: the sentence to translate
  covers: 4 }                           // test questions only: the day it tests

// Threads: words joined across languages. key = pair to highlight; alone = English words with no Marathi partner.
Link = { mr: [string], en: [string], pairs: [[mrIndex, enIndex]], key: number | null, alone: [enIndex] }

// Lesson day
{ day, kind: 'lesson', title, hero: Link,
  quickTest: [Exercise /* 8 */],
  rule: [{ part: 'rule'|'why'|'exceptions'|'mistakes'|'summary', title, text: [string],
           link: Link,                                   // optional
           senses: [{ en, note, mr }],                   // optional
           mistakes: [{ wrong, right, why, mr }],        // optional
           mr: string } /* 8-12 */],                     // optional "In Marathi" box
  practice: [Exercise /* 12 */],
  reading: { title, paragraphs: [string], mr: { title, text }, questions: [Exercise /* 3 */] },
  writing: { prompt, model, checklist: [string /* 3-4 */] } }

// Test day
{ day, kind: 'test', title, questions: [Exercise /* 20 */] }

// Saved progress
{ version: 1, startedOn, writings: { first: [string] },
  days: { '1': { status: 'done'|'skipped', finishedOn, score } },   // score: 0-100 or null
  mistakes: [{ id, step: 0|1|2, due }],
  disputed: [{ id, answer, on }],       // "Mine is also correct", so lessons can be fixed later
  spot: null | { day, index, dueIds: [string], answers: { [index]: { value, correct, disputed, recorded } }, draft: '' } }
```

---

### Task 1: The look (the user approves before anything else is built)

**Files:**
- Create: `package.json`, `.gitignore`, `tools/serve.js`, `css/style.css`, `mockups/look.html`
- Modify: `C:\claudepro\.claude\launch.json` (add entry `roj-english`, port 8090)

**Interfaces:**
- Produces: `npm start` serves the project at `http://127.0.0.1:8090`; CSS custom properties and classes reused by Tasks 6-8.

- [ ] **Step 1:** Run `git init -b main`, then `git switch -c week-1`. If `git config user.email` is empty, set name and email for this repository only, copied from the local config of `C:\claudepro\learning\ipo-drhp`. If that is empty too, ask the user.
- [ ] **Step 2:** Create `package.json` with `"private": true`, `"type": "module"`, and scripts `start` = `node tools/serve.js`, `test` = `node --test`, `check` = `node tools/check-content.js`.
- [ ] **Step 3:** Write `tools/serve.js` with `node:http`. Bind to `127.0.0.1:8090`; send explicit MIME types for html, css, js, json, webmanifest, svg and png (Windows can mislabel `.js`, which breaks modules); send `Cache-Control: no-store`; return 404 for missing files and for any path outside the project.
- [ ] **Step 4:** Build `mockups/look.html` with five static screens stacked at 360 px, using the `frontend-design` skill if available:
  - home: the "आजचा धडा सुरू करा" button and the 60-day map with done, open, locked and coming-soon days
  - rule: one idea in depth, with the reason and examples with an audio button
  - rule, continued: positions table, exceptions and common mistakes
  - exercise: arrange the words for "We go to work by train."
  - feedback: a wrong answer with highlighted differences, the reason, and "माझंही बरोबर आहे"

  It should feel warm and adult, not like a children's game or a textbook. Tap targets are at least 44 px and text contrast at least 4.5:1. Differences use an underline or strike as well as colour.
- [ ] **Step 5:** Run `npm start` and open `http://127.0.0.1:8090/mockups/look.html` at 360 px and at desktop width. Expected: no sideways scrolling and no cut-off Devanagari vowel signs.
- [ ] **Step 6:** Commit: `add local server and look mockup`.
- [ ] **Step 7: STOP.** Show the user the mockup. Apply changes until they say yes, then commit the approved version.

### Task 2: Marking answers

**Files:**
- Create: `js/marking.js`
- Test: `tests/marking.test.js`

**Interfaces:**
- Produces:
  - `variants(text: string, strict = false): string[]`, all normalised readings of a text
  - `mark(exercise, answer: string | number): { correct: boolean, closest: string | null, diff: { text: string, kind: 'same'|'missing'|'extra' }[] }`; the answer is an option index for `choose` and a string for all other types

- [ ] **Step 1: Write the failing tests**

```js
const ok = (accepted, answer, extra = {}) =>
  mark({ type: 'translate', accepted, ...extra }, answer).correct;

test('ignores capitals, spaces, final full stop and quote style', () => {
  assert.ok(ok(["I don't know."], '  i  don’t know '));
  assert.ok(ok(['I am hungry.'], 'I am\u00a0hungry\u200b'));
});
test('short and full forms are equal', () => {
  assert.ok(ok(['I do not know.'], "I don't know"));
  assert.ok(ok(['She will not come.'], "She won't come."));
  assert.ok(ok(['I cannot go.'], 'I can not go'));
  assert.ok(ok(['He is late.'], "He's late"));
  assert.ok(ok(['He has finished.'], "He's finished"));
});
test('possessive s is not a short form', () => {
  assert.ok(!ok(["Ravi's brother is here."], 'Ravi is brother is here.'));
});
test('a question mark is not a full stop', () => {
  assert.ok(ok(['Do you work here?'], 'do you work here'));
  assert.ok(!ok(['You work here.'], 'You work here?'));
});
test('strict counts capitals and punctuation', () => {
  assert.ok(!ok(['I live in Pune.'], 'i live in pune', { strict: true }));
});
test('wrong answer shows differences from the closest accepted answer', () => {
  const r = mark({ type: 'fix', accepted: ['He does not know.', 'He has no idea.'] }, 'He do not know');
  assert.equal(r.closest, 'He does not know.');
  assert.deepEqual(r.diff.map(d => [d.text, d.kind]),
    [['He', 'same'], ['do', 'extra'], ['does', 'missing'], ['not', 'same'], ['know', 'same']]);
});
test('choose compares the option index', () => {
  const e = { type: 'choose', options: [{ text: 'a' }, { text: 'an' }], correct: 1 };
  assert.ok(mark(e, 1).correct);
  assert.ok(!mark(e, 0).correct);
});
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, `js/marking.js` not found.
- [ ] **Step 3:** Implement both functions. Rules the tests do not fully settle:
  - Expand `n't` (with `won't`, `can't`, `shan't` as special cases), `'re`, `'ve`, `'ll` and `I'm`. Join `can not` into `cannot`.
  - `'s` gives both "is" and "has" readings, and `'d` both "would" and "had", only after pronouns and `that, there, here, what, where, who, how`. Otherwise keep it.
  - A missing final `?` is accepted; a wrong final mark is not. Remove commas unless `strict`.
  - Two texts match when any of their variants are equal. `closest` has the fewest word edits. `diff` is a word-level longest common subsequence that keeps the original spelling, without final marks, and lists `extra` before `missing`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `add answer marking`.

### Task 3: Progress and returning mistakes

**Files:**
- Create: `js/progress.js`
- Test: `tests/progress.test.js`

**Interfaces:**
- Produces (each returns a new state and never changes its input):
  - `localDate(date = new Date()): string` and `addDays(ymd: string, n: number): string`
  - `newState(today): State`
  - `recordAnswer(state, id, correct: boolean, { review: boolean, today }): State`
  - `dueMistakes(state, today, limit = 6): string[]`
  - `finishDay(state, day: number, { status: 'done'|'skipped', score: number|null, today }): State`
  - `dayStatus(state, day, readyDays: number[]): 'done'|'skipped'|'open'|'locked'|'soon'`
  - `nextDay(state, readyDays): number | null`
  - `saveSpot(state, spot): State`, `clearSpot(state): State`, `addDispute(state, id, answer, today): State`

- [ ] **Step 1: Write the failing tests** with these names and assertions:
  - `a mistake returns after 1, then 3, then 7 days, then leaves`: wrong on `2027-01-01` gives due `2027-01-02`; correct in review that day gives due `2027-01-05`; correct on that day gives due `2027-01-12`; correct on that day empties `mistakes`.
  - `a wrong review goes back to step 0`: due the next day, and the id is listed only once.
  - `a correct answer outside review leaves the list unchanged`.
  - `at most 6 are due, oldest first`: 8 due mistakes give 6 ids sorted by `due`.
  - `dates cross month and year ends`: `addDays('2026-12-31', 1) === '2027-01-01'` and `addDays('2028-02-28', 1) === '2028-02-29'`.
  - `finishing or skipping a day opens the next at once`: with days 1-7 ready, day 2 is `locked` before and `open` after; day 8 is `soon`.
  - `finishing a finished day again keeps the best score and never makes it skipped`.
  - `nextDay is null when every ready day is complete`.
  - `spot survives JSON`: `saveSpot`, then `JSON.parse(JSON.stringify(...))`, keeps index, answers, dueIds and draft; `finishDay` clears it.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL, module not found.
- [ ] **Step 3:** Implement. Each interval counts from the day the review was answered, not from the due date. Do date arithmetic with local year, month and day parts.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `add progress and returning mistakes`.

### Task 4: Saving, exporting and importing

**Files:**
- Create: `js/storage.js`
- Test: `tests/storage.test.js`

**Interfaces:**
- Consumes: `newState` from Task 3.
- Produces:
  - `openStore(backend: Storage | null, today): { state, warning: null|'memory-only'|'damaged', save(state): boolean }`; the key is `roj-english`
  - `exportText(state): string`
  - `importText(text): { ok: true, state } | { ok: false, reason: 'not-json'|'not-ours'|'newer-version' }`

- [ ] **Step 1: Write the failing tests** with a small in-memory fake of `Storage`:
  - `saves and loads the same state`.
  - `damaged data is kept under roj-english-damaged and a new state starts`, with warning `damaged`.
  - `works when storage is null or throws`: warning `memory-only`, and `save` returns `false` without throwing.
  - `export then import gives the same state`.
  - `refuses bad files`: `'hello'` gives `not-json`; `'{"a":1}'` and `'null'` give `not-ours`; a valid state with `version: 2` gives `newer-version`; a state whose `mistakes` is not an array gives `not-ours`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement. The exported file is indented JSON.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `add saving and progress files`.

### Task 5: Content checker, Day 1 and lesson order

**Files:**
- Create: `tools/check-content.js`, `content/course.json`, `content/writing-prompts.json`, `content/day-01.json`, `js/session.js`, `js/content.js`
- Test: `tests/check-content.test.js`, `tests/session.test.js`

**Interfaces:**
- Consumes: `mark` from Task 2; the data shapes above.
- Produces:
  - `checkDay(day): string[]`, a list of problems, empty when good; the command line checks every file in `content/` and exits 1 on any problem
  - `course.json`: `{ readyDays: number[], weeks: [{ title, from, to }], days: [{ day, title } /* 60, titles from spec section 6 */] }`
  - `buildScreens(day, dueExercises: Exercise[]): Screen[]`, where `Screen = { step: 'quick'|'rule'|'practice'|'reading'|'writing'|'review'|'test'|'explain', kind: 'exercise'|'rule'|'offer-skip'|'reading'|'writing'|'explain', review: boolean, item }`
  - `quickTestPassed(correctCount: number): boolean`, true from 7
  - `testResult(day, correctById: Record<string, boolean>): { score: number, repeatDays: number[] }`
  - `loadCourse()`, `loadDay(n)`, `loadPrompts()`, and `loadExercises(ids): Promise<Exercise[]>`, which leaves out ids that no longer exist

- [ ] **Step 1: Write the failing tests**
  - `checkDay` reports one problem for each of: 7 quick questions, 11 practice exercises, a missing `reason`, 7 rule screens, a lesson without each of the parts `why`, `exceptions`, `mistakes` and `summary`, fewer than 4 `mistakes`, fewer than 15 rule examples, an example without `mr`, fewer than 3 `mr` boxes, no `link` in the rules, a link that points outside its words, a duplicate id, an id with the wrong day, `correct` outside `options`, an option without `reason`, an `arrange` answer that does not use exactly its `words`, a `gap` prompt without `___`, a `fix` prompt that is itself marked correct, and a test question without `covers`.
  - `buildScreens for a lesson`: 8 quick, 1 offer-skip, all rules, due exercises with `review: true`, 12 practice, 1 reading, 3 reading questions, 1 writing, in that order.
  - `buildScreens for a test`: due exercises, 20 questions, 1 explain.
  - `testResult`: 13 of 20 gives `score` 65 and `repeatDays` listing days where at least half of the questions were wrong; if no day qualifies, the day with most mistakes. 14 of 20 gives 70 and `[]`.
  - `loadExercises(['d01-p01', 'd01-p99'])` returns one exercise (stub `fetch`).
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the four code files. Then `npm test`. Expected: PASS.
- [ ] **Step 4:** Write `content/writing-prompts.json` with these prompts:
  1. Introduce yourself and your work.
  2. Describe a recent problem and how it was solved.
  3. Write an email asking a colleague for a report that is late.
  4. Is it better to work from home or from an office? Give reasons.
  5. Tell a short, funny story from your life.
- [ ] **Step 5:** Write `content/day-01.json` from the Day 1 row of the content brief below. Set `readyDays` to `[1]`.
- [ ] **Step 6:** Run `npm run check`. Expected: `day-01: OK`.
- [ ] **Step 7:** Commit: `add Day 1 content, checker and lesson order`.

#### Content brief for Days 1-6

| Day | Must teach | Reading |
|---|---|---|
| 1 | a / an / the: what the listener knows; four ways they can know; one of several or the only one; talking in general; few / a few, little / a little; most / most of the | An intern's "Please find attached file" |
| 2 | Abstract nouns ("honesty", "the honesty of the reply"); in hospital / in the hospital; job titles ("was made manager"); uncountable feedback, advice, research; names (the UK, the University of Pune) | A résumé with one word too many |
| 3 | Present perfect or past: result now, finished time, news then details; "I've worked" / "I worked"; been / gone; what each choice implies | A status meeting where one tense causes panic |
| 4 | discuss, emphasise, request, enter, approach, lack, comprise (no preposition); insist on, comply with, result in / from; explain it to me; suggest doing / that | Two teammates "discuss about" a contract |
| 5 | do the needful, revert, prepone, out of station, passed out, doubt / question, kindly; which are fine in India, which confuse people elsewhere, and what to say instead | A call with an overseas client |
| 6 | one of the people who are; neither; a number of / the number of; along with; team is / are; amounts (ten lakh rupees is) | A committee that can't agree, including its verbs |

Rules for every lesson:
- **Grammar is taught in full** (user, 2026-12-31: detailed, not time-wasting): 8-12 rule screens with the rule, why English works this way, exceptions, at least 4 common mistakes and a summary, and at least 15 examples with Marathi meanings.
- At least one rule screen uses threads. The home page shows the day's `hero` threads.
- Every lesson has something a good English speaker has probably not noticed. Nothing explains what a noun is.
- Practice uses at least four exercise types and at least five typed answers. Nothing from the quick test is repeated.
- Reading is 100-150 words and genuinely funny or useful.
- List every reasonable correct answer. Rewrite the prompt if there are more than about eight.
- Marathi avoids forms that assume the learner's gender where a neutral one is natural.

### Task 6: Play a lesson

**Files:**
- Create: `index.html`, `js/app.js`, `js/audio.js`, `js/exercises.js`, `js/screens/lesson.js`
- Modify: `css/style.css`

**Interfaces:**
- Consumes: everything produced by Tasks 2-5.
- Produces:
  - `go(screen: 'home'|'welcome'|'lesson'|'test'|'settings', params?)` from `app.js`, and `store`, with `store.state` and `store.update(newState)`, which also saves
  - `drawExercise(host: HTMLElement, exercise, { saved, onChecked(value, correct), onDispute(), onContinue(), continueLabel }): void`
  - `drawThreads(link): HTMLElement`, `el(tag, className, text)`, `button(text, className, onClick)`, `ask(message, yes, no): Promise<boolean>`
  - `speechReady(): Promise<boolean>` and `speak(text): void`

- [ ] **Step 1:** Build `drawExercise`. Arrange uses tap-to-add and tap-to-remove word buttons. The Check button is disabled while the answer is empty. Text fields set `autocapitalize="off" autocorrect="off" spellcheck="false" lang="en"`, so the phone does not fix the answer. Enter checks, then continues.
- [ ] **Step 2:** Build feedback: correct or wrong in words as well as colour, the differences, `reason` (for `choose`, the chosen option's reason and the correct option's), `mr`, and "Mine is also correct" on wrong typed answers.
- [ ] **Step 3:** Record an answer only when the learner continues, once per question. If they pressed "Mine is also correct", record it as correct and call `addDispute`.
- [ ] **Step 4:** Build `lesson.js` on `buildScreens`. Save the spot after every answer and, while writing, at most once a second. The dueIds are fixed when the day starts. Show the step name and a progress bar.
- [ ] **Step 5:** The skip offer shows the quick-test score. From 7 of 8 it offers "Skip this day" and "Do the lesson anyway"; below 7 it only continues to the lesson.
- [ ] **Step 6:** The writing step reveals the model answer and the checklist only after the learner has written something and pressed a button.
- [ ] **Step 7:** Build `audio.js`: prefer an `en-IN` voice, then `en-GB`, then any `en`. Wait for `voiceschanged` for at most 2 seconds. Hide the audio buttons if there is no English voice.
- [ ] **Step 8:** Play all of Day 1 in the browser at 360 px. Check: one wrong answer of each type; "Mine is also correct"; a reload in the middle of practice and in the middle of writing returns to the same place; keyboard only; no console errors.
- [ ] **Step 9:** Run `npm test`. Expected: PASS. Commit: `play a full lesson`.

### Task 7: Welcome, home and settings

**Files:**
- Create: `js/screens/welcome.js`, `js/screens/home.js`, `js/screens/settings.js`
- Modify: `js/app.js`, `css/style.css`

**Interfaces:**
- Consumes: `go` and `store` from Task 6; `dayStatus` and `nextDay` from Task 3; `exportText` and `importText` from Task 4.

- [ ] **Step 1:** Welcome: a short introduction, then the five prompts one at a time. Each can be left empty. Answers are saved to `writings.first`. This screen shows only when there is no saved progress.
- [ ] **Step 2:** Home: today's threads, then a button that says "Start today's lesson", or "Continue Day N" when a spot is saved. When `nextDay` is null, it says that this week is complete and more days are coming. The map shows 60 days by status, in words as well as colour; done, skipped and open days can be tapped.
- [ ] **Step 3:** Opening another day while a spot is saved asks before discarding that spot.
- [ ] **Step 4:** Settings: save progress to a file named `roj-english-YYYY-MM-DD.json`; load a file, asking before it replaces current progress; a plain message for each failure reason; start again, with a confirmation.
- [ ] **Step 5:** Show the `memory-only` and `damaged` warnings on the home page.
- [ ] **Step 6:** In the browser at 360 px: first visit, finish Day 1, export, start again, import, and confirm Day 1 is done. Import a text file and confirm it is refused and nothing changes.
- [ ] **Step 7:** Run `npm test`. Expected: PASS. Commit: `add welcome, home and settings`.
- [ ] **Step 8: STOP.** Ask the user to play Day 1 and check whether the Marathi sounds natural, whether the level is right, and how many minutes it took. Fix Day 1 and add what was learned to the content rules above before writing more lessons.

### Task 8: Days 2-6, and the test on Day 7

**Files:**
- Create: `content/day-02.json` to `content/day-07.json`, `js/screens/test.js`
- Modify: `content/course.json`, `js/app.js`

**Interfaces:**
- Consumes: `buildScreens` and `testResult` from Task 5; `drawExercise` with `showFeedback: false` from Task 6.

- [ ] **Step 1:** Write Days 2-6 one at a time from the content brief. After each one, run `npm run check` (expected: that day `OK`) and commit it: `add Day N`.
- [ ] **Step 2:** Write Day 7: 20 new questions, covering Days 1-6 with 3, 3, 3, 4, 4 and 3 questions. Use at least four exercise types.
- [ ] **Step 3:** Build `test.js`. Due mistakes come first, with normal feedback. The 20 questions give no feedback until the end. The last screen shows the score and every wrong answer with its differences, reason and "Mine is also correct", which updates the score. Answers are recorded when the learner leaves this screen.
- [ ] **Step 4:** Below 70, suggest `repeatDays` with links. In every case Day 7 counts as done.
- [ ] **Step 5:** Set `readyDays` to `[1,2,3,4,5,6,7]`. Run `npm test` and `npm run check`. Expected: PASS, and seven days `OK`.
- [ ] **Step 6:** Read every typed exercise again as a learner and try to write a correct answer that is not listed. Add each one found.
- [ ] **Step 7:** Play Days 2-7 once at 360 px. For Day 7, check a score below 70 and one above, and a reload in the middle of the test.
- [ ] **Step 8:** Commit: `add Day 7 test and complete Week 1`.

### Task 9: Offline use, and handing Week 1 to the user

**Files:**
- Create: `sw.js`, `manifest.webmanifest`, `icons/icon-192.png`, `icons/icon-512.png`, `start.cmd`, `README.md`
- Modify: `index.html`, `js/app.js`, `NOTES.md`, `C:\claudepro\docs\PROJECTS.md`
- Delete: `mockups/look.html`

- [ ] **Step 1:** Write `sw.js`. On install, save the page shell and every ready day. For each request, try the network first with `cache: 'no-store'` and update the saved copy; use the saved copy when offline.
- [ ] **Step 2:** Add the manifest (name "Roj English", `display: standalone`) and simple icons.
- [ ] **Step 3:** Offline check: open the site once, stop the server, reload, and start Day 3. Expected: it works.
- [ ] **Step 4:** Correction check: start the server, change one sentence in Day 3, and reload. Expected: the new sentence appears on the first reload. Undo the change.
- [ ] **Step 5:** Write `start.cmd`, which starts the server and opens `http://127.0.0.1:8090`, so the user can double-click it. If the server is already running, it only opens the page.
- [ ] **Step 6:** Run `npm test` and `npm run check`. Expected: PASS, and seven days `OK`.
- [ ] **Step 7:** Write `README.md` (how to start, test, and add a day). Update `NOTES.md` and the project's row in `PROJECTS.md`.
- [ ] **Step 8:** Commit: `add offline use and Week 1 hand-off`.
- [ ] **Step 9: STOP.** Give Week 1 to the user. Ask them to do every day in full, even when offered a skip, and to note anything too easy, too long or unclear. Their exported progress file shows which answers they disputed. Using it on a phone needs web hosting, so ask before setting that up.
