// Writes every page of the site except youtube-uploader/. Texts: data/live.json and scripts/words.mjs.
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { publishedProjects, escape as e, action, sourceLabel, labels } from './catalog.mjs';
import { pieces, notExamples } from './pieces.mjs';
import { edge, panorama } from './range.mjs';
import { words, services } from './words.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8');
const minify = css => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/ ?([{};,>]) ?/g, '$1').replace(/;}/g, '}').trim();
const site = 'https://andesprit.com';

// `versions` can force all switches for a test: 'now' or 'next'.
export function liveProducts(lang, versions, data = JSON.parse(read('data/live.json'))) {
  const catalog = new Map(publishedProjects().filter(p => p.studio).map(p => [p.id, p]));
  for (const id of catalog.keys()) if (!data.products.some(p => p.id === id)) throw new Error(`Add ${id} to data/live.json`);
  return data.products.filter(item => item.now ? catalog.has(item.id) : versions ? versions === 'next' : item.newVersionOnline).map(item => {
    if (!item.now) {
      if (!versions && !/^https:\/\//.test(item.url)) throw new Error(`${item.id}: write its address in "url" before you turn it on`);
      return { ...item, anchor: item.id, url: item.url || '#top', meta: '', isNew: true, text: item.next[lang] };
    }
    const project = catalog.get(item.id);
    if (!!item.next !== (typeof item.newVersionOnline === 'boolean')) throw new Error(`${item.id}: "next" and "newVersionOnline" belong together`);
    const isNew = !!item.next && (versions ? versions === 'next' : item.newVersionOnline);
    return { ...item, name: project.name, anchor: item.anchor || item.id, url: item.url || action(project, lang).url, meta: [project.source.license ? sourceLabel(project, lang) : '', labels[lang][project.status]].filter(Boolean).join('. '), isNew, text: (isNew ? item.next : item.now)[lang] };
  });
}

const mark = `<svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true"><path class="m1" d="M7 52 31.5 8 57 52H45.5l-14-25-13 25Z"/><path class="m2" d="m27.5 52 14-18 17 18Z"/></svg>`;

function shell({ lang, path, other, title, description, body, home, script = '' }) {
  const w = words[lang], start = lang === 'es' ? '/es/' : '/';
  const head = `<a class="skip" href="#main">${w.skip}</a>
<header class="bar"><a class="brand" href="${home ? '#top' : start}">${mark}Andesprit</a><nav aria-label="${w.menu}"><a class="wide-only" href="${home ? '' : start}#services">${w.companies}</a><a href="${other}" lang="${w.otherLang}" hreflang="${w.otherLang}" data-lang="${w.otherLang}" aria-label="${w.otherLabel}"><span class="wide-only">${w.other}</span><span class="narrow-only">${w.otherLang.toUpperCase()}</span></a><a class="write" href="${home ? '' : start}#contact">${w.write}</a></nav></header>`;
  const [en, es] = lang === 'en' ? [path, other] : [other, path];
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(description)}">
<link rel="canonical" href="${site}${path}">
<link rel="alternate" hreflang="en" href="${site}${en}">
<link rel="alternate" hreflang="es" href="${site}${es}">
<link rel="alternate" hreflang="x-default" href="${site}${en}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta name="theme-color" content="#d3e2e0">
<script>${home && lang === 'en' ? `try{var p=localStorage.getItem('lang');if(p==='es'||(!p&&/^es\\b/i.test(navigator.language||'')))location.replace('/es/'+location.hash)}catch(e){}` : ''}(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t})()</script>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Andesprit">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(description)}">
<meta property="og:url" content="${site}${path}">
<meta property="og:locale" content="${lang === 'es' ? 'es_CO' : 'en_US'}">
<meta property="og:image" content="${site}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${home ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Organization', '@id': site + '/#org', name: 'Andesprit', url: site + '/', logo: site + '/favicon.svg', description, email: 'andesprit.sa@gmail.com', sameAs: ['https://github.com/Andesprit'] }, ...services[lang].map(s => ({ '@type': 'Service', name: s.name, provider: { '@id': site + '/#org' }, description: s.lead, url: site + s.path }))] })}</script>\n` : ''}<style>${css}</style>
</head>
<body id="top">
${head}
${body}
<footer><div class="wrap"><p>Andesprit, ${w.from}. <a href="https://github.com/Andesprit">GitHub</a> <a href="mailto:andesprit.sa@gmail.com">andesprit.sa@gmail.com</a></p></div></footer>
<script src="/site.js?v=3" defer></script>${script}
</body>
</html>
`;
}

// What the answer to "What do you need?" may name: the products on the page today and the two services.
export const peaks = (lang, versions) => Object.fromEntries([...liveProducts(lang, versions).map(p => [p.id, [p.name, `${lang === 'es' ? '/es/' : '/'}#${p.anchor}`]]), ...['agents', 'web'].map((id, k) => [id, [words[lang].near[id], services[lang][k].path]])]);

// Places of the old page that other sites may still link to.
const oldPlaces = { jetbreak: 'games', 'quire-writer': 'open-source' };
const twoWays = new Set(['fairsplit', 'smart-nutrition']);

function band(p, lang) {
  const t = (en, es) => lang === 'es' ? es : en;
  return `<section class="band ${p.size} ${p.tone}" id="${p.anchor}" data-project="${p.id}" aria-labelledby="h-${p.id}">${oldPlaces[p.id] ? `<i class="sr" id="${oldPlaces[p.id]}"></i>` : ''}<div class="tell"><h2 id="h-${p.id}">${e(p.name)}</h2><p>${e(p.text.say)}</p><p class="open"><a href="${e(p.url)}">${e(p.text.open)}</a>${p.meta ? `<small>${e(p.meta)}</small>` : ''}</p></div>
<div class="piece" data-piece="${p.id}${p.isNew && twoWays.has(p.id) ? '-new' : ''}"><p class="touch">${e(p.text.touch)}${notExamples.has(p.id) ? '' : ` <span>${t('An example.', 'Un ejemplo.')}</span>`}</p>${pieces[p.id](t, p.isNew, lang)}</div></section>`;
}

export function homePage(lang, versions) {
  const w = words[lang], list = liveProducts(lang, versions), groups = [];
  for (const p of list) { const last = groups.at(-1); if (p.size === 'half' && last?.[0].size === 'half' && last.length < 2) last.push(p); else groups.push([p]); }
  // Every dark layer is a little deeper than the one before, and the pale ones take turns.
  let dark = 0, pale = 0;
  const layers = groups.map((group, i) => {
    const tone = group[0].tone, color = tone === 'forest' ? `f${Math.min(5, dark++)}` : tone === 'night' ? '' : ['mist', 'mist-3', 'mist-2'][pale++ % 3];
    if (group.length === 1 && group[0].size === 'half') group[0] = { ...group[0], size: 'side' };
    return `<div class="layer ${tone}${group.length > 1 ? ' pair' : ''}"${color ? ` style="--bg:var(--${color})"` : ''}>${edge(i + 1)}${group.map(p => band(p, lang)).join('\n')}</div>`;
  }).join('\n');
  const body = `<main id="main"><div class="hero"${list.length > 16 ? ' style="--more:90px"' : ''}><div class="intro"><h1>${w.title(list.length)}</h1><p class="lead">${w.lead}</p><p class="lead yellow">${w.yellow}</p></div>
${sun(w)}
${panorama({ label: w.peaks, flag: w.flag, up: w.up, list: list.map(p => [e(p.name), p.anchor]) })}</div>
${layers}
${servicesSection(lang)}
${contact(lang, versions)}
</main>`;
  return shell({ lang, path: lang === 'es' ? '/es/' : '/', other: lang === 'es' ? '/' : '/es/', title: w.pageTitle, description: w.description, body, home: true, script: '<script type="module" src="/live.js?v=4"></script>' });
}

function servicesSection(lang) {
  const w = words[lang];
  return `<section class="layer mist services" id="services" aria-labelledby="services-h">${edge(21)}<div class="wrap"><h2 id="services-h">${w.servicesTitle}</h2><div class="two">${services[lang].map(s => `<article><h3>${s.name}</h3><p>${s.lead}</p><p class="open"><a href="${s.path}">${s.more}</a></p></article>`).join('')}</div></div></section>`;
}
const steps = lang => `<h3 class="how" id="method">${words[lang].howTitle}</h3><ol class="steps">${words[lang].steps.map(([name, we, you]) => `<li><h4>${name}</h4><p>${we}</p><p class="you"><b>${words[lang].fromYou}</b> ${you}</p></li>`).join('')}</ol>`;

function contact(lang, versions) {
  const w = words[lang], hill = (x, y) => `<g class="rise"><path d="M${x - 62} 90L${x - 24} ${y + 26}L${x} ${y}L${x + 30} ${y + 34}L${x + 66} 90Z"/><path class="shade" d="M${x} ${y}L${x + 30} ${y + 34}L${x + 66} 90H${x + 14}L${x + 5} ${y + 40}Z"/></g>`;
  return `<section class="layer forest contact" id="contact" aria-labelledby="contact-h">${edge(33)}<div class="wrap"><div><h2 id="contact-h">${w.contactTitle}</h2><p class="lead">${w.contactLead}</p></div>
<form id="contact-form" action="mailto:andesprit.sa@gmail.com" method="post" enctype="text/plain" data-empty="${w.empty}" data-wrong="${w.wrong}" data-sending="${w.sending}" data-sent="${w.sent}" data-failed="${w.failed}" data-mail="${w.mail}"><label>${w.need}<textarea name="message" required maxlength="5000" rows="5"></textarea></label>
<div class="near" id="near" hidden data-peaks="${e(JSON.stringify(peaks(lang, versions)))}" data-found="${w.near.found}" data-none="${w.near.none}" data-adds="${w.near.adds}" data-line="${w.near.line}"><div class="hills" aria-hidden="true"><svg viewBox="0 0 390 90" preserveAspectRatio="none">${hill(65, 12)}${hill(195, 4)}${hill(325, 18)}</svg><p></p><p></p><p></p></div><div role="status"><p class="say">${w.near.hint}</p><ul></ul><p class="adds" hidden></p></div></div><label>${w.name}<input name="name" autocomplete="name" required maxlength="120"></label><label>${w.email}<input name="email" type="email" autocomplete="email" required maxlength="200"></label>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="y" type="submit">${w.send}</button><p id="form-status" role="status"></p></form></div></section>`;
}

const sun = w => `<button class="sun" type="button" data-day="${w.day}" data-night="${w.night}" aria-label="${w.night}"></button>`;

function servicePage(lang, k) {
  const w = words[lang], s = services[lang][k], other = services[lang === 'es' ? 'en' : 'es'][k];
  const body = `<main id="main"><section class="layer sky service-top"><div class="wrap"><h1>${s.title}</h1><p class="lead">${s.intro}</p></div>${sun(w)}</section>
<section class="layer forest side">${edge(41 + k)}<div class="band side forest"><div class="tell"><h2>${s.tryTitle}</h2><p>${s.tryText}</p></div><div class="piece" data-try="${k ? 'site' : 'agent'}">${s.piece}</div></div></section>
<section class="layer mist">${edge(51 + k)}<div class="wrap"><h2 id="use-cases">${s.casesTitle}</h2><dl class="cases">${s.cases.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join('')}</dl>${steps(lang)}<p class="open"><a href="${services[lang][1 - k].path}">${services[lang][1 - k].cross}</a></p></div></section>
${contact(lang)}</main>`;
  return shell({ lang, path: s.path, other: other.path, title: s.pageTitle, description: s.description, body });
}

function lostPage() {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Andesprit</title><link rel="icon" type="image/svg+xml" href="/favicon.svg"><style>${css}</style></head>
<body><main class="lost"><div class="wrap"><h1>There is no page here.</h1><p class="lead"><a href="/">Go to the products</a></p><p class="lead" lang="es">Aquí no hay ninguna página. <a href="/es/">Ir a los productos</a></p></div>${edge(5).replace('edge-line', '')}</main></body></html>
`;
}

const css = minify(read('site.css'));
export const pages = () => ({
  'index.html': homePage('en'), 'es/index.html': homePage('es'),
  'agents/index.html': servicePage('en', 0), 'web-development/index.html': servicePage('en', 1),
  '404.html': lostPage(),
  'es/agentes/index.html': servicePage('es', 0), 'es/desarrollo-web/index.html': servicePage('es', 1),
});

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const all = pages();
  for (const [path, html] of Object.entries(all)) { mkdirSync(dirname(resolve(root, path)), { recursive: true }); writeFileSync(resolve(root, path), html); }
  writeFileSync(resolve(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/es/', '/agents/', '/web-development/', '/es/agentes/', '/es/desarrollo-web/'].map(p => `<url><loc>${site}${p}</loc></url>`).join('')}</urlset>\n`);
  const shown = liveProducts('en'), waiting = shown.filter(p => p.next && !p.newVersionOnline).map(p => p.name), hidden = JSON.parse(read('data/live.json')).products.filter(p => !p.now && !p.newVersionOnline).map(p => p.name);
  console.log(`Wrote ${Object.keys(all).length} pages. Products on the page: ${shown.length}. Old version shown for: ${waiting.join(', ') || 'none'}. Not on the page yet: ${hidden.join(', ') || 'none'}.`);
}
