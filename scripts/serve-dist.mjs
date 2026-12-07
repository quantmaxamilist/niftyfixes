// Tiny Vercel-style static server for dist/: cleanUrls, trailingSlash:false, vercel.json redirects, 404.html.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const DIST = new URL('../dist/', import.meta.url).pathname;
const cfg = JSON.parse(fs.readFileSync(new URL('../vercel.json', import.meta.url)));
const port = +(process.argv[2] || 4371);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
process.on('uncaughtException', (e) => console.log('ignored', e.message));
http.createServer((req, res) => {
  try {
  const u = new URL(req.url, 'http://x'); let p = decodeURIComponent(u.pathname);
  const red = cfg.redirects.find((r) => r.source === p.replace(/\/$/, '') || r.source === p);
  if (red) { res.writeHead(301, { Location: red.destination }); return res.end(); }
  if (p.length > 1 && p.endsWith('/')) { res.writeHead(308, { Location: p.slice(0, -1) + u.search }); return res.end(); }
  if (p.endsWith('.html')) { res.writeHead(308, { Location: p.replace(/\/index\.html$|\.html$/, '') || '/' }); return res.end(); }
  let file = path.join(DIST, p === '/' ? 'index.html' : p);
  if (!path.extname(file)) file += '.html';
  if (!file.startsWith(DIST) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404, { 'Content-Type': types['.html'] }); return res.end(fs.readFileSync(DIST + '404.html')); }
  const ext = path.extname(file); const stat = fs.statSync(file); const range = req.headers.range;
  if (range && ext === '.mp4') { const [s, e] = range.replace('bytes=', '').split('-'); const start = +s, end = e ? +e : stat.size - 1; res.writeHead(206, { 'Content-Type': types[ext], 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 }); return fs.createReadStream(file, { start, end }).pipe(res); }
  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', 'Content-Length': stat.size, 'Accept-Ranges': 'bytes', 'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600' });
  fs.createReadStream(file).on('error', () => res.end()).pipe(res);
  } catch (e) { res.writeHead(500); res.end(); }
}).listen(port, () => console.log('dist on http://localhost:' + port));
