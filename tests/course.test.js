import test from 'node:test';
import assert from 'node:assert/strict';
import { chapters } from '../js/course.js';

test('twelve chapters add up to sixty parts, and each says what it is for', () => {
  assert.equal(chapters.length, 12);
  assert.equal(chapters.reduce((sum, [, parts]) => sum + parts, 0), 60);
  for (const [title, , does] of chapters) assert.ok(title && does, title);
});
