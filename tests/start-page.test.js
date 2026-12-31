import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { art } from '../js/art.js';
import { chapters, lessonRange } from '../js/course.js';
import { camera, glide, milestones, moment, nextMilestone, playsTo, shown, stops } from '../js/story.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('the start page tells a story and never tests anyone: the lessons do the teaching', () => {
  assert.doesNotMatch(html, /challenge\(|loom/);
  assert.ok(stops.length >= 3);
  for (const s of stops) assert.ok(s.when && s.where && s.mr && s.en && s.you && s.at > 0, s.where);
});

test('no line in the story gives away an answer from a lesson', () => {
  const taught = ['1-1', '1-2', '1-3', '1-4'].map((id) => readFileSync(new URL(`../lessons/${id}.json`, import.meta.url), 'utf8')).join('\n');
  for (const s of stops) assert.ok(!taught.includes(s.en) && !taught.includes(s.mr), s.en);
});

test('every button on the start page does the same thing: it opens the next lesson', () => {
  const buttons = html.match(/<a class="button"[^>]*>/g);
  assert.ok(buttons.length >= 2);
  for (const b of buttons) assert.match(b, /data-go/);
});

test('each milestone stands at the end of a chapter, the last one at the end of the course', () => {
  const ends = chapters.map((_, i) => lessonRange(i)[1]);
  for (const m of milestones) assert.ok(ends.includes(m.lesson) && m.can && art[m.art], m.can);
  assert.equal(milestones[0].lesson, 4);
  assert.equal(milestones.at(-1).lesson, 60);
  assert.deepEqual(milestones.map((m) => m.lesson), milestones.map((m) => m.lesson).toSorted((a, b) => a - b));
  assert.equal(nextMilestone(0).lesson, 4);
  assert.equal(nextMilestone(4).lesson, 12);
  assert.equal(nextMilestone(60), undefined);
});

test('the camera rests at each stop, and only moves forward', () => {
  const points = [100, 500, 900];
  assert.equal(camera(0, points), 100);
  assert.equal(camera(1, points), 500);
  assert.equal(camera(1.4, points), 500);
  assert.equal(camera(2, points), 900);
  for (let t = 0, last = 0; t <= 2; t += 0.01) { const x = camera(t, points); assert.ok(x >= last - 1e-9); last = x; }
});

test('one thought is on screen at a time', () => {
  for (let t = 0; t <= 5; t += 0.02) assert.ok([0, 1, 2, 3, 4, 5].filter((k) => shown(t, k, 5) > 0.01).length <= 1, String(t));
  assert.equal(shown(0, 0, 5), 1);
  assert.equal(shown(5, 5, 5), 1);
});

test('a lesson ends with one button: an ending takes one main action, and the rest are links', () => {
  const page = readFileSync(new URL('../mockups/lesson.html', import.meta.url), 'utf8');
  const body = page.slice(page.indexOf('function ending('), page.indexOf('const open ='));
  assert.equal(body.match(/'button'/g).length, 1);
  assert.match(body, /'link'/);
});

test('on a phone, each swipe rests exactly on a scene, and nothing jumps between two of them', () => {
  const points = [330, ...stops.map((s) => s.at), 3560], last = points.length - 1;
  assert.equal(playsTo.length, points.length);
  points.forEach((x, k) => assert.equal(glide(k, points), x));
  for (const played of [playsTo, playsTo.map(() => 0), [0, 0.6, 0, 0, 0, 0]]) {
    for (let p = 0; p < last; p += 0.01) {
      assert.ok(glide(p + 0.01, points) >= glide(p, points));
      assert.ok(Math.abs(moment(p + 0.01, played) - moment(p, played)) < 0.03, `a jump at ${p}`);
    }
  }
});
