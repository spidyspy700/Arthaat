import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { art } from '../js/art.js';
import { chapters, lessonRange } from '../js/course.js';
import { glide, milestones, moment, nextMilestone, playsTo, stops, wheelSteps } from '../js/story.js';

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

test('a lesson ends with one button: an ending takes one main action, and the rest are links', () => {
  const page = readFileSync(new URL('../mockups/lesson.html', import.meta.url), 'utf8');
  const body = page.slice(page.indexOf('function ending('), page.indexOf('const open ='));
  assert.equal(body.match(/'button'/g).length, 1);
  assert.match(body, /'link'/);
});

test('each step rests exactly on a scene, and nothing jumps between two of them', () => {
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

// events: [time, amount] pairs. Returns the steps they make.
const roll = (events) => { const step = wheelSteps(); return events.map(([t, d]) => step(t, d)).filter(Boolean); };
const every = (gap, amounts, from = 0) => amounts.map((d, i) => [from + i * gap, d]);

test('one roll of a mouse wheel is one step, quick or slow', () => {
  assert.deepEqual(roll(every(60, Array(8).fill(100))), [1]);
  assert.deepEqual(roll(every(220, Array(4).fill(100))), [1]);
  assert.deepEqual(roll([[0, -100]]), [-1]);
});

test('one flick on a touchpad is one step, however long its movement runs on', () => {
  const flick = Array.from({ length: 150 }, (_, i) => Math.max(1, 90 * Math.exp(-i / 30)));
  assert.deepEqual(roll(every(16, flick)), [1]);
  assert.deepEqual(roll([...every(16, flick), ...every(16, flick, 2700)]), [1, 1]);
});

test('a wheel that keeps turning keeps moving, so the story never feels stuck', () => {
  assert.equal(roll(every(80, Array(60).fill(100))).length, 3);
});

test('coming back up the page does not run on into the story', () => {
  const page = every(16, Array(40).fill(0)), tail = every(16, Array(20).fill(-90), 640); // 0: movement the page has used
  assert.deepEqual(roll([...page, ...tail]), []);
});
