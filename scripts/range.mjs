// Draws the mountain range. Every named peak is a product; the first ones on the page stand highest.
const random = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;
const at = n => Math.round(n * 10) / 10;

// One ridge through the given peaks: the outline, and the side of each peak that lies in shadow.
export function ridge(peaks, width, height, seed, drop = .55, rough = 1) {
  const r = random(seed), first = Math.min(...peaks.map(p => p[0])), points = [[-20, height * (first < width / 8 && drop < .4 ? .6 : .86)]], shade = [];
  const slope = (from, to, steps) => Array.from({ length: steps }, (_, k) => {
    const u = (k + 1) / (steps + 1), bow = Math.sin(u * Math.PI) * .1;
    return [from[0] + (to[0] - from[0]) * (u + (r() - .5) * .1), from[1] + (to[1] - from[1]) * (from[1] < to[1] ? u + bow : u - bow) + (r() - .5) * 16 * rough];
  });
  const steps = width / peaks.length > 200 ? 5 : 3;
  const sorted = [...peaks].sort((a, b) => a[0] - b[0]);
  sorted.forEach((p, i) => {
    const next = sorted[i + 1], base = height - (height - p[1]) * (1 - drop);
    points.push(...slope(points.at(-1), p, steps), p);
    const low = next ? [(p[0] + next[0]) / 2 + (r() - .5) * 20, Math.min(height, Math.max(p[1], next[1]) + (height - Math.max(p[1], next[1])) * drop)] : [width + 20, base];
    const down = slope(p, low, steps);
    points.push(...down, low);
    // The shadow falls from the top along a broken spine and closes at the foot of the peak.
    const foot = Math.min(height, low[1] + (height - low[1]) * .45), spine = [.2, .42, .66, .86].map((u, k) => [p[0] + (low[0] - p[0]) * (.16 + u * .3 + (k % 2 ? -.12 : .1)) * u, p[1] + (foot - p[1]) * u]);
    shade.push([p, ...down, low, [p[0] + (low[0] - p[0]) * .55, foot], ...spine.reverse()]);
  });
  const path = list => list.map(([x, y], i) => `${i ? 'L' : 'M'}${at(x)} ${at(y)}`).join('');
  return { line: `${path(points)}V${height}H-20Z`, shade: shade.map(s => path(s) + 'Z').join('') };
}

export function edge(seed) {
  const r = random(seed * 7919 + 13), peaks = Array.from({ length: 3 }, (_, i) => [180 + i * 420 + r() * 260, 6 + r() * 34]);
  const { line, shade } = ridge(peaks, 1440, 120, seed * 31 + 7, .72, .35);
  return `<svg class="edge-line" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="${line}"/><path class="shade" d="${shade}"/></svg>`;
}

// Places in percent of the picture. Wide screens show four rows, one behind the other: 16 places, and up to four more.
const wide = [
  [[63, 20], [87, 27], [44, 36], [24, 45], [6, 41]],
  [[74, 37.5], [92, 44], [54, 46], [8.5, 53], [33, 40.5]],
  [[34, 55], [84, 53.5], [65, 57], [15, 62], [57.6, 68]],
  [[92.5, 64], [47, 65.5], [26, 71], [75, 70], [37, 77]],
];
const wideRows = n => { const extra = n - 16, more = [extra > 1, extra > 2, extra > 0, extra > 3]; return wide.map((row, i) => row.slice(0, more[i] ? 5 : 4)); };
// Narrow screens show rows of four, and one more row in front when there are more than 16.
const narrowRows = n => { const rows = Math.ceil(n / 4), step = 92 / rows; return [[62, 17, 82, 38], [38, 82, 17, 62], [62, 38, 82, 17], [38, 82, 62, 17], [17, 62, 38, 82]].slice(0, rows).map((row, i) => row.slice(0, n - i * 4).map(x => [x, 7 + i * step + { 17: 3, 38: 9, 62: 0, 82: 7 }[x] * step / 23])); };

export function panorama(names) {
  const n = names.list.length;
  if (n < 13 || n > 20) throw new Error('The range is drawn for 13 to 20 products');
  const draw = (rows, width, height, cls) => `<svg class="${cls}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">${rows.map((places, row) => {
    const { line, shade } = ridge(places.map(([x, y]) => [x / 100 * width, y / 100 * height]), width, height, 911 + row * 77, width < 500 ? .2 : .5, width / 1440 + .15);
    return `<g class="r${rows.length - row > 3 ? 0 : 4 - rows.length + row}"><path d="${line}"/><path class="shade" d="${shade}"/></g>`;
  }).join('')}</svg>`;
  const wide = wideRows(n), narrow = narrowRows(n), a = wide.flat(), b = narrow.flat();
  return `<nav class="range" id="products" aria-label="${names.label}" data-flag="${names.flag}" data-up="${names.up}">${draw(wide, 1440, 620, 'only-wide')}${draw(narrow, 390, 560, 'only-narrow')}<ul>${names.list.map(([name, id], i) => `<li style="--x:${a[i][0]}%;--h:${a[i][1]}%;--mx:${b[i][0]}%;--my:${b[i][1].toFixed(1)}%"><a href="#${id}">${name}</a></li>`).join('')}</ul></nav>`;
}
