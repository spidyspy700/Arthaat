# How to write a lesson

← Back to [project notes](../NOTES.md) · The content rules are in the [lesson plan](superpowers/specs/2026-12-31-lesson-plan.md), sections 5 and 6.

Lessons from 2-1 on are written as short scripts in `lessons/source/`. `python tools/build-lessons.py 2-1` turns one into `lessons/2-1.json`
and `tests/fair/2-1.json`. Never edit those two by hand. Then add the lesson to `js/course.js`, and run `node --test`.

One line, one thing. The first word says what it is; ` | ` separates its fields. `//` at the start is a note. Straight quotes become curly. `**word**` is a main word.
`[a/b]` in an answer means either one, `[a/]` means optional, and ` // ` starts another whole answer.

| Line | Fields |
|---|---|
| `title`, `scene`, `lead` | English and Marathi; a name from `js/scenes*.js` (each used once); the introduction |
| `hook`, `hookloom`, `hookwhy` | Marathi, `*right`, wrong; threads; the reason in Marathi |
| `tense` | `tense simple:past, continuous:past`: where the lesson sits in the tense table (chapter 2) |
| `+ map` | lesson 5 only: the tense table (its rows are in `js/tenses.js`). Title, Marathi title, drawing, lead, Marathi note; then its questions |
| `+ whole`, `b` | chapters 10-14: title, lead; then text, what it does, lesson id |
| `=` | a step: id, title, Marathi title, marked word, drawing, short name |
| `m`, `l`, `u`, `v`, `also`, `k` | model (Marathi, English, notice); threads `mr;mr > en;en > 0-1! 1-0 ^1`; reason in Marathi; in English; an exception (English, Marathi); takeaway |
| `g` (twice) | grown sentence, the added part, note, Marathi |
| `x` (twice), `X` (once) | wrong, right, why, Marathi. `X` is the one fluent speakers make |
| `contrast` | optional, after `lead`: Marathi prompt, answer A, answer B, Marathi note ("Try another example" on the goal page) |
| `hd`, `hr` | what you'll hear in serials: lead; then English, note, Marathi |
| `c`, then `*` and `-` | choose: question; right and wrong options with reasons. They're shuffled |
| `a` | arrange: Marathi, `tile ; tile ; tile.` in the right order, reason, other answers. They're shuffled |
| `f` / `s` | correct / say it from Marathi: sentence, answers, reason, instruction |
| `ok` / `no` | under an exercise: other good answers, and wrong ones that must stay wrong |
| `+ read` | title, drawing, lead; then `p` paragraphs, `gl` meanings, `j` the joke, three `c` |
| `+ words` | eight `w`: English, Marathi, how they differ, words in the story, example; then exercises |
| `+ write` | title, drawing, lead; `t` name and task, `y` model lines, `n` plan (Marathi, English), `h` checks |
| `+ speak` | title, lead; `sp` and `sq` (name, answer), `sm` Marathi note, `n`, `h` |
| `+ test`, `+ revision` | five exercises; `r` (step, question, answer, Marathi) for each step and `words`, then new sentences |

A chapter test starts with `kind test`: `screen` (title, lead), questions each followed by `@ lesson step`, `write` (title, drawing, lead, task with “60 to 80 words”), `y`, `n`, `h`,
three `way` (Marathi, plain, question, `polished` or `witty`) with `wp`, `ww` (line, when) and `wy`, `own` (Marathi, plain, polished, witty, note, takeaway in both languages), `later` (three question ids), `ready`.

## What the checks usually catch

- `u` and `v`: at most three sentences each, and "..." counts as one. Mark at most three main words in a line, never most of it. `also` needs a `**mark**`, like every explanation over 60 characters.
- The right option is at most one word longer than the longest wrong one.
- The first `g` is the model plus its added part, so a model of two sentences grows at its end.
- The words in a `w` line's fourth field must be in the story, exactly. The hook's sentences appear nowhere else in the lesson.
- No word partner is used twice in the course: `grep -h "^w " lessons/source/*.txt | cut -d'|' -f1`, and look in `lessons/1-*.json` too.
- `later` in a chapter test: three questions of the kind `s`.
- A chapter test needs one question for each step of its chapter; `@ 4-3 words` is allowed too.

## Choices already made

- Everyday people: Rohan, Aisha, Meera, Sagar, Omkar, Tanvi, Nikhil, Isha, Aaji. British spelling. No long dashes. The joke in the story comes from the grammar point itself.
- The first question of a story is never harder than the story. The last two test questions, and one or more in revision, come from earlier lessons ("From lesson 18: ...", counted 1 to 60).
- Every opening scene is used. A new lesson needs a new drawing in `js/scenes.js`.
- Style (from Codex's pilots, 2027-01-01): short, situation-first leads; brief reasons; a `+ speak` in every lesson: a plain answer, a fuller one that uses the lesson's grammar, and why the second works.

**Compare (`x`, `X`)** is read in this order: Marathi, the weaker sentence, its reason, the right sentence. So the reason speaks about the sentence above it and leads to the one below. If the first sentence is correct English and only heavy, stiff or unkind, end the line with `| better`: the page then says "Could be better", not "Wrong".

**The new page order (agreed 2027-01-01, in every chapter).** `order new` under `scene` turns it on (`compareFirst: true` in chapter 1, which has no scripts). Page 1, understand: the Marathi thought and its English, why (Marathi open, English one tap away), Compare, then the rule, said once. Page 2, use: grow the sentence, try. So the Marathi "why" gives the reason and leaves the rule to "Take away"; `notice` is only for naming the parts; the opening question tests something this lesson teaches; Compare begins with the usual Marathi order. Before moving another lesson over, read it from top to bottom as a learner.
Moving a lesson: `order new`; a `lead` that is one small situation, fits the picture and leads into the opening question; `m` without its third part; `u` with the reason only; `k` as a full rule that stands alone; no "people say this" in an `X` reason, because the box already says it. `also` appears after the rule, as "Good to know".
