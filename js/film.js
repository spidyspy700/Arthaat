// The long drawing behind the start page's story. Scrolling moves a camera along it, and a needle pulls one thread through the day.
import { at, birds, board, brush, bubble, bus, fort, heads, limb, paarTree, people, range, scenes, seatedStudent } from './scenes.js';
import { $, el } from './ui.js';
import { between, camera, shown, stops } from './story.js';

const WIDE = 4300, HIGH = 300, GROUND = 262;

/* ---------- places along the way ---------- */
const house = (x, w = 96, h = 58) => at(x, GROUND, `<path class="p l" d="M0 0v-${h}h${w}v${h}Z"/><path class="s l" d="M-9-${h}l18-26h${w - 18}l18 26Z"/><path class="h" d="${range(Math.floor(w / 12), (i) => `M${12 + i * 12}-${h + 24}l-4 22`)}"/><path class="k" d="M${w / 2 - 9} 0v-34h18v34Z"/><path class="t l" d="M10-44h16v18H10ZM${w - 26}-44h16v18h-16Z"/>`);
const tree = (x, s = 1) => at(x, GROUND, `<path class="p l" d="M-5 0c4-16 4-32 2-50h7c-1 18 0 34 5 50Z"/><path class="t l" d="M-30-52c-12-14 0-32 14-30 4-20 34-20 38-2 18-2 26 20 12 32-10 12-24 8-30 2-10 8-26 8-34-2Z"/><path class="h" d="M-16-66q8 6 16 0M6-76q8 6 16 0M4-58q8 6 16 0"/>`, s);
const block = (x, w, h, cls = 'p') => at(x, GROUND, `<path class="${cls} l" d="M0 0v-${h}h${w}v${h}Z"/><path class="h" d="${range(Math.floor((h - 14) / 16), (r) => range(Math.floor((w - 8) / 14), (c) => `M${8 + c * 14}-${h - 10 - r * 16}h7v8h-7Z`))}"/>`);
const chair = (x) => `<path class="l" d="M${x - 14} 232h26v30M${x - 14} 262v-68"/><path class="s l" d="M${x - 17} 228h31v6h-31Z"/>`;
const office = `<path class="p l" d="M1580 262V92h380v170Z"/><path class="s l" d="M1568 80h404v13h-404Z"/>
  <path class="t l" d="M1612 116h92v62h-92Z"/><path class="l" d="M1658 116v62M1612 147h92"/><path class="h" d="M1618 172l22-30M1664 172l22-30"/>
  <circle class="p l" cx="1770" cy="126" r="15"/><path class="l" d="M1770 126v-10M1770 126h1"/>
  <path class="p l" d="M1838 112h76v50h-76Z"/><path class="l" d="M1846 152l16-16 12 8 24-22"/><path class="h" d="M1846 120h30"/>
  <path class="s l" d="M1925 262v-22h22v22Z"/><path class="t l" d="M1936 240c-18-8-16-26-8-34 6 8 8 18 8 34 0-16 4-28 14-34 6 14 0 28-14 34Z"/>
  ${chair(1664)}${at(1668, 230, seatedStudent, 1.32)}
  ${chair(1846).replace('M1832 262v-68', 'M1858 262v-68')}${at(1842, 230, `${limb('M-2-6L24-7L24 21', 7, 'k')}<path class="k" d="M20 20h7l6 4H20Z"/><path class="s l" d="M-7-40c5-3 11-2 14 1 2 11 2 22 1 35H-9c-1-13-1-25 2-36Z"/><path class="p l" d="M2-41l6 0 0 12Z"/><g transform="translate(0 34)">${heads.short}</g>${limb('M-1-33L6-18L20-16', 4.5, 'p')}`, 1.32, true)}
  <path class="p l" d="M1712 204h88v8h-88Z"/><path class="l" d="M1720 212v50M1792 212v50"/><path class="t l" d="M1738 198h30v6h-30Z"/>`;
const wedding = `<path class="t l" d="M3270 246V92c60 26 200 26 260 0v154Z"/><path class="h" d="${range(12, (i) => `M${3288 + i * 20} ${106 + Math.round(16 * Math.sin((i + 1) / 13 * 3.14))}v${120 - i % 3 * 8}`)}"/>
  <path class="s l" d="M3258 246V84h14v162ZM3528 246V84h14v162Z"/><path class="p l" d="M3250 70h300v16h-300Z"/><path class="h" d="${range(18, (i) => `M${3258 + i * 16} 74l8 8 8-8`)}"/>
  <path class="s" d="${range(19, (i) => `M${3262 + i * 15} 86q7 ${14 + (i % 2) * 10} 14 0Z`)}"/><path class="l" d="${range(19, (i) => `M${3262 + i * 15} 86q7 ${14 + (i % 2) * 10} 14 0`)}"/>
  <path class="p l" d="M3236 246h328v16h-328Z"/><path class="h" d="M3236 252h328"/>
  ${at(3330, 246, people.aajoba('M-1-65L4-50L10-46'), 1.02)}${at(3478, 246, people.aaji('M-1-65L4-52L12-48'), 1.02, true)}
  <path class="l" d="M3436 246v-74M3424 246h24M3436 172l-9-7"/><path class="k" d="M3418 160l9-3 3 7-8 4Z"/>
  ${at(3402, 246, people.girl('M-1-66L10-56L22-70'), 1.2)}`;
// Backs of the guests, cut off by the bottom edge.
const guest = (x, kind, s = 1) => at(x, 306, `<path class="k" d="M-26 0c0-22 8-30 26-30s26 8 26 30Z"/><path class="k" d="M-11-40a11 13 0 0 1 22 0c0 9-4 16-11 16s-11-7-11-16Z"/>${{ bun: '<circle class="k" cx="0" cy="-34" r="7.5"/><path class="s l" d="M-9-33a9 9 0 0 1 18 0l-3 0a6 6 0 0 0-12 0Z"/>', topi: '<path class="p l" d="M-12-42l3-15h18l3 15Z"/>', pheta: '<path class="s l" d="M-14-40c-2-16 6-20 14-20s16 4 14 20c-8-5-20-5-28 0Z"/><path class="s l" d="M10-46l14 16-8 4-10-14Z"/>', plain: '' }[kind]}`, s);

/* ---------- the layers ---------- */
let made = 0;
const layer = (cls, wide, body) => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${wide} ${HIGH}`); svg.setAttribute('class', `art scene film__art ${cls}`); svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = body;
  return svg;
};
const inked = (body) => { const id = `film${++made}`; return `<filter id="${id}" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter><g filter="url(#${id})">${body}</g>`; };
const dry = (body) => { const id = `film${++made}`; return `<filter id="${id}" x="-3%" y="-10%" width="106%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035 .11" numOctaves="3" seed="7" result="e"/><feDisplacementMap in="SourceGraphic" in2="e" scale="22" xChannelSelector="R" yChannelSelector="G" result="r"/><feTurbulence type="fractalNoise" baseFrequency=".009 .3" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 0 0 0 4.7"/><feComposite in="r" operator="in"/></filter><g filter="url(#${id})">${body}</g>`; };

const far = () => layer('film__far', 2600, range(4, (i) => at(i * 660, 0, `<path class="hill l" d="M0 262c40-10 70-40 100-52l18-30 74-4 16 26c30 20 66 34 110 36 34-14 62-36 78-66l16-26 118-6 18 34c24 30 62 54 112 82Z"/><path class="h" d="${range(8, (k) => `M${128 + k * 8} ${190 + (k % 3) * 4}l-${12 - k} ${22 + (k % 4) * 5}`)}${range(13, (k) => `M${420 + k * 9} ${156 + (k % 3) * 5}l${k * 1.6 - 10} ${30 + (k % 4) * 6}`)}"/>${i % 2 ? fort(428, 142) : ''}`)));
const near = () => layer('film__near', WIDE, [
  dry(brush(40, 96, 560, 9, 18)), dry(brush(760, 110, 560, 8, 18)), dry(brush(2240, 84, 700, 10, 18)), dry(brush(3130, 60, 540, 11, 18)),
  `<path class="earth" d="M-1200 ${GROUND}H${WIDE}V${HIGH + 2}H-1200Z"/><path class="l" d="M-1200 ${GROUND}H${WIDE}"/><path class="h" d="${range(WIDE / 25 + 48, (i) => `M${i * 25 - 1192} ${GROUND + 7 + (i % 5) * 6}h${7 + (i % 3) * 8}`)}"/>`,
  inked(at(0, 21, paarTree) + birds(560, 60) + house(620) + tree(752, 0.9)),
  inked(tree(1330) + block(1380, 60, 130) + block(1430, 76, 104, 't') + tree(1532, 0.8) + office + block(1996, 70, 150, 't') + block(2054, 58, 112) + tree(2150)),
  inked(board(2850, 108, 88, 'दादर') + `<path class="l" d="M2860 182v80M2928 182v80"/>` + tree(3010, 1.1) + house(3068) + birds(2960, 60)),
  inked(wedding), inked(tree(3640, 1.15) + house(3700) + tree(3850) + block(3900, 80, 120) + tree(4040, 1.2) + house(4090)),
].join(''));
const busLayer = () => layer('film__bus', 240, at(0, GROUND, bus(4, 2), 1.42));
const stopLayer = () => layer('film__near', WIDE, inked(`<path class="l" d="M1034 ${GROUND}V108"/><path class="s l" d="M1008 92h54v24h-54Z"/><text x="1035" y="110">थांबा</text>`
  + at(1104, GROUND, people.girl('M-1-66L6-52L16-62'), 1.22, true) + '<path class="k" d="M1080 182h8v12h-8Z"/>' + at(1180, GROUND, people.aajoba('M-1-65L5-50L17-50'), 1.18, true) + `<path class="l" d="M1159 200v62"/>` + at(1250, GROUND, people.aaji('M-1-65L3-48L11-38'), 1.14, true)));
const trainBody = scenes.station.body.match(/<path class="p l" d="M0 176V74[\s\S]*?<path class="k" d="M0 176h388v8H0Z"\/>/)[0];
const trainLayer = () => layer('film__train', 520, at(500, 32, trainBody + at(130, 162, people.student('M-1-66L10-70L18-88'), 0.74, true), 1.25, true));
const byeLayer = () => layer('film__near', WIDE, inked(at(2716, GROUND, people.girl('M-1-66L10-72L18-92'), 1.22, true)));
const guests = () => layer('film__guests', 700, inked(guest(40, 'bun', 1.1) + guest(118, 'topi', 1.05) + guest(196, 'plain', 1) + guest(274, 'bun', 1.12) + guest(438, 'pheta', 1.12) + guest(520, 'bun', 1) + guest(598, 'plain', 1.1) + guest(668, 'topi', 1)));
const lights = () => layer('film__lights', 700, [[0, 96, 130], [130, 96, 130], [420, 96, 140], [560, 96, 140]].map(([x, y, w], k) => `<path class="h" d="M${x} ${y - 34}q${w / 2} 52 ${w} 0"/>` + range(7, (i) => { const f = (i + 0.5) / 7; return `<circle class="bulb" style="--i:${(i * 3 + k) % 7}" cx="${x + w * f}" cy="${y - 34 + 104 * f * (1 - f) + 5}" r="4.6"/>`; })).join(''));

/* ---------- the thread ---------- */
// It starts at the “A” in the student's speech bubble.
const threadY = (x) => 66 + 17 * Math.sin(x / 118) + 9 * Math.sin(x / 47 + 1);
const threadLayer = () => layer('film__thread', WIDE, `<path d="M231 150C262 146 252 ${threadY(300)} 300 ${threadY(300)}${range((WIDE - 300) / 10, (i) => `L${i * 10 + 310} ${threadY(i * 10 + 310).toFixed(1)}`)}"/>`);
const needle = '<svg class="film__needle" viewBox="0 0 96 16" aria-hidden="true"><path d="M2 8C14 3 26 3 38 4.5L94 8 38 11.5C26 13 14 13 2 8Z"/><path class="eye" d="M8 8c6-2 12-2 17 0-5 2-11 2-17 0Z"/></svg>';

const words = (text) => text.split(' ').map((w) => el('span', 'w', w));

// Builds the film inside `box`, whose first child holds the opening words. `ending` is the last screen's content.
export function film(box, opening, ending) {
  const stage = el('div', 'film__stage'), world = el('div', 'film__world'), thread = el('div', 'film__clip'), petals = el('div', 'film__petals');
  const sky = ['morning', 'evening', 'night'].map((name) => el('div', `film__sky film__sky--${name}`)), sun = el('div', 'film__sun');
  const farArt = far(), art = [near(), busLayer(), stopLayer(), trainLayer(), byeLayer(), lights(), guests()], threadArt = threadLayer();
  world.append(...art); thread.append(threadArt);
  for (let i = 0; i < 16; i++) { const p = el('i'); p.style.cssText = `--x:${(i * 61) % 100};--i:${i % 8}`; petals.append(p); }
  const say = stops.map((s) => {
    const row = el('div', 'say'), left = el('div'), right = el('div', 'say__en'), mr = el('p', 'say__mr', s.mr), ask = el('p', 'say__ask', 'हे इंग्रजीत कसं म्हणाल?'), en = el('p', 'say__line'), you = el('p', 'say__you', s.you), spans = words(s.en);
    mr.lang = ask.lang = 'mr';
    spans.forEach((w) => en.append(w, ' '));
    const lead = el('p', 'say__lead', 'तुम्हाला म्हणायचंय:'); lead.lang = 'mr';
    left.append(el('p', 'say__when', s.when), el('p', 'say__where', s.where), lead, mr); right.append(ask, en, you); row.append(left, right);
    return Object.assign(row, { parts: { ask, spans, you } });
  });
  const panels = [opening, ...say, ending];
  stage.append(...sky, sun, farArt, world, thread, petals);
  stage.insertAdjacentHTML('beforeend', needle);
  const skip = $('.film__skip', box);
  stage.append(...panels, skip); box.append(stage);
  const pin = $('.film__needle', stage), last = panels.length - 1, points = [330, ...stops.map((s) => s.at), 3560];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const [, busArt, , trainArt, , lightArt, guestArt] = art;

  const move = (node, x, y = 0) => { node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`; };
  const bar = parseFloat(getComputedStyle(stage).top);
  // Sizes are read once, and again only when the window changes: reading them while scrolling makes the page stutter.
  let size = null;
  const measure = () => {
    const wide = stage.clientWidth, high = stage.clientHeight, unit = world.clientHeight / HIGH, tip = wide * (wide < 760 ? 0.56 : 0.6);
    size = { wide, unit, tip, top: high - world.clientHeight, room: box.offsetHeight - high, start: box.offsetTop - bar };
    thread.style.width = `${tip}px`;
  };
  let before = -1;
  function draw() {
    const { wide, unit, tip, top, room, start } = size;
    if (!unit) return;
    let t = Math.min(1, Math.max(0, (scrollY - start) / room)) * last;
    if (still.matches) t = Math.round(t); // no moving pictures: one still picture for each stop
    if (t === before) return;
    before = t;
    const x = camera(t, points), left = tip - x * unit;
    move(world, left); move(threadArt, left); move(farArt, -x * unit * 0.3);
    const slope = (threadY(x + 4) - threadY(x - 4)) / 8;
    pin.style.transform = `translate3d(${tip - 4}px, ${top + threadY(x) * unit - 8}px, 0) rotate(${Math.atan(slope).toFixed(3)}rad)`;
    const away = 772 - (points[1] - tip / unit) + 250; // from just outside the picture
    move(busArt, (772 - away * (1 - between(t, 1.28, 1.52)) ** 2) * unit); busArt.style.visibility = t < 1.1 ? 'hidden' : 'visible';
    move(trainArt, (2130 - 900 * between(t, 3.34, 3.95) ** 2) * unit);
    move(guestArt, 3070 * unit); guestArt.style.opacity = between(t, 3.6, 3.85); move(lightArt, 3052 * unit);
    sky[1].style.opacity = between(t, 2, 3); sky[2].style.opacity = between(t, 3.2, 3.9);
    sun.style.transform = `translate3d(${wide * (0.34 + 0.13 * t)}px, ${top + unit * (-14 - 22 * Math.sin(Math.min(1, t / 3) * Math.PI) + 190 * between(t, 2.4, 3.7))}px, 0)`;
    skip.hidden = t > 4.8;
    stage.classList.toggle('is-lit', t > 3.85); stage.classList.toggle('is-party', t > 4.42);
    panels.forEach((p, k) => {
      const v = shown(t, k, last);
      p.style.opacity = v; p.style.visibility = v > 0.01 ? 'visible' : 'hidden';
      if (!p.parts) return;
      const { ask, spans, you } = p.parts, f = t - k;
      spans.forEach((w, i) => { w.style.opacity = still.matches ? 1 : between(f, 0.17 + (0.2 * i) / spans.length, 0.21 + (0.2 * i) / spans.length); });
      ask.style.opacity = still.matches ? 0 : 1 - between(f, 0.12, 0.17);
      you.style.opacity = still.matches ? 1 : between(f, 0.42, 0.47);
    });
  }
  let waiting = false;
  const soon = () => { if (!waiting) { waiting = true; requestAnimationFrame(() => { waiting = false; draw(); }); } };
  const again = () => { measure(); before = -1; soon(); };
  addEventListener('scroll', soon, { passive: true }); addEventListener('resize', again);
  measure(); draw();
  return again;
}
