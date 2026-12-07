// Real-time recordings (page.screencast): node scripts/record.mjs <out.mp4> <width> <path> <intro|wow|scroll> [seconds]
import puppeteer from 'puppeteer-core';
const [out, width, path, mode = 'wow', secs = '6', sel = '.mb__stage'] = process.argv.slice(2);
const W = +width, H = W <= 480 ? 844 : 900;
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new',
  args: ['--hide-scrollbars', '--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=metal', '--autoplay-policy=no-user-gesture-required', `--window-size=${W},${H}`] });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1, isMobile: W <= 480, hasTouch: W <= 480 });
const base = process.env.BASE || 'http://localhost:4370';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
if (mode === 'intro') {
  await page.goto('about:blank');
  const rec = await page.screencast({ path: out, format: 'mp4', fps: 30 });
  await page.goto(base + path, { waitUntil: 'domcontentloaded' });
  await sleep(+secs * 1000);
  await rec.stop();
} else {
  await page.goto(base + path + (path.includes('?') ? '&' : '?') + 'nointro', { waitUntil: 'networkidle2' });
  await sleep(1500);
  const y = await page.evaluate((s) => { const el = document.querySelector(s); return el ? el.getBoundingClientRect().top + window.scrollY - (window.innerHeight - el.getBoundingClientRect().height) / 2 : 0; }, sel);
  // stop just short, start recording, then wheel the stage into view like a person would
  await page.evaluate((y) => window.scrollTo(0, Math.max(0, y - 700)), y);
  await sleep(700);
  const rec = await page.screencast({ path: out, format: 'mp4', fps: 30 });
  await page.mouse.move(W / 2, H / 2);
  for (let i = 0; i < 7; i++) { await page.mouse.wheel({ deltaY: 100 }); await sleep(60); }
  await sleep(+secs * 1000);
  await rec.stop();
}
await browser.close();
console.log('recorded', out);
