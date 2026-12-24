// Checks the pages as they are on disk: links, anchors, both languages, and what every product shows.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalog, validateCatalog } from './catalog.mjs';
import { liveProducts, pages } from './build.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
validateCatalog(catalog);
const failures = [], read = name => readFileSync(resolve(root, name), 'utf8');
const built = pages(), names = [...Object.keys(built), 'youtube-uploader/index.html', 'youtube-uploader/privacy/index.html'];
for (const name of names) {
  const html = read(name);
  if (built[name] && built[name] !== html) failures.push(`Run npm run build: ${name} is old`);
  if ((html.match(/<h1[ >]/g) || []).length !== 1) failures.push(`Expected one H1: ${name}`);
  if (/one business day|un día hábil|undefined|\[object/i.test(html)) failures.push(`Broken text or old promise: ${name}`);
  if (/<(script|link rel="stylesheet"|img)[^>]+(src|href)="https?:/.test(html)) failures.push(`File from another server: ${name}`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  if (new Set(ids).size !== ids.length) failures.push(`Repeated id: ${name}`);
  for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!/^[/#]/.test(value)) continue;
    const [path, hash] = value.split('#'), clean = path.split('?')[0];
    const target = clean ? resolve(root, '.' + clean + (clean.endsWith('/') ? 'index.html' : '')) : resolve(root, name);
    if (!existsSync(target)) failures.push(`Missing ${value} from ${name}`);
    else if (hash && !readFileSync(target, 'utf8').includes(`id="${hash}"`)) failures.push(`Missing anchor ${value} from ${name}`);
  }
}
for (const lang of ['en', 'es']) {
  const html = read(lang === 'es' ? 'es/index.html' : 'index.html');
  for (const p of liveProducts(lang)) if (!html.includes(`data-project="${p.id}"`) || !html.includes(`href="#${p.anchor}"`)) failures.push(`${p.id} is not on the ${lang} page and its map`);
}
for (const name of readdirSync(root)) if (/\.md$/i.test(name) && !name.startsWith('.')) failures.push(`${name} would be published: move it to _docs/`);
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
console.log(`${names.length} pages checked: links, anchors, both languages, all products.`);
