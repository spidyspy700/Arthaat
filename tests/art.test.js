import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { art } from '../js/art.js';
import { scenes } from '../js/scenes.js';
import { lessons } from '../js/course.js';

const used = (value) => (value && typeof value === 'object' ? [...(typeof value.art === 'string' ? [value.art] : []), ...Object.values(value).flatMap(used)] : []);

test('every drawing a lesson asks for exists', async () => {
  for (const { id } of lessons) for (const name of used(JSON.parse(await readFile(`lessons/${id}.json`, 'utf8')))) assert.ok(art[name], `${id}: ${name}`);
});

test('every lesson opens with a scene of its own', async () => {
  const seen = [];
  for (const { id } of lessons) {
    const { goal } = JSON.parse(await readFile(`lessons/${id}.json`, 'utf8'));
    assert.ok(scenes[goal.scene]?.name, `${id}: ${goal.scene}`);
    seen.push(goal.scene);
  }
  assert.equal(new Set(seen).size, seen.length);
});
