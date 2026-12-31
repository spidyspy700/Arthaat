import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { mark } from '../js/marking.js';
import { parts } from '../js/ui.js';

const folder = new URL('../lessons/', import.meta.url);
const lessons = readdirSync(folder).filter((f) => f.endsWith('.json')).map((f) => [f, JSON.parse(readFileSync(new URL(f, folder), 'utf8'))]).filter(([, l]) => l.kind !== 'test'); // chapter tests have their own checks
const exercises = (lesson) => [...(lesson.map?.ask ?? []), ...lesson.test, ...lesson.ideas.flatMap((i) => i.try), ...lesson.read.ask, ...lesson.words.ask, ...lesson.revision.fresh];
const bare = (text) => text.toLowerCase().replace(/[.,?!]/g, '').split(/\s+/).sort().join(' ');

test('there is at least one lesson', () => assert.ok(lessons.length));

for (const [file, lesson] of lessons) {
  test(`${file}: every exercise has its own id, an answer and a reason`, () => {
    const ids = [...exercises(lesson), ...lesson.revision.recall].map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.every(Boolean));
    assert.ok(lesson.test.length === 5 && lesson.revision.fresh.length >= 4 && lesson.read.ask.length === 3 && lesson.words.ask.length >= 3);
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
      assert.equal(idea.avoid.length, 3, idea.id);
      assert.equal(idea.avoid.filter((m) => m.fluent).length, 1, `${idea.id}: one slip that fluent speakers make`);
      for (const text of [idea.understand.en, idea.understand.mr]) assert.ok(text && text.match(/[.?!](?=\s|$)/g).length <= 3, `${idea.id}: at most three sentences: ${text}`);
      assert.ok(lesson.revision.recall.some((r) => r.idea === idea.id), idea.id);
    }
  });

  test(`${file}: every step's sentence grows twice, one part at a time, up to the sentence promised at the start`, () => {
    const plain = (text) => text.toLowerCase().replace(/[.,?!]/g, '').replace(/\s+/g, ' ').trim();
    for (const { id, grow, model } of lesson.ideas) {
      assert.equal(grow?.length, 3, id);
      assert.equal(grow[0].en, model.en, id);
      grow.forEach((row, i) => {
        assert.ok(row.mr, row.en);
        if (!i) return;
        assert.ok(row.note && row.en.includes(row.add), row.en);
        assert.equal(plain(row.en.replace(row.add, '')), plain(grow[i - 1].en), `${id}: only the marked part is new`);
      });
    }
    assert.ok(lesson.ideas.some((i) => i.grow[2].en === lesson.goal.build?.en && i.grow[2].mr === lesson.goal.build.mr));
  });

  test(`${file}: practice gives less help each time: choose, arrange, correct, then say it from Marathi`, () => {
    for (const idea of lesson.ideas) assert.deepEqual(idea.try.map((x) => (x.type === 'type' ? (x.quoteMr ? 'say' : 'correct') : x.type)), ['choose', 'arrange', 'correct', 'say'], idea.id);
  });

  test(`${file}: opens by showing what each step teaches, in the same order`, () => {
    const { goal, ideas, title, titleMr } = lesson;
    assert.ok(title && titleMr && goal.lead);
    assert.deepEqual(goal.can.map((c) => c.idea), ideas.map((i) => i.id));
    goal.can.forEach((c, i) => {
      assert.ok(c.en && c.mr, c.idea);
      assert.ok(ideas[i].model.en.includes(c.mark), c.mark);
    });
  });

  test(`${file}: opens with a challenge people answer before they're taught, with the reason in Marathi`, () => {
    const { hook } = lesson.goal, letters = (text) => text.toLowerCase().replace(/[^\p{L}\p{M}\s]/gu, '').split(/\s+/);
    assert.ok(hook?.mr && hook.why, 'a Marathi sentence and a reason');
    assert.equal(new Set(hook.options).size, 2);
    const right = hook.options[hook.correct];
    for (const word of hook.loom.en.flatMap(letters)) assert.ok(letters(right).includes(word), word);
    for (const word of hook.loom.mr.flatMap(letters)) assert.ok(letters(hook.mr).includes(word), word);
    const rest = JSON.stringify({ ...lesson, goal: { ...lesson.goal, hook: null } });
    for (const text of hook.options) assert.ok(!rest.includes(text), `already in the lesson: ${text}`);
  });

  test(`${file}: every step has one model sentence, threads that show the same sentence, and a takeaway`, () => {
    const letters = (text) => text.toLowerCase().replace(/[^\p{L}\p{M}\s]/gu, '').split(/\s+/);
    for (const { id, titleMr, model, understand, takeaway } of lesson.ideas) {
      assert.ok(titleMr && model.mr && (model.notice || lesson.compareFirst), id);
      assert.equal(takeaway?.filter(Boolean).length, 2, id);
      for (const word of understand.loom.en.flatMap(letters)) assert.ok(letters(model.en).includes(word), `${id}: ${word}`);
      for (const word of understand.loom.mr.flatMap(letters)) assert.ok(letters(model.mr).includes(word), `${id}: ${word}`);
    }
  });

  test(`${file}: revision never repeats a sentence from the lesson`, () => {
    const seen = new Set([...lesson.test, ...lesson.ideas.flatMap((i) => i.try), ...lesson.words.ask].flatMap((x) => [x.quote, x.ask, ...(x.accepted ?? [])]));
    for (const x of lesson.revision.fresh) for (const text of [x.quote, ...(x.accepted ?? [])]) assert.ok(!text || !seen.has(text), `${x.id}: ${text}`);
  });

  test(`${file}: eight word partners, each met in the lesson, with Marathi, how the two differ, and an example, and remembered in revision`, () => {
    const text = [lesson.read.title, ...lesson.read.story, ...lesson.write.versions.flatMap((v) => v.model), ...(lesson.goal.whole?.rows ?? []).map((b) => b.text)].join('\n');
    assert.equal(lesson.words.list.length, 8);
    for (const w of lesson.words.list) {
      assert.ok(w.en && w.mr && w.pair && w.place && w.example, w.en);
      assert.ok(text.includes(w.seen), w.seen);
    }
    assert.ok(lesson.revision.recall.some((r) => r.idea === 'words'));
  });

  test(`${file}: the right answer never stands out by being longer`, () => {
    const all = [...lesson.test, ...lesson.ideas.flatMap((i) => i.try), ...lesson.read.ask, ...lesson.words.ask, ...lesson.revision.fresh].filter((q) => q.type === 'choose');
    const words = (o) => o.text.split(/\s+/).length;
    for (const q of all) assert.ok(words(q.options[q.correct]) <= Math.max(...q.options.filter((_, i) => i !== q.correct).map(words)) + 1 || words(q.options[q.correct]) <= 3, q.id);
  });
  // Voices are recorded once all the chapters are written, so a lesson may have none. It may not have only some.
  const home = new URL(`../audio/${lesson.id}/`, import.meta.url);
  test(`${file}: every Listen button has a recording`, { skip: !existsSync(new URL('index.json', home)) && 'not recorded yet' }, () => {
    const index = JSON.parse(readFileSync(new URL('index.json', home), 'utf8'));
    const rows = lesson.ideas.flatMap((i) => [...i.grow.map((g) => [g.en, '', g.mr]), ...(i.heard?.rows ?? [])]);
    const models = lesson.ideas.flatMap((i) => [i.model.en, i.model.mr]);
    const texts = [...models, ...rows.flatMap(([en, , mr]) => [en, mr]), ...(lesson.speak ? [lesson.speak.plain[1], lesson.speak.polished[1]] : []), ...lesson.words.list.map((w) => w.example)];
    for (const text of texts) assert.ok(index.lines[text] && existsSync(new URL(index.lines[text], home)), text);
    assert.ok(existsSync(new URL(index.story, home)));
    // When a story changes, the page compares storyText and hides its Listen button until it's recorded again.
    assert.ok(index.storyText);
  });
}

test('explanations mark the words that matter: a few, never most of the line', () => {
  const marks = (text) => [...text.matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]);
  const walk = (o, path, found) => { for (const [k, v] of Object.entries(o)) typeof v === 'string' ? found.push([`${path}/${k}`, k, v]) : v && typeof v === 'object' && walk(v, `${path}/${k}`, found); return found; };
  for (const id of readdirSync(folder).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5))) {
    const lesson = JSON.parse(readFileSync(new URL(`../lessons/${id}.json`, import.meta.url), 'utf8'));
    for (const [path, key, text] of walk(lesson, id, [])) {
      const m = marks(text);
      assert.equal(text.split('**').length % 2, 1, `${path}: a mark isn’t closed`);
      if (m.length) assert.ok(m.length <= 3 && m.join('').length <= 0.8 * text.length, `${path}: too much is marked`);
      if (/\/understand\/(en|mr|also\/\d)$/.test(path) || (['why', 'reason', 'notice', 'jokeMr'].includes(key) && text.length > 60)) assert.ok(m.length, `${path}: nothing is marked`);
    }
  }
});

test('only words between two stars are marked; a row of stars is a decoration and stays', () => {
  assert.deepEqual(parts('In English, **start with who**.'), [{ text: 'In English, ', key: false }, { text: 'start with who', key: true }, { text: '.', key: false }]);
  assert.deepEqual(parts('*'.repeat(60)), [{ text: '*'.repeat(60), key: false }]);
});
