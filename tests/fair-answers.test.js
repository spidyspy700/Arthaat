import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { mark } from '../js/marking.js';

// Good English that a learner could fairly give, and wrong answers that must stay wrong.
const fair = {
  '1-1': {
    b3: [['In the office yesterday, Meera explained the budget.'], ['Meera explained yesterday the budget in the office.']],
    b4: [['We presented the project in the college on Monday.', 'On Monday we showed the project in college.', 'On Monday, we showed our project at college.', 'We demonstrated the project in college on Monday.', 'We presented a project at college on Monday.'], ['We presented in college the project on Monday.', 'We presented on Monday the project in college.']],
    c3: [['On Mondays we usually meet.', 'Usually we meet on Mondays.'], ['We meet usually on Mondays.']],
    c4: [['I’ve already paid the bill.', 'I have paid the bill already', 'I already paid the bill.', 'I have already paid my bill.'], ['I have paid already the bill.', 'Already I have paid the bill.']],
    t5: [['Meera’s already sent the email.', 'Meera has already sent the e-mail.', 'Mira has already sent the email.', 'Meera has sent the email already.', 'Meera already sent the email.'], ['Meera has sent already the email.']],
    w2: [['Meera has pointed out my mistake.'], ['Meera pointed my mistake.']],
    f1: [['In Pune Tanvi took this photo.'], ['Tanvi this photo took in Pune.']],
    f3: [['Usually, I drink tea in the morning.', 'In the morning I usually drink tea.'], ['I drink usually tea in the morning.']],
    f5: [['This sentence doesn’t make sense to me.', 'I can’t make sense of this sentence.', 'The sentence makes no sense.'], ['This sentence is not making sense.']],
  },
};

for (const [id, cases] of Object.entries(fair)) {
  const l = JSON.parse(await readFile(`lessons/${id}.json`, 'utf8'));
  const all = [...l.test, ...l.ideas.flatMap((i) => i.try), ...l.read.ask, ...l.words.ask, ...l.revision.fresh];
  test(`${id}: good answers pass and wrong ones don't`, () => {
    const problems = [];
    for (const [key, [good, bad]] of Object.entries(cases)) {
      const q = all.find((x) => x.id === key);
      for (const text of good) if (!mark(q, text).correct) problems.push(`refused: ${key} ${text}`);
      for (const text of bad) if (mark(q, text).correct) problems.push(`accepted: ${key} ${text}`);
    }
    assert.deepEqual(problems, []);
  });
}
