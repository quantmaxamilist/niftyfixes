// Screenshot helper: node scripts/shoot.mjs <outDir> <width> <path>[@scrollY|@sel=<css>] ...   (flags: --full --wait=ms --base=url --dark)
import puppeteer from 'puppeteer-core';
const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const [out, width, ...targets] = args.filter((a) => !a.startsWith('--'));
const base = flags.base || 'http://localhost:4370';
const W = +width, Hh = W <= 480 ? 844 : W <= 800 ? 1024 : W >= 1900 ? 1080 : 900;
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new',
  args: ['--hide-scrollbars', '--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=metal', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage();
await page.setViewport({ width: W, height: Hh, deviceScaleFactor: W <= 480 ? 2 : 1, isMobile: W <= 480, hasTouch: W <= 480 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
for (const t of targets) {
  const [path, at] = t.split('@');
  const url = base + path + (path.includes('?') ? '&' : '?') + (flags.intro ? '' : 'nointro');
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise((r) => setTimeout(r, +(flags.wait || 900)));
  const name = (path.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home') + `-${W}` + (at ? '-' + at.replace(/[^a-z0-9]+/gi, '') : '');
  if (flags.full) {
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += Hh * 0.8) { await page.evaluate((y) => window.scrollTo(0, y), y); await new Promise((r) => setTimeout(r, 160)); }
    await page.evaluate(() => window.scrollTo(0, 0)); await new Promise((r) => setTimeout(r, 500));
    await page.screenshot({ path: `${out}/${name}-full.jpg`, fullPage: true, type: 'jpeg', quality: 72 });
  } else {
    if (at && at.startsWith('sel=')) {
      await page.evaluate((s) => { const el = document.querySelector(s); if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo(0, y); } }, at.slice(4));
    } else if (at) await page.evaluate((y) => window.scrollTo(0, y), +at);
    await new Promise((r) => setTimeout(r, +(flags.settle || 1400)));
    await page.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 80 });
  }
  console.log('shot', name);
}
if (errors.length) console.log('CONSOLE ERRORS:\n' + [...new Set(errors)].slice(0, 12).join('\n')); else console.log('no console errors');
await browser.close();
