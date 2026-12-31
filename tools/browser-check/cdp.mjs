import { spawn } from 'node:child_process'; import { writeFileSync, mkdtempSync } from 'node:fs'; import { join } from 'node:path';
export async function phone({ w = 393, h = 720, dpr = 2.75, slow = 6, out, calm = false } = {}) {
  const port = 9400 + Math.floor(Math.random() * 500), dir = mkdtempSync(join(out, 'prof-'));
  const p = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--no-first-run', '--touch-events=enabled', 'about:blank'], { stdio: 'ignore' });
  let list; for (let i = 0; i < 60; i++) { try { list = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (list.length) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
  const ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; });
  let id = 0; const wait = new Map(), errors = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { const [ok, no] = wait.get(m.id); wait.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); } else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); });
  await send('Runtime.enable'); await send('Page.enable');
  const size = (w, h) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile: true });
  await size(w, h); await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }); await send('Emulation.setCPUThrottlingRate', { rate: slow });
  if (calm) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const js = async (code) => { const r = await send('Runtime.evaluate', { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description); return r.result.value; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  return { send, js, size, sleep, errors, open: async (u, ms = 3500) => { await send('Page.navigate', { url: u }); await sleep(ms); },
    flick: async (x0, y0, x1, y1, ms = 130) => { const n = 9; await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] }); for (let i = 1; i <= n; i++) { await sleep(ms / n); await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + (x1 - x0) * i / n, y: y0 + (y1 - y0) * i / n }] }); } await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); },
    tap: async (sel) => { const r = await js(`const b=document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]`); await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r[0], y: r[1] }] }); await sleep(60); await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); },
    shot: async (name, scale = 0.5) => { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); writeFileSync(join(out, name), Buffer.from(r.data, 'base64')); },
    frames: () => js(`window.__f=[];let a=performance.now();const g=(n)=>{__f.push(n-a);a=n;window.__r=requestAnimationFrame(g)};window.__r=requestAnimationFrame(g)`),
    stats: () => js(`cancelAnimationFrame(__r);const s=__f.slice(1).sort((a,b)=>a-b);return {frames:s.length,median:+s[s.length>>1].toFixed(1),p90:+s[Math.floor(s.length*.9)].toFixed(1),worst:+s.at(-1).toFixed(0),slow:Math.round(100*s.filter(x=>x>34).length/s.length)+'%'}`),
    end: () => { ws.close(); p.kill(); } };
}
