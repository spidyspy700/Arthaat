// Our own drawings, in the two inks: a warm brown-black and one soft tint.
import { brush, scenes } from './scenes.js';
const wash = brush(14, 34, 196, 5, 16);
export const art = {
  flag: '<path class="p l" d="M58 24h92v84H58Z"/><path class="s" d="M70 38h68v18H70Z"/><path class="l" d="M70 38h68v18H70ZM70 72h68M70 84h68M70 96h40"/>',
  bubble: '<path class="p l" d="M46 24h92v52H84l-16 16V76H46Z"/><path class="s" d="M104 60h66v36h-10v14l-15-14h-41Z"/><path class="l" d="M104 60h66v36h-10v14l-15-14h-41ZM60 40h62M60 54h32M118 78h38"/>',
  fork: '<path class="l" d="M108 118V28"/><path class="p l" d="M108 28h48l14 12-14 12h-48Z"/><path class="s" d="M108 62H60L46 74l14 12h48Z"/><path class="l" d="M108 62H60L46 74l14 12h48ZM122 40h26M68 74h26M88 118h40"/>',
  lens: '<path class="p l" d="M58 22h74v92H58Z"/><path class="l" d="M72 40h46M72 54h28M72 68h20M72 96h34"/><circle class="s" cx="128" cy="70" r="22"/><circle class="l" cx="128" cy="70" r="22"/><path class="l" d="m144 86 20 22M128 60v13M128 80v1"/>',
  paper: '<path class="p l" d="M50 30h58v78H50Z"/><path class="p l" d="M108 30h58v78h-58Z"/><path class="s" d="M60 42h38v24H60Z"/><path class="l" d="M60 42h38v24H60ZM60 78h38M60 90h38M118 42h38M118 54h38M118 66h38M118 78h38M118 90h24"/>',
  badge: '<path class="p l" d="M68 40h80v74H68Z"/><path class="s" d="M78 56h28v34H78Z"/><path class="l" d="M82 8l22 26M134 8l-22 26M102 32h12v14h-12ZM78 56h28v34H78ZM92 63a6 6 0 1 1 0 12a6 6 0 1 1 0-12M82 90c0-14 20-14 20 0M116 62h22M116 74h22M78 102h60"/>',
  chair: '<path class="s" d="M82 14h52v42H82Z"/><path class="p l" d="M74 66h68v13H74Z"/><path class="l" d="M82 14h52v42H82ZM90 56v10M126 56v10M80 79v36M136 79v36M80 98h56"/>',
  clip: '<path class="p l" d="M60 24h80l18 18v76H60Z"/><path class="s" d="M74 64h32v13H74ZM109 64h35v13h-35Z"/><path class="l" d="M140 24v18h18M74 64h32v13H74ZM109 64h35v13h-35ZM74 92h70M74 104h48M100 52V22c0-13-20-13-20 0v28c0 21 30 21 30 0V28"/>',
  cake: '<path class="p l" d="M58 72h100v38H58Z"/><path class="s" d="M58 72c0-10 6-14 14-14h72c8 0 14 4 14 14v8c-6 8-12 8-17 0-5 8-12 8-17 0-5 8-12 8-16 0-5 8-12 8-17 0-5 8-12 8-17 0-5 6-12 6-16 0Z"/><path class="l" d="M58 72c0-10 6-14 14-14h72c8 0 14 4 14 14v8c-6 8-12 8-17 0-5 8-12 8-17 0-5 8-12 8-16 0-5 8-12 8-17 0-5 8-12 8-17 0-5 6-12 6-16 0ZM40 110h136"/><path class="p l" d="M104 38h8v20h-8Z"/><path class="l" d="M108 20c7 8 5 14 0 14s-7-6 0-14Z"/>',
  envelope: '<path class="p l" d="M54 36h108v74H54Z"/><path class="l" d="m54 36 54 44 54-44M54 110l40-41M162 110l-40-41"/><circle class="s" cx="108" cy="80" r="10"/><circle class="l" cx="108" cy="80" r="10"/>',
  cards: '<path class="p l" d="m64 44 58-20 24 66-58 20Z"/><path class="s" d="M82 40h70v66H82Z"/><path class="l" d="M82 40h70v66H82ZM94 58h30M94 72h46M94 86h38"/>',
  train: '<path class="p l" d="M74 18h68a12 12 0 0 1 12 12v58a10 10 0 0 1-10 10H72a10 10 0 0 1-10-10V30a12 12 0 0 1 12-12Z"/><path class="s" d="M74 36h68v28H74Z"/><path class="l" d="M74 36h68v28H74ZM108 36v28M96 27h24M82 98l-14 18M134 98l14 18M74 109h68"/><circle class="l" cx="80" cy="81" r="5"/><circle class="l" cx="136" cy="81" r="5"/>',
  ticket: '<path class="p l" d="M46 36h124v18a9 9 0 0 0 0 18v18H46V72a9 9 0 0 0 0-18Z"/><path class="s" d="M130 48h24v30h-24Z"/><path class="l" d="M130 48h24v30h-24ZM118 42v6M118 54v6M118 66v6M118 78v6M66 50h38M66 63h28M66 76h18"/>',
  mic: '<path class="p l" d="M92 36a16 16 0 0 1 32 0v28a16 16 0 0 1-32 0Z"/><path class="s" d="M92 48h32v16a16 16 0 0 1-32 0Z"/><path class="l" d="M92 36a16 16 0 0 1 32 0v28a16 16 0 0 1-32 0ZM92 48h32M78 60c0 38 60 38 60 0M108 89v23M86 112h44M60 38c-7 8-7 20 0 28M156 38c7 8 7 20 0 28"/>',
};

// Printed the old way: a dry brush for the tint, and an ink line that is never quite even.
let count = 0;
const press = (id, cover) => `<defs>
  <filter id="dry${id}" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035 .11" numOctaves="3" seed="7" result="edge"/><feDisplacementMap in="SourceGraphic" in2="edge" scale="22" xChannelSelector="R" yChannelSelector="G" result="rough"/><feTurbulence type="fractalNoise" baseFrequency=".009 .3" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 0 0 0 ${cover}"/><feComposite in="rough" operator="in"/></filter>
  <filter id="ink${id}" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
function print(box, body, cls) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), id = ++count, end = body.indexOf('</g>') + 4;
  svg.setAttribute('class', cls); svg.setAttribute('viewBox', box); svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `${press(id, cls === 'art' ? 6 : 4.7)}<g filter="url(#dry${id})">${body.slice(0, end)}</g><g filter="url(#ink${id})">${body.slice(end)}</g>`;
  return svg;
}
export const drawing = (name) => print('0 0 220 128', wash + art[name], 'art');
export function scene(name) {
  const svg = print(scenes[name].box, scenes[name].body, 'art scene');
  svg.removeAttribute('aria-hidden'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', scenes[name].name);
  return svg;
}
