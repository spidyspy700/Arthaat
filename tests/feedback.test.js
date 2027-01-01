import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker, { DAILY } from '../server/worker.js';
import { KINDS, MOST } from '../js/feedback.js';

// The same calls as Cloudflare's database, on a real SQLite in memory.
function inbox() {
  const db = new DatabaseSync(':memory:');
  const prepare = (sql, args = []) => ({ bind: (...a) => prepare(sql, a), run: () => ({ meta: { changes: Number(db.prepare(sql).run(...args).changes) } }) });
  return { db, prepare, batch: async (list) => list.map((s) => s.run()), rows: () => db.prepare('SELECT * FROM feedback ORDER BY id').all() };
}
const env = (box = inbox()) => ({ FEEDBACK: box, ASSETS: { fetch: async () => new Response('a page') } });
const send = (e, body, { type = 'application/json', method = 'POST' } = {}) => worker.fetch(new Request('https://arthaat.test/api/feedback', { method, headers: { 'Content-Type': type }, ...(method === 'POST' ? { body: typeof body === 'string' ? body : JSON.stringify(body) } : {}) }), e);
const note = { kind: 'stuck', page: 'Lesson 6, goal', note: 'दुसरं उदाहरण कळलं नाही.' };

test('a note is kept with its page and nothing about the sender', async () => {
  const e = env(), r = await send(e, { ...note, email: 'a@b.test' });
  assert.equal(r.status, 200);
  const [row] = e.FEEDBACK.rows();
  assert.deepEqual(Object.keys(row), ['id', 'sent_at', 'kind', 'page', 'note']);
  assert.equal(row.note, note.note); assert.equal(row.page, note.page); assert.equal(row.kind, 'stuck');
});

test('empty, far too long, unknown or broken notes are turned away', async () => {
  const e = env();
  for (const bad of [{ ...note, note: '   ' }, { ...note, note: 'x'.repeat(MOST + 1) }, { ...note, kind: 'other' }, { ...note, note: 5 }, 'not json', 'null', { ...note, page: 'x'.repeat(40000) }]) assert.equal((await send(e, bad)).status, 400, JSON.stringify(bad).slice(0, 60));
  assert.equal((await send(e, note, { type: 'text/plain' })).status, 400, 'another site can only send plain text');
  assert.equal((await send(e, null, { method: 'GET' })).status, 405, 'nobody can read the notes from the web');
});

test('the longest note that the box allows fits, in Marathi too', async () => {
  const e = env();
  assert.equal((await send(e, { ...note, note: 'अ'.repeat(MOST) })).status, 200);
});

test('a robot that fills the hidden box is thanked and ignored', async () => {
  const e = env();
  assert.equal((await send(e, { ...note, website: 'http://x.test' })).status, 200);
  assert.throws(() => e.FEEDBACK.rows());
});

test('a flood stops at the daily limit', async () => {
  const e = env();
  for (let i = 0; i < DAILY; i++) await send(e, note);
  assert.equal((await send(e, note)).status, 503);
  assert.equal(e.FEEDBACK.rows().length, DAILY);
});

test('if the inbox is missing or fails, the sender hears so', async () => {
  assert.equal((await send({ ASSETS: {} }, note)).status, 503);
});

test('every other address is the website itself', async () => {
  assert.equal(await (await worker.fetch(new Request('https://arthaat.test/'), env())).text(), 'a page');
});

test('the form and the inbox agree, and both kinds of page have the form', () => {
  assert.equal(KINDS.length, 4);
  assert.match(readFileSync(new URL('../index.html', import.meta.url), 'utf8'), /feedbackForm\(/);
  assert.match(readFileSync(new URL('../mockups/lesson.html', import.meta.url), 'utf8'), /feedbackLink\(/);
});
test('each choice on the form is one that the inbox accepts', async () => {
  for (const [kind] of KINDS) assert.equal((await send(env(), { ...note, kind })).status, 200, kind);
});
