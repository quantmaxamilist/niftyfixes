// Full-site pass: every page at the given widths. Reports h1 count, console errors and horizontal overflow
// at every scroll position, and saves a viewport-stitched contact image per page.
// node scripts/shoot-all.mjs <outDir> <base> <widths,comma> [--shots]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const [out, base, widthsArg, shotsFlag] = process.argv.slice(2);
const widths = widthsArg.split(',').map(Number);
const pages = ['/', '/services', '/services/handyman-services', '/services/electrical-services', '/services/pat-testing', '/services/cctv-installation', '/services/gardening', '/services/additional-services', '/services/commercial-maintenance', '/pricing', '/portfolio',
  '/our-work/kitchen-tap-replacement-in-north-east-england', '/our-work/door-closer-replacement-in-gateshead', '/our-work/bath-resealing-in-north-sheilds', '/our-work/exterior-door-restoration-in-central-newcastle', '/our-work/replacement-of-wooden-cladding-with-anthracite-grey-composite-panels', '/our-work/removal-and-lay-new-laminate-flooring',
  '/reviews', '/about-us', '/about-us/contact-us', '/warranty', '/payments', '/niftyops', '/job-assistant', '/b2c-terms-conditions', '/b2b-terms-conditions', '/terms', '/privacy', '/cookie-policy-uk', '/404', '/wow-b'];
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--hide-scrollbars', '--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=metal', '--autoplay-policy=no-user-gesture-required'] });
let bad = 0;
for (const W of widths) {
  const H = W <= 480 ? 844 : W <= 800 ? 1024 : W >= 1900 ? 1080 : 900;
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1, isMobile: W <= 480, hasTouch: W <= 480 });
  let errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message.slice(0, 160)));
  page.on('requestfailed', (r) => { const u = r.url(); if (!/\.mp4|favicon/.test(u) && r.failure() && r.failure().errorText !== 'net::ERR_ABORTED') errors.push('REQFAIL ' + u.slice(-70)); });
  for (const p of pages) {
    errors = [];
    const resp = await page.goto(base + p + (p.includes('?') ? '&' : '?') + 'nointro', { waitUntil: 'networkidle2', timeout: 60000 });
    await new Promise((r) => setTimeout(r, 500));
    const h1 = await page.evaluate(() => document.querySelectorAll('h1').length);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    let overflow = 0, worst = '';
    for (let y = 0; y < total; y += Math.round(H * 0.85)) {
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await new Promise((r) => setTimeout(r, 110));
      const o = await page.evaluate(() => {
        const w = document.documentElement.clientWidth; let max = 0, who = '';
        if (document.documentElement.scrollWidth > w + 1) { max = document.documentElement.scrollWidth - w; who = 'document'; }
        for (const el of document.querySelectorAll('main *, footer *, header *')) { const r = el.getBoundingClientRect(); if (r.width && r.right > w + 1.5 && r.bottom > 0 && r.top < innerHeight) { const cs = getComputedStyle(el); let hid = false; for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflowX !== 'visible' || s.clipPath !== 'none') { hid = true; break; } } if (!hid && cs.position !== 'fixed' && r.right - w > max) { max = r.right - w; who = el.tagName + '.' + String(el.className).slice(0, 40); } } }
        return { max: Math.round(max), who };
      });
      if (o.max > overflow) { overflow = o.max; worst = o.who + '@' + y; }
      if (shotsFlag === '--shots') await page.screenshot({ path: `${out}/${(p.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home')}-${W}-${String(Math.round(y / (H * 0.85))).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 62 });
    }
    const ok = h1 === 1 && !errors.length && overflow === 0 && (p === '/404' || resp.status() === 200);
    if (!ok) bad++;
    console.log(`${ok ? 'ok ' : 'BAD'} ${W} ${p.padEnd(74)} h1=${h1} status=${resp.status()} overflow=${overflow}${worst ? ' ' + worst : ''} h=${total}${errors.length ? ' ERR ' + [...new Set(errors)].join(' | ') : ''}`);
  }
  await page.close();
}
await browser.close();
console.log(bad ? `\n${bad} page/width combinations need attention` : '\nALL CLEAN');
