// Uses every live piece like a visitor would. Needs Playwright from another project:
//   PLAYWRIGHT=/path/to/node_modules/playwright-core URL=http://localhost:8000 BROWSER=webkit node scripts/browser.mjs
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { homePage } from './build.mjs';
import { words } from './words.mjs';
const playwright = createRequire(import.meta.url)(process.env.PLAYWRIGHT), url = process.env.URL, name = process.env.BROWSER || 'chromium';
const browser = await playwright[name].launch(), problems = [];
let passed = 0;
const check = async (what, run) => { try { await run(); passed++; } catch (e) { problems.push(`${what}: ${String(e.message).split('\n').slice(0, 3).join(' ')}`); } };
const RECEIVER = 'https://contact-form-qwbtq5oula-uc.a.run.app';
// The home page is built here with every switch off, or with every switch on (`next`), so real switches do not matter. `receiver` answers in place of the real contact address.
const open = async (path, { next, receiver, ...options } = {}) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 850 }, locale: 'en-US', colorScheme: 'light', ...options });
  context.setDefaultTimeout(15000);
  const page = await context.newPage(), outside = [];
  page.on('pageerror', e => problems.push(`${path} script error: ${e.message}`));
  page.on('console', m => m.type() === 'error' && !/ERR_FAILED|access control|blocked|NetworkError|INTERNET_DISCONNECTED|status of 500/i.test(m.text()) && problems.push(`${path} console: ${m.text()}`));
  // Nothing may leave the machine, and above all not a real message to the company.
  await page.route(u => !u.href.startsWith(url), route => { outside.push(route.request().url()); return route.abort(); });
  if (['/', '/es/'].includes(path)) await page.route(url + path, route => route.fulfill({ contentType: 'text/html', body: homePage(path === '/' ? 'en' : 'es', next ? 'next' : 'now') }));
  if (receiver) await page.route(u => u.href.startsWith(RECEIVER), receiver);
  await page.goto(url + path);
  return { page, context, outside };
};
const piece = async (page, id) => { const el = page.locator(`[data-piece="${id}"]`); await el.scrollIntoViewIfNeeded(); await page.waitForFunction(i => document.querySelector(`[data-piece="${i}"]`).classList.contains('ready'), id); await el.evaluate(e => e.dispatchEvent(new Event('pointerdown'))); return el; };
const pull = (el, value) => el.locator('input[type=range]').evaluate((i, v) => { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }, value);

for (const path of ['/', '/es/']) {
  const { page, context, outside } = await open(path);
  const es = path !== '/';
  await check(path + ' chords', async () => { const p = await piece(page, 'chord-changes'); await p.getByRole('button').nth(3).click(); assert.equal(await p.locator('.string.mute').count(), 2); assert.equal(await p.locator('.string i:visible').count(), 3); await p.locator('.neck').hover({ position: { x: 600, y: 30 } }); });
  await check(path + ' split', async () => { const p = await piece(page, 'fairsplit'); await pull(p, 50); assert.deepEqual(await p.locator('[data-pay]').allTextContents(), ['$400', '$400']); await p.locator('input').focus(); await page.keyboard.press('ArrowRight'); assert.equal(await p.locator('[data-pay]').first().textContent(), '$408'); });
  await check(path + ' farm', async () => { const p = await piece(page, 'day-conductor'); const [frame, field] = await p.evaluate(e => ['.farm', '.hill'].map(q => Math.round(e.querySelector(q).getBoundingClientRect().height))); assert.equal(field, frame); await p.locator('.task').nth(2).click(); await page.waitForTimeout(700); assert.equal(await p.locator('.plot.done').count(), 2); });
  await check(path + ' letter', async () => { const p = await piece(page, 'dictaria'); const open = () => p.locator('.envelope.open').count(), was = await open(); await p.getByRole('button').click(); assert.equal(await open(), 1 - was); });
  await check(path + ' corrections', async () => { const p = await piece(page, 'quire-writer'); await p.locator('[data-yes]').click(); await p.locator('[data-no]').click(); await p.locator('[data-yes]').click(); assert.match(await p.locator('.sheet').innerText(), es ? /un alimento antiguo[\s\S]*La masa crecen [\s\S]*huele bien/ : /an old food[\s\S]*dough rise [\s\S]*smells good/); assert.equal(await p.locator('[data-no]').isVisible(), false); });
  await check(path + ' flight', async () => {
    const p = await piece(page, 'jetbreak'), b = p.getByRole('button'), at = test => page.waitForFunction(`(${test})(new DOMMatrix(getComputedStyle(document.querySelector('.pilot')).transform).m42)`);
    await b.focus(); await page.keyboard.down(' '); await at(y => y < -60); await page.keyboard.up(' '); await at(y => y === 0);
  });
  await check(path + ' rule', async () => { const p = await piece(page, 'simple-backtest'); const before = await p.locator('[data-rule]').textContent(); await pull(p, 90); assert.notEqual(await p.locator('[data-rule]').textContent(), before); });
  await check(path + ' minutes', async () => { const p = await piece(page, 'smart-pomodoro'); await pull(p, 75); assert.equal(await p.locator('[data-r]').textContent(), '15'); });
  await check(path + ' cut', async () => { const p = await piece(page, 'web-editor'); const time = p.locator('.time b'), was = await time.textContent(); await p.locator('.parts button').nth(1).click(); assert.notEqual(await time.textContent(), was); });
  await check(path + ' outlines', async () => { const p = await piece(page, 'annolabel'); await p.locator('.thing').nth(3).click(); await p.locator('.thing').nth(4).focus(); await page.keyboard.press('Enter'); assert.equal(await p.locator('[data-n]').textContent(), '4'); });
  await check(path + ' run', async () => { const p = await piece(page, 'flow-atelier'); if (await p.locator('[data-start]').isVisible()) await p.locator('[data-start]').click(); await p.locator('[data-yes]').click(); assert.equal(await p.locator('.flow.done2').count(), 1); assert.ok(await p.locator('[data-start]').isVisible()); });
  await check(path + ' food', async () => { const p = await piece(page, 'smart-nutrition'); await p.locator('[data-goal=protein]').click(); assert.match(await p.locator('.verdict2').textContent(), es ? /^Va con tu meta: 18 g/ : /^It fits: 18 g/); await p.locator('[data-goal=sugar]').click(); assert.match(await p.locator('.verdict2').textContent(), es ? /^No va/ : /^It does not fit/); });
  await check(path + ' card', async () => { const p = await piece(page, 'study-buddy'); assert.equal(await p.locator('.back').isVisible(), false); await p.locator('.card').click(); assert.match(await p.locator('.under').textContent(), /ATP/); await p.locator('.rate button').nth(1).click(); assert.match(await p.locator('.front').textContent(), /Mongolia/); });
  await check(path + ' books', async () => { const p = await piece(page, 'book-advisor'); await p.locator('.book').nth(5).click(); assert.match(await p.locator('.under').textContent(), /Dr[aá]cula/); });
  await check(path + ' words', async () => { const p = await piece(page, 'audio-whisperer'); await p.locator('.row button').click(); await p.locator('.said').first().waitFor(); await p.locator('.row button').click(); assert.equal(await p.locator('.now').count(), 0); });
  await check(path + ' name', async () => { const p = await piece(page, 'open-portfolio'); await p.locator('input').first().fill('Zoë <b>Niño</b>'); assert.equal(await p.locator('.big').textContent(), 'Zoë <b>Niño</b>'); });
  await check(path + ' sun', async () => { await page.evaluate(() => scrollTo(0, 0)); await page.locator('.sun').click(); assert.equal(await page.evaluate(() => document.documentElement.dataset.theme + localStorage.theme), 'darkdark'); await page.reload(); assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark'); });
  await check(path + ' peak', async () => { await page.locator('.range a').nth(9).click(); await page.waitForFunction(() => { const b = document.getElementById('annolabel').getBoundingClientRect(); return b.top < innerHeight && b.bottom > 0; }); });
  await check(path + ' form that fails keeps the text', async () => { await page.locator('textarea').fill('Hola'); await page.locator('[name=name]').fill('Ana'); await page.locator('[name=email]').fill('ana@example.com'); await page.locator('form#contact-form button').click(); await page.locator('#form-status a').waitFor(); assert.equal(await page.locator('textarea').inputValue(), 'Hola'); });
  await check(path + ' asks nothing from other servers', async () => assert.deepEqual(outside.filter(u => !u.includes('contact-form')), []));
  await context.close();
}

// Every switch on: the new pieces.
for (const path of ['/', '/es/']) {
  const { page, context, outside } = await open(path, { next: true }), es = path !== '/', on = what => `${path} switched on, ${what}`;
  await check(on('nineteen peaks'), async () => assert.equal(await page.locator('.range a').count(), 19));
  await check(on('water'), async () => { const p = await piece(page, 'fairsplit-new'); await pull(p, 496); assert.match(await p.locator('[data-verdict]').textContent(), es ? /Nadie debe/ : /Nobody owes/); await pull(p, 560); assert.equal(await p.locator('[data-verdict]').textContent(), es ? 'Leo le debe a Ana $64' : 'Leo owes Ana $64'); });
  await check(on('voice'), async () => { const p = await piece(page, 'whisper-pal'), b = p.getByRole('button'); await b.focus(); await page.keyboard.down(' '); await page.waitForTimeout(2200); await page.keyboard.up(' '); assert.equal(await p.locator('.said').textContent(), es ? 'Nos vemos el martes.' : 'Let’s meet on Thursday.'); });
  await check(on('notebook'), async () => { const p = await piece(page, 'jupyter-improver'), c = p.locator('.cell').nth(2); await c.click(); assert.equal(await c.getAttribute('aria-pressed'), 'true'); assert.match(await c.innerText(), /expanduser/); await c.click(); assert.match(await c.innerText(), /Users.ana/); });
  await check(on('rent'), async () => { const p = await piece(page, 'la-cuadra'); await pull(p, 3); assert.match(await p.locator('[data-verdict]').textContent(), es ? /^Dentro/ : /^Inside/); await p.locator('input').focus(); await pull(p, 3.9); await page.keyboard.press('ArrowUp'); assert.equal(await p.locator('[data-verdict]').textContent(), es ? '$100.000 por encima de lo justo' : '$100,000 over the fair range'); });
  await check(on('luck'), async () => { const p = await piece(page, 'simple-backtest'); await pull(p, 70); await p.locator('[data-note]', { hasText: es ? /^2 reglas/ : /^2 rules/ }).waitFor(); });
  await check(on('stop'), async () => { const p = await piece(page, 'web-editor'); assert.equal(await p.locator('.ask').isVisible(), false); await p.locator('[data-stop]').click(); assert.equal(await p.locator('.time b').textContent(), '0:11'); await p.locator('[data-cut]').click(); assert.equal(await p.locator('.time b').textContent(), '0:09'); assert.equal(await p.locator('.ask').isVisible(), false); await p.locator('.parts button').first().click(); assert.equal(await p.locator('.time b').textContent(), '0:06'); });
  await check(on('plate'), async () => { const p = await piece(page, 'smart-nutrition-new'); await p.locator('input').fill(es ? '3 huevos, aguacate, sushi' : '3 eggs, avocado, sushi'); assert.deepEqual(await p.locator('.day span').allTextContents(), es ? ['Huevo ×3', 'Aguacate'] : ['Egg ×3', 'Avocado']); assert.match(await p.locator('.under').textContent(), /sushi/); });
  await check(on('ink'), async () => { const p = await piece(page, 'study-buddy'), pale = await p.locator('.pale').count(); await p.locator('.card').click(); await p.locator('.rate button').nth(2).click(); assert.equal(await p.locator('.pale').count(), pale - 1); });
  await check(on('design'), async () => { const p = await piece(page, 'open-portfolio'); await p.locator('[data-style="2"]').click(); assert.equal(await p.locator('.folio.s2').count(), 1); });
  await check(on('nothing from other servers'), async () => assert.deepEqual(outside, []));
  await context.close();
}

// The range remembers, and the sun sets once.
for (const reducedMotion of ['no-preference', 'reduce']) await check('flags, motion ' + reducedMotion, async () => {
  const { page, context } = await open('/', { reducedMotion }), flags = () => page.locator('.range .flag').count(), stored = key => page.evaluate(k => localStorage.getItem(k), key);
  await page.locator('#open-portfolio').scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
  assert.equal(await flags(), 0);
  await page.locator('[data-chord=C]').click(); await page.locator('[data-chord=D]').click();
  assert.equal(await flags(), 1); assert.equal(await stored('flags'), '["chord-changes"]');
  assert.match(await page.locator('.range .flag').getAttribute('aria-label'), /^Chord Changes, your flag is up$/);
  await page.reload(); assert.equal(await flags(), 1); assert.equal(await page.locator('.stars').count(), 0);
  await page.evaluate(() => localStorage.setItem('flags', JSON.stringify([...document.querySelectorAll('[data-project]')].map(e => e.dataset.project).filter(id => id !== 'fairsplit'))));
  await page.reload(); await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(900); assert.equal(await page.locator('.stars').count(), 0);
  await page.locator('[data-piece=fairsplit] input').focus(); await page.keyboard.press('ArrowRight');
  await page.locator('#fair-split .raised').click();
  await page.locator('.hero.stars').waitFor(); assert.equal(await page.locator('body.evening').count(), reducedMotion === 'reduce' ? 0 : 1); assert.equal(await stored('evening'), '16');
  if (reducedMotion !== 'reduce') await page.waitForFunction(() => !document.body.classList.contains('evening'));
  await page.reload(); await page.waitForTimeout(1200); assert.equal(await page.locator('body.evening').count(), 0);
  await context.close();
});
await check('flags without storage', async () => {
  const { page, context } = await open('/404.html');
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }));
  await page.goto(url + '/'); await page.locator('[data-chord=C]').click(); assert.equal(await page.locator('.range .flag').count(), 1); await context.close();
});

// The contact form, with a pretend receiver. The real address never gets anything.
for (const lang of ['en', 'es']) {
  const w = words[lang], got = []; let answer;
  const { page, context } = await open(lang === 'en' ? '/' : '/es/', { receiver: async route => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type' } });
    got.push(route.request().postDataJSON()); return answer(route);
  } });
  const reply = (status, body = '{}') => async route => { await new Promise(done => setTimeout(done, 400)); await route.fulfill({ status, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body }); };
  const field = n => page.locator(`#contact-form [name=${n}]`), send = page.locator('#contact-form button'), status = page.locator('#form-status');
  const fill = async (message, name, email) => { await field('message').fill(message); await field('name').fill(name); await field('email').fill(email); };
  const focused = () => page.evaluate(() => document.activeElement.name), form = what => `${lang} form, ${what}`;
  await check(form('empty'), async () => { await send.click(); assert.equal(await status.textContent(), w.empty); assert.equal(await focused(), 'message'); assert.equal(await field('email').getAttribute('aria-invalid'), 'true'); });
  await check(form('only spaces'), async () => { await fill('   ', ' ', ' '); await send.click(); assert.equal(await status.textContent(), w.empty); });
  await check(form('wrong email'), async () => { for (const email of ['ana', 'ana@company', 'ana @company.com', '@company.com']) { await fill('Hello', 'Ana', email); await send.click(); assert.equal(await status.textContent(), w.wrong, email); } assert.equal(await focused(), 'email'); assert.equal(await field('message').getAttribute('aria-invalid'), 'false'); assert.equal(got.length, 0); });
  for (const [what, act] of [['no connection', route => route.abort('internetdisconnected')], ['the server fails', reply(500)]]) await check(form(what), async () => { answer = act; await fill('Hello', 'Ana', 'ana@example.com'); await send.click(); await status.locator('a').waitFor(); assert.equal(await status.textContent(), `${w.failed} ${w.mail}`); assert.match(await status.locator('a').getAttribute('href'), /^mailto:andesprit\.sa@gmail\.com\?subject=.*Ana&body=Hello$/); assert.equal(await field('message').inputValue(), 'Hello'); assert.equal(await send.isEnabled(), true); });
  await check(form('double press sends once'), async () => { got.length = 0; answer = reply(200, '{"ok":true}'); await fill('Hello', 'Ana', 'ana@example.com'); await send.dblclick(); await field('name').press('Enter'); assert.equal(await status.textContent(), w.sending); await page.waitForFunction(t => document.querySelector('#form-status').textContent === t, w.sent); assert.equal(got.length, 1); assert.equal(got[0].message, 'Hello'); assert.equal(await field('message').inputValue(), ''); });
  await check(form('the mountains answer'), async () => {
    const said = page.locator('#near .say'), rows = page.locator('#near li'), es = lang === 'es', path = es ? '/es/' : '/';
    assert.equal(await said.textContent(), w.near.hint);
    await field('message').fill(es ? 'Nadie escribe lo que decidimos en las reuniones' : 'Nobody writes down what we decide in meetings'); await rows.first().waitFor();
    assert.equal(await rows.first().locator('a').getAttribute('href'), path + '#dictaria'); assert.ok(await page.locator('.rise.lit').count() === await rows.count());
    got.length = 0; answer = reply(200, '{"ok":true}'); await field('name').fill('Ana'); await field('email').fill('ana@example.com'); const line = (await page.locator('.adds').textContent()).match(/“(.*)”/)[1]; await send.click();
    await page.waitForFunction(t => document.querySelector('#form-status').textContent === t, w.sent); assert.ok(got[0].message.endsWith('\n\n' + line) && line.includes('Dictaria'), got[0].message); assert.equal(await rows.count(), 0);
    await field('message').fill(es ? 'Busco un plomero para el baño de mi casa' : 'I need a plumber for the bathroom of my house'); await page.waitForFunction(t => document.querySelector('#near .say').textContent === t, w.near.none); assert.equal(await rows.count(), 0); assert.equal(await page.locator('.adds').isVisible(), false);
    await field('message').fill(''); await page.waitForFunction(t => document.querySelector('#near .say').textContent === t, w.near.hint);
  });
  await context.close();
}
await check('old links with a place still arrive', async () => {
  const { page, context } = await open('/', { locale: 'es-CO' }); await context.clearCookies(); await page.goto(url + '/404.html'); await page.goto(url + '/#dictaria'); await page.waitForURL('**/es/#dictaria'); await context.close();
});

await check('agent page', async () => { const { page, context } = await open('/agents/'); await page.locator('.asks button').nth(2).click(); assert.equal(await page.locator('.used').count(), 0); assert.match(await page.locator('.answer').textContent(), /Laura/); await page.locator('.sun').click(); assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark'); await context.close(); });
await check('website page', async () => { const { page, context } = await open('/es/desarrollo-web/'); const w = () => page.locator('.screen').evaluate(e => e.offsetWidth); const wide = await w(); await page.locator('.grab').evaluate(i => { i.value = 40; i.dispatchEvent(new Event('input')); }); assert.ok(await w() < wide * .6); await context.close(); });
await check('a Spanish visitor gets Spanish, and can go back to English', async () => { const { page, context } = await open('/', { locale: 'es-CO' }); await page.waitForURL('**/es/'); await page.locator('[data-lang=en]').click(); await page.waitForURL(u => u.pathname === '/'); await page.waitForTimeout(300); assert.equal(new URL(page.url()).pathname, '/'); await context.close(); });

// A piece nobody touched shows itself once and does not move the page. With motion off it stays still.
for (const reducedMotion of ['no-preference', 'reduce']) await check('greeting, motion ' + reducedMotion, async () => {
  const { page, context } = await open('/', { reducedMotion });
  for (const [id, state] of [['dictaria', '.envelope.open'], ['flow-atelier', '.flow.done1']]) {
    await page.evaluate(i => document.getElementById(i).scrollIntoView({ behavior: 'instant', block: 'center' }), id);
    await page.waitForFunction(i => document.querySelector(`[data-piece="${i}"]`).classList.contains('ready'), id);
    const height = await page.evaluate(() => document.body.scrollHeight);
    if (reducedMotion === 'reduce') { await page.waitForTimeout(1500); assert.equal(await page.locator(state).count(), 0); }
    else await page.locator(state).waitFor();
    assert.equal(await page.evaluate(() => document.body.scrollHeight), height);
  }
  await context.close();
});

// Nothing sticks out, nothing is too small to press, at three widths and both languages.
for (const width of [320, 390, 768, 1100, 1920]) await Promise.all([['/'], ['/es/'], ['/', true], ['/es/', true], ['/agents/'], ['/es/desarrollo-web/'], ['/404.html']].map(([path, next]) => check(`${path}${next ? ' switched on' : ''} at ${width}`, async () => {
  const { page, context } = await open(path, { next, viewport: { width, height: 800 } });
  const bad = await page.evaluate(() => {
    const out = [], w = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > w || document.body.scrollWidth > w) out.push('scrolls sideways ' + document.body.scrollWidth);
    for (const e of document.querySelectorAll('a,button,input,textarea,h1,h2,h3,p,label')) {
      const b = e.getBoundingClientRect(); if (!b.width || e.closest('.hp,.sr,.skip,.stretch,.folio,.shelf')) continue;
      if (b.left < -1 || b.right > w + 1) out.push(`out of the page: ${e.tagName}.${e.className} ${e.textContent.slice(0, 20)} ${Math.round(b.left)}-${Math.round(b.right)}`);
      if (e.matches('button,.range a,.open a,.bar a,footer a') && !e.matches('.parts button,.book') && (b.height < 43.5 || b.width < 43.5)) out.push(`small: ${e.className} ${e.textContent.slice(0, 20)} ${Math.round(b.width)}x${Math.round(b.height)}`);
    }
    const names = [...document.querySelectorAll('.range a')].map(a => { const r = document.createRange(); r.selectNodeContents(a); return [a.textContent, r.getBoundingClientRect()]; });
    names.forEach(([n, a], i) => names.slice(i + 1).forEach(([m, b]) => { if (a.width && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) out.push(`names touch: ${n} / ${m}`); }));
    return [...new Set(out)];
  });
  await context.close();
  assert.equal(bad.length, 0, bad.join('; '));
})));
await browser.close();
console.log(`${name}: ${passed} passed, ${problems.length} problems`);
problems.forEach(p => console.log('  ' + p));
process.exit(problems.length ? 1 : 0);
