// Decides whether an answer is correct and, if not, which words differ.

const SHORT_S = 'he|she|it|that|there|here|what|where|who|how';
const SHORT_D = `i|you|we|they|${SHORT_S}`;

function clean(text) {
  return String(text)
    .replace(/[\u200b-\u200d\u2060\ufeff]/g, '')
    .normalize('NFKC')
    .replace(/[\u2018\u2019\u02bc`\u00b4]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

// "can't" has one full form; "he's" has two ("he is", "he has").
function fullForms(text) {
  const once = text
    .replace(/\b(w)on't\b/gi, '$1ill not')
    .replace(/\b(c)an't\b/gi, '$1annot')
    .replace(/\b(sh)an't\b/gi, '$1all not')
    .replace(/n't\b/gi, ' not')
    .replace(/\b(c)an not\b/gi, '$1annot')
    .replace(/\b(i)'m\b/gi, '$1 am')
    .replace(/'re\b/gi, ' are')
    .replace(/'ve\b/gi, ' have')
    .replace(/'ll\b/gi, ' will');
  const split = (forms, pattern, choices) => {
    while (forms.some((form) => pattern.test(form))) {
      forms = forms.flatMap((form) => (pattern.test(form)
        ? choices.map((choice) => form.replace(pattern, `$1 ${choice}`))
        : [form]));
    }
    return forms;
  };
  const withS = split([once], new RegExp(`\\b(${SHORT_S})'s\\b`, 'i'), ['is', 'has']);
  return split(withS, new RegExp(`\\b(${SHORT_D})'d\\b`, 'i'), ['would', 'had']);
}

// Marks that never decide an answer, unless the exercise is strict.
const relax = (text) => text
  .toLowerCase()
  .replace(/[,;:"!\u2013\u2014]/g, ' ')
  .replace(/\.(?!\d)/g, ' ')
  .replace(/\s+/g, ' ')
  .replace(/ \?/g, '?')
  .trim();

export function variants(text, strict = false) {
  const forms = fullForms(clean(text));
  return [...new Set(strict ? forms : forms.map(relax))];
}

function wordDiff(mine, best, strict) {
  const a = mine.split(' ').filter(Boolean);
  const b = best.split(' ').filter(Boolean);
  const key = strict ? (word) => word : (word) => relax(word).replace(/\?$/, '');
  const A = a.map(key);
  const B = b.map(key);
  const shared = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      shared[i][j] = A[i] === B[j] ? shared[i + 1][j + 1] + 1 : Math.max(shared[i + 1][j], shared[i][j + 1]);
    }
  }
  const diff = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && A[i] === B[j]) {
      diff.push({ text: b[j], kind: 'same' });
      i += 1;
      j += 1;
    } else if (i < a.length && (j >= b.length || shared[i + 1][j] >= shared[i][j + 1])) {
      diff.push({ text: a[i++], kind: 'extra' });
    } else {
      diff.push({ text: b[j++], kind: 'missing' });
    }
  }
  return { diff, edits: diff.filter((part) => part.kind !== 'same').length };
}

export function mark(exercise, answer) {
  if (exercise.type === 'choose') {
    return { correct: answer === exercise.correct, closest: exercise.options[exercise.correct].text, diff: [] };
  }
  const strict = Boolean(exercise.strict);
  const mine = new Set(variants(answer, strict));
  const matches = (accepted) => variants(accepted, strict)
    .some((form) => mine.has(form) || (!strict && form.endsWith('?') && mine.has(form.slice(0, -1))));

  const hit = exercise.accepted.find(matches);
  if (hit !== undefined) return { correct: true, closest: hit, diff: [] };

  const ending = (text) => (strict ? text : text.replace(/[.!?]+$/, ''));
  const forms = (text) => [clean(text), ...fullForms(clean(text))].map(ending);
  let best = null;
  for (const accepted of exercise.accepted) {
    for (const theirs of forms(accepted)) {
      for (const ours of forms(answer)) {
        const result = wordDiff(ours, theirs, strict);
        if (!best || result.edits < best.edits) best = { ...result, closest: accepted };
      }
    }
  }
  // Same words, wrong final mark: compare again with the marks left on.
  if (best?.edits === 0) best.diff = wordDiff(clean(answer), clean(best.closest), true).diff;
  return { correct: false, closest: best?.closest ?? null, diff: best?.diff ?? [] };
}
