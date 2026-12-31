// What the learner has done in each lesson, and what comes next.
import { dueMistakes, newState } from './progress.js';

export const storeKey = (id) => `roj-lesson-${id}`; // keeps the first working name, so nobody loses their progress
export const blank = (today) => ({ progress: newState(today), done: [], finishedOn: null, revisedOn: null, spot: null, drafts: {} });

export function readStore(storage, id, today) {
  try { return { ...blank(today), ...JSON.parse(storage.getItem(storeKey(id))) }; } catch { return blank(today); } // damaged or blocked
}

// What people wrote in lesson 1, kept as it was, so that lesson 60 can show how far they've come.
const written = (texts = {}) => Object.entries(texts).filter(([, text]) => typeof text === 'string' && text.trim());
export function keepFirst(store) { if (!store.first && written(store.drafts).length) store.first = { ...store.drafts }; }
export const firstWords = (store) => written(store.first ?? store.drafts);

// One revision a day: the lesson finished last, or else old mistakes that are due. Then the first unfinished lesson.
// A chapter test sets skipRevision: it has no revision of its own, only questions that come back.
const revised = (s) => s.revisedOn && s.revisedOn > s.finishedOn; // going over mistakes before finishing doesn't count
export function nextUp(ids, stores, today) {
  if (!ids.some((id) => stores[id].revisedOn === today)) {
    const waiting = ids.filter((id) => stores[id].finishedOn && stores[id].finishedOn < today && !revised(stores[id]) && !stores[id].skipRevision);
    const last = waiting.reduce((best, id) => (!best || stores[id].finishedOn >= stores[best].finishedOn ? id : best), null);
    if (last) return { kind: 'revise', id: last };
    const due = ids.find((id) => dueMistakes(stores[id].progress, today).length);
    if (due) return { kind: 'mistakes', id: due };
  }
  const open = ids.find((id) => !stores[id].finishedOn);
  if (!open) return { kind: 'again', id: ids.at(-1) };
  return { kind: stores[open].done.length ? 'continue' : 'start', id: open };
}

// Old mistakes from every lesson. Exercise ids repeat between lessons, so each comes with its lesson.
export function allDue(progress, today, limit = 6) {
  return Object.entries(progress)
    .flatMap(([lesson, state]) => state.mistakes.filter((m) => m.due <= today).map((m) => ({ lesson, id: m.id, due: m.due })))
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, limit)
    .map(({ lesson, id }) => ({ lesson, id }));
}
