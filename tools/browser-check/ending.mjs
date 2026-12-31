// Plays the end of the course: lesson 60 with and without the writing from lesson 1, and the start page when everything is done.
// PORT=8093 node tools/browser-check/ending.mjs <empty folder for the browser>   (the server must be running)
import { phone } from './cdp.mjs';
import { lessons } from '../../js/course.js';
const [out] = process.argv.slice(2), site = `http://check.localhost:${process.env.PORT || 8090}`, ids = lessons.map((l) => l.id), last = ids.at(-1);
const p = await phone({ out, w: 1366, h: 900, dpr: 1, slow: 1 });
await p.send('Emulation.setDeviceMetricsOverride', { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
const lesson = `${site}/mockups/lesson.html?lesson=${last}`;
await p.open(`${lesson}#write`, 1500);
console.log('new device:', await p.js(`return document.querySelector('main').innerText.slice(0, 700)`));
await p.js(`localStorage.setItem('roj-lesson-1-1', JSON.stringify({ first: { Work: 'My manager approved the budget.\\nI usually check twice.' }, drafts: { Work: 'Changed later.' } }))`);
await p.open(`${lesson}&m=1#write`, 1500);
console.log('own writing:', await p.js(`return document.querySelector('.letter').innerText`)); await p.shot('write.jpg');
await p.js(`for (const id of ${JSON.stringify(ids)}) localStorage.setItem('roj-lesson-' + id, JSON.stringify({ ...JSON.parse(localStorage.getItem('roj-lesson-' + id) ?? '{}'), finishedOn: '2026-12-01', revisedOn: '2026-12-02', done: ['goal'] }))`);
await p.open(`${site}/index.html`, 2000);
console.log('start page, all done:', await p.js(`return document.querySelector('#back').innerText + ' / ' + document.querySelector('#path-title').textContent + ' / ' + document.querySelector('#ready').textContent`)); await p.shot('start.jpg');
await p.js(`localStorage.clear()`);
await p.open(`${lesson}&m=2`, 1500);
console.log('last page:', await p.js(`const steps = trial.lessonSteps; location.hash = steps.at(-1).id; await new Promise((r) => setTimeout(r, 300)); [...document.querySelectorAll('main button')].at(-1).click(); await new Promise((r) => setTimeout(r, 400)); return steps.at(-1).id + ': ' + document.querySelector('main').innerText.slice(-600)`));
console.log('errors', p.errors); p.end(); process.exit(0);
