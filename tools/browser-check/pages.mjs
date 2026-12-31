// Opens every page of the given lessons at laptop and phone size: too wide, stray text, errors.
// node tools/browser-check/pages.mjs <empty folder for the browser> 7-1 7-2   (the server must be running)
import { phone } from './cdp.mjs';
const [out, ...ids] = process.argv.slice(2);
for (const [w, h] of [[1366, 700], [360, 700]]) {
  const p = await phone({ out, w, h, dpr: 1, slow: 1 });
  await p.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 760 });
  let pages = 0; const bad = [];
  for (const id of ids) {
    await p.open(`http://check.localhost:${process.env.PORT || 8090}/mockups/lesson.html?lesson=${id}&m=${Date.now()}`, 1200);
    const r = await p.js(`const bad = []; let n = 0; for (const s of trial.lessonSteps) { location.hash = s.id; await new Promise((r) => setTimeout(r, 120)); n++;
      if (document.documentElement.scrollWidth > innerWidth + 1) bad.push('wide: ' + s.id);
      if (new RegExp('undefined|NaN|[*][*]').test(document.body.innerText.replace(new RegExp('[*]{5,}', 'g'), ''))) bad.push('text: ' + s.id); } return { n, bad }`);
    pages += r.n; if (r.bad.length) bad.push(id + ' ' + r.bad.join(', '));
  }
  await p.shot(`last-${w}.jpg`); console.log(w, 'pages', pages, 'problems', bad, 'errors', p.errors); p.end();
}
process.exit(0);
