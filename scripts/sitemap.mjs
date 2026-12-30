// Rebuilds sitemap.xml from the pages produced by the static export.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = 'out';
const SITE = 'https://jfeldman777.github.io/klavia/';

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('_') || e.name.startsWith('.')) return [];
    const full = join(dir, e.name);
    return e.isDirectory() ? walk(full) : /\.html$/.test(e.name) ? [full] : [];
  });
}

const urls = walk(ROOT)
  .map((file) => [relative(ROOT, file).split(sep).join('/'), readFileSync(file, 'utf8')])
  .filter(([p, html]) => !/^404(\/|\.html)/.test(p) && !/<meta[^>]+noindex/i.test(html))
  .map(([p]) => SITE + encodeURI(p.replace(/(^|\/)index\.html$/, '$1')))
  .sort();

const body = urls.map((u) => `  <url><loc>${u}</loc></url>\n`).join('');
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}</urlset>\n`);
console.log(`sitemap: ${urls.length}`);
