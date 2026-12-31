import test from 'node:test';
import assert from 'node:assert/strict';
import { chapters, halves } from '../js/course.js';

test('fourteen chapters add up to sixty parts, grammar first, and each says what it is for', () => {
  assert.equal(chapters.length, 14);
  const [grammar, situations] = halves.map(([, , from]) => from - 1);
  assert.equal(grammar, 0);
  assert.equal(chapters.slice(0, situations).reduce((sum, [, parts]) => sum + parts, 0), 42);
  assert.equal(chapters.reduce((sum, [, parts]) => sum + parts, 0), 60);
  for (const [title, , does, mr] of chapters) assert.ok(title && does && mr, title);
});
