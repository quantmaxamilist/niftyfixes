// Stitches real viewport screenshots of a page into one tall image (no fullPage tricks), then tiles pages side by side.
// node scripts/stitch.mjs <out.jpg> <width> <tileWidth> <path> [path...]
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
const [out, width, tileW, ...paths] = process.argv.slice(2);
const W = +width, H = W <= 480 ? 844 : 900, TW = +tileW;
const base = process.env.BASE || 'http://localhost:4370';
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--hide-scrollbars', '--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=metal', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1, isMobile: W <= 480, hasTouch: W <= 480 });
const cols = [];
for (const p of paths) {
  await page.goto(base + p + (p.includes('?') ? '&' : '?') + 'nointro', { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 700));
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  // first pass: trigger reveals + lazy images
  for (let y = 0; y < total; y += H * 0.7) { await page.evaluate((y) => window.scrollTo(0, y), y); await new Promise((r) => setTimeout(r, 120)); }
  await new Promise((r) => setTimeout(r, 2600));
  const parts = [];
  // hide fixed chrome after the first frame so it is not repeated down the strip
  for (let y = 0, i = 0; y < total; y += H, i++) {
    const yy = Math.min(y, total - H);
    await page.evaluate((y) => window.scrollTo(0, y), yy);
    if (i === 1) await page.addStyleTag({ content: '.site-header,.actions,.cursor{visibility:hidden!important}' });
    await new Promise((r) => setTimeout(r, 260));
    const buf = await page.screenshot({ type: 'png' });
    const crop = y > yy ? await sharp(buf).extract({ left: 0, top: y - yy, width: W, height: H - (y - yy) }).toBuffer() : buf;
    parts.push({ buf: crop, top: y });
  }
  const col = await sharp({ create: { width: W, height: total, channels: 3, background: '#000' } }).composite(parts.map((x) => ({ input: x.buf, left: 0, top: x.top }))).png().toBuffer();
  const scaled = await sharp(col).resize({ width: TW }).jpeg({ quality: 70 }).toBuffer();
  const m = await sharp(scaled).metadata();
  cols.push({ buf: scaled, h: m.height });
  console.log('stitched', p, total);
}
await browser.close();
const maxH = Math.max(...cols.map((c) => c.h));
await sharp({ create: { width: cols.length * (TW + 10), height: maxH, channels: 3, background: '#d33' } }).composite(cols.map((c, i) => ({ input: c.buf, left: i * (TW + 10), top: 0 }))).jpeg({ quality: 72 }).toFile(out);
console.log('->', out, cols.length * (TW + 10), maxH);
