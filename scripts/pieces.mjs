// The still picture of every live piece, for the home page. live.js makes them move.
// Each function gets t (choose English or Spanish) and isNew (is the new version online).
import { chords, backtest, split, money, books, matches, cut, quotes, tanks, LEVEL, day, street, fair, rent } from '../live.js';

const btn = (text, attrs = '') => `<button type="button" class="y" ${attrs}>${text}</button>`;
// One line per voice: who speaks when.
const score = (lines, names) => { const size = ([, text]) => text.split(' ').length, all = lines.reduce((n, l) => n + size(l), 0); return `<div class="score" style="--at:0">${Object.entries(names).map(([who, name]) => { let from = 0; return `<p class="v-${who}"><b>${name}</b><span>${lines.map(l => { const x = from; from += size(l); return l[0] === who ? `<i style="left:${(x / all * 100).toFixed(1)}%;width:${(size(l) / all * 100).toFixed(1)}%"></i>` : ''; }).join('')}</span></p>`; }).join('')}</div>`; };
const range = (label, min, max, value, attrs = '') => `<input class="grab" type="range" min="${min}" max="${max}" value="${value}" aria-label="${label}" ${attrs}>`;

// Everything here that shows names, prices or foods is invented, and says so next to the yellow point.
export const notExamples = new Set(['chord-changes', 'jetbreak', 'smart-pomodoro', 'audio-whisperer']);

export const pieces = {
  'chord-changes'(t) {
    const names = ['E', 'B', 'G', 'D', 'A', 'E'];
    const strings = names.map((name, i) => `<div class="string" data-s="${i}"><b>${name}</b><svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20L1000 20" style="stroke-width:${1.6 + i * .55}"/></svg><i style="--f:${chords.G[i]}"${chords.G[i] > 0 ? '' : ' hidden'}></i></div>`).join('');
    return `<div class="neck" aria-hidden="true"><span class="frets"></span>${strings}</div>
      <div class="row">${Object.keys(chords).map((name, i) => btn(name, `data-chord="${name}" aria-pressed="${i === 0}" aria-label="${t('Play', 'Tocar')} ${name}"`)).join('')}</div>`;
  },

  fairsplit(t, isNew, lang) {
    if (isNew) {
      const w = tanks(160), owes = [t('Ana owes Leo', 'Ana le debe a Leo'), t('Leo owes Ana', 'Leo le debe a Ana')];
      return `<p class="verdict2" data-live data-verdict data-a="${owes[0]}" data-b="${owes[1]}" data-level="${t('Level. Nobody owes.', 'A nivel. Nadie debe.')}">${owes[0]} ${money(w.owes, lang)}</p>
      <div class="tanks filled" style="--a:${w.a};--b:${w.b};--level:${LEVEL}"><div class="tank a" style="--w:62"><div class="water"></div></div><div class="tank b" style="--w:38"><div class="water"></div></div><span class="line">${t('Level', 'Nivel')}</span></div>
      ${range(t('What Ana paid, in dollars', 'Lo que pagó Ana, en dólares'), 160, 640, 160, 'step="8"')}
      <p class="under">${t('Ana paid', 'Ana pagó')} <b data-a>${money(160, lang)}</b>. ${t('Leo paid', 'Leo pagó')} <b data-b>${money(640, lang)}</b>.</p>`;
    }
    const s = split(62);
    const tank = (who, share, side) => `<div class="tank ${side}" style="--w:${share}"><div class="water"></div><p><b data-pay>${money(side === 'a' ? s.a : s.b, lang)}</b><span>${who} <span data-earn>${t('earns', 'gana')} ${money(side === 'a' ? s.earnA : s.earnB, lang)}</span></span></p></div>`;
    return `<div class="tanks" data-earns="${t('earns', 'gana')}">${tank('Ana', 62, 'a')}${tank('Leo', 38, 'b')}${range(t('How much of the income is Ana’s, in percent', 'Qué parte del ingreso es de Ana, en porcentaje'), 20, 80, 62)}</div>
      <p class="under">${t('Rent and food:', 'Arriendo y mercado:')} <b>${money(800, lang)}</b>. ${t('Each one gives <b>16%</b> of what they earn.', 'Cada uno pone el <b>16 %</b> de lo que gana.')}</p>`;
  },

  'day-conductor'(t) {
    const tasks = [['guayacan', t('Run for 20 minutes', 'Correr 20 minutos')], ['jacaranda', t('Write one page', 'Escribir una página')], ['ocobo', t('Call Mom', 'Llamar a mamá')], ['avocado', t('Cook with Leo', 'Cocinar con Leo')]];
    const img = (name, cls) => `<img class="${cls}" src="/assets/live/${name}.webp" alt="" loading="lazy" decoding="async">`;
    return `<div class="farm">${img('farm', 'hill')}${tasks.map(([tree], i) => `<span class="plot p${i}${i === 0 ? ' done' : ''}">${img('tree-' + tree + '-bud', 'bud')}${img('tree-' + tree + '-open', 'open')}</span>`).join('')}<span class="farmer">${img('farmer', 'work')}${img('farmer-jump', 'jump')}</span></div>
      <fieldset class="tasks"><legend class="sr">${t('Tasks for today', 'Tareas de hoy')}</legend>${tasks.map(([, text], i) => `<label class="task"><input type="checkbox"${i === 0 ? ' checked' : ''}><span>${text}</span></label>`).join('')}</fieldset>`;
  },

  dictaria(t) {
    const talk = [['Maya', t('The checklist is too long. One page?', 'La lista es muy larga. ¿Una página?')], ['Leo', t('Yes. By Friday.', 'Sí. Para el viernes.')], ['Maya', t('And I ask Ana about the design.', 'Y yo hablo con Ana sobre el diseño.')]];
    return `<div class="call"><ol>${talk.map(([who, text]) => `<li><b>${who}</b> ${text}</li>`).join('')}</ol>${btn(t('End the call', 'Terminar la llamada'), `data-again="${t('Call again', 'Llamar otra vez')}"`)}</div>
      <div class="envelope open" data-live><div class="letter"><b>${t('One page, by Friday', 'Una página, para el viernes')}</b><ul><li>${t('Leo: write the checklist', 'Leo: escribir la lista')}</li><li>${t('Maya: ask Ana about the design', 'Maya: hablar con Ana sobre el diseño')}</li></ul></div><i class="flap"></i></div>`;
  },

  'quire-writer'(t) {
    const p = [[t('Bread is ', 'El pan es ')], [t('a very old and ancient food', 'un alimento muy viejo y antiguo'), t('an old food', 'un alimento antiguo')], [t('. The dough ', '. La masa ')], [t('rise', 'crecen'), t('rises', 'crece')], [t(' while you sleep, and in the morning the kitchen ', ' mientras duermes, y por la mañana la cocina ')], [t('has a smell that is good', 'tiene un olor que es bueno'), t('smells good', 'huele bien')], ['.']];
    return `<div class="sheet"><p>${p.map(([a, b]) => b ? `<span class="fix"><del>${a}</del> <ins>${b}</ins></span>` : a).join('')}</p></div>
      <div class="row">${btn(t('Take it', 'Aceptar'), 'data-yes')}${btn(t('Leave mine', 'Dejar el mío'), 'data-no')}<p class="state" role="status" data-left="${t('corrections left', 'correcciones por decidir')}" data-one="${t('correction left', 'corrección por decidir')}" data-end="${t('Done. Every word is there because you wanted it.', 'Listo. Cada palabra está ahí porque tú quisiste.')}" data-again="${t('Start again', 'Empezar de nuevo')}">3 ${t('corrections left', 'correcciones por decidir')}</p></div>`;
  },

  'whisper-pal'(t) {
    const clean = t('Let’s meet on Thursday.', 'Nos vemos el martes.');
    return `<div class="capsule"><p class="said" data-live data-raw="${t('Um, let’s meet on Wednesday, no, Thursday', 'Eh, nos vemos el lunes, no, el martes')}" data-clean="${clean}">${clean}</p></div>
      <div class="row">${btn(t('Hold and talk', 'Mantén y habla'))}<p>${t('It does not listen here.', 'Aquí no te escucha.')}</p></div>`;
  },

  'jupyter-improver'(t) {
    const cells = [
      [23, 'import pandas as pd', 'import os, sys', 'import os', t('sys is never used.', 'sys no se usa nunca.')],
      [4, '# weather', 'key = "9f2c71e0"', 'key = os.environ["KEY"]', t('A private key was in the file.', 'Había una clave privada en el archivo.')],
      [12, 'open(path)', 'path = "/Users/ana/x.csv"', 'path = expanduser("~/x.csv")', t('A private folder was in the code.', 'Había una carpeta privada en el código.')],
    ];
    return `<div class="cells">${cells.map(([n, same, old, clean, why], i) => `<button type="button" class="cell" aria-pressed="${i === 0}" data-why="${why}"><b><span class="old">[${n}]</span><span class="new">[${i + 1}]</span></b><code>${same}<br><span class="old">${old.replaceAll('"', '&quot;')}</span><span class="new">${clean.replaceAll('"', '&quot;')}</span></code></button>`).join('')}</div>
      <p class="under" data-live data-undo="${t('Undone. Every change can go back.', 'Deshecho. Todo cambio puede volver atrás.')}">${cells[0][4]}</p>`;
  },

  'la-cuadra'(t, isNew, lang) {
    const mine = 4.8, high = n => (n / 6 * 100).toFixed(1), short = n => n.toFixed(1).replace('.', lang === 'es' ? ',' : '.'), [, by] = rent(mine);
    const house = (n, i) => `<i style="--n:${n};--v:${i % 4}"></i>`;
    return `<p class="verdict2" data-live data-verdict data-over="${t('over the fair range', 'por encima de lo justo')}" data-under="${t('under the fair range', 'por debajo de lo justo')}" data-inside="${t('Inside the fair range', 'Dentro de lo justo')}">${money(by * 1e6, lang)} ${t('over the fair range', 'por encima de lo justo')}</p>
      <div class="street" style="--p:${mine}"><span class="band-fair" style="bottom:${high(fair[0])}%;height:${high(fair[1] - fair[0])}%">${t('fair', 'justo')}</span><div class="houses" aria-hidden="true">${street.map(house).join('')}<i class="mine"><b data-p>$${short(mine)} M</b></i></div>${range(t('Your rent, in millions of pesos a month', 'Tu arriendo, en millones de pesos al mes'), 1.5, 5.5, mine, `step="0.1" aria-orientation="vertical" aria-valuetext="$${short(mine)} M"`)}</div>`;
  },

  jetbreak(t) {
    return `<div class="arena"><img class="city" src="/assets/live/city.webp" alt="" loading="lazy" decoding="async"><span class="deck"></span><span class="pilot"><img class="stand" src="/assets/live/monk-stand.webp" alt="" loading="lazy"><img class="fly" src="/assets/live/monk-fly.webp" alt="" loading="lazy"><i class="fire"></i></span><button type="button" class="flybtn"><span class="y">${t('Hold to fly', 'Mantén para volar')}</span></button></div>`;
  },

  'simple-backtest'(t, isNew, lang) {
    const r = backtest(40);
    return `<div class="chart"${isNew ? ` data-verdict="${t('Not proven.', 'No está probado.')}" data-tries="${t('rules tried. Random prices: a rule that wins here is lucky.', 'reglas probadas. Precios al azar: aquí ganar es suerte.')}"` : ''} data-buy="${t('Buy when the price is above its average of', 'Compra si el precio está sobre su promedio de')}" data-days="${t('days', 'días')}">
      ${isNew ? `<p class="verdict"><b>${t('Not proven.', 'No está probado.')}</b></p>` : ''}
      <svg viewBox="0 0 600 260" preserveAspectRatio="none" aria-hidden="true"><path class="hold" d="${r.holdPath}"/><path class="rule" d="${r.rulePath}"/></svg>
      <p class="legend"><span class="a"><b data-rule>${money(r.rule, lang)}</b> ${t('with the rule', 'con la regla')}</span><span class="b"><b>${money(r.hold, lang)}</b> ${t('doing nothing', 'sin hacer nada')}</span></p></div>
      <label class="slider"><span data-say>${t('Buy when the price is above its average of', 'Compra si el precio está sobre su promedio de')} <b>40</b> ${t('days', 'días')}</span>${range(t('Days in the average', 'Días del promedio'), 5, 120, 40)}</label>
      <p class="under" data-note role="status">${isNew ? t('1 rule tried. Random prices: a rule that wins here is lucky.', '1 regla probada. Precios al azar: aquí ganar es suerte.') : t('It starts with $10,000.', 'Empieza con $10.000.')}</p>`;
  },

  'smart-pomodoro'(t) {
    return `<div class="scale" style="--m:50"><p class="ghost" aria-hidden="true"><span><b data-m>50</b> ${t('minutes of work', 'minutos de trabajo')}</span></p><div class="work"><p><b data-m>50</b> ${t('minutes of work', 'minutos de trabajo')}</p></div><div class="rest"><p><b data-r>10</b> ${t('of break', 'de descanso')}</p></div>${range(t('Minutes of work', 'Minutos de trabajo'), 10, 90, 50, 'step="5"')}
      <ol aria-hidden="true">${[0, 15, 30, 45, 60, 75, 90].map(m => `<li style="left:${(m / 1.02).toFixed(1)}%">${m}</li>`).join('')}</ol></div>`;
  },

  'web-editor'(t, isNew) {
    const parts = cut[t('en', 'es')];
    return `<div class="cutter${isNew ? ' words' : ''}">${isNew ? `<p class="strip" aria-hidden="true">${parts.map(([, sec, out]) => `<i style="--sec:${sec}"${out === 1 ? ' class="out"' : ''}></i>`).join('')}</p>` : ''}<p class="time">${isNew ? `<span>0:17 ${t('is now', 'ahora es')}</span> ` : ''}<b>0:${isNew ? '11' : '17'}</b>${isNew ? '' : ` <span>${t('It was', 'Duraba')} 0:17</span>`}</p>
      <div class="parts">${parts.map(([text, sec, out], i) => {
        const off = isNew && out === 1, ask = isNew && out === 2;
        const inner = isNew ? text : `<svg viewBox="0 0 ${sec * 6} 10" preserveAspectRatio="none" aria-hidden="true"><path d="${Array.from({ length: sec * 6 }, (_, k) => { const h = out ? .5 : 1 + Math.abs(Math.sin(k * 1.7 + i * 3) * Math.cos(k * .6 + i)) * 4; return `M${k + .5} ${(5 - h).toFixed(1)}V${(5 + h).toFixed(1)}`; }).join('')}"/></svg>`;
        return `<button type="button" data-sec="${sec}" style="--sec:${sec}" aria-pressed="${!!off}"${isNew ? off ? ' data-out' : ask ? ' data-ask' : '' : ` aria-label="${t('Part', 'Parte')} ${i + 1}, ${sec} s"`}>${inner}</button>`;
      }).join('')}</div>${isNew ? `<p class="ask" role="status"><span>“${parts.find(p => p[2] === 2)[0]}”. ${t('A mistake?', '¿Un error?')}</span> ${btn(t('Cut it', 'Cortarlo'), 'data-cut')}${btn(t('Keep it', 'Dejarlo'), 'data-keep')}</p><div class="row">${btn(t('Record again', 'Grabar otra vez'), `data-stop="${t('Stop', 'Parar')}"`)}</div>` : ''}</div>`;
  },

  annolabel(t, isNew) {
    const leaf = 'M0-46C26-30 30 10 0 46C-30 10-26-30 0-46Z', stone = 'M-34-6C-30-30 14-34 32-14C46 6 24 28-4 28C-28 28-38 12-34-6Z', berry = 'M0-17A17 17 0 1 1 0 17A17 17 0 1 1 0-17Z';
    const things = [[leaf, '#4f8a4c', 82, 82, 24, 'leaf'], [stone, '#8b9391', 205, 72, 0, 'stone'], [berry, '#b2413a', 305, 66, 0, 'berry'], [stone, '#6d7674', 92, 208, 170, 'stone'], [leaf, '#b9762e', 210, 198, 66, 'leaf'], [berry, '#b2413a', 292, 178, 0, 'berry'], [leaf, '#6c9a3f', 372, 142, -28, 'leaf'], [berry, '#92304a', 330, 232, 0, 'berry']];
    const name = { leaf: t('leaf', 'hoja'), stone: t('stone', 'piedra'), berry: t('berry', 'fruta') };
    return `<div class="table${isNew ? ' kinds' : ''}"><svg viewBox="0 0 440 280" role="group" aria-label="${t('A table with leaves, stones and berries', 'Una mesa con hojas, piedras y frutas')}">${things.map(([d, fill, x, y, r, kind], i) => `<g class="thing${i < 2 ? ' on' : ''} ${kind}" tabindex="0" role="button" aria-pressed="${i < 2}" aria-label="${name[kind]} ${i + 1}" data-kind="${name[kind]}" transform="translate(${x} ${y})"><path transform="rotate(${r})" d="${d}" fill="${fill}"/>${kind === 'leaf' ? `<path transform="rotate(${r})" class="vein" d="M0-34V40"/>` : ''}<path transform="rotate(${r})" class="edge" d="${d}"/><g class="tag" transform="translate(-20 ${kind === 'leaf' ? -46 : -34})"><rect x="-4" y="-15" width="${isNew ? 24 : name[kind].length * 8 + 12}" height="20"/><text x="2" y="0">${isNew ? i + 1 : name[kind]}</text></g></g>`).join('')}</svg></div>
      <p class="under"><b data-n>2</b> ${t('of 8 marked', 'de 8 marcadas')}: <span data-list>${name.leaf}, ${name.stone}</span></p>`;
  },

  'flow-atelier'(t) {
    const label = (x, y, text) => `<text x="${x}" y="${y}">${text}</text>`;
    return `<svg class="flow done1" viewBox="0 0 720 300" role="img" aria-label="${t('One line splits into three jobs and joins again before a person decides', 'Una línea se divide en tres trabajos y se une antes de que una persona decida')}">
      ${['M20 150H150C200 150 190 50 250 50H420C480 50 470 150 530 150', 'M20 150H530', 'M20 150H150C200 150 190 250 250 250H420C480 250 470 150 530 150'].map((d, i) => `<path class="rail" d="${d}"/><path class="run r${i}" pathLength="1" d="${d}"/>`).join('')}
      <path class="rail" d="M530 150H700"/><path class="run last" pathLength="1" d="M530 150H700"/><circle class="gate" cx="530" cy="150" r="17"/>
      ${label(262, 36, t('Tests', 'Pruebas'))}${label(262, 136, t('Review', 'Revisión'))}${label(262, 236, t('Notes', 'Notas'))}</svg>
      <div class="row">${btn(t('Start', 'Empezar'), 'data-start hidden')}${btn(t('Yes, publish', 'Sí, publicar'), 'data-yes')}${btn(t('No, do it again', 'No, repetir'), 'data-no')}<p class="state" data-live data-run="${t('Three jobs at the same time.', 'Tres trabajos al mismo tiempo.')}" data-wait="${t('All three are ready. It waits for you.', 'Los tres están listos. Te espera.')}" data-end="${t('Published, because you said yes.', 'Publicado, porque dijiste que sí.')}">${t('All three are ready. It waits for you.', 'Los tres están listos. Te espera.')}</p></div>`;
  },

  'smart-nutrition'(t, isNew, lang) {
    if (isNew) {
      const text = t('2 arepas with cheese, coffee, ajiaco, avocado, mango juice', '2 arepas con queso, café, ajiaco, aguacate, jugo de mango'), { found } = day(text, lang);
      const blocks = drink => found.filter(f => (f.kind === 'drink') === drink).map(f => `<span class="${f.kind}" style="--g:${f.grams}">${f.name}${f.n > 1 ? ` ×${f.n}` : ''}</span>`).join('');
      return `<label class="ate"><span class="sr">${t('What you ate', 'Lo que comiste')}</span><input class="yfield" maxlength="140" autocomplete="off" value="${text}"></label><div class="day"><div>${blocks(false)}</div><div>${blocks(true)}</div></div><p class="under" role="status" data-no="${t('This example does not know:', 'Este ejemplo no conoce:')}">&nbsp;</p>`;
    }
    const names = { sugar: t('sugar', 'azúcar'), protein: t('protein', 'proteína'), fibre: t('fiber', 'fibra') }, v = { sugar: 30, protein: 18, fibre: 7 };
    const goals = [['sugar', t('Less sugar', 'Menos azúcar'), t('It does not fit: 30 g of sugar.', 'No va con tu meta: 30 g de azúcar.')], ['protein', t('More protein', 'Más proteína'), t('It fits: 18 g of protein.', 'Va con tu meta: 18 g de proteína.')]];
    return `<div class="label"><figure><div class="pack">${Object.entries(v).map(([k, g]) => `<span class="${k}${k === 'sugar' ? ' here' : ''}" style="flex-grow:${g}"><span>${g} g ${names[k]}</span></span>`).join('')}<span class="rest" style="flex-grow:45"></span></div><figcaption>${t('Peanut bar, 100 g', 'Barra de maní, 100 g')}</figcaption></figure><p class="verdict2" role="status">${goals[0][2]}</p></div>
      <div class="row">${goals.map(([k, name, say], i) => btn(name, `data-goal="${k}" data-say="${say}" aria-pressed="${!i}"`)).join('')}</div>`;
  },

  'study-buddy'(t, isNew) {
    const cards = [[t('What does a cell use as energy?', '¿Qué usa una célula como energía?'), 'ATP'], [t('Capital of Mongolia?', '¿Capital de Mongolia?'), t('Ulaanbaatar', 'Ulán Bator')], [t('How many strings does a cello have?', '¿Cuántas cuerdas tiene un violonchelo?'), t('Four', 'Cuatro')]];
    return `<div class="deck2" data-cards="${JSON.stringify(cards).replaceAll('"', '&quot;')}"><button type="button" class="card"><span class="front">${cards[0][0]}</span><span class="back">${cards[0][1]}</span><span class="turn y">${t('Turn', 'Voltear')}</span></button>${isNew ? `<p class="ink" aria-hidden="true">${Array.from({ length: 48 }, (_, i) => `<i${i > 33 ? ' class="pale"' : ''} style="--o:${(1 - (i / 47) ** 2 * .85).toFixed(2)}"></i>`).join('')}</p>` : ''}</div>
      <div class="row rate" hidden>${btn(t('Hard', 'Difícil'), `data-back="${t('It comes back in 10 minutes.', 'Regresa en 10 minutos.')}"`)}${btn(t('Good', 'Bien'), `data-good data-back="${t('It comes back in 3 days.', 'Regresa en 3 días.')}"`)}${btn(t('Easy', 'Fácil'), `data-good data-back="${t('It comes back next week.', 'Regresa la próxima semana.')}"`)}</div><p class="under" role="status">&nbsp;</p>`;
  },

  'book-advisor'(t) {
    const list = books[t('en', 'es')], score = matches(0);
    return `<div class="shelf">${list.map(([title, h, w], i) => `<button type="button" class="book b${i % 5}" style="--h:${h};--w:${w};--up:${i === 0 ? 0 : score[i]}" aria-pressed="${i === 0}"><span>${title}</span><b aria-hidden="true">${i === 0 ? '' : score[i]}</b></button>`).join('')}</div>
      <p class="under" role="status" data-next="${t('Your next one could be', 'El próximo podría ser')}">${t('Your next one could be', 'El próximo podría ser')} <b>${list[score.indexOf(Math.max(...score.slice(1)))][0]}</b>.</p>`;
  },

  'audio-whisperer'(t, isNew) {
    let n = 0;
    return `<div class="reader${isNew ? ' cast' : ''}"><p>${quotes[t('en', 'es')].map(([who, text]) => `<span class="v-${who}">${text.split(' ').map(w => `<span data-w="${n++}">${w}</span>`).join(' ')}</span>`).join(' ')}</p>${isNew ? score(quotes[t('en', 'es')], { n: t('Narrator', 'Narrador'), a: t('Alice', 'Alicia'), c: t('Cat', 'Gato') }) : ''}</div>
      <div class="row">${btn(t('Play', 'Escuchar'), `data-stop="${t('Stop', 'Parar')}"`)}</div>`;
  },

  'open-portfolio'(t, isNew) {
    return `<form class="who-form" onsubmit="return false"><label>${t('Your name', 'Tu nombre')}<input class="yfield" name="n" maxlength="28" autocomplete="off" value="Ana Torres"></label><label>${t('Your work', 'Tu trabajo')}<input class="yfield" name="j" maxlength="34" autocomplete="off" value="${t('Marine biologist', 'Bióloga marina')}"></label></form>
      <div class="folio s0${isNew ? ' caps' : ''}" aria-live="off"><p class="top"><span data-j>${t('Marine biologist', 'Bióloga marina')}</span><span>${t('Work', 'Proyectos')}</span><span>CV</span></p><p class="big" data-n>Ana Torres</p><div class="cols"><i></i><i></i><i></i></div></div>
      ${isNew ? `<div class="row">${['Poster', 'Timeline', 'Gallery', 'Journal'].map((s, i) => btn(s, `data-style="${i}" aria-pressed="${i === 0}"`)).join('')}</div>` : ''}`;
  },
};
