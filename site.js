// Every page: the sun (day and night), the language, the contact form and the two service pieces.
const root = document.documentElement, sun = document.querySelector('.sun'), color = document.querySelector('meta[name="theme-color"]');
const keep = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

function light(theme) {
  root.dataset.theme = theme;
  color.content = theme === 'dark' ? '#0f2230' : '#d3e2e0';
  sun?.setAttribute('aria-label', theme === 'dark' ? sun.dataset.day : sun.dataset.night);
}
light(root.dataset.theme);
sun?.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.classList.add('turning');
  light(theme); keep('theme', theme);
  setTimeout(() => root.classList.remove('turning'), 900);
});
document.querySelectorAll('[data-lang]').forEach(a => a.addEventListener('click', () => keep('lang', a.dataset.lang)));

// "What do you need?" answers while the visitor writes. The words stay on this page until they press Send.
const near = document.getElementById('near');
let added = '', reply = () => {};
if (near) {
  const need = near.closest('form').elements.message, peaks = JSON.parse(near.dataset.peaks), hills = near.querySelectorAll('.rise'), names = near.querySelectorAll('.hills p'), say = near.querySelector('.say'), list = near.querySelector('ul'), adds = near.querySelector('.adds'), hint = say.textContent;
  let before = '', timer;
  reply = (found, none) => {
    const key = found.map(t => t.why[root.lang]).join() + !!none;
    if (key === before) return;
    before = key;
    // The first answer takes the middle peak, the highest one.
    [1, 0, 2].forEach((place, i) => { hills[place].classList.toggle('lit', !!found[i]); names[place].textContent = found[i] ? peaks[found[i].id][0] : ''; });
    say.textContent = found.length ? near.dataset.found : none ? near.dataset.none : hint;
    list.replaceChildren(...found.map(t => { const row = document.createElement('li'), link = document.createElement('a'), [name, href] = peaks[t.id]; link.href = href; link.textContent = name; row.append(link, ': ' + t.why[root.lang]); return row; }));
    added = found.length ? `${near.dataset.line} ${found.map(t => peaks[t.id][0]).join(', ')}.` : '';
    adds.hidden = !added; adds.textContent = `${near.dataset.adds} “${added}”`;
  };
  const load = () => import('/answer.js?v=1');
  const look = () => load().then(({ near }) => { const text = need.value.trim(); reply(near(text, Object.keys(peaks)), text.split(/\s+/).length > 3); }).catch(() => {});
  near.hidden = false;
  need.addEventListener('focus', () => load().catch(() => {}), { once: true });
  need.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(look, 450); });
  if (need.value) look();
}

const form = document.getElementById('contact-form'), state = document.getElementById('form-status');
if (form) form.noValidate = true;
form?.addEventListener('submit', async event => {
  event.preventDefault();
  const button = form.querySelector('button');
  if (button.disabled) return;
  const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()])), right = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email);
  const bad = ['message', 'name', 'email'].map(name => form.elements[name]).filter(el => !data[el.name] || (el.name === 'email' && !right));
  for (const el of form.querySelectorAll('[name]')) el.setAttribute('aria-invalid', bad.includes(el));
  if (bad.length) { state.textContent = data[bad[0].name] ? form.dataset.wrong : form.dataset.empty; bad[0].focus(); return; }
  // The names the page answered with go under the message, as the visitor saw them.
  if (added && data.message.length + added.length < 4990) data.message += `\n\n${added}`;
  state.textContent = form.dataset.sending; button.disabled = true;
  try {
    const answer = await fetch('https://contact-form-qwbtq5oula-uc.a.run.app', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout?.(20000) });
    if (!answer.ok) throw new Error(answer.status);
    form.reset(); reply([]); state.textContent = form.dataset.sent;
  } catch {
    const link = document.createElement('a');
    link.href = `mailto:andesprit.sa@gmail.com?subject=${encodeURIComponent('Andesprit: ' + data.name)}&body=${encodeURIComponent(data.message)}`;
    link.textContent = form.dataset.mail;
    state.replaceChildren(form.dataset.failed + ' ', link);
  } finally { button.disabled = false; }
});

document.querySelectorAll('[data-try="agent"]').forEach(piece => {
  const asks = piece.querySelectorAll('button'), rules = piece.querySelectorAll('.rules li'), answer = piece.querySelector('.answer');
  asks.forEach(ask => ask.addEventListener('click', () => {
    asks.forEach(o => o.setAttribute('aria-pressed', o === ask));
    rules.forEach((r, i) => r.classList.toggle('used', i === +ask.dataset.from));
    answer.textContent = ask.dataset.answer;
  }));
});
document.querySelectorAll('[data-try="site"] input').forEach(input => input.addEventListener('input', () => input.parentElement.querySelector('.stretch').style.setProperty('--s', input.value)));
