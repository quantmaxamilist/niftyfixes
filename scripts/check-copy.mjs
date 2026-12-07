// Copy integrity: every block of text in the old pages' <main> must appear in the new build.
// Compares with all whitespace removed, so only wording differences count. Prints n/n and every miss.
import { parse } from 'node-html-parser';
import fs from 'node:fs';
import path from 'node:path';
const OLD = new URL('../_src/old-pages/', import.meta.url).pathname;
const DIST = new URL('../dist/', import.meta.url).pathname;
const map = (f) => { const n = f.replace(/\.html$/, ''); if (n === 'home') return 'index.html'; return n.replace(/__/g, '/') + '.html'; };
// case-insensitive (old eyebrows are typed in capitals, new ones are capitalised by CSS); arrows and middots are decoration
const squash = (s) => s.replace(/&nbsp;/g, ' ').replace(/[\u2192\u00b7\u200b\u200c]/g, '').replace(/[\s\u00a0]+/g, '').toLowerCase();
const textOf = (html) => { const root = parse(html, { blockTextElements: { script: false, style: false, noscript: false } }); root.querySelectorAll('script,style,noscript,svg').forEach((n) => n.remove()); return root; };
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : d.name.endsWith('.html') ? [path.join(dir, d.name)] : []));
const allNew = {}; let allText = '';
for (const f of walk(DIST)) { const t = squash(textOf(fs.readFileSync(f, 'utf8')).text); allNew[path.relative(DIST, f)] = t; allText += t + '\n'; }
const LEAF = 'h1,h2,h3,h4,p,li,td,th,figcaption,dt,dd,summary,label,option,address';
let total = 0, hit = 0, elsewhere = 0; const misses = [];
for (const f of fs.readdirSync(OLD).filter((x) => x.endsWith('.html') && x !== 'our-work.html').sort()) {
  const root = textOf(fs.readFileSync(OLD + f, 'utf8'));
  const main = root.querySelector('main'); if (!main) continue;
  // not content: the WordPress search form, lightbox chrome
  main.querySelectorAll('.nfne-project-lightbox, .wp-block-search').forEach((n) => n.remove());
  const title = root.querySelector('title')?.text.trim();
  const blocks = new Set();
  if (title) blocks.add('TITLE::' + title);
  for (const el of main.querySelectorAll(LEAF)) {
    if (el.querySelector(LEAF)) continue; // only leaves
    const t = el.text.replace(/\s+/g, ' ').trim(); if (t.length < 2 || t === 'Expand') continue; // 'Expand' is the old accordion control
    blocks.add(t);
  }
  const target = map(f); const page = allNew[target] || '';
  let n = 0, h = 0; const pm = [];
  for (const b of blocks) {
    const isTitle = b.startsWith('TITLE::'); const raw = isTitle ? b.slice(7) : b; const q = squash(raw);
    n++;
    let ok;
    if (isTitle) { const html = fs.existsSync(DIST + target) ? fs.readFileSync(DIST + target, 'utf8') : ''; const m = html.match(/<title>(.*?)<\/title>/s); ok = !!m && squash(parse(m[0]).text) === q; }
    else ok = page.includes(q);
    if (ok) h++; else if (!isTitle && allText.includes(q)) { h++; elsewhere++; } else pm.push((isTitle ? '[title] ' : '') + raw.slice(0, 150));
  }
  total += n; hit += h;
  console.log(`${h === n ? 'ok ' : 'MISS'} ${f.padEnd(84)} ${h}/${n}${fs.existsSync(DIST + target) ? '' : '  (no page ' + target + ')'}`);
  pm.forEach((m) => { console.log('       - ' + m); misses.push(f + ': ' + m); });
}
console.log(`\nCOPY INTEGRITY: ${hit}/${total} blocks present (${elsewhere} found on a different page than the old one)`);
