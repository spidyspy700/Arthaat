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
| `+ whole`, `b` | chapters 10-14: title, lead; then text, what it does, lesson id |
| `=` | a step: id, title, Marathi title, marked word, drawing, short name |
| `m`, `l`, `u`, `v`, `also`, `k` | model (Marathi, English, notice); threads `mr;mr > en;en > 0-1! 1-0 ^1`; reason in Marathi; in English; an exception (English, Marathi); takeaway |
| `g` (twice) | grown sentence, the added part, note, Marathi |
| `x` (twice), `X` (once) | wrong, right, why, Marathi. `X` is the one fluent speakers make |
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
