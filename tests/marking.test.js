import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mark } from '../js/marking.js';

const ok = (accepted, answer, extra = {}) =>
  mark({ type: 'translate', accepted, ...extra }, answer).correct;

test('ignores capitals, spaces, final full stop and quote style', () => {
  assert.ok(ok(["I don't know."], '  i  don’t know '));
  assert.ok(ok(['I am hungry.'], 'I am\u00a0hungry\u200b'));
});
test('short and full forms are equal', () => {
  assert.ok(ok(['I do not know.'], "I don't know"));
  assert.ok(ok(['She will not come.'], "She won't come."));
  assert.ok(ok(['I cannot go.'], 'I can not go'));
  assert.ok(ok(['He is late.'], "He's late"));
  assert.ok(ok(['He has finished.'], "He's finished"));
});
test('possessive s is not a short form', () => {
  assert.ok(!ok(["Ravi's brother is here."], 'Ravi is brother is here.'));
});
test('a question mark is not a full stop', () => {
  assert.ok(ok(['Do you work here?'], 'do you work here'));
  assert.ok(!ok(['You work here.'], 'You work here?'));
});
test('strict counts capitals and punctuation', () => {
  assert.ok(!ok(['I live in Pune.'], 'i live in pune', { strict: true }));
});
test('wrong answer shows differences from the closest accepted answer', () => {
  const r = mark({ type: 'fix', accepted: ['He does not know.', 'He has no idea.'] }, 'He do not know');
  assert.equal(r.closest, 'He does not know.');
  assert.deepEqual(r.diff.map(d => [d.text, d.kind]),
    [['He', 'same'], ['do', 'extra'], ['does', 'missing'], ['not', 'same'], ['know', 'same']]);
});
test('choose compares the option index', () => {
  const e = { type: 'choose', options: [{ text: 'a' }, { text: 'an' }], correct: 1 };
  assert.ok(mark(e, 1).correct);
  assert.ok(!mark(e, 0).correct);
});
test('a short form next to a real mistake is not shown as a mistake', () => {
  const r = mark({ type: 'fix', accepted: ['I have attached the report.'] }, "I've attached report");
  assert.deepEqual(r.diff.filter((d) => d.kind !== 'same').map((d) => [d.text, d.kind]), [['the', 'missing']]);
});
test('a full stop between two sentences does not matter, but one inside a number does', () => {
  assert.ok(ok(['We hired a designer. The designer starts on Monday.'], 'We hired a designer, the designer starts on Monday'));
  assert.ok(!ok(['It grew by 3.5 per cent.'], 'It grew by 35 per cent'));
});
test('a correct answer has no differences', () => {
  const r = mark({ type: 'fix', accepted: ['He knows.'] }, 'he knows');
  assert.ok(r.correct);
  assert.deepEqual(r.diff, []);
});
test('when only the final mark is wrong, the difference still shows', () => {
  const r = mark({ type: 'fix', accepted: ['You work here.'] }, 'You work here?');
  assert.deepEqual(r.diff.filter((d) => d.kind !== 'same').map((d) => [d.text, d.kind]), [['here?', 'extra'], ['here.', 'missing']]);
});
