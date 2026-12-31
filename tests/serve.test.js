import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createSiteServer } from '../tools/serve.js';

let base, server, port;

before(async () => {
  base = await mkdtemp(path.join(tmpdir(), 'roj-'));
  await mkdir(path.join(base, 'site', 'js'), { recursive: true });
  await writeFile(path.join(base, 'secret.txt'), 'secret');
  await writeFile(path.join(base, 'site', '.hidden'), 'secret');
  await writeFile(path.join(base, 'site', 'index.html'), '<h1>home</h1>');
  await writeFile(path.join(base, 'site', 'js', 'app.js'), 'export {}');
  await writeFile(path.join(base, 'site', 'hello.mp3'), 'sound');
  server = createSiteServer(path.join(base, 'site'));
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  port = server.address().port;
});

after(async () => {
  await new Promise((done) => server.close(done));
  await rm(base, { recursive: true, force: true });
});

// http.request sends the path exactly as written; fetch would tidy up "..".
const get = (rawPath) => new Promise((resolve, reject) => {
  http.get({ host: '127.0.0.1', port, path: rawPath, agent: false }, (res) => {
    let body = '';
    res.on('data', (chunk) => { body += chunk; });
    res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
  }).on('error', reject);
});

test('the root address serves index.html without caching', async () => {
  const res = await get('/');
  assert.equal(res.status, 200);
  assert.equal(res.body, '<h1>home</h1>');
  assert.equal(res.headers['cache-control'], 'no-store');
});

test('scripts are labelled as JavaScript, even with a query string', async () => {
  const res = await get('/js/app.js?v=2');
  assert.equal(res.status, 200);
  assert.match(res.headers['content-type'], /^text\/javascript/);
});

test('missing files and folders give 404', async () => {
  assert.equal((await get('/nope.html')).status, 404);
  assert.equal((await get('/js')).status, 404);
});

test('files outside the site, hidden files and broken addresses give 404', async () => {
  for (const p of ['/../secret.txt', '/%2e%2e/secret.txt', '/..%5csecret.txt', '/.hidden', '/%E0%A4%A']) {
    const res = await get(p);
    assert.equal(res.status, 404, p);
    assert.doesNotMatch(res.body, /secret/, p);
  }
});

test('recordings are served as audio', async () => {
  assert.equal((await get('/hello.mp3')).headers['content-type'], 'audio/mpeg');
});
