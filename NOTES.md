# Roj English (working name)

← Back to [area](../CLAUDE.md) · Index: [PROJECTS.md](../../docs/PROJECTS.md)

## Goal
A free website that takes Marathi speakers from good English to precise, polished and witty English, in
two 30-day parts, 30 minutes a day. The site is in English with Marathi meanings. The user is the first learner.

## Status (2026-12-31)
The user rejected the first look: too basic and too much Marathi. New sample screens and a new Part 1
syllabus are made; waiting for the user's yes. Work is on branch `week-1`.

## Decisions
- 2026-12-31 — Two 30-day parts: basics, then corporate English, style and humour — chosen by the user
  over one 30-day course or a topic library.
- 2026-12-31 — No AI features in the website — user's decision.
- 2026-12-31 — English-first site at upper-intermediate to advanced level, with ample Marathi for meaning.
  No basic grammar — the user already has good English.

- 2026-12-31 — The user rejected the third look (Paithani colours, serif fonts, side menu copied from the
  forecasting page): use the `frontend-design` skill, but design this page for itself. They like the second
  look's colours and system fonts (navy, Marathi magenta, marigold, pale blue paper). Keep those.
- 2026-12-31 — Fourth look, waiting for the user's yes: the sentence in two languages leads the page. Set the
  situation above it, change the marigold word below it, and see the listener's reply and the Marathi meaning.
  Each idea is two steps: change the sentence, then examples and a question.
- 2026-12-31 — The user asked for a side pane that shows which lesson they are on, and for orange in the theme.
  Pane: today's steps on one thread, then the rest of the week; behind "All lessons" below 600px. Orange means
  "you": progress, the current step and Continue. Marigold stays for the word being learned.

- 2026-12-31 — The user rejected orange as an extra accent ("just fitting in the colour"). New rule: one strong
  colour owns one big area, the ground under the sentence being worked on; one filled button per screen;
  Marathi always has its own colour. Three themes in the preview (top bar), waiting for the user's choice:
  Hapus mango (recommended), Warli wall, Evening. After the choice, delete the other two and the top bar.
  Guidance read, not installed: `better-colors` (jakubkrehel/skills, MIT) and `colorize` (pbakaus/impeccable).

## Next steps
**Resume here:** PAUSED by the user (Tasks 1-3 of the plan are done). Get their yes on the rebuilt Day 1 preview
(`mockups/day-1.html`), then change the plan's Tasks 5-8 to this page shape (two steps per idea: change the
sentence, then examples and a question), and start Task 4.

## Files
- [Design](docs/superpowers/specs/2026-12-31-english-from-marathi-design.md) — full design and 60-day syllabus
- [Plan: look and Week 1](docs/superpowers/plans/2026-12-31-look-and-week-1.md) — nine tasks, with three stops for the user

## Open notes from the user
- 2026-12-31 — The user's own sentences were only an example. Keep the course aimed at making good speakers
  advanced; do not build it around their mistakes.
- 2026-12-31 — For office workers and students starting college. The amount and use of Marathi in the second
  sample is right.
- 2026-12-31 — Grammar lessons must be detailed, so the site is not a waste of time. Lesson rules in the plan
  changed to match: 8-12 rule screens with reasons, exceptions and common mistakes.
