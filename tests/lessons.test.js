import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { mark } from '../js/marking.js';

const folder = new URL('../lessons/', import.meta.url);
const lessons = readdirSync(folder).filter((f) => f.endsWith('.json')).map((f) => [f, JSON.parse(readFileSync(new URL(f, folder), 'utf8'))]);
const exercises = (lesson) => [...lesson.test, ...lesson.ideas.flatMap((i) => i.try), ...lesson.read.ask, ...lesson.words.ask, ...lesson.revision.fresh];
const bare = (text) => text.toLowerCase().replace(/[.,?!]/g, '').split(/\s+/).sort().join(' ');

test('there is at least one lesson', () => assert.ok(lessons.length));

for (const [file, lesson] of lessons) {
  test(`${file}: every exercise has its own id, an answer and a reason`, () => {
    const ids = [...exercises(lesson), ...lesson.revision.recall].map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.every(Boolean));
    for (const x of exercises(lesson)) {
      if (x.type === 'choose') {
        assert.ok(x.options[x.correct], x.id);
        assert.ok(x.options.every((o) => o.text && o.reason), x.id);
      } else {
        assert.ok(['type', 'arrange'].includes(x.type), x.id);
        assert.ok(x.accepted.length && x.reason, x.id);
      }
    }
  });

  test(`${file}: every accepted answer is marked correct, and the shown mistake is not`, () => {
    for (const x of exercises(lesson).filter((e) => e.accepted)) {
      for (const answer of x.accepted) assert.ok(mark(x, answer).correct, `${x.id}: ${answer}`);
      if (x.quote && !x.quoteMr) assert.equal(mark(x, x.quote).correct, false, x.id);
    }
  });

  test(`${file}: word tiles can build every accepted order, and do not start in one`, () => {
    for (const x of exercises(lesson).filter((e) => e.type === 'arrange')) {
      for (const answer of x.accepted) assert.equal(bare(x.parts.join(' ')), bare(answer), `${x.id}: ${answer}`);
      assert.equal(mark(x, x.parts.join(' ')).correct, false, x.id);
    }
  });

  test(`${file}: every idea has all four steps, with Marathi, and a question to remember it by`, () => {
    for (const idea of lesson.ideas) {
      assert.ok(idea.see.length >= 3 && idea.avoid.length >= 3 && idea.try.length >= 4, idea.id);
      assert.ok(idea.understand.en && idea.understand.mr, idea.id);
      assert.ok(idea.see.every((row) => row.length === 3 && row.every(Boolean)), idea.id);
      assert.ok(lesson.revision.recall.some((r) => r.idea === idea.id), idea.id);
    }
  });

  test(`${file}: revision never repeats a sentence from the lesson`, () => {
    const seen = new Set([...lesson.test, ...lesson.ideas.flatMap((i) => i.try), ...lesson.words.ask].flatMap((x) => [x.quote, x.ask, ...(x.accepted ?? [])]));
    for (const x of lesson.revision.fresh) for (const text of [x.quote, ...(x.accepted ?? [])]) assert.ok(!text || !seen.has(text), `${x.id}: ${text}`);
  });

  test(`${file}: eight words, each met in the lesson, with Marathi and an example, and remembered in revision`, () => {
    const text = [...lesson.read.story, ...lesson.write.versions.flatMap((v) => v.model)].join('\n');
    assert.equal(lesson.words.list.length, 8);
    for (const w of lesson.words.list) {
      assert.ok(w.en && w.mr && w.place && w.example, w.en);
      assert.ok(text.includes(w.seen), w.seen);
    }
    assert.ok(lesson.revision.recall.some((r) => r.idea === 'words'));
  });

  test(`${file}: every idea says why it matters`, () => {
    for (const idea of lesson.ideas) assert.ok(idea.why, idea.id);
  });

  test(`${file}: every Listen button has a recording`, () => {
    const home = new URL(`../audio/${lesson.id}/`, import.meta.url);
    const index = JSON.parse(readFileSync(new URL('index.json', home), 'utf8'));
    const rows = lesson.ideas.flatMap((i) => [...i.see, ...(i.heard?.rows ?? [])]);
    const texts = [...rows.flatMap(([en, , mr]) => [en, mr]), lesson.speak.plain[1], lesson.speak.polished[1], ...lesson.words.list.map((w) => w.example)];
    for (const text of texts) assert.ok(index.lines[text] && existsSync(new URL(index.lines[text], home)), text);
    assert.ok(existsSync(new URL(index.story, home)));
  });
}
