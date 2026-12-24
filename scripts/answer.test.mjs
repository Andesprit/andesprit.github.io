import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { near, topics } from '../answer.js';
import { peaks } from './build.mjs';

const requests = JSON.parse(readFileSync(new URL('./requests.json', import.meta.url), 'utf8')), shown = Object.keys(peaks('en', 'now')), everything = Object.keys(peaks('en', 'next'));
for (const [name, shown_] of [['off', shown], ['on', everything]]) test(`the first answer is right for 40 invented requests, every switch ${name}`, () => {
  const wrong = requests.filter(({ text, good }) => { const got = near(text, shown_).map(t => t.id); return good.length ? !good.includes(got[0]) : got.length; });
  assert.deepEqual(wrong.map(r => `${r.text} -> ${near(r.text, shown_).map(t => t.id)} (${r.good})`), []);
});
test('there are 40 requests, half in each language, and some that nothing answers', () => {
  assert.equal(requests.length, 40); assert.equal(requests.filter(r => r.lang === 'es').length, 20); assert.ok(requests.filter(r => !r.good.length).length >= 8);
});
test('it only names what is on the page, and never more than three', () => {
  const all = topics.map(t => t.id);
  assert.deepEqual(near('dictation instead of typing, speech to text', shown), []);
  assert.equal(near('dictation instead of typing, speech to text', all)[0].id, 'whisper-pal');
  for (const r of requests) { const got = near(r.text, all); assert.ok(got.length <= 3); assert.equal(new Set(got.map(t => t.id)).size, got.length); }
  assert.deepEqual(near('', shown), []); assert.deepEqual(near('hola', shown), []); assert.deepEqual(near('🙂 <b>', shown), []);
});
test('every product and service can be an answer, in both languages', () => {
  for (const id of everything) assert.ok(topics.some(t => t.id === id), id);
  for (const t of topics) assert.ok(t.why.en.length > 20 && t.why.es.length > 20, t.id);
});
