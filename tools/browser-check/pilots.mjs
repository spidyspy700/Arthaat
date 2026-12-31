// Run from project root. Capture actual screens, then exercise every lesson step.
import { phone } from './cdp.mjs';
import { createSiteServer } from '../serve.js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import assert from 'node:assert/strict';
const out = 'previews';
mkdirSync(out, {recursive:true});
const server = createSiteServer(process.cwd());
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port;
try {
  const p = await phone({out:tmpdir(),dpr:1,slow:1,calm:true});
  try {
    for (const [width,height,device] of [[1366,900,'desktop'],[390,844,'mobile'],[320,680,'narrow']]) {
      await p.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700});
      await p.send('Emulation.setTouchEmulationEnabled',{enabled:width<700});
      for (const id of ['1-1','2-4','10-1']) {
        await p.open(base+'/mockups/lesson.html?lesson='+id+'#goal',450);
        await p.js('await document.fonts.ready');
        assert.equal(await p.js('return trial.lesson.id'),id);
        const steps = await p.js('return trial.lessonSteps.map(s=>s.id)');
        for (const step of steps) {
          await p.js("location.hash="+JSON.stringify(step));
          await p.sleep(90);
          if (step==='speak') await p.js("document.querySelector('.record .link').click(); if(!document.querySelector('.compare-speech').open)throw Error('compare')");
          if (device!=='narrow' && ['goal','speak','write'].includes(step)) {
            const {data}=await p.send('Page.captureScreenshot',{format:'png'});
            writeFileSync(out+'/'+id+'-'+device+(step==='goal'?'':'-'+step)+'.png',Buffer.from(data,'base64'));
          }
          if (step==='goal') await p.js("document.querySelector('.plate button').click(); const d=document.querySelector('.margin-note');if(d)d.open=true");
          if (step==='write') await p.js("const a=document.querySelector('textarea');a.value='A sample reply.';a.dispatchEvent(new Event('input'));a.form.requestSubmit()");
          const bad=await p.js("return [document.documentElement.scrollWidth-innerWidth,/undefined|NaN|[*][*]/.test(document.body.innerText)]");
          assert.deepEqual(bad,[0,false],id+' '+step+' '+device+' '+bad);
        }
        console.log(device,id,steps.length,'screens checked');
      }
    }
    assert.deepEqual(p.errors,[]);
  } finally {p.end();}
} finally {server.closeAllConnections();server.close();}
