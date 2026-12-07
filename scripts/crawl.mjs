// Crawls every internal link from / on the production build, plus every old URL. No 404s; old URLs redirect once.
const base = process.argv[2] || 'http://localhost:4371';
const old = ['/', '/reviews/', '/warranty/', '/services/', '/about-us/', '/services/commercial-maintenance/', '/services/handyman-services/', '/services/electrical-services/', '/services/pat-testing/', '/services/cctv-installation/', '/services/gardening/', '/services/additional-services/', '/pricing/', '/portfolio/', '/about-us/contact-us/', '/b2c-terms-conditions/', '/b2b-terms-conditions/', '/terms/', '/privacy/', '/cookie-policy-uk/', '/job-assistant/', '/niftyops/', '/payments/',
  '/our-work/removal-and-lay-new-laminate-flooring/', '/our-work/replacement-of-wooden-cladding-with-anthracite-grey-composite-panels/', '/our-work/kitchen-tap-replacement-in-north-east-england/', '/our-work/exterior-door-restoration-in-central-newcastle/', '/our-work/door-closer-replacement-in-gateshead/', '/our-work/bath-resealing-in-north-sheilds/',
  '/invoice-terms-conditions/', '/our-work/', '/feed/', '/comments/feed/', '/wp-sitemap.xml', '/terms/#reviews'];
const seen = new Map(); const queue = ['/']; let bad = 0; const assets = new Set();
const get = async (p) => { let url = base + p, hops = 0, status; for (;;) { const r = await fetch(url, { redirect: 'manual' }); status = r.status; if (status >= 300 && status < 400) { hops++; url = new URL(r.headers.get('location'), url).href; if (hops > 4) break; continue; } return { status, hops, final: url.replace(base, ''), body: status === 200 && (r.headers.get('content-type') || '').includes('html') ? await r.text() : '' }; } return { status, hops, final: url }; };
while (queue.length) {
  const p = queue.shift(); if (seen.has(p)) continue;
  const r = await get(p); seen.set(p, r);
  if (r.status !== 200) { bad++; console.log('BAD', r.status, p); continue; }
  for (const m of r.body.matchAll(/(?:href|src|poster|data-src-lg|data-src-sm)="([^"]+)"/g)) {
    let h = m[1]; if (/^(mailto:|tel:|https?:|data:|#|javascript:)/.test(h)) continue;
    h = h.split('#')[0]; if (!h || h.startsWith('//')) continue;
    if (/\.(css|js|webp|jpg|png|svg|mp4|ttf|woff2|xml|txt|json)$/.test(h)) assets.add(h); else if (!seen.has(h)) queue.push(h);
  }
  for (const m of r.body.matchAll(/srcset="([^"]+)"/g)) m[1].split(',').forEach((x) => assets.add(x.trim().split(' ')[0]));
}
let abad = 0; for (const a of assets) { const r = await fetch(base + a, { method: 'HEAD' }); if (r.status !== 200) { abad++; console.log('BAD ASSET', r.status, a); } }
console.log(`pages crawled: ${seen.size}, bad: ${bad} | assets checked: ${assets.size}, bad: ${abad}`);
let obad = 0;
for (const o of old) { const r = await get(o.split('#')[0]); const ok = r.status === 200 && r.hops <= 1; if (!ok) { obad++; } console.log(`${ok ? 'ok ' : 'BAD'} old ${o.padEnd(86)} -> ${r.status} ${r.final} (${r.hops} redirect${r.hops === 1 ? '' : 's'})`); }
// anchor targets referenced across pages
const anchors = [['/terms', 'reviews'], ['/pricing', 'pricing-guide'], ['/warranty', 'guarantee-coverage'], ['/about-us', 'approach'], ['/about-us/contact-us', 'enquiry-form'], ['/reviews', 'review-form'], ['/portfolio', 'projects'], ['/job-assistant', 'job-assistant']];
for (const [p, id] of anchors) { const r = await get(p); const ok = r.body.includes(`id="${id}"`); if (!ok) obad++; console.log(`${ok ? 'ok ' : 'BAD'} anchor ${p}#${id}`); }
console.log(bad + abad + obad ? `\n${bad + abad + obad} problems` : '\nLINK CRAWL CLEAN');
