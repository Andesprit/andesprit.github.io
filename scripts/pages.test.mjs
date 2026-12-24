import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { homePage, liveProducts } from './build.mjs';
import { notExamples } from './pieces.mjs';
import { backtest, cut, matches, split, money, chords, books, quotes, day, tanks, LEVEL, rent } from '../live.js';
import { services, words } from './words.mjs';

const data = JSON.parse(readFileSync(new URL('../data/live.json', import.meta.url), 'utf8'));
const shape = html => (html.match(/<[a-z][^>]*>/g) || []).map(tag => tag.match(/^<[a-z0-9]+/)[0] + (tag.match(/ (class|data-piece|data-project)="[^"]*"/g) || []).join('')).join('\n');
const same = (a, b, at = '') => {
  assert.equal(typeof a, typeof b, at);
  if (a && typeof a === 'object') { assert.deepEqual(Object.keys(a), Object.keys(b), at); for (const k of Object.keys(a)) same(a[k], b[k], `${at}.${k}`); }
};

test('one switch changes one product and nothing else', () => {
  for (const item of data.products.filter(p => p.next)) {
    const [off, on] = [false, true].map(value => { const copy = structuredClone(data), p = copy.products.find(p => p.id === item.id); p.newVersionOnline = value; if (!p.now) p.url = 'https://example.com/'; return liveProducts('en', undefined, copy).map(p => `${p.id} ${p.isNew}`); });
    const changed = on.filter(x => !off.includes(x));
    assert.deepEqual(changed, [`${item.id} true`]);
    assert.equal(on.length - off.length, item.now ? 0 : 1);
  }
});
test('a new product cannot go online without its address', () => {
  for (const item of data.products.filter(p => !p.now)) {
    const on = structuredClone(data), p = on.products.find(p => p.id === item.id); p.newVersionOnline = true; p.url = '';
    assert.throws(() => liveProducts('en', undefined, on), /write its address/);
  }
});
test('the headline counts the peaks', () => {
  assert.match(homePage('en', 'now'), /<h1>Sixteen products/); assert.match(homePage('es', 'now'), /<h1>Dieciséis productos/);
  assert.match(homePage('en', 'next'), /<h1>Nineteen products/); assert.match(homePage('es', 'next'), /<h1>Diecinueve productos/);
  for (const versions of ['now', 'next']) assert.equal((homePage('en', versions).match(/<li style="--x:/g) || []).length, liveProducts('en', versions).length);
});
test('every invented piece says that it is an example', () => {
  for (const [lang, text] of [['en', 'An example.'], ['es', 'Un ejemplo.']]) for (const versions of ['now', 'next']) for (const part of homePage(lang, versions).split('data-project="').slice(1)) {
    const id = part.slice(0, part.indexOf('"')); assert.equal(part.includes(`<span>${text}</span></p>`), !notExamples.has(id), id);
  }
});
test('the page never shows the new text while the switch is off', () => {
  for (const lang of ['en', 'es']) {
    const now = homePage(lang, 'now'), next = homePage(lang, 'next');
    for (const p of data.products.filter(p => p.next)) {
      if (!p.now) { assert.ok(!now.includes(p.next[lang].say) && !now.includes(p.name) && next.includes(p.next[lang].say), p.id); continue; }
      if (p.now[lang].say === p.next[lang].say) assert.fail(p.id + ' says the same in both versions');
      assert.ok(now.includes(p.now[lang].say) && !now.includes(p.next[lang].say), p.id);
      assert.ok(next.includes(p.next[lang].say) && !next.includes(p.now[lang].say), p.id);
    }
    assert.ok(!/Not proven|No está probado|data-style=/.test(now));
  }
});
test('English and Spanish have the same content', () => {
  same(words.en, words.es, 'words'); same(services.en, services.es, 'services');
  for (const d of [cut, quotes, books]) same(d.en.map(x => x.length), d.es.map(x => x.length));
  const strip = html => shape(html).replace(/<span\n/g, '');
  assert.equal(strip(homePage('en', 'next')), strip(homePage('es', 'next')));
  assert.equal(strip(homePage('en', 'now')), strip(homePage('es', 'now')));
});
test('the numbers in the pieces are right', () => {
  for (let s = 20; s <= 80; s++) { const x = split(s); assert.equal(x.a + x.b, 800); assert.ok(Math.abs(x.a / x.earnA - .16) < 1e-9 && Math.abs(x.b / x.earnB - .16) < 1e-9); }
  assert.equal(money(10305.4, 'en'), '$10,305'); assert.equal(money(10305.4, 'es'), '$10.305'); assert.equal(money(496, 'en'), '$496');
  for (const lang of ['en', 'es']) { assert.equal(cut[lang].reduce((n, p) => n + p[1], 0), 17); assert.equal(cut[lang].filter(p => !p[2]).reduce((n, p) => n + p[1], 0), 9); }
  for (let i = 0; i < 9; i++) matches(i).forEach((m, k) => assert.ok(k === i ? m === 0 : m >= 5 && m < 100));
  assert.equal(tanks(496).owes, 0); assert.ok(Math.abs(tanks(496).a - LEVEL) < 1e-9 && Math.abs(tanks(496).b - LEVEL) < 1e-9);
  assert.equal(rent(4.8)[0], 'over'); assert.equal(rent(3)[0], 'inside'); assert.equal(rent(2)[0], 'under');
  Object.values(chords).forEach(c => assert.equal(c.length, 6));
});
test('the day understands what you write, in both languages', () => {
  const read = (text, lang) => day(text, lang).found.map(f => `${f.n} ${f.name}`);
  assert.deepEqual(read('2 arepas with cheese, coffee and avocado', 'en'), ['2 Arepa', '1 Cheese', '1 Coffee', '1 Avocado']);
  assert.deepEqual(read('2 arepas con queso, cafe y aguacate, agua', 'es'), ['2 Arepa', '1 Queso', '1 Café', '1 Aguacate', '1 Agua']);
  assert.deepEqual(day('sushi', 'en').unknown, ['sushi']); assert.deepEqual(day('', 'es'), { found: [], unknown: [] });
});
test('some trading rules win on random prices, and most lose', () => {
  const all = Array.from({ length: 116 }, (_, i) => backtest(i + 5)), win = all.filter(r => r.rule > r.hold).length;
  assert.ok(win > 5 && win < 80, `${win} of 116`);
  all.forEach(r => assert.ok(!/NaN/.test(r.rulePath + r.holdPath)));
});
test('the first page stays small to download, with every switch off and on', () => {
  for (const lang of ['en', 'es']) for (const versions of ['now', 'next']) assert.ok(gzipSync(homePage(lang, versions)).length < 36_000, `${lang} ${versions}`);
});
test('the page stays short', () => {
  // Words in the file without scripts, styles and pictures: a little more than a visitor sees.
  const count = html => html.replace(/^[\s\S]*<body/, '<b').replace(/<(script|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').split(/\s+/).filter(Boolean).length;
  for (const lang of ['en', 'es']) assert.ok(count(homePage(lang, 'now')) < 900, `${lang} ${count(homePage(lang, 'now'))}`);
});
test('the pages an outside company checks did not change', () => {
  const hash = path => createHash('sha256').update(readFileSync(new URL('../youtube-uploader/' + path, import.meta.url))).digest('hex').slice(0, 16);
  assert.deepEqual([hash('index.html'), hash('privacy/index.html'), hash('pages.css')], YOUTUBE);
});
const YOUTUBE = JSON.parse('["0dd6cc7ff85c3a79","aa328fb24a709a45","47179017df33b52f"]');
