// The live pieces of the home page. No libraries. Each one starts when it comes near the screen.
// The data at the top is shared with scripts/pieces.mjs, which draws the still picture.
export const chords = { G: [3, 0, 0, 0, 2, 3], C: [0, 1, 0, 2, 3, -1], Em: [0, 0, 0, 2, 2, 0], D: [2, 3, 2, 0, -1, -1] };
export const money = (n, lang) => '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, lang === 'es' ? '.' : ',');
export const split = share => { const earnA = share * 50; return { earnA, earnB: 5000 - earnA, a: share * 8, b: 800 - share * 8 }; };

// Prices come from a random walk with no direction, always the same one.
const prices = (() => { let seed = 47, p = 100; const next = () => (seed = seed * 16807 % 2147483647) / 2147483647; return Array.from({ length: 620 }, () => p *= 1 + (next() + next() + next() - 1.5) * .026); })();
export function backtest(days) {
  const from = 120, line = [], hold = []; let cash = 10000, inside = false, trades = 0;
  for (let i = from; i < prices.length; i++) {
    let sum = 0; for (let k = i - days; k < i; k++) sum += prices[k];
    const want = prices[i - 1] > sum / days;
    if (want !== inside) { cash *= .999; inside = want; trades++; }
    if (inside) cash *= prices[i] / prices[i - 1];
    line.push(cash); hold.push(10000 * prices[i] / prices[from - 1]);
  }
  const path = v => v.map((y, i) => i % 3 && i < v.length - 1 ? '' : `${i ? 'L' : 'M'}${(i / (v.length - 1) * 600).toFixed(1)} ${(250 - (y - 6000) / 9000 * 240).toFixed(1)}`).join('');
  return { rule: cash, hold: hold[hold.length - 1], trades, rulePath: path(line), holdPath: path(hold) };
}

// FairSplit with the new version: tanks as wide as each income. Level: everybody gave the same part of it.
export const tanks = paid => ({ a: paid / 62 / 17.5, b: (800 - paid) / 38 / 17.5, owes: 496 - paid });
export const LEVEL = 8 / 17.5;

// Smart Nutrition with the new version: grams of one portion, and the colour of its kind.
const foods = {
  en: { 'mango juice': [250, 'drink'], juice: [250, 'drink'], coffee: [200, 'drink'], milk: [200, 'drink'], water: [250, 'drink'], tea: [200, 'drink'], arepa: [100, 'grain'], bread: [60, 'grain'], rice: [150, 'grain'], pasta: [250, 'grain'], pizza: [250, 'grain'], granola: [60, 'grain'], ajiaco: [450, 'grain'], soup: [350, 'grain'], egg: [55, 'protein'], chicken: [150, 'protein'], fish: [150, 'protein'], beans: [150, 'protein'], cheese: [40, 'dairy'], yogurt: [150, 'dairy'], avocado: [100, 'veg'], salad: [150, 'veg'], apple: [180, 'fruit'], banana: [120, 'fruit'], orange: [150, 'fruit'] },
  es: { 'jugo de mango': [250, 'drink'], jugo: [250, 'drink'], café: [200, 'drink'], leche: [200, 'drink'], agua: [250, 'drink'], té: [200, 'drink'], arepa: [100, 'grain'], pan: [60, 'grain'], arroz: [150, 'grain'], pasta: [250, 'grain'], pizza: [250, 'grain'], granola: [60, 'grain'], ajiaco: [450, 'grain'], sopa: [350, 'grain'], huevo: [55, 'protein'], pollo: [150, 'protein'], pescado: [150, 'protein'], fríjoles: [150, 'protein'], queso: [40, 'dairy'], yogur: [150, 'dairy'], aguacate: [100, 'veg'], ensalada: [150, 'veg'], manzana: [180, 'fruit'], banano: [120, 'fruit'], naranja: [150, 'fruit'] },
};
const plain = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function day(text, lang) {
  // The longest name wins: "aguacate" is not "agua".
  const list = Object.entries(foods[lang]).sort((a, b) => b[0].length - a[0].length), found = [], unknown = [];
  for (const part of text.split(/[,;.\n]|\s(?:and|with|y|con)\s/).map(x => x.trim()).filter(Boolean)) {
    const words = ' ' + plain(part), hit = list.find(([name]) => words.includes(' ' + plain(name)));
    if (!hit) { unknown.push(part); continue; }
    const n = Math.max(1, Math.min(9, parseInt(part, 10) || 1));
    found.push({ name: hit[0][0].toUpperCase() + hit[0].slice(1), n, grams: hit[1][0] * n, kind: hit[1][1] });
  }
  return { found, unknown };
}

// La Cuadra: rents of a made-up street, in millions of pesos. The red one is yours.
export const street = [1.6, 1.9, 2.1, 2.4, 2.5, 2.7, 2.8, 3, 3.1, 3.3, 3.6, 4.1];
export const fair = [2.3, 3.9];
export const rent = price => price > fair[1] ? ['over', price - fair[1]] : price < fair[0] ? ['under', fair[0] - price] : ['inside', 0];

export const cut = {
  en: [['So today I want to show you', 3], ['um, wait, let me start', 3, 1], ['how we plant', 2], ['how we plant', 2, 2], ['a coffee tree', 2], ['… … …', 3, 1], ['in five minutes.', 2]],
  es: [['Hoy les quiero mostrar', 3], ['eh, espera, empiezo otra vez', 3, 1], ['cómo se siembra', 2], ['cómo se siembra', 2, 2], ['un árbol de café', 2], ['… … …', 3, 1], ['en cinco minutos.', 2]],
};
export const quotes = {
  en: [['a', '“But I don’t want to go among mad people,”'], ['n', 'Alice remarked.'], ['c', '“Oh, you can’t help that,”'], ['n', 'said the Cat:'], ['c', '“we’re all mad here.”']],
  es: [['a', '—Pero yo no quiero andar entre locos'], ['n', '—dijo Alicia.'], ['c', '—Eso no lo puedes evitar'], ['n', '—dijo el Gato—:'], ['c', 'aquí todos estamos locos.']],
};
// Title, height, width, and how much each book has of sea, fear, love and wit, from 0 to 9.
const taste = [[9, 5, 1, 2], [1, 1, 9, 8], [1, 9, 3, 1], [9, 4, 2, 2], [2, 3, 7, 9], [1, 9, 2, 3], [0, 2, 9, 5], [8, 3, 1, 5], [1, 2, 3, 9]];
export const books = {
  en: [['Moby-Dick', 96, 58], ['Emma', 72, 42], ['Dracula', 84, 48], ['Treasure Island', 78, 46], ['Don Quixote', 100, 64], ['Frankenstein', 80, 44], ['Jane Eyre', 88, 50], ['The Odyssey', 92, 52], ['Alice in Wonderland', 82, 42]],
  es: [['Moby-Dick', 96, 58], ['Emma', 72, 42], ['Drácula', 84, 48], ['La isla del tesoro', 78, 46], ['Don Quijote', 100, 64], ['Frankenstein', 80, 44], ['Jane Eyre', 88, 50], ['La Odisea', 92, 52], ['Alicia en el país de las maravillas', 86, 42]],
};
export const matches = liked => taste.map((v, i) => i === liked ? 0 : Math.round(99 - 7 * Math.hypot(...v.map((x, k) => x - taste[liked][k]))));

const start = {
  'chord-changes'(root) {
    const lines = [...root.querySelectorAll('.string')], neck = root.querySelector('.neck'), open = [329.63, 246.94, 196, 146.83, 110, 82.41], live = new Map();
    let now = chords.G, audio, frame = 0, last = null;
    const sound = (i, delay) => {
      if (!audio) return;
      const hz = open[i] * 2 ** (now[i] / 12), rate = audio.sampleRate, size = Math.round(rate / hz), data = new Float32Array(rate * 1.6), buffer = audio.createBuffer(1, data.length, rate);
      for (let k = 0; k < data.length; k++) data[k] = k < size ? Math.random() * 2 - 1 : (data[k - size] + data[k - size + (k > size ? -1 : 0)]) * .498;
      buffer.copyToChannel(data, 0);
      const src = audio.createBufferSource(), vol = audio.createGain();
      src.buffer = buffer; vol.gain.value = .16; src.connect(vol).connect(audio.destination); src.start(audio.currentTime + delay);
    };
    const draw = time => {
      live.forEach((from, i) => {
        const age = (time - from) / 1000, path = lines[i].querySelector('path');
        if (age > 1.3) { live.delete(i); path.setAttribute('d', 'M0 20L1000 20'); return; }
        const y = age < 0 ? 20 : 20 + Math.sin(age * (60 + (5 - i) * 9)) * 15 * Math.exp(-age * 3.6);
        path.setAttribute('d', `M0 20Q500 ${2 * y - 20} 1000 20`);
      });
      frame = live.size ? requestAnimationFrame(draw) : 0;
    };
    const pluck = (i, delay = 0) => {
      if (now[i] < 0) return;
      sound(i, delay);
      if (still.matches) return;
      live.set(i, performance.now() + delay * 1000);
      frame ||= requestAnimationFrame(draw);
    };
    const wake = () => { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); };
    root.querySelectorAll('[data-chord]').forEach((b, _, all) => b.addEventListener('click', () => {
      wake(); now = chords[b.dataset.chord];
      all.forEach(o => o.setAttribute('aria-pressed', o === b));
      lines.forEach((l, i) => { const dot = l.querySelector('i'); dot.hidden = now[i] < 1; if (now[i] > 0) dot.style.setProperty('--f', now[i]); l.classList.toggle('mute', now[i] < 0); });
      [5, 4, 3, 2, 1, 0].forEach((s, k) => pluck(s, k * .035));
    }));
    root.ring = () => [5, 4, 3, 2, 1, 0].forEach((s, k) => pluck(s, k * .06));
    const at = e => { const box = neck.getBoundingClientRect(); return Math.max(0, Math.min(5, Math.floor((e.clientY - box.top) / box.height * 6))); };
    neck.addEventListener('pointerdown', e => { wake(); last = at(e); pluck(last); });
    neck.addEventListener('pointermove', e => { const i = at(e); if (last !== null && i !== last) for (let s = last; s !== i;) { s += Math.sign(i - s); pluck(s); } last = i; });
    neck.addEventListener('pointerleave', () => { last = null; });
  },

  fairsplit(root) {
    const [a, b] = root.querySelectorAll('.tank'), earns = root.querySelector('.tanks').dataset.earns;
    root.querySelector('input').addEventListener('input', e => {
      const s = split(+e.target.value);
      [[a, +e.target.value, s.a, s.earnA], [b, 100 - e.target.value, s.b, s.earnB]].forEach(([tank, w, pay, earn]) => {
        tank.style.setProperty('--w', w);
        tank.querySelector('[data-pay]').textContent = money(pay, lang);
        tank.querySelector('[data-earn]').textContent = `${earns} ${money(earn, lang)}`;
      });
    });
  },

  'fairsplit-new'(root) {
    const box = root.querySelector('.tanks'), verdict = root.querySelector('[data-verdict]'), owes = verdict.dataset;
    root.querySelector('input').addEventListener('input', e => {
      const paid = +e.target.value, w = tanks(paid);
      box.style.setProperty('--a', w.a); box.style.setProperty('--b', w.b);
      root.querySelector('[data-a]').textContent = money(paid, lang); root.querySelector('[data-b]').textContent = money(800 - paid, lang);
      verdict.textContent = w.owes ? `${w.owes > 0 ? owes.a : owes.b} ${money(Math.abs(w.owes), lang)}` : owes.level;
      box.classList.toggle('level', !w.owes);
    });
  },

  'whisper-pal'(root) {
    const text = root.querySelector('.said'), button = root.querySelector('button'), raw = text.dataset.raw.split(' ');
    let n = 0, timer = 0;
    const end = () => { if (!timer) return; clearInterval(timer); timer = 0; root.classList.remove('talking'); const all = n >= raw.length, some = raw.slice(1, n).join(' ').replace(/,$/, ''); text.textContent = all ? text.dataset.clean : some && some[0].toUpperCase() + some.slice(1) + '.'; };
    const begin = () => { if (timer) return; n = 0; text.textContent = ''; root.classList.add('talking'); timer = setInterval(() => { if (n < raw.length) text.textContent = raw.slice(0, ++n).join(' '); }, 190); };
    root.say = async () => { begin(); await wait(190 * raw.length + 500); if (!root.touched) end(); };
    text.textContent = '';
    button.addEventListener('pointerdown', e => { if (e.button) return; button.setPointerCapture(e.pointerId); end(); begin(); });
    ['pointerup', 'pointercancel', 'blur'].forEach(name => button.addEventListener(name, end));
    button.addEventListener('contextmenu', e => e.preventDefault());
    button.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); end(); begin(); } });
    button.addEventListener('keyup', end);
    // A screen reader presses without holding: say the whole sentence.
    button.addEventListener('click', e => { if (!e.detail && !timer) { n = raw.length; text.textContent = text.dataset.clean; } });
  },

  'jupyter-improver'(root) {
    const cells = [...root.querySelectorAll('.cell')], why = root.querySelector('.under');
    cells.forEach(c => c.addEventListener('click', () => {
      const clean = c.getAttribute('aria-pressed') !== 'true';
      c.setAttribute('aria-pressed', clean);
      why.textContent = clean ? c.dataset.why : why.dataset.undo;
    }));
  },

  'la-cuadra'(root) {
    const street = root.querySelector('.street'), verdict = root.querySelector('[data-verdict]'), words = verdict.dataset;
    root.querySelector('input').addEventListener('input', e => {
      const price = +e.target.value, [where, by] = rent(price), short = price.toFixed(1).replace('.', lang === 'es' ? ',' : '.');
      street.style.setProperty('--p', price);
      root.querySelector('[data-p]').textContent = `$${short} M`;
      e.target.setAttribute('aria-valuetext', `$${short} M`);
      verdict.textContent = by ? `${money(by * 1e6, lang)} ${words[where]}` : words.inside;
      street.classList.toggle('ok', !by);
    });
  },

  'day-conductor'(root) {
    const farmer = root.querySelector('.farmer'), plots = root.querySelectorAll('.plot');
    let timer;
    root.querySelectorAll('input').forEach((box, i) => box.addEventListener('change', () => {
      plots[i].classList.toggle('done', box.checked);
      farmer.style.setProperty('--at', i);
      clearTimeout(timer);
      farmer.classList.toggle('happy', box.checked);
      timer = setTimeout(() => farmer.classList.remove('happy'), 900);
    }));
  },

  dictaria(root) {
    const env = root.querySelector('.envelope'), button = root.querySelector('button'), end = button.textContent;
    const set = open => { env.classList.toggle('open', open); button.textContent = open ? button.dataset.again : end; };
    set(false);
    button.addEventListener('click', () => set(!env.classList.contains('open')));
  },

  'quire-writer'(root) {
    const fixes = [...root.querySelectorAll('.fix')], state = root.querySelector('.state'), yes = root.querySelector('[data-yes]'), no = root.querySelector('[data-no]'), take = yes.textContent;
    let at = 0;
    const show = () => {
      fixes.forEach((f, i) => f.classList.toggle('here', i === at));
      const left = fixes.length - at;
      state.textContent = left ? `${left} ${left === 1 ? state.dataset.one : state.dataset.left}` : state.dataset.end;
      no.hidden = !left; yes.textContent = left ? take : state.dataset.again;
    };
    const decide = cls => {
      if (at === fixes.length) { at = 0; fixes.forEach(f => f.classList.remove('took', 'left')); } else fixes[at++].classList.add(cls);
      show();
      if (at === fixes.length) yes.focus({ preventScroll: true });
    };
    yes.addEventListener('click', () => decide('took')); no.addEventListener('click', () => decide('left'));
    show();
  },

  jetbreak(root) {
    const sky = root.querySelector('.arena'), pilot = root.querySelector('.pilot'), button = root.querySelector('button');
    let y = 0, v = 0, up = false, frame = 0, before = 0;
    const step = time => {
      const dt = Math.min(.04, (time - before) / 1000 || .016); before = time;
      const top = sky.clientHeight * .62;
      v += (up ? 900 : -1000) * dt; v = Math.max(-620, Math.min(430, v)); y += v * dt;
      if (y > top) { y = top; v = 0; }
      if (y <= 0) { y = 0; v = 0; }
      pilot.style.transform = `translate3d(0,${-y}px,0)`;
      pilot.classList.toggle('air', y > 2); pilot.classList.toggle('burn', up);
      frame = y > 0 || up ? requestAnimationFrame(step) : 0;
      if (!frame) before = 0;
    };
    const press = on => { up = on; if (on && !frame) frame = requestAnimationFrame(step); };
    root.fly = press;
    button.addEventListener('pointerdown', e => { if (e.button) return; button.setPointerCapture(e.pointerId); press(true); });
    ['pointerup', 'pointercancel', 'blur'].forEach(n => button.addEventListener(n, () => press(false)));
    button.addEventListener('contextmenu', e => e.preventDefault());
    button.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); press(true); } });
    button.addEventListener('keyup', () => press(false));
  },

  'simple-backtest'(root) {
    const chart = root.querySelector('.chart'), d = chart.dataset, tried = new Set([40]), say = root.querySelector('[data-say] b'), note = root.querySelector('[data-note]');
    let timer;
    root.querySelector('input').addEventListener('input', e => {
      const days = +e.target.value, r = backtest(days);
      root.querySelector('.rule').setAttribute('d', r.rulePath);
      root.querySelector('[data-rule]').textContent = money(r.rule, lang);
      say.textContent = days;
      if (!d.tries || !root.touched) return;
      tried.add(days); clearTimeout(timer);
      timer = setTimeout(() => { note.textContent = `${tried.size} ${d.tries}`; }, 250);
    });
  },

  'smart-pomodoro'(root) {
    const scale = root.querySelector('.scale');
    root.querySelector('input').addEventListener('input', e => {
      const m = +e.target.value;
      scale.style.setProperty('--m', m);
      root.querySelectorAll('[data-m]').forEach(b => { b.textContent = m; }); root.querySelector('[data-r]').textContent = m / 5;
    });
  },

  'web-editor'(root) {
    const parts = [...root.querySelectorAll('.parts button')], time = root.querySelector('.time b'), stop = root.querySelector('[data-stop]'), strip = root.querySelectorAll('.strip i');
    const press = (p, on) => {
      p.setAttribute('aria-pressed', on);
      strip[parts.indexOf(p)]?.classList.toggle('out', on);
      const left = parts.reduce((sum, o) => sum + (o.getAttribute('aria-pressed') === 'true' ? 0 : +o.dataset.sec), 0);
      time.textContent = '0:' + String(left).padStart(2, '0');
    };
    const ask = root.querySelector('.ask'), doubt = root.querySelector('[data-ask]');
    parts.forEach(p => p.addEventListener('click', () => { press(p, p.getAttribute('aria-pressed') !== 'true'); if (p === doubt) ask.hidden = true; }));
    if (!stop) return;
    ask.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press(doubt, b.hasAttribute('data-cut')); ask.hidden = true; doubt.focus({ preventScroll: true }); });
    const again = stop.textContent, record = on => { root.classList.toggle('recording', on); ask.hidden = on; stop.textContent = on ? stop.dataset.stop : again; parts.forEach(p => press(p, !on && p.hasAttribute('data-out'))); };
    stop.addEventListener('click', () => record(!root.classList.contains('recording')));
    record(true);
  },

  annolabel(root) {
    const things = [...root.querySelectorAll('.thing')];
    const toggle = g => {
      g.setAttribute('aria-pressed', g.classList.toggle('on'));
      const on = things.filter(x => x.classList.contains('on'));
      root.querySelector('[data-n]').textContent = on.length;
      root.querySelector('[data-list]').textContent = on.map(x => x.dataset.kind).join(', ');
    };
    things.forEach(g => { g.addEventListener('click', () => toggle(g)); g.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(g); } }); });
  },

  'flow-atelier'(root) {
    const flow = root.querySelector('.flow'), state = root.querySelector('.state'), [go, yes, no] = root.querySelectorAll('button');
    let timer;
    const set = (name, text) => { flow.setAttribute('class', 'flow ' + name); state.textContent = text; go.hidden = name !== '' && name !== 'done2'; yes.hidden = no.hidden = name !== 'done1'; };
    const run = () => { set('zero', state.dataset.run); clearTimeout(timer); flow.getBoundingClientRect(); flow.setAttribute('class', 'flow running'); timer = setTimeout(() => { set('done1', state.dataset.wait); if (root.touched) yes.focus({ preventScroll: true }); }, still.matches ? 300 : 2100); };
    root.run = run;
    go.addEventListener('click', run); no.addEventListener('click', run);
    const publish = () => { set('done2', state.dataset.end); go.focus({ preventScroll: true }); };
    yes.addEventListener('click', publish);
    root.querySelector('.gate').addEventListener('click', () => { if (!yes.hidden) publish(); });
    set('', '');
  },

  'smart-nutrition'(root) {
    const goals = root.querySelectorAll('[data-goal]');
    goals.forEach(b => b.addEventListener('click', () => {
      goals.forEach(o => o.setAttribute('aria-pressed', o === b));
      root.querySelectorAll('.pack>span').forEach(part => part.classList.toggle('here', part.classList.contains(b.dataset.goal)));
      root.querySelector('.verdict2').textContent = b.dataset.say;
    }));
  },

  'smart-nutrition-new'(root) {
    const field = root.querySelector('input'), eaten = root.querySelector('.day'), say = root.querySelector('.under');
    const draw = () => {
      const { found, unknown } = day(field.value, lang), block = f => { const el = document.createElement('span'); el.className = f.kind; el.style.setProperty('--g', f.grams); el.textContent = f.name + (f.n > 1 ? ` \u00d7${f.n}` : ''); return el; };
      eaten.children[0].replaceChildren(...found.filter(f => f.kind !== 'drink').map(block));
      eaten.children[1].replaceChildren(...found.filter(f => f.kind === 'drink').map(block));
      say.textContent = unknown.length ? `${say.dataset.no} ${unknown.join(', ')}` : '\u00a0';
    };
    field.addEventListener('input', draw);
  },

  'study-buddy'(root) {
    const card = root.querySelector('.card'), rate = root.querySelector('.rate'), say = root.querySelector('.under'), cards = JSON.parse(root.querySelector('.deck2').dataset.cards);
    let at = 0;
    card.addEventListener('click', () => { const open = card.classList.toggle('turned'); rate.hidden = !open; say.innerHTML = open ? `<span class="sr">${cards[at][1]}</span>&nbsp;` : '&nbsp;'; });
    rate.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      const pale = root.querySelector('.ink i:not(.wet).pale'); if (pale && b.dataset.good !== undefined) { pale.classList.remove('pale'); pale.classList.add('wet'); }
      say.textContent = b.dataset.back; at = (at + 1) % cards.length;
      card.classList.remove('turned'); rate.hidden = true;
      card.querySelector('.front').textContent = cards[at][0];
      setTimeout(() => { card.querySelector('.back').textContent = cards[at][1]; }, 200);
      card.focus({ preventScroll: true });
    }));
  },

  'book-advisor'(root) {
    const shelf = [...root.querySelectorAll('.book')], say = root.querySelector('.under');
    shelf.forEach((b, liked) => b.addEventListener('click', () => {
      const score = matches(liked), best = score.indexOf(Math.max(...score.filter((_, i) => i !== liked)));
      shelf.forEach((o, i) => { o.setAttribute('aria-pressed', i === liked); o.style.setProperty('--up', score[i]); o.querySelector('b').textContent = i === liked ? '' : score[i]; });
      say.innerHTML = `${say.dataset.next} <b>${shelf[best].querySelector('span').textContent}</b>.`;
    }));
  },

  'audio-whisperer'(root) {
    const words = [...root.querySelectorAll('[data-w]')], button = root.querySelector('button'), play = button.textContent, score = root.querySelector('.score');
    let at = -1, timer;
    const stop = () => { clearInterval(timer); timer = 0; at = -1; words.forEach(w => w.classList.remove('said', 'now')); button.textContent = play; score?.style.setProperty('--at', 0); };
    button.addEventListener('click', () => {
      if (timer) return stop();
      button.textContent = button.dataset.stop;
      timer = setInterval(() => { words[at]?.classList.replace('now', 'said'); if (++at === words.length) return stop(); words[at].classList.add('now'); score?.style.setProperty('--at', at / words.length); }, 330);
    });
  },

  'open-portfolio'(root) {
    const page = root.querySelector('.folio'), form = root.querySelector('form');
    form.addEventListener('input', () => { page.querySelector('[data-n]').textContent = form.n.value || '\u00a0'; page.querySelector('[data-j]').textContent = form.j.value || '\u00a0'; });
    const styles = root.querySelectorAll('[data-style]');
    styles.forEach(b => b.addEventListener('click', () => { page.className = 'folio caps s' + b.dataset.style; styles.forEach(o => o.setAttribute('aria-pressed', o === b)); }));
  },
};

// Each piece shows itself once, when it is well in view and nobody has touched it yet. Then it stays still.
const wait = ms => new Promise(done => setTimeout(done, ms));
const glide = (root, from) => new Promise(done => {
  const input = root.querySelector('input[type=range]'), to = +input.value, begin = performance.now();
  const step = time => {
    if (root.touched) return done();
    const u = Math.min(1, (time - begin) / 900), eased = 1 - (1 - u) ** 3;
    input.value = from + (to - from) * eased; input.dispatchEvent(new Event('input'));
    if (u < 1) requestAnimationFrame(step); else done();
  };
  requestAnimationFrame(step);
});
const greet = {
  'chord-changes': root => root.ring(),
  fairsplit: root => glide(root, 50),
  'day-conductor': async root => { const first = root.querySelector('.plot'); first.classList.remove('done'); await wait(500); first.classList.toggle('done', root.querySelector('input').checked); },
  'fairsplit-new': root => glide(root, 600),
  'whisper-pal': root => root.say(),
  'jupyter-improver': async root => { for (const c of root.querySelectorAll('.cell[aria-pressed=false]')) { await wait(700); if (root.touched) return; c.click(); return; } },
  'la-cuadra': root => glide(root, 2),
  dictaria: async root => { await wait(700); if (!root.touched) root.querySelector('button').click(); },
  jetbreak: async root => { await wait(300); if (root.touched) return; root.fly(true); await wait(420); if (!root.touched) root.fly(false); },
  'simple-backtest': root => glide(root, 118),
  'smart-pomodoro': root => glide(root, 15),
  'web-editor': async root => { if (root.querySelector('.words')) return; for (const i of [1, 5]) { await wait(600); if (!root.touched) root.querySelectorAll('.parts button')[i].click(); } },
  'flow-atelier': async root => { await wait(400); if (!root.touched) root.run(); },
  'book-advisor': async root => { root.classList.add('shut'); await wait(300); root.classList.remove('shut'); },
  'open-portfolio': async root => { const big = root.querySelector('[data-n]'), name = big.textContent; for (let i = 1; i <= name.length && !root.touched; i++) { big.textContent = name.slice(0, i); await wait(55); } if (!root.touched) big.textContent = name; },
};

let still, lang;
if (typeof document !== 'undefined') {
  still = matchMedia('(prefers-reduced-motion: reduce)');
  lang = document.documentElement.lang;
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    start[e.target.dataset.piece](e.target);
    e.target.classList.add('ready');
    if (!still.matches && greet[e.target.dataset.piece]) inView.observe(e.target);
  }), { rootMargin: '300px' });
  const inView = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    inView.unobserve(e.target);
    if (!e.target.touched) greet[e.target.dataset.piece](e.target);
  }), { rootMargin: '-28% 0px -28% 0px' });
  const { plant } = flags();
  document.querySelectorAll('[data-piece]').forEach(el => {
    ['pointerdown', 'keydown', 'focusin'].forEach(type => el.addEventListener(type, () => {
      el.touched = true;
      el.querySelectorAll('[data-live]').forEach(o => o.setAttribute('aria-live', 'polite'));
    }, { once: true, capture: true }));
    // A real press, not a scroll that passes by and not the greeting, which is never trusted.
    ['click', 'input', 'keydown'].forEach(type => el.addEventListener(type, e => {
      if (!e.isTrusted || !e.target.closest('button,input,label,[role=button],.neck') || (type === 'keydown' && e.key !== ' ' && e.key !== 'Enter')) return;
      plant(el.closest('[data-project]'));
    }));
    seen.observe(el);
  });
}

// The range remembers: one flag on the peak of each product the visitor touched. Only in this browser.
function flags() {
  const range = document.querySelector('.range'), hero = document.querySelector('.hero'), { flag, up } = range.dataset, all = [...range.querySelectorAll('a')];
  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }, keep = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  const saved = read('flags'), planted = new Set(Array.isArray(saved) ? saved : []);
  const raise = band => {
    const peak = all.find(a => a.hash === '#' + band.id);
    peak.classList.add('flag');
    peak.setAttribute('aria-label', `${peak.textContent}, ${up}`);
    band.querySelector('h2').insertAdjacentHTML('beforeend', ` <a class="raised" href="#top" aria-label="${flag}"></a>`);
  };
  const complete = () => all.every(a => a.classList.contains('flag'));
  // When the last flag is up, the sun sets behind the range once and leaves a star over every peak.
  const evening = () => {
    if (!complete() || !visible || read('evening') === all.length) return;
    keep('evening', all.length);
    hero.classList.add('stars');
    if (still.matches) return;
    document.body.classList.add('evening');
    hero.addEventListener('animationend', e => { if (e.target === hero) document.body.classList.remove('evening'); });
  };
  let visible = false;
  document.querySelectorAll('[data-project]').forEach(band => { if (planted.has(band.dataset.project)) raise(band); });
  if (complete() && read('evening')) hero.classList.add('stars');
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) setTimeout(evening, 700); }, { threshold: .55 }).observe(range);
  return { plant(band) {
    if (planted.has(band.dataset.project)) return;
    planted.add(band.dataset.project); keep('flags', [...planted]);
    raise(band); evening();
  } };
}
