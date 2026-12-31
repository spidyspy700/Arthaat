import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { mark } from '../js/marking.js';

// Good English that a learner could fairly give, and wrong answers that must stay wrong.
const fair = {
  '1-1': {
    a5: [['Two people from my team checked all the figures.', 'Two of my teammates have checked all the numbers.', 'Two members of my team checked every figure.'], ['Two people from my team all the figures checked.', 'All the figures two people from my team checked.']],
    b3: [['In the office yesterday, Meera explained the budget.'], ['Meera explained yesterday the budget in the office.']],
    b4: [['We presented the project in the college on Monday.', 'On Monday we showed the project in college.', 'On Monday, we showed our project at college.', 'We demonstrated the project in college on Monday.', 'We presented a project at college on Monday.'], ['We presented in college the project on Monday.', 'We presented on Monday the project in college.']],
    c3: [['On Mondays we usually meet.', 'Usually we meet on Mondays.'], ['We meet usually on Mondays.']],
    c5: [['I always leave early, but today the train has already left.', 'I always start early but the train has already gone today', 'I always leave early, but today, the train’s already left.'], ['I leave always early, but today the train has already left.', 'I always leave early, but today the train has left already the station.']],
    t5: [['Meera’s already sent the email.', 'Meera has already sent the e-mail.', 'Mira has already sent the email.', 'Meera has sent the email already.', 'Meera already sent the email.'], ['Meera has sent already the email.']],
    w2: [['Meera has pointed out my mistake.'], ['Meera pointed my mistake.']],
    f1: [['In Pune Tanvi took this photo.'], ['Tanvi this photo took in Pune.']],
    f3: [['Usually, I drink tea in the morning.', 'In the morning I usually drink tea.'], ['I drink usually tea in the morning.']],
    f5: [['This sentence doesn’t make sense to me.', 'I can’t make sense of this sentence.', 'The sentence makes no sense.'], ['This sentence is not making sense.']],
  },
  '1-2': {
    a2: [['It takes twenty minutes to get to the station.'], ['Takes twenty minutes to get to the station.', 'To get to the station takes twenty minutes.']],
    a3: [['It is better to book early'], ['Better to book early.', 'There is better to book early.']],
    a4: [['It’s difficult to get a taxi at night, so it’s better to leave early.', 'It is hard to find a cab at night so it is better to start early'], ['Is difficult to get a taxi at night, so it’s better to leave early.', 'It’s difficult to get a taxi at night, so better to leave early.']],
    b4: [['There is a bus at five but there is only one seat left', 'There’s a bus at 5, but only one seat is left.', 'There’s one bus at five o’clock, but there’s just one seat left.'], ['At five one bus is there, but only one seat is left.', 'There’s a bus at five, but there are only one seat left.']],
    c4: [['I took the photos yesterday and sent them to Meera, but she hasn’t seen them.', 'Yesterday I took some pictures and sent them to Mira, but she didn’t look at them.'], ['I took the photos yesterday and sent to Meera, but she hasn’t seen them.', 'I took the photos yesterday and sent them to Meera, but she hasn’t seen.']],
    t5: [['I looked for the key, but I couldn’t find it.', 'I searched for my keys but didn’t find them'], ['I looked for the key, but I couldn’t find.', 'I looked for the key, but couldn’t find.']],
    w2: [['By mistake I took your bag.', 'I have taken your bag by mistake.'], ['I took by mistake your bag.', 'I took your bag mistakenly by.']],
    f4: [['The mangoes were sweet, so I bought some for my mother.'], ['The mangoes were sweet, so I bought it for my mother.']],
    f5: [['I have no idea where the meeting is.', 'I’ve no idea where the meeting is.'], ['I have no idea where is the meeting.']],
  },
  '1-3': {
    a2: [['When did you fill in the form?'], ['When you did fill in the form?']],
    a3: [['Where does she live now'], ['Where does she lives now?', 'Where is she live now?']],
    a4: [['When does the next bus come and does it go to the station?', 'What time does the next bus arrive, and does it go to the station?', 'When is the next bus, and does it go to the station?'], ['When the next bus comes, and does it go to the station?', 'When does the next bus comes, and does it go to the station?', 'When does the next bus come, and it goes to the station?']],
    b3: [['I do not know where I kept my ID card.', 'I don’t know where I’ve kept my ID card.'], ['I don’t know where I did keep my ID card.', 'I don’t know where I keep my ID card.']],
    b4: [['Could you tell me when the bus leaves and how much the ticket is?', 'Can you please tell me what time the bus leaves and how much a ticket costs?'], ['Could you tell me when does the bus leave and how much is the ticket?', 'Could you tell me when the bus leaves and how much is the ticket?']],
    c3: [['I will ask them if they have a room.'], ['I’ll ask them do they have a room.', 'I’ll ask them that they have a room.']],
    c4: [['I’ll check whether the shop is open and call you.', 'I will see if the shop is open, and I will call you.'], ['I’ll check is the shop open and call you.', 'I’ll check whether is the shop open and call you.', 'I’ll check the shop is open or not and call you.']],
    t1: [['When does the shop close?'], ['What time does the shop closes?', 'What time is the shop close?']],
    t5: [['I don’t know if the meeting has started.', 'I do not know whether the meeting started.'], ['I don’t know has the meeting started.', 'I don’t know the meeting has started or not.']],
    w2: [['I leave the house at 8.', 'I leave home at eight o’clock.'], ['I leave from home at eight.']],
    f2: [['Do you know what time it is?'], ['Do you know what is the time?']],
    f4: [['Please let me know if you are free on Friday.'], ['Please let me know you are free on Friday.', 'Please let me know whether are you free on Friday.']],
    f5: [['We are waiting for the results.'], ['We are waiting the results.', 'We are seeing the way of the results.']],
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
