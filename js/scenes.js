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

/* ---------- the openings of lessons 5 to 60, composed from a small set of props ---------- */
const ARM = { down: 'M-1-66L4-50L16-48', hold: 'M-1-66L6-52L16-62', point: 'M-1-66L10-62L24-72', up: 'M-1-66L12-78L13-104', phone: 'M-1-66L9-56L7-82', out: 'M-1-66L10-56L24-56' };
const who = (kind, x, arm = 'down', left = false, scale = 1.12, y = 196) => at(x, y, people[kind](ARM[arm]), scale, left);
const sitting = { girl: seatedStudent, student: seatedStudent.replace(heads.braid, heads.short), aaji: seatedAaji, aajoba: seatedStudent.replace(heads.braid, heads.topi), bun: seatedStudent.replace(heads.braid, heads.bun) };
const stool = (x, y = 196) => `<path class="l" d="M${x - 14} ${y - 26}l-4 26M${x + 14} ${y - 26}l4 26"/><path class="s l" d="M${x - 20} ${y - 32}h40v7h-40Z"/>`;
const sit = (kind, x, left = false, scale = 1.12) => stool(x) + at(x, 164, sitting[kind], scale, left);
const window_ = (x, y, w = 70, h = 66) => `<path class="p l" d="M${x} ${y}h${w}v${h}h-${w}Z"/><path class="t l" d="M${x + 6} ${y + 6}h${w / 2 - 9}v${h - 12}h-${w / 2 - 9}ZM${x + w / 2 + 3} ${y + 6}h${w / 2 - 9}v${h - 12}h-${w / 2 - 9}Z"/><path class="h" d="M${x + 10} ${y + h - 16}l14-22M${x + w / 2 + 8} ${y + h - 16}l14-22"/>`;
const desk = (x, w, y = 146) => `<path class="p l" d="M${x + 6} ${y}h${w - 12}v${196 - y}h-${w - 12}Z"/><path class="h" d="${range(Math.floor(w / 34), (i) => `M${x + 24 + i * 32} ${y + 12}v${174 - y}`)}"/><path class="s l" d="M${x} ${y - 7}h${w}v9h-${w}Z"/>`;
const table = (x, w, y = 146) => `<path class="l" d="M${x + 12} ${y}v${196 - y}M${x + w - 12} ${y}v${196 - y}"/><path class="s l" d="M${x} ${y - 7}h${w}v8h-${w}Z"/>`;
const laptop = (x, y = 139, left = false) => at(x, y, '<path class="p l" d="M0-3h38v4H0Z"/><path class="t l" d="M3-3L-7-29h34L36-3Z"/><path class="h" d="M2-22h18M4-16h22"/>', 1, left);
const cup = (x, y = 139) => `<path class="p l" d="M${x} ${y}l-2-12h13l-2 12Z"/><path class="h" d="M${x + 3} ${y - 16}q-4-5 0-9t0-8"/>`;
const papers = (x, y = 139) => `<path class="p l" d="M${x} ${y}h30v-4h-30ZM${x + 3} ${y - 4}h26v-4h-26Z"/>`;
const clock = (x, y, h = 0, m = 0) => `<circle class="p l" cx="${x}" cy="${y}" r="17"/><path class="l" d="M${x} ${y}l${(8 * Math.sin(h * Math.PI / 6)).toFixed(1)} ${(-8 * Math.cos(h * Math.PI / 6)).toFixed(1)}M${x} ${y}l${(12 * Math.sin(m * Math.PI / 6)).toFixed(1)} ${(-12 * Math.cos(m * Math.PI / 6)).toFixed(1)}"/>`;
const wall = (x, y, w, h, ...lines) => `<path class="p l" d="M${x} ${y}h${w}v${h}h-${w}Z"/><path class="k" d="M${x + 7} ${y + 7}h${w - 14}v${h - 14}h-${w - 14}Z"/>${lines.map((t, i) => `<text x="${x + w / 2}" y="${y + h / 2 + 7 + (i - (lines.length - 1) / 2) * 25}" style="fill:${i ? '#f4d7a8' : '#fbfaf7'}">${t}</text>`).join('')}`;
const sheet = (x, y, w, h, n = 4) => `<path class="p l" d="M${x} ${y}h${w}v${h}h-${w}Z"/><path class="h" d="${range(n, (i) => `M${x + 9} ${y + 14 + i * ((h - 20) / n)}h${w - 18 - (i % 3) * 12}`)}"/>`;
const chart = (x, y) => `<path class="p l" d="M${x} ${y}h130v84h-130Z"/><path class="l" d="M${x + 14} ${y + 10}v62h104"/><path class="s l" d="M${x + 24} ${y + 72}v-18h14v18ZM${x + 46} ${y + 72}v-30h14v30ZM${x + 90} ${y + 72}v-52h14v52Z"/><path class="t l" d="M${x + 68} ${y + 72}v-12h14v12Z"/>`;
const books = (x, y, n = 6) => range(n, (i) => `<path class="${'stpk'[i % 4]} l" d="M${x + i * 11} ${y}v-${28 + (i * 7) % 11}h9v${28 + (i * 7) % 11}Z"/>`);
const shelf = (x) => `<path class="p l" d="M${x} 48h96v148h-96Z"/>${[92, 140, 188].map((y, i) => `<path class="l" d="M${x} ${y}h96"/>${books(x + 6 + i * 5, y, 7 - i % 2)}`).join('')}`;
const plant = (x) => `<path class="s l" d="M${x} 196l-4-24h28l-4 24Z"/><path class="p l" d="M${x + 10} 172c-16-10-20-24-14-34 8 8 14 18 14 34ZM${x + 10} 172c-2-20 2-34 12-42 4 14 0 30-12 42ZM${x + 11} 172c10-14 20-18 28-16-4 10-14 16-28 16Z"/>`;
const tree = (x, s = 1) => at(x, 196, '<path class="p l" d="M-5 0c3-16 3-34 1-50h9c-2 18-1 34 2 50Z"/><path class="p l" d="M-8-46c-26 4-36-18-24-32-6-20 14-34 30-26 12-16 38-10 38 10 18 4 20 30 4 38-10 14-34 16-48 10Z"/><path class="s" d="M-28-56c10 8 24 6 32-2 10 8 24 6 34-4 0 12-10 18-20 16-14 6-38 6-46-10Z"/><path class="h" d="M-14-88q5-5 9 0M8-94q5-5 9 0M-20-72q5-5 9 0M14-76q5-5 9 0"/>', s);
const house = (x, sign = '') => `<path class="p l" d="M${x} 196v-70h120v70Z"/><path class="s l" d="M${x - 12} 128l30-40h84l30 40Z"/><path class="h" d="${range(8, (i) => `M${x + 6 + i * 14} 122l6-26`)}"/><path class="k" d="M${x + 48} 196v-44h26v44Z"/><path class="t l" d="M${x + 14} 142h22v22h-22ZM${x + 86} 142h22v22h-22Z"/>${sign && `<path class="p l" d="M${x + 24} 72h74v24h-74Z"/><text x="${x + 61}" y="90">${sign}</text>`}`;
const tower = (x, h, w = 62) => `<path class="p l" d="M${x} 196v-${h}h${w}v${h}Z"/><path class="t l" d="${range(Math.floor((h - 34) / 24), (r) => range(3, (c) => `M${x + 9 + c * (w - 14) / 3} ${206 - h + r * 24}h9v12h-9Z`))}"/><path class="k" d="M${x + w / 2 - 7} 196v-20h14v20Z"/>`;
const rain = (x, w) => `<path class="h" d="${range(Math.floor(w / 11), (i) => `M${x + i * 11} ${30 + (i * 37) % 120}l-5 15M${x + i * 11 + 5} ${70 + (i * 53) % 110}l-5 15`)}"/>`;
const umbrella = (x, y) => `<path class="l" d="M${x} ${y}v52c0 7 9 7 9 0"/><path class="s l" d="M${x - 44} ${y + 4}c4-32 84-32 88 0-9-6-20-6-29 0-9-6-21-6-30 0-9-6-20-6-29 0Z"/>`;
const moon = (x, y) => `<path class="t l" d="M${x} ${y}a18 18 0 1 0 18 24 15 15 0 0 1-18-24Z"/><path class="k" d="M${x + 52} ${y + 6}h3v3h-3ZM${x - 46} ${y + 20}h3v3h-3ZM${x + 96} ${y + 28}h3v3h-3ZM${x - 92} ${y + 4}h3v3h-3Z"/>`;
const bag = (x) => `<path class="t l" d="M${x} 168h32v28h-32Z"/><path class="l" d="M${x + 8} 168c0-10 16-10 16 0M${x} 180h32"/>`;
const box = (x, y, w = 40, h = 32) => `<path class="t l" d="M${x} ${y}h${w}v-${h}h-${w}Z"/><path class="l" d="M${x + w / 2 - 4} ${y - h}v${h * 0.4}h8v-${h * 0.4}"/>`;
const curtain = (x, w) => `<path class="s l" d="M${x} 34h${w}v14${range(Math.floor(w / 30), () => 'c-5 14-25 14-30 0')}h-${w % 30}Z"/><path class="t l" d="M${x} 48c14 40 12 100-2 148h30c6-40 8-100-2-140ZM${x + w} 48c-14 40-12 100 2 148h-30c-6-40-8-100 2-140Z"/>`;
const mike = (x, h = 74) => `<path class="l" d="M${x} 196v-${h}M${x - 14} 196h28"/><path class="k" d="M${x - 5} ${196 - h}a5 6 0 0 1 10 0v7h-10Z"/>`;
const phone = (x, y) => `<path class="k" d="M${x} ${y}h7v12h-7Z"/>`;
const tv = (x) => `${table(x - 12, 124, 168)}<path class="p l" d="M${x} 84h100v76h-100Z"/><path class="t l" d="M${x + 8} 92h84v52h-84Z"/><path class="k" d="M${x + 76} 150h12v4h-12Z"/>`;
const lampPost = (x) => `<path class="l" d="M${x} 196V70h22"/><path class="t l" d="M${x + 14} 70h18l-4 12h-10Z"/>`;
const awning = (x, w, text) => `<path class="p l" d="M${x + 8} 92h${w - 16}v104h-${w - 16}Z"/><path class="s l" d="M${x} 92l14-28h${w - 28}l14 28Z"/><path class="l" d="M${x} 92${range(Math.floor(w / 26), () => 'c3 10 23 10 26 0')}"/><path class="p l" d="M${x + w / 2 - 52} 34h104v26h-104Z"/><text x="${x + w / 2}" y="53">${text}</text>`;
const jars = (x, y, n = 5) => range(n, (i) => `<path class="${'tps'[i % 3]} l" d="M${x + i * 20} ${y}v-18h14v18Z"/><path class="k" d="M${x + i * 20 + 1} ${y - 22}h12v4h-12Z"/>`);
const sofa = (x, w = 120) => `<path class="s l" d="M${x} 196v-46c0-8 14-8 14 0v18h${w - 28}v-18c0-8 14-8 14 0v46Z"/><path class="t l" d="M${x + 14} 168v-34h${w - 28}v34Z"/><path class="h" d="M${x + w / 2} 138v28"/>`;
const garland = (x, y, w) => `<path class="l" d="M${x} ${y}${range(Math.floor(w / 40), () => 'q20 22 40 0')}"/>${range(Math.floor(w / 40), (i) => `<circle class="s l" cx="${x + 20 + i * 40}" cy="${y + 11}" r="4"/>`)}`;
const place = (name, ...body) => ({ box: '0 0 640 214', name, body: `${brush(40, 36, 560, 8, 17)}${ground(196)}${body.join('')}` });
const lift = `<path class="p l" d="M232 36h176v160H232Z"/><path class="t l" d="M246 58h74v138h-74ZM320 58h74v138h-74Z"/><path class="h" d="M260 184l40-90M334 184l40-90"/><path class="k" d="M296 40h48v13h-48Z"/><text x="320" y="52" style="font-size:13px;fill:#fbfaf7">४</text><path class="p l" d="M418 112h13v26h-13Z"/>`;

Object.assign(scenes, {
  lift: place('A young man in a suit and a woman wait at a lift', lift, who('student', 190, 'hold'), who('aaji', 468, 'down', true), plant(560), bag(96)),
  kitchen: place('A grandmother cooks while a girl reads out a recipe', window_(300, 44), desk(230, 210), '<path class="p l" d="M300 139v-20h56v20Z"/><path class="k" d="M294 115h68v5h-68Z"/>', cup(400), who('aaji', 190, 'out'), who('girl', 490, 'hold', true), sheet(456, 116, 18, 24, 3), jars(60, 100, 5), '<path class="l" d="M50 101h112"/>'),
  latework: place('A man works at a laptop late in the evening', window_(70, 46, 84, 76), moon(108, 60), desk(300, 220), laptop(372, 139), cup(470), papers(424), sit('student', 268), clock(470, 70, 9, 0), plant(560)),
  lane: place('An old man and a young woman talk outside a house under a tree', house(60), tree(260, 1.25), who('girl', 360, 'point'), who('aajoba', 440, 'down', true), house(500), birds(330, 40)),
  cinema: place('Two friends arrive late at a cinema', `<path class="p l" d="M210 54h220v142H210Z"/><path class="s l" d="M196 44h248v32H196Z"/><text x="320" y="66">चित्रपटगृह</text><path class="k" d="M288 196v-76h64v76Z"/>`, sheet(226, 92, 44, 60, 3), sheet(372, 92, 44, 60, 3), who('student', 128, 'point'), who('girl', 180, 'hold'), who('aajoba', 400, 'up', true), clock(500, 70, 7, 3), lampPost(560)),
  busstand: place('A woman waits with her bags at a bus stand', bus(20, 196), board(250, 56, 96, 'नाशिक'), `<path class="l" d="M260 130v66M336 130v66"/>`, who('girl', 400, 'phone'), bag(424), bag(462), who('student', 540, 'up', true), birds(380, 40)),
  terrace: place('A grandmother tells two children a story on the terrace at night', moon(320, 34), tower(20, 90, 70), tower(556, 110, 66), '<path class="p l" d="M110 168h430v28H110Z"/><path class="h" d="M120 180h400"/>', at(250, 160, seatedAaji, 1.15), at(360, 160, seatedStudent, 1.05, true), at(440, 160, sitting.student, 1.05, true)),
  library: place('A student studies in a library', shelf(40), shelf(150), table(300, 200), laptop(360), papers(420), sit('girl', 290), who('student', 560, 'hold', true), clock(420, 66, 4, 0)),
  moving: place('Three friends move boxes into a new flat', `<path class="p l" d="M470 40h100v156H470Z"/><path class="k" d="M484 54h72v142h-72Z"/>`, sofa(60, 130), box(250, 196), box(252, 164, 36, 28), box(300, 196, 34, 26), who('student', 390, 'out'), box(414, 150, 34, 26), who('girl', 220, 'point')),
  clinic: place('A doctor talks to a patient', window_(80, 46), desk(270, 150), papers(300), cup(380), sit('bun', 250), sit('student', 450, true), sheet(520, 50, 60, 76, 5), '<path class="s" d="M544 74h12v26h-12ZM537 81h26v12h-26Z"/>', plant(180)),
  downpour: place('Two people under one umbrella in the rain', tower(40, 120), tower(114, 90), rain(30, 580), who('girl', 300, 'hold'), who('student', 350, 'phone'), umbrella(326, 62), house(480)),
  cabin: place('A student speaks to a professor in an office', shelf(40), desk(250, 180), papers(280), laptop(340), sit('bun', 234), who('student', 480, 'down', true), window_(530, 50), clock(330, 64, 5, 0)),
  flat: place('A couple looks at a house for rent', tree(110, 1.2), house(230, 'भाड्याने'), who('girl', 420, 'point', true), who('student', 474, 'down', true), tower(546, 120)),
  city: place('A newcomer stands in a big city with a bag', tower(20, 110), tower(90, 150, 70), tower(170, 90), tower(440, 140, 70), tower(520, 100), tower(586, 130, 48), who('girl', 330, 'up'), bag(270), birds(280, 40)),
  hall: place('A speaker talks to a hall with many empty chairs', curtain(30, 190), who('aaji', 128, 'point'), mike(166), ...[280, 350, 420, 490, 560].map((x) => stool(x)), at(280, 164, sitting.student, 1.05, true), at(490, 164, seatedStudent, 1.05, true)),
  gate: place('Students show their passes at a college gate', '<path class="p l" d="M250 60h22v136h-22ZM400 60h22v136h-22Z"/><path class="s l" d="M236 40h200v28H236Z"/><text x="336" y="60">महाविद्यालय</text>', tree(60, 1.1), tree(580, 1.1), who('aajoba', 440, 'out', true), who('girl', 330, 'hold'), who('student', 220, 'down'), who('girl', 160, 'hold')),
  exhibition: place('Two students show a model they have built', sheet(60, 48, 90, 70, 5), table(240, 180), `<path class="p l" d="M262 139v-34h30v34ZM300 139v-50h28v50ZM336 139v-26h34v26Z"/><path class="s l" d="M258 105l19-16 19 16ZM332 113l21-14 21 14Z"/>`, who('girl', 210, 'point'), who('student', 450, 'out', true), who('aajoba', 540, 'hold', true)),
  lecture: place('A long lecture: one student sleeps, one raises a hand', wall(40, 44, 170, 86, 'प्रकरण ९'), who('aajoba', 244, 'point', true), sit('student', 360, true, 1.05), sit('girl', 450, true, 1.05), who('girl', 550, 'up', true), clock(300, 62, 3, 9)),
  phoneshop: place('A customer compares two phones in a shop', awning(200, 250, 'मोबाईल'), desk(214, 222, 160), phone(268, 138), phone(300, 138), phone(352, 138), who('aaji', 330, 'out', false, 1, 170), desk(214, 222, 160), phone(268, 141), phone(352, 141), who('student', 480, 'point', true), who('girl', 140, 'hold')),
  trek: place('Two friends on a trail look up at a hill fort', hills(190), fort(330, 112), who('student', 200, 'point'), who('girl', 260, 'up'), tree(520, 1.1), birds(420, 40)),
  office: place('A woman looks up at an office building before an interview', tower(260, 160, 120), tower(400, 120, 70), tree(530, 1.1), who('girl', 170, 'hold'), sheet(184, 122, 20, 26, 3), clock(320, 22, 9, 0), birds(80, 44)),
  budget: place('Four people discuss numbers round a table', chart(250, 26), table(170, 300), papers(220), papers(380), laptop(300), sit('bun', 150), sit('girl', 240), sit('student', 490, true), sit('aajoba', 400, true)),
  bookshop: place('A reader chooses between many books', shelf(30), shelf(140), shelf(500), who('girl', 300, 'hold'), sheet(314, 118, 22, 28, 3), desk(370, 110, 158), who('aajoba', 426, 'out', true, 1, 174), desk(370, 110, 158)),
  cricket: place('Friends look at the clouds before a cricket match', '<path class="p l" d="M140 90c-20 0-22-24-2-26 4-20 34-22 40-4 18-6 32 14 18 26ZM420 76c-18 0-20-20-2-22 4-18 30-18 36-2 16-4 26 14 14 24Z"/>', '<path class="l" d="M318 196v-56M328 196v-56M338 196v-56M314 140h28"/>', who('student', 250, 'up'), '<path class="s l" d="M276 196l8-60h9l4 60Z"/>', who('girl', 410, 'point', true), who('student', 480, 'down', true), tree(580, 1.1)),
  postman: place('A postman hands over a letter', house(60), tree(230, 1.1), who('aajoba', 330, 'out'), sheet(360, 118, 30, 20, 2), who('girl', 430, 'out', true), house(490)),
  repair: place('A man at a repair shop opens a laptop', awning(210, 240, 'दुरुस्ती'), who('student', 330, 'out', false, 1, 176), desk(222, 216, 158), laptop(330, 151), jars(240, 151, 3), who('girl', 500, 'down', true), clock(130, 70, 6, 0), stool(140)),
  balcony: place('Two neighbours talk across their balconies', tower(60, 170, 190), tower(400, 170, 190), '<path class="p l" d="M190 128h90v26h-90ZM360 128h90v26h-90Z"/>', who('aaji', 246, 'point', false, 0.95, 130), who('aaji', 398, 'phone', true, 0.95, 130), '<path class="p l" d="M190 128h90v26h-90ZM360 128h90v26h-90Z"/>', garland(284, 40, 80), who('student', 320, 'up', false, 0.9)),
  whiteboard: place('A woman writes the decisions of a meeting on a board', `<path class="p l" d="M210 40h220v104H210Z"/><path class="h" d="M230 62h120M230 82h150M230 102h90"/><path class="s" d="M222 58h4v6h-4ZM222 78h4v6h-4ZM222 98h4v6h-4Z"/>`, who('girl', 460, 'up', true), sit('student', 110), sit('bun', 180), plant(560)),
  picnic: place('Friends share a picnic although it is raining', tree(110, 1.4), rain(200, 280), umbrella(330, 54), sit('girl', 280), sit('student', 390, true), table(300, 66, 164), cup(322, 157), jars(334, 157, 1), bag(460), house(500)),
  photo: place('A family stands for a wedding photo', garland(140, 44, 360), who('aajoba', 200), who('aaji', 260), who('girl', 320), who('student', 376, 'down', true), who('aaji', 430, 'down', true), '<path class="l" d="M556 128l-18 68M556 128l18 68M556 128v68"/><path class="k" d="M540 104h34v24h-34Z"/><circle class="t l" cx="540" cy="116" r="8"/>', who('student', 600, 'out', true)),
  farm: place('A farmer looks at the sky over a field', hills(150), '<path class="p l" d="M400 60c-20 0-22-24-2-26 4-20 34-22 40-4 18-6 32 14 18 26Z"/>', `<path class="l" d="${range(16, (i) => `M${40 + i * 16} 196q-4-14-8-18M${40 + i * 16} 196q4-14 8-18`)}"/>`, who('aajoba', 360, 'up'), who('aaji', 420, 'down', true), tree(560, 1.2)),
  missed: place('A man runs after a bus that has just left', bus(30, 196), board(260, 56, 74, 'थांबा'), '<path class="l" d="M270 130v66M324 130v66"/><path class="h" d="M196 160h26M196 172h36M196 184h22"/>', who('student', 390, 'up', true), bag(420), who('aajoba', 520, 'down', true), tree(590, 0.9)),
  verandah: place('A couple reads the newspaper on a verandah', house(40), '<path class="l" d="M190 60v136M560 60v136"/><path class="s l" d="M176 40h398l14 24H162Z"/>', sit('aajoba', 300), sheet(322, 116, 36, 30, 4), table(370, 60, 158), cup(392, 151), sit('aaji', 480, true)),
  market: place('A woman buys vegetables at a market', awning(330, 240, 'भाजी'), who('aajoba', 450, 'out', true, 1, 176), desk(342, 216, 158), ...[360, 400, 440, 480, 520].map((x, i) => `<path class="${'stp'[i % 3]} l" d="M${x - 8} 151c0-16 30-16 30 0Z"/>`), who('girl', 270, 'out'), '<path class="t l" d="M222 150h24v24h-24Z"/><path class="l" d="M226 150c0-12 16-12 16 0"/>', who('aaji', 150, 'down'), tree(60, 1)),
  interview: place('A candidate answers a question in an interview', window_(90, 46), table(270, 130), papers(310), sit('bun', 250), sit('student', 430, true), clock(330, 66, 11, 0), plant(540)),
  rehearsal: place('A small orchestra rehearses on a stage', curtain(60, 520), who('girl', 320, 'hold'), mike(352), sit('student', 200), '<path class="t l" d="M222 196v-26h28v26Z"/><path class="k" d="M220 166h32v5h-32Z"/>', sit('aajoba', 460, true), '<path class="t l" d="M398 178h40v18h-40Z"/>'),
  signboard: place('A painter paints a shop sign', '<path class="p l" d="M200 40h240v70H200Z"/><text x="306" y="84" style="font-size:26px">आत या, बसा</text><path class="l" d="M446 196l20-116M500 196l-26-116M453 160h40M459 126h28"/>', who('student', 400, 'up', true), '<path class="s l" d="M350 196v-18h20v18Z"/>', who('aaji', 560, 'point', true), tree(110, 1.1)),
  press: place('An editor corrects a page at a desk', shelf(50), desk(260, 220), sheet(330, 102, 50, 34, 4), papers(410), cup(300), sit('bun', 240), who('student', 520, 'out', true), clock(420, 64, 10, 0)),
  inbox: place('A woman reads an email at her desk by the window', window_(420, 44, 110, 80), desk(230, 170), laptop(300), papers(350), sit('girl', 210), '<path class="p l" d="M90 60h70v46h-70Z"/><path class="l" d="M90 60l35 26 35-26"/>', plant(560)),
  corridor: place('A student waits outside an office door with a letter', '<path class="p l" d="M260 44h96v152h-96Z"/><path class="t l" d="M272 56h72v140h-72Z"/><path class="k" d="M334 126h5v10h-5Z"/><path class="p l" d="M282 70h52v20h-52Z"/>', window_(80, 56), window_(450, 56), who('student', 410, 'hold', true), sheet(378, 116, 20, 26, 3), stool(520), plant(200)),
  tiffin: place('A lunch box with a separate place for each dish', table(180, 280), '<path class="s l" d="M286 139v-24h64v24Z"/><path class="p l" d="M286 115v-24h64v24Z"/><path class="t l" d="M286 91v-24h64v24Z"/><path class="l" d="M280 139V60c0-10 76-10 76 0v79"/>', '<path class="p l" d="M384 139c-10-12 42-12 32 0Z"/>', sit('student', 160), sit('girl', 490, true), window_(560, 50, 60, 60)),
  application: place('A young man reads his cover letter aloud to a friend', shelf(520), sofa(80, 150), at(156, 164, seatedStudent, 1.1), who('student', 330, 'hold', true), sheet(288, 108, 26, 34, 4), table(380, 100), laptop(410), clock(300, 60, 8, 0)),
  posting: place('A woman posts a letter in a red box', '<path class="s l" d="M300 196v-96c0-24 56-24 56 0v96Z"/><path class="k" d="M310 118h36v6h-36Z"/><path class="p l" d="M312 136h32v22h-32Z"/>', who('girl', 252, 'out'), sheet(280, 112, 24, 16, 2), tree(480, 1.2), house(90)),
  waiting: place('Three candidates wait for their turn', '<path class="p l" d="M470 44h90v152h-90Z"/><path class="t l" d="M482 56h66v140h-66Z"/>', sit('student', 120), sit('girl', 220), sit('student', 320), sheet(240, 122, 20, 26, 3), who('aaji', 440, 'hold', true), clock(220, 60, 10, 3)),
  panel: place('A candidate faces three interviewers', table(60, 300), papers(110), papers(210), cup(180), cup(290), at(110, 134, sitting.bun, 1), at(200, 134, sitting.aajoba, 1), at(290, 134, sitting.student, 1), '<path class="p l" d="M66 146h288v50H66Z"/><path class="s l" d="M60 139h300v9H60Z"/>', sit('girl', 470, true), window_(540, 50)),
  roundtable: place('People speak in turn at a meeting', who('girl', 320, 'point', false, 1.05, 184), '<path class="p l" d="M180 148c0-22 280-22 280 0v24c0 20-280 20-280 0Z"/><path class="s l" d="M180 148c0-20 280-20 280 0s-280 20-280 0Z"/>', sit('bun', 150), sit('student', 490, true), '<path class="p l" d="M180 148c0 20 280 20 280 0v24c0 20-280 20-280 0Z"/>', sheet(70, 44, 60, 60, 4), window_(530, 44), papers(230, 150), papers(380, 150)),
  videocall: place('A woman is on a video call while a cooker whistles behind her', desk(220, 170), laptop(290), sit('girl', 200), desk(450, 130), '<path class="p l" d="M480 139v-24h52v24Z"/><path class="k" d="M474 111h64v5h-64Z"/><path class="h" d="M504 106q-8-9 0-18t0-18M512 106q-8-9 0-18t0-18"/>', who('aaji', 600, 'up', true, 1), window_(70, 48)),
  numbers: place('A speaker explains a chart', chart(230, 40), who('girl', 200, 'point'), sit('student', 430, true), sit('bun', 500, true), sit('aajoba', 570, true), plant(80)),
  conference: place('A speaker on a stage, with an audience in front', curtain(40, 300), who('student', 190, 'out'), mike(228), ...[390, 460, 530, 600].map((x, i) => sit(['girl', 'aajoba', 'student', 'bun'][i], x, true, 1.05))),
  neighbours: place('A neighbour comes to the door to ask for his ladder back', '<path class="p l" d="M250 40h100v156H250Z"/><path class="k" d="M264 54h72v142h-72Z"/>', who('aaji', 300, 'down'), who('aajoba', 420, 'out', true), '<path class="l" d="M140 196l22-140M176 196l-10-140M147 150h27M152 116h21M157 84h14"/>', plant(370), window_(480, 60)),
  sweets: place('A host offers one more sweet to a guest who is full', garland(100, 40, 440), sofa(330, 160), at(400, 166, sitting.student, 1.1, true), who('aaji', 260, 'out'), '<path class="p l" d="M282 134h40l-6 9h-28Z"/><circle class="s l" cx="294" cy="130" r="5"/><circle class="s l" cx="305" cy="130" r="5"/><circle class="s l" cx="300" cy="122" r="5"/>', who('girl', 180, 'hold'), window_(530, 60)),
  carrom: place('Friends argue over a game of carrom', who('aajoba', 320, 'up', false, 1.08, 190), desk(250, 140, 156), '<path class="t l" d="M262 149h116v-6h-116Z"/>', sit('student', 210), sit('girl', 430, true), cup(500, 196), window_(80, 48), clock(540, 64, 5, 6)),
  serial: place('A family watches a serial together', tv(60), sofa(300, 220), at(350, 166, seatedAaji, 1.1, true), at(420, 166, sitting.student, 1.05, true), at(480, 166, seatedStudent, 1.05, true), window_(540, 46, 60, 60)),
  radio: place('Two friends listen to songs on an old radio', table(250, 130), '<path class="s l" d="M272 139v-46h84v46Z"/><path class="t l" d="M280 101h40v30h-40Z"/><circle class="p l" cx="338" cy="112" r="8"/><path class="h" d="M284 108h32M284 116h32M284 124h32"/><path class="l" d="M344 93l22-40"/>', '<path class="k" d="M400 70v-22l16-4v22M400 70a5 4 0 1 1-4-4M416 66a5 4 0 1 1-4-4M190 88v-20l14-4v20M190 88a5 4 0 1 1-4-4M204 84a5 4 0 1 1-4-4"/>', sit('girl', 200), sit('student', 440, true), window_(520, 50), plant(90)),
  tailor: place('A tailor cuts a long cloth to size', awning(180, 280, 'शिंपी'), who('aajoba', 330, 'out', false, 1, 176), desk(192, 256, 158), '<path class="t l" d="M206 151h150l-8 30-20 12-122-6Z"/><path class="k" d="M356 146l14-8 2 3-12 7 12 6-2 3Z"/>', who('student', 510, 'up', true), clock(100, 70, 1, 0), stool(100)),
  mehfil: place('A woman tells a funny story on a stage and the audience laughs', curtain(50, 320), garland(60, 44, 280), moon(560, 30), who('girl', 210, 'up'), mike(248), ...[420, 490, 560].map((x, i) => sit(['aaji', 'student', 'aajoba'][i], x, true, 1.05))),
});
