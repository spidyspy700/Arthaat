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

test('the landing page can show a sample from lesson 1: a sentence, the reason, a takeaway and one question to choose from', async () => {
  const [idea] = JSON.parse(await readFile('lessons/1-1.json', 'utf8')).ideas;
  assert.ok(idea.understand.loom && idea.understand.mr && idea.takeaway.length === 2);
  assert.equal(idea.try[0].type, 'choose');
});

test('every drawing and lesson piece the landing page names exists', async () => {
  const html = await readFile('index.html', 'utf8');
  const names = [...html.matchAll(/art: '(\w+)'/g)].map((m) => m[1]);
  assert.equal(names.length, 6);
  for (const name of names) assert.ok(art[name], name);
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
