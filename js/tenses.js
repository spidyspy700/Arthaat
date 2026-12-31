// The tense table: the same verb in every tense, in both languages. Later tense lessons can point back to a row of it.
import { el, inMr } from './ui.js';

const when = ['Past', 'Present', 'Future'];
// Each row: name, Marathi name, how you see the action, the same in Marathi, how it's made, and the past, present and future.
export const tenses = [
  ['simple', 'साधा काळ', 'The whole action, or a habit', 'अख्खी गोष्ट, किंवा सवय', 'ate, eat, will eat',
    [['We ate.', 'आम्ही जेवलो.'], ['We eat at eight.', 'आम्ही आठला जेवतो.'], ['We’ll eat.', 'आम्ही जेवू.']]],
  ['continuous', 'चालू काळ', 'In the middle of it', 'क्रिया चालू असताना', 'be + “-ing”',
    [['We were eating.', 'आम्ही जेवत होतो.'], ['We’re eating.', 'आम्ही जेवतोय.'], ['We’ll be eating.', 'आम्ही जेवत असू.']]],
  ['perfect', 'पूर्ण काळ', 'Done before that moment', 'त्या क्षणाच्या आधीच झालेलं', 'have + the third form',
    [['We had eaten.', 'आम्ही जेवलो होतो.'], ['We’ve eaten.', 'आम्ही जेवलोय.'], ['We’ll have eaten.', 'आम्ही जेवलेलो असू.']]],
  ['perfect continuous', 'चालू पूर्ण काळ', 'Started before that moment, and still going on', 'आधी सुरू झालं, आणि त्या क्षणीही चालूच', 'have been + “-ing”',
    [['We had been eating for an hour.', 'आम्ही तासाभरापासून जेवत होतो.'], ['We’ve been eating for an hour.', 'आम्ही तासाभरापासून जेवतोय.'], ['We’ll have been eating for an hour.', 'आम्हाला जेवायला बसून तास झालेला असेल.']]],
];

// The same table in small, with this lesson's tenses marked. `spots` is [['simple', 'past'], …].
const short = [['ate', 'eat', 'will eat'], ['were eating', 'are eating', 'will be eating'], ['had eaten', 'have eaten', 'will have eaten'], ['had been eating', 'have been eating', 'will have been eating']];
export function tenseMap(spots) {
  const table = el('table', 'tensemap'), top = el('tr');
  top.append(el('td'), ...when.map((w) => { const th = el('th', '', w); th.scope = 'col'; return th; }));
  table.append(top);
  tenses.forEach(([name], r) => {
    const tr = el('tr'), th = el('th', '', name[0].toUpperCase() + name.slice(1)); th.scope = 'row'; tr.append(th);
    short[r].forEach((text, c) => { const here = spots.some(([n, w]) => n === name && w === when[c].toLowerCase()); const td = el('td'); td.append(here ? el('mark', '', text) : text); tr.append(td); });
    table.append(tr);
  });
  const link = el('a', '', 'Open the full table in lesson 5'); link.href = '?lesson=2-1#map';
  const box = el('div', 'tensemap__box'), more = el('p'); more.append(link); box.append(table, more);
  return box;
}

export function tenseTable() {
  const box = el('div', 'tenses');
  for (const [name, mr, means, meansMr, made, cells] of tenses) {
    const row = el('section', 'tenses__row'), head = el('div', 'tenses__head'), h = el('h2', '', name[0].toUpperCase() + name.slice(1)), list = el('ul');
    h.append(' ', inMr('span', '', mr));
    head.append(h, inMr('p', '', meansMr), el('p', '', means), el('p', 'tenses__made', made));
    cells.forEach(([en, own], i) => { const li = el('li'); li.append(el('b', '', `${when[i]} ${name}`), el('p', 'tenses__en', en), inMr('p', '', own)); list.append(li); });
    row.append(head, list); box.append(row);
  }
  return box;
}
