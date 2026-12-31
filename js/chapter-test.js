// The test at the end of a chapter: one thought said three ways, the learner's own turn, and what to do next.
import { button, el, inMr } from './ui.js';

// What each question says about its step. Only the first answer counts, and an unanswered question is simply open.
export function tally(questions, results = {}) {
  const steps = questions.map(({ id }) => (results[id] === undefined ? 'open' : results[id] ? 'yes' : 'look'));
  return { right: steps.filter((s) => s === 'yes').length, tried: steps.filter((s) => s !== 'open').length, steps };
}
export const ready = (right, all) => right >= all * 0.8;

const kinds = { plain: ['साधं', 'Plain'], polished: ['सफाईदार', 'Polished'], witty: ['मिश्किल', 'Witty'] };
function line(kind, text, fits) {
  const box = el('li', 'way'), tag = inMr('p', 'way__kind', `${kinds[kind][0]} `), en = el('span', '', kinds[kind][1]);
  en.lang = 'en'; tag.append(en);
  box.append(tag, el('p', 'way__line', text));
  if (fits) box.append(el('p', 'note', `When ${fits}.`));
  return box;
}

// Say it first, see the plain line, choose the line that suits the moment, and then read why the grammar works.
export function threeWays(w) {
  const box = el('section', 'ways'), rest = el('div', 'ways__rest');
  const form = el('form', 'write'), input = el('input'), see = el('button', 'button', 'See the plain line');
  rest.setAttribute('role', 'status');
  Object.assign(input, { autocomplete: 'off', spellcheck: false, lang: 'en' });
  input.setAttribute('aria-label', 'Your line');
  form.append(input, see);
  form.onsubmit = (event) => {
    event.preventDefault();
    see.remove(); input.readOnly = true;
    if (!input.value.trim()) form.remove(); // they said it aloud
    const plain = el('ol', 'ways__list'), list = el('div', 'options'), after = el('div', 'answer');
    plain.append(line('plain', w.plain));
    w.lines.forEach((l, i) => {
      const pick = button('', '', () => {
        const good = l.kind === w.fits, all = el('ol', 'ways__list');
        [...list.children].forEach((b, k) => { b.disabled = true; if (w.lines[k].kind === w.fits) b.classList.add('is-right'); });
        for (const kind of ['polished', 'witty']) { const x = w.lines.find((y) => y.kind === kind); all.append(line(kind, x.text, x.fits)); }
        after.append(el('p', good ? 'sign sign--good' : 'sign', good ? 'Yes, that suits the moment.' : 'It’s correct English, but the other one suits this moment better.'), all, inMr('p', '', w.why));
      });
      pick.append(inMr('span', '', `${'अआ'[i]})`), el('span', '', l.text));
      list.append(pick);
    });
    rest.append(plain, el('h3', 'ways__ask', w.ask), list, after);
  };
  box.append(inMr('h2', 'ways__mr', w.mr), el('p', 'note', 'Say it in English, or write it here. Then compare.'), form, rest);
  return box;
}

// The fourth thought is theirs alone. Ours stays hidden until they've written a plain line and a polished one.
export function ownTurn(own, drafts, save) {
  const box = el('section', 'ways own'), form = el('form'), see = el('button', 'button', 'Compare with ours'), after = el('div', 'answer');
  const fields = Object.keys(kinds).map((kind) => {
    const row = el('label', 'own__row'), name = inMr('span', 'way__kind', `${kinds[kind][0]} `), en = el('span', '', kinds[kind][1] + (kind === 'witty' ? ', if it comes' : '')), input = el('input');
    en.lang = 'en'; name.append(en);
    Object.assign(input, { value: drafts[`own-${kind}`] ?? '', autocomplete: 'off', lang: 'en' });
    input.oninput = () => { drafts[`own-${kind}`] = input.value; save(); check(); };
    row.append(name, input); form.append(row);
    return input;
  });
  const check = () => { see.disabled = !fields.slice(0, 2).every((f) => f.value.trim()); };
  after.setAttribute('role', 'status');
  form.append(see); check();
  form.onsubmit = (event) => {
    event.preventDefault();
    if (see.disabled) return;
    const list = el('ol', 'ways__list');
    for (const kind of Object.keys(kinds)) list.append(line(kind, own.ours[kind]));
    after.replaceChildren(el('p', 'sign', 'Ours'), list, el('p', '', own.note));
  };
  box.append(inMr('h2', 'ways__mr', own.mr), form, after);
  return box;
}

// Every step of the chapter, with a link straight to the ones worth another look. `titles` maps "1-2#it" to its name.
export function nextSteps(test, results, titles) {
  const { right, tried, steps } = tally(test.questions, results), all = test.questions.length, list = el('ol', 'verdicts');
  const says = { yes: 'You can use this', look: 'Worth another look', open: 'Not answered yet' };
  test.questions.map((q, i) => [q.checks.join('#'), steps[i]])
    .sort(([a], [b]) => titles.order.indexOf(a) - titles.order.indexOf(b))
    .forEach(([key, state]) => {
      const li = el('li', `verdict verdict--${state}`), a = el('a', '', titles.names[key]), [lesson, step] = key.split('#');
      a.href = `?lesson=${lesson}#${step}`;
      li.append(a, el('span', '', says[state])); list.append(li);
    });
  const lead = el('p', 'lead', tried < all ? test.result.open : ready(right, all) ? test.result.ready + (right < all ? ' ' + test.result.few : '') : test.result.notYet);
  return [lead, list];
}
