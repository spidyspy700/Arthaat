import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chapters, groups, lessonNumber, lessonRange } from '../js/course.js';

test('fourteen chapters add up to sixty parts, grammar first, and each says what it is for', () => {
  assert.equal(chapters.length, 14);
  assert.equal(chapters.slice(0, 9).reduce((sum, [, parts]) => sum + parts, 0), 42);
  assert.equal(chapters.reduce((sum, [, parts]) => sum + parts, 0), 60);
  for (const [title, , does, mr] of chapters) assert.ok(title && does && mr, title);
});

test('the menu has five groups in course order, and situations start a group of their own', () => {
  const firsts = groups.map(([, , from]) => from);
  assert.deepEqual(firsts, [1, 4, 7, 10, 13]);
  for (const [title, mr] of groups) assert.ok(title && /[\u0900-\u097f]/.test(mr), title);
});

test('every page can open the menu', () => {
  for (const file of ['index.html', 'mockups/lesson.html']) assert.match(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), /data-menu/, file);
});

test('lessons are numbered straight through the course, so no number is used twice', () => {
  const all = chapters.flatMap(([, count], c) => Array.from({ length: count }, (_, i) => lessonNumber(`${c + 1}-${i + 1}`)));
  assert.deepEqual(all, Array.from({ length: 60 }, (_, i) => i + 1));
  assert.deepEqual(lessonRange(0), [1, 4]);
  assert.deepEqual(lessonRange(1), [5, 12]);
  assert.deepEqual(lessonRange(13), [59, 60]);
});

test('the lesson number is the only count a learner sees: no parts, no steps', () => {
  for (const file of ['index.html', 'mockups/lesson.html']) {
    const text = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    assert.doesNotMatch(text, /\b(part|step|revision) (\d|\$\{)|(\d+|\}) (parts|steps)\b|toMr\(/i, file);
  }
});
