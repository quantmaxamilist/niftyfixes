// Scroll smoothness on the production build: real mouse-wheel input (trackpad-like small deltas, then 100px notches)
// through each page, recording rAF frame times, long tasks, layout shifts (with sources) and scroll jumps.
import puppeteer from 'puppeteer-core';
const base = process.argv[2] || 'http://localhost:4371';
const pages = process.argv.slice(3).length ? process.argv.slice(3) : ['/', '/services', '/services/handyman-services', '/pricing', '/portfolio', '/our-work/exterior-door-restoration-in-central-newcastle', '/reviews', '/about-us', '/about-us/contact-us', '/warranty'];
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--hide-scrollbars', '--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=metal', '--autoplay-policy=no-user-gesture-required', '--window-size=1440,900'] });
let fail = 0;
for (const [W, H, label] of [[1440, 900, 'desktop'], [390, 844, 'phone']]) {
  for (const p of pages) {
    const page = await browser.newPage();
    await page.setViewport({ width: W, height: H, deviceScaleFactor: 1, isMobile: W < 500, hasTouch: W < 500 });
    await page.goto(base + p + '?nointro', { waitUntil: 'networkidle2' });
    await new Promise((r) => setTimeout(r, 1500));
    await page.evaluate(() => {
      window.__m = { frames: [], long: 0, cls: 0, shifts: [], jumps: 0 };
      let last = performance.now(), lastY = scrollY, lastDy = 0;
      const loop = (t) => { window.__m.frames.push(t - last); last = t; const dy = scrollY - lastY; if (Math.abs(dy) > 420) window.__m.jumps++; lastY = scrollY; requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__m.long++; }).observe({ type: 'longtask', buffered: false });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) { window.__m.cls += e.value; window.__m.shifts.push({ v: +e.value.toFixed(4), src: (e.sources || []).map((s) => s.node && (s.node.className || s.node.nodeName)).slice(0, 2).join(',') }); } }).observe({ type: 'layout-shift', buffered: false });
    });
    await page.mouse.move(W / 2, H / 2);
    const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const cap = Math.min(total, 14000);
    if (W < 500) {
      // phones: touch drag
      const cdp = await page.createCDPSession();
      for (let done = 0; done < cap; done += 500) { await cdp.send('Input.synthesizeScrollGesture', { x: W / 2, y: H * 0.7, yDistance: -500, speed: 1400, gestureSourceType: 'touch' }); }
    } else {
      let moved = 0;
      while (moved < cap * 0.45) { await page.mouse.wheel({ deltaY: 28 }); moved += 28; await new Promise((r) => setTimeout(r, 14)); } // trackpad-like
      while (moved < cap) { await page.mouse.wheel({ deltaY: 100 }); moved += 100; await new Promise((r) => setTimeout(r, 70)); }      // wheel notches
    }
    await new Promise((r) => setTimeout(r, 700));
    const m = await page.evaluate(() => window.__m);
    const f = m.frames.slice(5).sort((a, b) => a - b); const p95 = f[Math.floor(f.length * 0.95)] || 0; const over33 = f.filter((x) => x > 33.4).length / (f.length || 1) * 100;
    const ok = p95 <= 17.5 && over33 < 1 && m.cls < 0.01 && m.jumps === 0;
    if (!ok) fail++;
    console.log(`${ok ? 'ok ' : 'CHK'} ${label.padEnd(7)} ${p.padEnd(60)} frames=${f.length} p95=${p95.toFixed(1)}ms >33ms=${over33.toFixed(2)}% long=${m.long} CLS=${m.cls.toFixed(4)} jumps=${m.jumps}${m.shifts.length ? ' shifts=' + JSON.stringify(m.shifts.slice(0, 3)) : ''}`);
    await page.close();
  }
}
await browser.close();
console.log(fail ? `\n${fail} runs outside target (re-run before believing a single outlier)` : '\nSMOOTHNESS: all runs within target');
