// Fallback + interaction checks: reduced motion, no WebGL, list hover highlight.
import puppeteer from 'puppeteer-core';
const base = process.argv[2] || 'http://localhost:4371';
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--hide-scrollbars', '--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=metal', '--autoplay-policy=no-user-gesture-required'] });
const go = async (page, sel, wait = 1500) => { await page.evaluate((s) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 90); }, sel); await new Promise((r) => setTimeout(r, wait)); };
// 1. reduced motion
let page = await browser.newPage(); await page.setViewport({ width: 1440, height: 900 });
const errs = []; page.on('console', (m) => m.type() === 'error' && errs.push(m.text())); page.on('pageerror', (e) => errs.push(e.message));
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.goto(base + '/', { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 800));
const rm = await page.evaluate(() => ({ intro: !!document.querySelector('[data-intro]'), introPending: document.documentElement.classList.contains('intro-pending'), heroVisible: getComputedStyle(document.querySelector('.hero__lead')).opacity, videoPaused: document.querySelector('[data-hero-video]').paused, threeLoaded: !!document.querySelector('.mb.is-ready'), posterShown: getComputedStyle(document.querySelector('.mb__poster')).opacity, listOpacity: getComputedStyle(document.querySelector('.mb__list')).opacity, hiddenReveals: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity === '0').length }));
console.log('reduced motion:', JSON.stringify(rm));
await go(page, '.mb__grid', 600); await page.screenshot({ path: 'review/fallback-reduced-motion.jpg', type: 'jpeg', quality: 78 });
await page.close();
// 2. no WebGL
page = await browser.newPage(); await page.setViewport({ width: 1440, height: 900 });
page.on('console', (m) => m.type() === 'error' && errs.push('nowebgl: ' + m.text())); page.on('pageerror', (e) => errs.push('nowebgl: ' + e.message));
await page.evaluateOnNewDocument(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { if (/webgl/.test(t)) return null; return g.call(this, t, ...a); }; });
await page.goto(base + '/?nointro', { waitUntil: 'networkidle2' });
await go(page, '.mb__grid', 3500);
const nw = await page.evaluate(() => ({ cls: document.querySelector('.mb').className.replace(/astro-\w+/g, '').trim(), posterShown: getComputedStyle(document.querySelector('.mb__poster')).opacity, listOpacity: getComputedStyle(document.querySelector('.mb__list')).opacity }));
console.log('no webgl:', JSON.stringify(nw));
await page.screenshot({ path: 'review/fallback-no-webgl.jpg', type: 'jpeg', quality: 78 });
await page.close();
// 3. hover highlight
page = await browser.newPage(); await page.setViewport({ width: 1440, height: 900 });
await page.goto(base + '/?nointro', { waitUntil: 'networkidle2' });
await go(page, '.mb__grid', 5200);
const box = await page.evaluate(() => { const a = document.querySelectorAll('.mb__list a')[3]; const r = a.getBoundingClientRect(); return { x: r.left + 120, y: r.top + r.height / 2 }; });
await page.mouse.move(box.x, box.y); await new Promise((r) => setTimeout(r, 900));
const hv = await page.evaluate(() => [...document.querySelectorAll('.mb__list a')].map((a) => a.classList.contains('is-active')));
console.log('hover item 4 -> active flags:', JSON.stringify(hv));
await page.screenshot({ path: 'review/wow-hover.jpg', type: 'jpeg', quality: 80 });
// 4. services menu + mobile menu
await page.evaluate(() => window.scrollTo(0, 0)); await new Promise((r) => setTimeout(r, 700));
const sv = await page.evaluate(() => { const l = document.querySelector('.has-menu > a'); const r = l.getBoundingClientRect(); return { x: r.left + 20, y: r.top + 10 }; });
await page.mouse.move(sv.x, sv.y); await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: 'review/menu-desktop.jpg', type: 'jpeg', quality: 78 });
await page.close();
page = await browser.newPage(); await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await page.goto(base + '/?nointro', { waitUntil: 'networkidle2' });
await page.tap('[data-burger]'); await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: 'review/menu-phone.jpg', type: 'jpeg', quality: 78 });
await page.close();
console.log(errs.length ? 'ERRORS: ' + errs.join(' | ') : 'no console errors in fallback runs');
await browser.close();
