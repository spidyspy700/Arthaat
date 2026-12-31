import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chapters, halves, lessonNumber, lessonRange } from '../js/course.js';

test('fourteen chapters add up to sixty parts, grammar first, and each says what it is for', () => {
  assert.equal(chapters.length, 14);
  const [grammar, situations] = halves.map(([, , from]) => from - 1);
  assert.equal(grammar, 0);
  assert.equal(chapters.slice(0, situations).reduce((sum, [, parts]) => sum + parts, 0), 42);
  assert.equal(chapters.reduce((sum, [, parts]) => sum + parts, 0), 60);
  for (const [title, , does, mr] of chapters) assert.ok(title && does && mr, title);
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
