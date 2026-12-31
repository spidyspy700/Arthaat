// Everything the site remembers about a learner. Pure: each function returns a new state.

const WAITS = [1, 3, 7]; // days until a mistake comes back

export function localDate(date = new Date()) {
  const two = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

export function addDays(ymd, count) {
  const [year, month, day] = ymd.split('-').map(Number);
  return localDate(new Date(year, month - 1, day + count));
}

export function newState(today) {
  return { version: 1, startedOn: today, writings: { first: [] }, days: {}, mistakes: [], disputed: [], spot: null };
}

export function recordAnswer(state, id, correct, { review, today }) {
  const known = state.mistakes.find((item) => item.id === id);
  if (correct && !(review && known)) return state;
  const others = state.mistakes.filter((item) => item.id !== id);
  const step = correct ? known.step + 1 : 0;
  if (step >= WAITS.length) return { ...state, mistakes: others };
  return { ...state, mistakes: [...others, { id, step, due: addDays(today, WAITS[step]) }] };
}

// Asks something once more on a chosen day, even if it was right. A missed one is already coming back on its own days.
export function comeBack(state, ids, due) {
  const waiting = new Set(state.mistakes.map((item) => item.id));
  return { ...state, mistakes: [...state.mistakes, ...ids.filter((id) => !waiting.has(id)).map((id) => ({ id, step: WAITS.length - 1, due }))] };
}

export function dueMistakes(state, today, limit = 6) {
  return state.mistakes
    .filter((item) => item.due <= today)
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, limit)
    .map((item) => item.id);
}

export function finishDay(state, day, { status, score, today }) {
  const before = state.days[day];
  const record = {
    status: before?.status === 'done' ? 'done' : status,
    finishedOn: today,
    score: before?.score == null ? score : Math.max(before.score, score ?? 0),
  };
  return { ...state, days: { ...state.days, [day]: record }, spot: null };
}

export function dayStatus(state, day, readyDays) {
  if (!readyDays.includes(day)) return 'soon';
  if (state.days[day]) return state.days[day].status;
  return day === Math.min(...readyDays) || state.days[day - 1] ? 'open' : 'locked';
}

export function nextDay(state, readyDays) {
  return readyDays.find((day) => !state.days[day]) ?? null;
}

export const saveSpot = (state, spot) => ({ ...state, spot });
export const clearSpot = (state) => ({ ...state, spot: null });
export const addDispute = (state, id, answer, today) => ({ ...state, disputed: [...state.disputed, { id, answer, on: today }] });
