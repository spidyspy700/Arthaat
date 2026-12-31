// Small building blocks shared by the starter page and the lessons.
export const $ = (s, root = document) => root.querySelector(s);
export const el = (tag, cls = '', text = '') => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
export const inMr = (tag, cls, text) => { const n = el(tag, cls, text); n.lang = 'mr'; return n; };
export const button = (text, cls, onclick) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = onclick; return b; };
export const toMr = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);

export function section(mr, en) {
  const row = el('div', 'section'), h = inMr('h2', '', mr), note = el('span', '', en), stars = el('i', '', '*'.repeat(90));
  note.lang = 'en'; stars.setAttribute('aria-hidden', 'true');
  h.append(note); row.append(h, stars);
  return row;
}

// The threads between the two languages. Call box.redraw() once it is on the page, and when the page changes width.
export function loom(spec) {
  const box = el('div', Math.max(spec.mr.length, spec.en.length) > 3 ? 'loom loom--four' : 'loom'), up = inMr('div', 'loom__row'), low = el('div', 'loom__row loom__row--en');
  spec.mr.forEach((w) => up.append(el('span', '', w)));
  spec.en.forEach((w, i) => low.append(el('span', i === spec.pick ? 'loom__pick' : '', w)));
  box.append(up, el('div', 'loom__gap'), low);
  box.redraw = () => {
    $('svg', box)?.remove();
    const frame = box.getBoundingClientRect(), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    for (const [m, e, key] of [...spec.pairs].sort((a, b) => Boolean(a[2]) - Boolean(b[2]))) {
      const a = up.children[m].getBoundingClientRect(), b = low.children[e].getBoundingClientRect();
      const x1 = a.left + a.width / 2 - frame.left, y1 = a.bottom - frame.top, x2 = b.left + b.width / 2 - frame.left, y2 = b.top - frame.top - 5, mid = (y1 + y2) / 2;
      const path = document.createElementNS(svg.namespaceURI, 'path');
      path.setAttribute('d', `M${x1} ${y1} C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`);
      path.setAttribute('pathLength', '1');
      if (key) path.classList.add('is-key');
      svg.append(path);
    }
    box.append(svg);
  };
  return box;
}
