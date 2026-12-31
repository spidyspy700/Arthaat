import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chapters, lessons } from '../js/course.js';
import { allDue, blank, nextUp, readStore, firstWords, keepFirst } from '../js/shelf.js';

const ids = ['1-1', '1-2'], today = '2027-01-10';
const store = (over = {}, mistakes = []) => { const s = { ...blank(today), ...over }; return { ...s, progress: { ...s.progress, mistakes } }; };
const shelf = (one, two) => ({ '1-1': one ?? store(), '1-2': two ?? store() });

test('every ready lesson has a file with the same id and title, inside its chapter', () => {
  for (const { id, title } of lessons) {
    const file = new URL(`../lessons/${id}.json`, import.meta.url);
    assert.ok(existsSync(file), id);
    const lesson = JSON.parse(readFileSync(file, 'utf8'));
    assert.equal(lesson.id, id);
    assert.equal(lesson.title, title);
    assert.ok(Number(id.split('-')[1]) <= chapters[lesson.chapter - 1][1]);
  }
});

test('a first visit starts lesson 1', () => assert.deepEqual(nextUp(ids, shelf(), today), { kind: 'start', id: '1-1' }));

test('a half-done lesson continues', () => assert.deepEqual(nextUp(ids, shelf(store({ done: ['test'] })), today), { kind: 'continue', id: '1-1' }));

test('on the day lesson 1 is finished, lesson 2 is next', () =>
  assert.deepEqual(nextUp(ids, shelf(store({ done: ['minute'], finishedOn: today })), today), { kind: 'start', id: '1-2' }));

test('the next day opens with revision of the lesson finished last', () => {
  const both = shelf(store({ finishedOn: '2027-01-08' }), store({ finishedOn: '2027-01-09' }));
  assert.deepEqual(nextUp(ids, both, today), { kind: 'revise', id: '1-2' });
});

test('two lessons finished on one day are revised latest first', () => {
  const both = shelf(store({ finishedOn: '2027-01-09' }), store({ finishedOn: '2027-01-09' }));
  assert.equal(nextUp(ids, both, today).id, '1-2');
});

test('one revision a day: after it, the next lesson', () => {
  const s = shelf(store({ finishedOn: '2027-01-09', revisedOn: today }, [{ id: 't1', step: 0, due: today }]));
  assert.deepEqual(nextUp(ids, s, today), { kind: 'start', id: '1-2' });
});

test('a lesson that has been revised comes back only for old mistakes that are due', () => {
  const revised = { finishedOn: '2027-01-05', revisedOn: '2027-01-06' };
  assert.equal(nextUp(ids, shelf(store(revised)), today).kind, 'start');
  assert.deepEqual(nextUp(ids, shelf(store(revised, [{ id: 't1', step: 1, due: today }])), today), { kind: 'mistakes', id: '1-1' });
});

test('going over old mistakes in a half-done lesson does not use up its own revision', () => {
  const s = shelf(store({ revisedOn: '2027-01-09', finishedOn: '2027-01-09' }));
  assert.deepEqual(nextUp(ids, s, today), { kind: 'revise', id: '1-1' });
});

test('when every lesson is finished, the last one can be opened again', () => {
  const s = shelf(store({ finishedOn: today }), store({ finishedOn: today }));
  assert.deepEqual(nextUp(ids, s, today), { kind: 'again', id: '1-2' });
});

test('old mistakes come from all lessons, oldest first, six at most, even when ids are the same', () => {
  const a = store({}, [{ id: 't1', step: 0, due: '2027-01-09' }, { id: 't2', step: 0, due: '2027-01-11' }]);
  const b = store({}, [{ id: 't1', step: 0, due: '2027-01-08' }]);
  const progress = (s) => Object.fromEntries(Object.entries(s).map(([id, x]) => [id, x.progress]));
  assert.deepEqual(allDue(progress(shelf(a, b)), today), [{ lesson: '1-2', id: 't1' }, { lesson: '1-1', id: 't1' }]);
  const many = store({}, Array.from({ length: 9 }, (_, i) => ({ id: `x${i}`, step: 0, due: today })));
  assert.equal(allDue(progress(shelf(many, b)), today).length, 6);
});

test('saved work is read back; damaged or blocked storage starts empty', () => {
  const kept = JSON.stringify({ done: ['test'] });
  assert.deepEqual(readStore({ getItem: (k) => (k === 'roj-lesson-1-1' ? kept : null) }, '1-1', today).done, ['test']);
  assert.deepEqual(readStore({ getItem: () => '{broken' }, '1-1', today).done, []);
  assert.deepEqual(readStore({ getItem: () => { throw new Error('blocked'); } }, '1-1', today).done, []);
  assert.deepEqual(readStore({ getItem: () => 'null' }, '1-1', today).progress.mistakes, []);
});

test('a chapter test has no revision of its own: only its questions come back, on their day', () => {
  const over = { finishedOn: '2027-01-09', skipRevision: true };
  assert.deepEqual(nextUp(ids, shelf(store(over)), today), { kind: 'start', id: '1-2' });
  assert.deepEqual(nextUp(ids, shelf(store(over, [{ id: 'q4', step: 2, due: today }])), today), { kind: 'mistakes', id: '1-1' });
});

test('the first writing is kept when lesson 1 is done, and later changes don’t touch it', () => {
  const s = { ...blank(today), drafts: { College: 'We met.', Work: '  ' } };
  keepFirst(s);
  assert.deepEqual(firstWords(s), [['College', 'We met.']]);
  s.drafts.College = 'Changed.'; keepFirst(s);
  Object.assign(s, blank(today)); // “Do this lesson again”
  assert.deepEqual(firstWords(s), [['College', 'We met.']]);
});

test('lesson 60 finds writing from before it was kept, or nothing at all', () => {
  assert.deepEqual(firstWords({ ...blank(today), drafts: { Work: 'I called.' } }), [['Work', 'I called.']]);
  assert.deepEqual(firstWords(blank(today)), []);
  const empty = blank(today); keepFirst(empty);
  assert.equal(empty.first, undefined);
});
