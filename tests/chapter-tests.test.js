import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { mark } from '../js/marking.js';
import { ready, tally } from '../js/chapter-test.js';
import { chapters, lessons } from '../js/course.js';

const read = (id) => JSON.parse(readFileSync(new URL(`../lessons/${id}.json`, import.meta.url), 'utf8'));
const tests = readdirSync(new URL('../lessons/', import.meta.url)).filter((f) => f.endsWith('.json')).map((f) => read(f.slice(0, -5))).filter((l) => l.kind === 'test');
const words = (text) => text.split(/\s+/).filter(Boolean).length;

test('chapter 1 ends with a test', () => {
  assert.ok(tests.some((t) => t.id === '1-4'));
  assert.ok(lessons.some((l) => l.id === '1-4'));
});

for (const t of tests) {
  const others = lessons.map((l) => l.id).filter((id) => id.startsWith(`${t.chapter}-`) && id !== t.id).map(read), say = t.questions.filter((q) => q.type === 'type' && q.quoteMr);

  test(`${t.id}: it's the chapter's last lesson, and asks once about every step of the chapter`, () => {
    assert.equal(t.id, `${t.chapter}-${chapters[t.chapter - 1][1]}`);
    const steps = others.flatMap((l) => l.ideas.map((i) => `${l.id}#${i.id}`)), asked = t.questions.map((q) => q.checks.join('#'));
    assert.equal(new Set(asked).size, asked.length);
    const maps = others.filter((l) => l.map).map((l) => l.id); // an overview is tested through the lessons it introduces
    for (const step of steps.filter((s) => !maps.includes(s.split('#')[0]))) assert.ok(asked.includes(step), step);
    for (const [id, step] of t.questions.map((q) => q.checks)) assert.ok(step === 'words' || steps.includes(`${id}#${step}`), step);
  });

  test(`${t.id}: at least half the questions start from a Marathi thought, because that is the skill`, () => assert.ok(say.length >= t.questions.length / 2));

  test(`${t.id}: every question can be answered, and its shown mistake is not accepted`, () => {
    assert.equal(new Set(t.questions.map((q) => q.id)).size, t.questions.length);
    for (const q of t.questions) {
      if (q.type === 'choose') {
        assert.ok(q.options.every((o) => o.text && o.reason), q.id);
        assert.ok(words(q.options[q.correct].text) <= Math.max(...q.options.filter((_, i) => i !== q.correct).map((o) => words(o.text))) + 1, q.id);
      } else {
        assert.ok(q.reason && q.accepted.length, q.id);
        for (const a of q.accepted) assert.ok(mark(q, a).correct, a);
        if (!q.quoteMr) assert.equal(mark(q, q.quote).correct, false, q.id);
      }
    }
  });

  test(`${t.id}: every question is new, so nobody can answer from memory`, () => {
    const seen = others.map((l) => JSON.stringify(l)).join('\n');
    for (const q of t.questions) for (const text of [q.quote, q.accepted?.[0], ...(q.options ?? []).map((o) => o.text)]) assert.ok(!text || !seen.includes(text), `${q.id}: ${text}`);
  });

  test(`${t.id}: the screens show every question once`, () => assert.deepEqual(t.screens.flatMap((s) => s.questions), t.questions.map((q) => q.id)));

  test(`${t.id}: the example message keeps to the length it asks for`, () => {
    const [low, high] = t.write.versions[0].task.match(/(\d+) to (\d+) words/).slice(1).map(Number), n = words(t.write.versions[0].model.join(' '));
    assert.ok(n >= low && n <= high, `${n} words`);
  });

  test(`${t.id}: each thought is said plainly, with polish and with wit, and each line has its moment`, () => {
    assert.equal(t.ways.list.length, 3);
    for (const w of t.ways.list) {
      assert.ok(w.mr && w.plain && w.ask && w.why, w.mr);
      assert.deepEqual(w.lines.map((l) => l.kind).sort(), ['polished', 'witty']);
      assert.ok(w.lines.every((l) => l.text && l.fits) && w.lines.some((l) => l.kind === w.fits), w.mr);
    }
    assert.ok(t.ways.own.mr && ['plain', 'polished', 'witty'].every((k) => t.ways.own.ours[k]));
  });

  test(`${t.id}: the questions that come back a week later start from Marathi`, () => {
    assert.equal(t.later.length, 3);
    for (const id of t.later) assert.ok(say.some((q) => q.id === id), id);
  });
}

test('the result counts first answers, and never calls an unanswered question wrong', () => {
  const qs = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  assert.deepEqual(tally(qs, { a: true, b: false }), { right: 1, tried: 2, steps: ['yes', 'look', 'open'] });
  assert.deepEqual(tally(qs, undefined), { right: 0, tried: 0, steps: ['open', 'open', 'open'] });
});

test('ready for the next chapter means eight of ten', () => {
  assert.equal(ready(8, 10), true);
  assert.equal(ready(7, 10), false);
});
