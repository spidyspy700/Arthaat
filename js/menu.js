// The menu of all lessons: five groups, each with its chapters, each with its lessons. The same list on every page.
import { chapters, groups, lessonNumber, lessonRange, lessons } from './course.js';
import { $, button, el, inMr } from './ui.js';

const tick = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="m2 7.6 3.4 3.4L12 3.4"/></svg>';
const chapterOf = (id) => Number(id.split('-')[0]);

// `open` is the lesson whose chapter starts open; `here` is the lesson on the page, if there is one.
export function contents({ stores, open, here, page }) {
  const book = el('div', 'book');
  groups.forEach(([title, mr, from], g) => {
    const until = groups[g + 1]?.[2] ?? chapters.length + 1, part = el('section', 'book__group'), head = el('div', 'book__head'), list = el('div');
    head.append(inMr('h3', '', mr), el('p', '', title), el('p', 'book__range', `Lessons ${lessonRange(from - 1)[0]}–${lessonRange(until - 2)[1]}`));
    for (let c = from; c < until; c++) {
      const own = lessons.filter((l) => chapterOf(l.id) === c), done = own.filter((l) => stores[l.id].finishedOn).length;
      const fold = el('details', 'book__chapter'), top = el('summary'), name = el('span', 'book__name'), rows = el('ul');
      fold.open = chapterOf(open) === c;
      name.append(el('b', '', chapters[c - 1][0]), inMr('span', '', chapters[c - 1][3]));
      top.append(name, el('span', 'book__count', done ? `${done} of ${own.length} done` : `${own.length} lessons`));
      for (const l of own) {
        const row = el('li'), a = el('a'), words = el('span', '', l.title);
        a.href = page(l.id);
        if (l.id === here) { a.setAttribute('aria-current', 'page'); words.append(el('em', '', 'You are here')); }
        if (stores[l.id].finishedOn) words.append(el('span', 'unseen', ' (done)'));
        a.append(el('span', 'book__number', String(lessonNumber(l.id))), words);
        if (stores[l.id].finishedOn) a.insertAdjacentHTML('beforeend', tick);
        row.append(a); rows.append(row);
      }
      fold.append(top, rows); list.append(fold);
    }
    part.append(head, list); book.append(part);
  });
  return book;
}

// Every [data-menu] button on the page opens the menu. It is drawn afresh each time, so the ticks are up to date.
export function lessonMenu({ stores, here, next, page }) {
  const box = el('dialog', 'menu');
  box.setAttribute('aria-labelledby', 'menu-title');
  const show = () => {
    const top = el('header', 'menu__top'), title = inMr('h2', '', 'सर्व धडे'), en = el('span', '', 'All lessons'), on = el('a', 'menu__next'), go = next();
    title.id = 'menu-title'; en.lang = 'en'; title.append(' ', en);
    top.append(title, button('Close', 'link', () => box.close()));
    on.href = go.href; on.append(el('span', '', go.label), el('b', '', go.title));
    box.replaceChildren(top, ...(go.id === here ? [] : [on]), contents({ stores, open: here ?? go.id, here, page }));
    box.showModal();
    box.scrollTop = 0;
    $('[aria-current]', box)?.scrollIntoView({ block: 'nearest' });
  };
  box.onclick = (event) => { if (event.target === box || event.target.closest('[aria-current]')) { event.preventDefault(); box.close(); } };
  document.body.append(box);
  for (const b of document.querySelectorAll('[data-menu]')) b.onclick = show;
  return show;
}
