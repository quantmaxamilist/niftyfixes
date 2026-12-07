// Converts the five legal pages from the old WordPress HTML (saved in _src/old-pages) into clean
// HTML fragments in src/content/legal. Wording is untouched; only the WordPress block markup is removed.
import { parse } from 'node-html-parser';
import fs from 'node:fs';
const SRC = new URL('../_src/old-pages/', import.meta.url).pathname;
const OUT = new URL('../src/content/legal/', import.meta.url).pathname;
const pages = ['b2c-terms-conditions', 'b2b-terms-conditions', 'terms', 'privacy', 'cookie-policy-uk', 'invoice-terms-conditions'];
const KEEP = new Set(['h2', 'h3', 'h4', 'p', 'ul', 'ol', 'li', 'a', 'strong', 'em', 'b', 'i', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'br', 'dl', 'dt', 'dd', 'hr', 'code', 'sup', 'sub', 'address', 'blockquote']);
const DROP = new Set(['script', 'style', 'noscript', 'svg', 'form', 'button', 'input', 'select', 'textarea', 'nav', 'figure', 'img', 'iframe']);
const meta = {};
const esc = (s) => s.replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, '&amp;');
const fixHref = (h) => { if (!h) return h; let u = h.replace(/^https?:\/\/www\.niftyfixesnortheast\.co\.uk/, ''); if (u.startsWith('/') && u.length > 1) u = u.replace(/\/(#|$)/, '$1'); return u || '/'; };
function walk(node) {
  if (node.nodeType === 3) return esc(node.rawText);
  if (node.nodeType !== 1) return '';
  const tag = node.rawTagName ? node.rawTagName.toLowerCase() : '';
  if (DROP.has(tag)) return '';
  if (tag === 'summary') return node.querySelectorAll('h2, h3, h4').map(walk).join(''); // drop the accordion's "Expand" control text
  let inner = node.childNodes.map(walk).join('');
  if (!KEEP.has(tag)) return inner;
  if (tag === 'br' || tag === 'hr') return `<${tag}>`;
  if (!inner.trim() && tag !== 'td' && tag !== 'th') return '';
  let attrs = '';
  if (tag === 'a') { const href = fixHref(node.getAttribute('href')); attrs = href ? ` href="${href}"` : ''; if (href && /^https?:/.test(href)) attrs += ' target="_blank" rel="noopener"'; }
  if (/^h[2-4]$/.test(tag) || tag === 'p' || tag === 'li') { const id = node.getAttribute('id'); if (id) attrs += ` id="${id.replace(/^nfne-/, '')}"`; }
  if (tag === 'th') { const sc = node.getAttribute('scope'); if (sc) attrs += ` scope="${sc}"`; }
  if (tag === 'td' || tag === 'th') { const cs = node.getAttribute('colspan'); if (cs) attrs += ` colspan="${cs}"`; }
  if (tag === 'table') return `<div class="table-wrap"><table>${inner}</table></div>`;
  return `<${tag}${attrs}>${inner.trim()}</${tag}>`;
}
for (const slug of pages) {
  const html = fs.readFileSync(SRC + slug + '.html', 'utf8');
  const root = parse(html);
  const main = root.querySelector('main');
  const title = root.querySelector('title')?.text.trim();
  const desc = root.querySelector('meta[name="description"]')?.getAttribute('content') || '';
  const h1 = main.querySelector('h1');
  const h1Text = h1 ? h1.text.trim() : title;
  let eyebrow = '';
  if (h1) h1.remove();
  // carry ids on wrapping sections down as anchors so in-page links keep working
  main.querySelectorAll('[id]').forEach((el) => { const t = (el.rawTagName || '').toLowerCase(); if (!KEEP.has(t)) { const first = el.querySelector('h2, h3, h4, p'); if (first && !first.getAttribute('id')) first.setAttribute('id', el.getAttribute('id')); } });
  let body = walk(main);
  body = body.replace(/>\s+</g, '>\n<').replace(/\n{2,}/g, '\n').trim();
  // the review form links to /terms#reviews, which had no target on the old site: give it one
  if (slug === 'terms') body = body.replace('<h2>9. Customer reviews and feedback</h2>', '<h2 id="reviews">9. Customer reviews and feedback</h2>');
  fs.writeFileSync(OUT + slug + '.html', body);
  meta[slug] = { title, description: desc, h1: h1Text, eyebrow };
  console.log(slug, '| h1:', h1Text, '| eyebrow:', eyebrow, '| chars:', body.length, '| h2s:', (body.match(/<h2/g) || []).length, '| tables:', (body.match(/<table/g) || []).length);
}
fs.writeFileSync(OUT + 'meta.json', JSON.stringify(meta, null, 1));
