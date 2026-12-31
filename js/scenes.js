// Whole scenes with people, drawn for Arthaat in the way old Marathi readers were printed: heavy ink over a dry brush of one tint.
// Our own drawings; nothing is traced from a textbook.
// Classes: l line, h thin hatching, k solid ink, p paper, s strong tint, t pale tint.

export const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
export const limb = (d, w, cls) => `<path class="limb" stroke-width="${w + 3}" d="${d}"/><path class="limb limb--${cls}" stroke-width="${w}" d="${d}"/>`;
const hatch = (x, y, n, step, dx, dy) => `<path class="h" d="${range(n, (i) => `M${x + i * step} ${y + (i % 3) * 2}l${dx} ${dy + (i % 2) * 3}`)}"/>`;
export const at = (x, y, body, scale = 1, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})">${body}</g>`;

// A dry brush: strokes of different lengths, so that both ends are ragged.
export const brush = (x, y, w, rows, gap = 17) => `<g class="brush">${range(rows, (i) => {
  const left = [18, 0, 26, 8, 34, 4, 22, 12][i % 8], right = [30, 6, 0, 22, 10, 38, 4, 26][i % 8];
  return `<path stroke-width="${gap + 5}" d="M${x + left} ${y + i * gap}H${x + w - right}"/>`;
})}</g>`;

/* ---------- people: feet at 0,0, about 100 tall, facing right ---------- */
const face = '<path class="p l" d="M-5-93C-4-100 6-100 7-92l0 3 3 4-3 1 0 3c0 4-3 5-6 4l0 5-6 0 0-8Z"/>';
export const heads = {
  short: `${face}<path class="k" d="M8-92c1-8-5-12-10-10-7 1-9 9-6 17l3 3 1-7 2 0 1-4c4 1 7 0 9 1Z"/>`,
  braid: `${face}<path class="k" d="M8-92c1-8-6-12-11-10-7 2-8 10-6 18l5 3 2-9c3-1 7-1 10-2Z"/><path class="braid" d="M-7-85c-4 9-4 19-1 30"/><path class="s l" d="m-10-55 5 0-2 7Z"/>`,
  bun: `${face}<path class="k" d="M8-93c-1-7-7-9-11-8-6 1-8 8-6 15l4 4 3-9c4-1 7-1 10-2Z"/><circle class="k" cx="-10" cy="-86" r="5"/><path class="h" d="M1-89h7"/><circle class="h" cx="4" cy="-88" r="2.6"/>`,
  topi: `${face}<path class="k" d="M-6-93l1 10-3-3Z"/><path class="p l" d="M-8-92l3-11 13 3 1 7Z"/><path class="h" d="M2-80l5-1"/>`,
};
const shoes = '<path class="k" d="M-9-3h7l5 3h-12ZM3-3h7l5 3H3Z"/>';
export const people = {
  student: (arm) => `${limb('M-3-46L-6-3', 7, 'k')}${limb('M3-46L6-3', 7, 'k')}${shoes}<path class="s l" d="M-9-74c-10 0-12 6-12 16 0 8 1 13 4 13h9Z"/><path class="p l" d="M-7-74c5-3 11-2 14 1 2 9 2 19 1 30H-9c-1-11-1-22 2-31Z"/><path class="h" d="M0-74v29M-4-52l3 6M5-60l-2 6"/>${heads.short}${limb(arm, 4.5, 'p')}`,
  girl: (arm) => `${limb('M-3-30L-5-3', 6, 'p')}${limb('M4-30L6-3', 6, 'p')}${shoes}<path class="t l" d="M-6-75c4-2 8-2 12 1 3 9 1 17 3 24l4 27H-14l5-27c-2-9-1-18 3-25Z"/><path class="h" d="M-6-46l-4 20M0-46v22M6-46l3 20"/>${heads.braid}<path class="s l" d="M-7-75c5 4 9 4 13 0l3 6c-3 12-2 22-1 34l-6 1c-1-12 0-22-2-31-4-1-7-4-9-7Z"/>${limb(arm, 4, 'p')}`,
  aaji: (arm) => `<path class="k" d="M-8-3h7l4 3h-11ZM3-3h7l4 3H3Z"/><path class="s l" d="M-7-74c5-3 10-2 13 2 3 8 2 15 4 22l5 47H-13l3-46c-1-9 0-19 3-25Z"/><path class="border" d="M-12-7H14"/><path class="h" d="M-6-46l-3 34M0-46v36M5-44l5 34"/><path class="p l" d="M-7-74l9-1 8 20-4 4c-6-6-11-14-13-23Z"/>${heads.bun}<path class="t l" d="M-8-73c-5 8-7 22-5 38l5-2c-1-13 0-24 4-34Z"/>${limb(arm, 4, 'p')}`,
  aajoba: (arm) => `${limb('M-3-30L-5-3', 5, 'p')}${limb('M4-30L6-3', 5, 'p')}${shoes}<path class="p l" d="M-9-48H9l4 32c-3 4-7 2-9-2-3 5-9 6-15 2Z"/><path class="h" d="M-4-44l-3 24M1-44v22M6-44l3 24"/><path class="p l" d="M-7-74c5-3 10-2 13 1 3 9 3 18 3 28H-10c-1-10 0-21 3-29Z"/><path class="k" d="M-7-74c3-2 5-2 7-2l-2 31h-8c-1-10 0-21 3-29ZM7-73l-2 28h4c0-10 0-20-2-28Z"/>${heads.topi}${limb(arm, 4, 'p')}`,
};
export const seatedStudent = `${limb('M-2-6L24-7L24 21', 7, 'k')}<path class="k" d="M20 20h7l6 4H20Z"/><path class="p l" d="M-7-40c5-3 11-2 14 1 2 11 2 22 1 35H-9c-1-13-1-25 2-36Z"/><path class="h" d="M-4-16l3 9M5-26l-2 8"/><g transform="translate(0 34)">${heads.braid}</g>${limb('M-1-33L5-16L20-20', 4.5, 'p')}`;
const seatedAaji = `<path class="s l" d="M-7-40c5-3 11-2 14 2 2 10 2 18 3 25l15 1c5 1 6 6 5 31l-15 1-1-17-23-1c-3-15-2-31 2-42Z"/><path class="border" d="M15 15h14"/><path class="h" d="M-5-10l16 3M2-20l2 9M22-6l1 19"/><path class="p l" d="M-7-40l9-1 7 17-4 4c-6-5-10-12-12-20Z"/><path class="k" d="M17 20h8l5 4H17Z"/><g transform="translate(0 34)">${heads.bun}</g>${limb('M-1-33L6-18L22-27', 4, 'p')}`;

/* ---------- places ---------- */
const hills = (y) => `<path class="p l" d="M0 ${y}c30-6 52-14 70-30l14-22 58-3 12 20c22 14 50 26 84 28 26-10 48-28 60-52l12-20 92-4 14 26c18 24 48 42 84 48 40 6 90 10 140 9"/><path class="h" d="${range(9, (i) => `M${92 + i * 6} ${y - 46 + (i % 3) * 3}l-${10 - i} ${18 + (i % 4) * 4}`)}${range(14, (i) => `M${316 + i * 7} ${y - 76 + (i % 3) * 4}l${i * 1.4 - 9} ${24 + (i % 4) * 5}`)}"/>`;
export const fort = (x, y) => `<path class="p l" d="M${x} ${y}v-13h6v4h6v-4h6v4h8v-10h6v4h6v-4h6v10h8v-4h6v4h6v-4h6v13Z"/><path class="l" d="M${x + 35} ${y - 19}v-19"/><path class="s l" d="M${x + 35} ${y - 38}l15 4-15 6Z"/>`;
export const birds = (x, y) => `<path class="h" d="M${x} ${y}q5-6 9 0q5-6 10 0M${x + 26} ${y - 12}q4-5 7 0q4-5 8 0M${x + 34} ${y + 7}q4-5 7 0q4-5 8 0"/>`;
const ground = (y, w = 640) => `<path class="l" d="M0 ${y}H${w}"/><path class="h" d="${range(26, (i) => `M${8 + i * 25} ${y + 5 + (i % 4) * 4}h${7 + (i % 3) * 7}`)}"/>`;
export const bus = (x, y) => at(x, y, `<path class="p l" d="M0-10v-46c0-6 4-10 10-10H140c8 0 11 4 13 12l5 24v20Z"/><path class="s l" d="M0-34h157l1 4v20H0Z"/><path class="l" d="M0-26h158"/><path class="t l" d="M8-58h22v20H8ZM35-58h22v20H35ZM62-58h22v20H62ZM89-58h22v20H89ZM118-58h21c4 0 6 3 7 7l2 13h-30Z"/><path class="h" d="M12-42l12-14M39-42l12-14M66-42l12-14M93-42l12-14M122-42l12-14M4-70h120M10-70v4M60-70v4M116-70v4"/><circle class="k" cx="30" cy="-10" r="11"/><circle class="p" cx="30" cy="-10" r="4.5"/><circle class="k" cx="124" cy="-10" r="11"/><circle class="p" cx="124" cy="-10" r="4.5"/>`);
const leaves = (spots) => `<path class="k" d="${spots.map(([x, y], i) => `M${x} ${y}q${i % 2 ? 6 : -6}-6 ${i % 2 ? 11 : -11} 0q${i % 2 ? -5 : 5} 5 ${i % 2 ? -11 : 11} 0Z`).join('')}"/>`;
export const bubble = (x, y, text, flip) => `<path class="p l" d="M${x} ${y}h34v26h-${flip ? 8 : 20}l${flip ? 2 : -8} 9-${flip ? 11 : 1}-9h-${flip ? 17 : 5}Z"/><text x="${x + 17}" y="${y + 19.5}">${text}</text>`;
export const board = (x, y, w, text) => `<path class="l" d="M${x + 10} ${y + 22}v52M${x + w - 10} ${y + 22}v52"/><path class="s l" d="M${x} ${y}h${w}v25h-${w}Z"/><text x="${x + w / 2}" y="${y + 18.5}">${text}</text>`;

const palm = (x, y, lean) => `<path class="p l" d="M${x} ${y}c${lean * 0.2}-40 ${lean * 0.5}-80 ${lean}-112l7 2c${-lean * 0.4} 34 ${-lean * 0.6} 74 ${-lean * 0.7} 110Z"/><path class="h" d="${range(8, (i) => `M${x + 1 + lean * (0.05 + i * 0.1)} ${y - 12 - i * 12}l7 2`)}"/><path class="s l" d="M${x + lean + 3} ${y - 111}c-14-16-32-16-44-2 16-4 30-2 44 2ZM${x + lean + 3} ${y - 111}c14-16 32-16 44-2-16-4-30-2-44 2ZM${x + lean + 3} ${y - 111}c-6-18-20-28-34-26 12 6 24 14 34 26ZM${x + lean + 3} ${y - 111}c6-18 20-28 34-26-12 6-24 14-34 26ZM${x + lean + 3} ${y - 111}c-18-4-32 4-36 20 12-10 24-16 36-20ZM${x + lean + 3} ${y - 111}c18-4 32 4 36 20-12-10-24-16-36-20Z"/><circle class="k" cx="${x + lean}" cy="${y - 106}" r="4"/><circle class="k" cx="${x + lean + 8}" cy="${y - 106}" r="4"/>`;

// The village tree, with a grandmother and a student talking under it.
export const paarTree = `<path class="p l" d="M150 212c12-22 14-50 8-82l-20-20 8-5 18 15 6-26 9 0 1 28 22-20 7 6-22 26c-4 32-1 58 12 78Z"/><path class="h" d="M166 204c5-22 7-44 5-68M175 206c0-24 0-46 2-66M185 206c-3-20-4-40-2-58"/>
    <path class="p l" d="M62 118c-22-4-30-26-14-40-8-22 12-38 30-32 6-22 38-28 52-14 14-18 46-18 58 0 20-12 46-2 48 18 22 0 34 22 22 38 14 14 2 34-18 32-10 14-34 14-44 2-14 10-30 8-38-4-12 12-34 12-44 0-14 12-40 14-52 0Z"/>
    <path class="s" d="M70 116c-14-6-16-18-6-28 14 12 40 10 54-2 14 12 36 12 50 0 16 12 40 12 56-2 12 10 24 10 34 4 2 14-8 24-22 22-10 14-34 14-44 2-14 10-30 8-38-4-12 12-34 12-44 0-14 12-32 14-40 8Z"/>
    ${leaves([[80, 64], [100, 48], [126, 40], [150, 30], [176, 34], [204, 38], [226, 50], [240, 70], [58, 92], [84, 104], [118, 108], [146, 112], [204, 112], [232, 104], [252, 96], [72, 78], [196, 58], [118, 62], [166, 52]])}
    <path class="p l" d="M44 212H296c5 0 5 7 0 7H44c-5 0-5-7 0-7ZM50 219h240v22H50Z"/><path class="h" d="M50 230h240M82 219v11M122 219v11M164 219v11M206 219v11M250 219v11M64 230v11M102 230v11M144 230v11M186 230v11M228 230v11M270 230v11"/>
    ${at(104, 212, seatedAaji, 1.2)}${at(256, 212, seatedStudent, 1.2, true)}
    <path class="p l" d="M208 187l12 4 13-5v12l-13 5-12-4Z"/><path class="h" d="M220 191v12M211 191l6 2M223 193l7-3"/>
    ${bubble(128, 116, 'अ')}${bubble(196, 116, 'A', true)}`;

export const scenes = {
  // The start page: talk under the village tree. Marathi goes in, English comes out.
  paar: { box: '0 14 640 244', name: 'Two people talk over a book on the platform round an old tree, with hills, a fort and a bus behind them', body: `${brush(26, 34, 590, 9, 18)}${birds(520, 40)}${hills(180)}${fort(340, 101)}
    <path class="l" d="M640 208c-60-8-120-6-170 4-40 8-70 16-96 28"/>${bus(436, 238)}${ground(240)}
    ${paarTree}` },

  // Word order: everyone in the queue has a place.
  queue: { box: '0 0 640 214', name: 'Four people wait in a queue for a bus', body: `${brush(40, 40, 560, 8, 17)}${birds(300, 34)}${at(8, 198, bus(0, 0), 1.45)}${ground(196)}
    <path class="l" d="M274 196V62"/><path class="s l" d="M258 46h54v24h-54Z"/><text x="285" y="64">थांबा</text>
    ${at(338, 196, people.student('M-1-66L4-50L18-52'), 1.12, true)}<path class="p l" d="M312 134h9v11h-9Z"/>
    ${at(406, 196, people.aaji('M-1-65L3-48L11-38'), 1.04, true)}<path class="t l" d="M386 158h16l4 20h-24Z"/><path class="l" d="M389 158c0-8 10-8 10 0"/>
    ${at(474, 196, people.girl('M-1-66L6-52L16-62'), 1.08, true)}<path class="k" d="M453 124h7v11h-7Z"/>
    ${at(546, 196, people.aajoba('M-1-65L5-50L17-50'), 1.08, true)}<path class="l" d="M527 142v54"/>` },

  // It and there: a train at six, three hours to Mumbai.
  station: { box: '0 0 640 214', name: 'A traveller hurries along a station platform towards a waiting train', body: `${brush(30, 36, 580, 8, 17)}
    <path class="p l" d="M0 176V74c0-6 3-9 9-9H352c12 0 20 8 24 24l10 44v43Z"/><path class="s l" d="M0 128h384l2 6v24H0Z"/><path class="t l" d="M18 82h34v32H18ZM64 82h34v32H64ZM156 82h34v32h-34ZM202 82h34v32h-34ZM312 82h36c6 0 9 4 12 12l6 20h-54Z"/><path class="p l" d="M112 78h32v90h-32ZM250 78h32v90h-32Z"/><path class="k" d="M118 84h20v78h-20ZM256 84h20v78h-20Z"/><path class="h" d="M22 110l20-26M68 110l20-26M160 110l20-26M206 110l20-26M318 110l20-26M0 144h386M0 60h360"/><path class="k" d="M0 176h388v8H0Z"/>
    ${ground(196)}${board(430, 44, 84, 'दादर')}<path class="l" d="M440 118v78M504 118v78"/>
    <path class="l" d="M566 196V40h38"/><circle class="p l" cx="604" cy="58" r="17"/><path class="l" d="M604 47v22"/>
    ${at(472, 196, `${limb('M-2-46L-12-26L-26-14', 7, 'k')}${limb('M3-46L16-28L14-3', 7, 'k')}<path class="k" d="M10-3h8l5 3H10ZM-32-16l6-5 4 7-6 3Z"/><g transform="rotate(8 0 -46)"><path class="s l" d="M-9-74c-10 0-12 6-12 16 0 8 1 13 4 13h9Z"/><path class="p l" d="M-7-74c5-3 11-2 14 1 2 9 2 19 1 30H-9c-1-11-1-22 2-31Z"/><path class="h" d="M0-74v29M5-60l-2 6"/>${heads.short}${limb('M0-67L10-54L23-62', 4.5, 'p')}</g>`, 1.12, true)}
    ${at(418, 196, people.aaji('M-1-65L8-56L16-70'), 1.04)}` },

  // The chapter 1 test: a weekend in Alibag, with the fort in the sea.
  alibag: { box: '0 0 640 214', name: 'Three friends arrive at a beach with palm trees, a boat and a fort in the sea', body: `${brush(40, 34, 560, 8, 17)}${birds(300, 38)}
    <path class="l" d="M0 128H640"/><path class="p l" d="M330 128c6-12 18-16 30-16h150c14 0 26 6 32 16Z"/>
    <path class="p l" d="M352 112V82h8v6h8v-6h8v6h8v-6h8v30ZM392 112V92h7v5h8v-5h8v5h8v-5h8v5h8v-5h8v5h8v-5h7v20ZM462 112V78h8v6h8v-6h8v6h8v-6h8v34Z"/><path class="k" d="M420 112v-8c0-8 14-8 14 0v8Z"/><path class="l" d="M482 78V52"/><path class="s l" d="M482 52l16 5-16 6Z"/><path class="h" d="M360 98h14M378 104h10M470 94h12M486 102h10M340 122h40M400 120h50M470 122h48"/>
    <path class="h" d="M212 142q8-6 16 0t16 0M290 150q8-6 16 0t16 0M372 142q8-6 16 0t16 0M456 152q8-6 16 0t16 0M540 142q8-6 16 0t16 0M250 162q8-6 16 0t16 0M590 158q8-6 16 0t16 0"/>
    <path class="p l" d="M560 140h58l-10 13h-38Z"/><path class="l" d="M588 140V88"/><path class="s l" d="M591 90l24 42h-24Z"/><path class="t l" d="M585 98l-18 34h18Z"/>
    <path class="p l" d="M0 180c70-14 150-16 230-10 130 8 270 4 410-4v30H0Z"/><path class="h" d="${range(22, (i) => `M${14 + i * 29} ${184 + (i % 3) * 7}h${3 + (i % 3) * 5}`)}"/>
    ${palm(56, 186, 26)}${palm(112, 182, -20)}
    ${at(196, 192, people.student('M-1-66L10-62L22-74'), 1.12)}${at(256, 194, people.girl('M-1-66L7-53L16-46'), 1.08)}<path class="t l" d="M266 156h20v16h-20Z"/><path class="l" d="M270 156c0-7 12-7 12 0"/>
    ${at(314, 194, people.student('M-1-66L4-50L16-48'), 1.1, true)}` },

  // The start page's questions: a classroom, and a teacher who asks whether anyone has one.
  shala: { box: '0 0 520 330', name: 'A teacher at a blackboard asks “Any questions?” and a student raises a hand', body: `${brush(14, 40, 492, 13, 18)}
    <path class="l" d="M0 292H520"/><path class="h" d="${range(20, (i) => `M${8 + i * 26} ${300 + (i % 4) * 7}h${8 + (i % 3) * 8}`)}"/>
    <path class="p l" d="M34 58h214v128H34Z"/><path class="k" d="M43 67h196v110H43Z"/><path class="p l" d="M28 186h226v8H28Z"/><path class="s l" d="M196 180h20v6h-20Z"/><path class="t l" d="M60 181h12v5H60Z"/>
    <text x="128" y="116" style="font-size:27px;fill:#fbfaf7">काही प्रश्न?</text><text x="128" y="147" style="font-size:19px;font-weight:400;fill:#f4d7a8">Any questions?</text>
    <path class="p l" d="M392 62h92v84h-92Z"/><path class="t l" d="M400 70h34v68h-34ZM442 70h34v68h-34Z"/><path class="h" d="M404 132l24-34M446 132l24-34M400 104h34M442 104h34"/><path class="s l" d="M386 146h104v7H386Z"/>
    <circle class="p l" cx="320" cy="82" r="17"/><path class="l" d="M320 82V71M320 82l8 5"/>
    <path class="p l" d="M44 292v-62h74v62Z"/><path class="s l" d="M36 222h90v9H36Z"/><path class="h" d="M54 246h54M54 260h54M54 274h54"/><path class="s l" d="M54 212h34v10H54Z"/><path class="t l" d="M58 203h30v9H58Z"/><path class="p l" d="M100 222v-12h12v12Z"/><path class="h" d="M103 210l-3-12M107 210v-13M110 210l3-11"/>
    ${at(248, 292, people.aaji('M-1-65L-14-56L-24-72'), 1.55)}
    <path class="l" d="M316 252h34M322 252l-5 40M344 252l5 40"/><path class="s l" d="M313 246h40v7h-40Z"/>${at(336, 248, seatedStudent, 1.55, true)}
    ${at(440, 292, people.student('M-1-66L12-78L13-104'), 1.55, true)}` },

  // Questions: asking the way at a tea stall.
  tapri: { box: '0 0 640 214', name: 'A traveller asks the way at a roadside tea stall', body: `${brush(46, 36, 548, 8, 17)}${birds(60, 44)}${ground(196)}
    <path class="l" d="M92 196V52"/><path class="p l" d="M52 60h70l14 11-14 11H52Z"/><path class="s l" d="M136 92H70L56 103l14 11h66Z"/><path class="h" d="M64 71h48M80 103h46"/>
    ${at(222, 196, people.student('M-1-66L8-56L20-66'), 1.16)}<path class="t l" d="M170 168h30v28h-30Z"/><path class="l" d="M178 168c0-9 14-9 14 0M170 180h30"/>
    ${at(304, 196, people.girl('M-1-66L7-53L17-58'), 1.1, true)}
    <path class="l" d="M396 196V66M590 196V66"/><path class="p l" d="M400 134h186v62H400Z"/><path class="s l" d="M400 134h186v11H400Z"/><path class="h" d="M430 145v51M462 145v51M494 145v51M526 145v51M558 145v51"/>
    ${at(510, 187, people.aajoba('M-1-65L9-56L24-58'), 1.02, true).replace(/<path class="k" d="M-9-3h7l5 3h-12ZM3-3h7l5 3H3Z"\/>/, '')}
    <path class="p l" d="M400 134h186v62H400Z"/><path class="s l" d="M400 134h186v11H400Z"/><path class="h" d="M430 145v51M462 145v51M494 145v51M526 145v51M558 145v51"/>
    <path class="t l" d="M380 74l18-32h190l18 32Z"/><path class="s l" d="${range(4, (i) => `M${408 + i * 56} 42h26l${4 - i * 2} 32h-28Z`)}"/><path class="l" d="M380 74${range(8, () => 'c3 11 25 11 28 0')}"/>
    <path class="k" d="M430 134v-13c0-7 24-7 24 0v13ZM454 124l10-7 2 3-10 9Z"/><path class="l" d="M433 118c2-10 16-10 18 0"/><path class="h" d="M466 112c-4-6 4-8 0-15M472 110c-4-6 4-8 0-15"/><path class="p l" d="M546 134l-2-13h12l-2 13ZM564 134l-2-13h12l-2 13Z"/>
    ${bubble(236, 56, '?')}` },
};
