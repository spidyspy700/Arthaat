import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as progress from '../js/progress.js';

const { newState, recordAnswer, dueMistakes, finishDay, dayStatus, nextDay, saveSpot, addDays, localDate, addDispute } = progress;
const ready = [1, 2, 3, 4, 5, 6, 7];
const wrong = (state, id, today, review = false) => recordAnswer(state, id, false, { review, today });
const right = (state, id, today, review = true) => recordAnswer(state, id, true, { review, today });

test('a mistake returns after 1, then 3, then 7 days, then leaves', () => {
  let s = wrong(newState('2027-01-01'), 'd01-p01', '2027-01-01');
  assert.equal(s.mistakes[0].due, '2027-01-02');
  assert.deepEqual(dueMistakes(s, '2027-01-01'), []);
  assert.deepEqual(dueMistakes(s, '2027-01-02'), ['d01-p01']);
  s = right(s, 'd01-p01', '2027-01-02');
  assert.equal(s.mistakes[0].due, '2027-01-05');
  s = right(s, 'd01-p01', '2027-01-05');
  assert.equal(s.mistakes[0].due, '2027-01-12');
  s = right(s, 'd01-p01', '2027-01-12');
  assert.deepEqual(s.mistakes, []);
});
test('the wait counts from the day it was reviewed, not the day it was due', () => {
  const s = right(wrong(newState('2027-01-01'), 'd01-p01', '2027-01-01'), 'd01-p01', '2027-01-20');
  assert.equal(s.mistakes[0].due, '2027-01-23');
});
test('a wrong review goes back to step 0', () => {
  let s = right(wrong(newState('2027-01-01'), 'd01-p01', '2027-01-01'), 'd01-p01', '2027-01-02');
  s = wrong(s, 'd01-p01', '2027-01-05', true);
  assert.deepEqual(s.mistakes, [{ id: 'd01-p01', step: 0, due: '2027-01-06' }]);
});
test('a correct answer outside review leaves the list unchanged', () => {
  const s = wrong(newState('2027-01-01'), 'd01-p01', '2027-01-01');
  assert.deepEqual(right(s, 'd01-p01', '2027-01-03', false).mistakes, s.mistakes);
});
test('at most 6 are due, oldest first', () => {
  let s = newState('2027-01-01');
  for (const day of [8, 3, 5, 1, 7, 2, 6, 4]) s = wrong(s, `d01-p0${day}`, `2027-01-0${day}`);
  assert.deepEqual(dueMistakes(s, '2027-02-01'), [1, 2, 3, 4, 5, 6].map((n) => `d01-p0${n}`));
});
test('dates cross month and year ends', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(localDate(new Date(2027, 0, 1, 0, 5)), '2027-01-01');
  assert.equal(localDate(new Date(2027, 0, 1, 23, 55)), '2027-01-01');
});
test('finishing or skipping a day opens the next at once', () => {
  const s = newState('2027-01-01');
  assert.equal(dayStatus(s, 1, ready), 'open');
  assert.equal(dayStatus(s, 2, ready), 'locked');
  const done = finishDay(s, 1, { status: 'done', score: 80, today: '2027-01-01' });
  assert.equal(dayStatus(done, 1, ready), 'done');
  assert.equal(dayStatus(done, 2, ready), 'open');
  const skipped = finishDay(done, 2, { status: 'skipped', score: 88, today: '2027-01-01' });
  assert.equal(dayStatus(skipped, 2, ready), 'skipped');
  assert.equal(dayStatus(skipped, 3, ready), 'open');
  assert.equal(dayStatus(skipped, 8, ready), 'soon');
});
test('finishing a finished day again keeps the best score and never makes it skipped', () => {
  let s = finishDay(newState('2027-01-01'), 1, { status: 'done', score: 80, today: '2027-01-01' });
  s = finishDay(s, 1, { status: 'skipped', score: 60, today: '2027-01-02' });
  assert.equal(s.days['1'].status, 'done');
  assert.equal(s.days['1'].score, 80);
  s = finishDay(s, 1, { status: 'done', score: 95, today: '2027-01-03' });
  assert.equal(s.days['1'].score, 95);
});
test('nextDay is null when every ready day is complete', () => {
  let s = newState('2027-01-01');
  assert.equal(nextDay(s, [1, 2]), 1);
  s = finishDay(s, 1, { status: 'done', score: 80, today: '2027-01-01' });
  assert.equal(nextDay(s, [1, 2]), 2);
  s = finishDay(s, 2, { status: 'skipped', score: 90, today: '2027-01-01' });
  assert.equal(nextDay(s, [1, 2]), null);
});
test('spot survives JSON, and finishing the day clears it', () => {
  const spot = { day: 1, index: 12, dueIds: ['d01-p02'], answers: { 3: { value: 'an', correct: true } }, draft: 'I am wri' };
  const s = JSON.parse(JSON.stringify(saveSpot(newState('2027-01-01'), spot)));
  assert.deepEqual(s.spot, spot);
  assert.equal(finishDay(s, 1, { status: 'done', score: 80, today: '2027-01-01' }).spot, null);
});
test('the state passed in is never changed', () => {
  const s = wrong(newState('2027-01-01'), 'd01-p01', '2027-01-01');
  const before = JSON.stringify(s);
  wrong(s, 'd01-p02', '2027-01-01');
  right(s, 'd01-p01', '2027-01-02');
  finishDay(s, 1, { status: 'done', score: 80, today: '2027-01-01' });
  addDispute(s, 'd01-p01', 'mine', '2027-01-01');
  assert.equal(JSON.stringify(s), before);
});

test('questions can be asked once more on a chosen day: right ends it, wrong starts the usual waits', () => {
  const missed = progress.recordAnswer(progress.newState('2027-01-01'), 'q4', false, { review: false, today: '2027-01-01' });
  const s = progress.comeBack(missed, ['q4', 'q9'], '2027-01-08');
  assert.deepEqual(s.mistakes, [{ id: 'q4', step: 0, due: '2027-01-02' }, { id: 'q9', step: 2, due: '2027-01-08' }]); // a missed one keeps its own days
  assert.deepEqual(progress.recordAnswer(s, 'q9', true, { review: true, today: '2027-01-08' }).mistakes.map((m) => m.id), ['q4']);
  assert.deepEqual(progress.recordAnswer(s, 'q9', false, { review: true, today: '2027-01-08' }).mistakes.at(-1), { id: 'q9', step: 0, due: '2027-01-09' });
});
