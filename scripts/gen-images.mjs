// Processes the client's own photographs (downloaded at full size from the old site into _src/img)
// into responsive WebP sets, and writes src/data/images.json with real pixel sizes.
// A single very mild shared grade is applied so phone snaps read as one set. Nothing is retouched.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const SRC = new URL('../_src/img/', import.meta.url).pathname;
const OUT = new URL('../public/img/', import.meta.url).pathname;
const M = (f) => `nfne-media-20261121-${f}.webp`;
const Pj = (f) => `nfne-project-${f}.webp`;
const map = {
  // exterior cladding (Joinery, Newcastle upon Tyne)
  'work/cladding/before-1': Pj('20260719-130232-dbp2b5ht'), 'work/cladding/before-2': Pj('20260719-130241-lqzqonj2'), 'work/cladding/before-3': Pj('20260719-130251-uwa3blbr'),
  'work/cladding/progress-1': Pj('20260719-130316-ymwdkuit'), 'work/cladding/after-1': Pj('20260719-130405-ms1u05cv'), 'work/cladding/after-2': Pj('20260719-130437-izsx98tw'),
  // laminate flooring
  'work/flooring/progress-1': Pj('20260718-114815-ffytfbr3'), 'work/flooring/progress-2': Pj('20260718-114824-gxfcs07e'),
  'work/flooring/after-1': Pj('20260718-114852-z6w0uwju'), 'work/flooring/after-2': Pj('20260718-114902-yhwmxhzg'),
  // kitchen tap
  'work/tap/after-1': M('001804-13e9b17040'), 'work/tap/after-2': M('001815-5889fb5dc3'), 'work/tap/after-3': M('001825-07510c33ef'), 'work/tap/after-4': M('011643-e3f1ec9ac6'),
  // exterior doors
  'work/doors/before-1': M('082448-0c156f1c1f'), 'work/doors/before-2': M('082456-a5ae9b5fec'),
  'work/doors/progress-1': M('082508-d1407eaa2f'), 'work/doors/progress-2': M('082519-3794442c93'), 'work/doors/progress-3': M('082533-d27a84e0d4'), 'work/doors/progress-4': M('082547-a6e85ad51d'),
  'work/doors/after-1': M('082559-9c8af88cd4'), 'work/doors/after-2': M('082611-9ee23fc4c2'), 'work/doors/after-3': M('082624-724e1e942f'), 'work/doors/after-4': M('082634-a0b907cf92'), 'work/doors/after-5': M('082647-31f48ae58c'), 'work/doors/after-6': M('082700-564211f954'),
  // door closer
  'work/closer/after-1': M('084219-0c91b869ee'), 'work/closer/after-2': M('084229-3ec1e071bd'), 'work/closer/after-3': M('084240-0b0638c552'), 'work/closer/after-4': M('084250-dc6bad72ee'),
  // bath resealing
  'work/bath/before-1': M('085153-7975558430'), 'work/bath/before-2': M('085205-e87f495d52'), 'work/bath/before-3': M('085216-ab75d07528'),
  'work/bath/progress-1': M('085228-d87fa19992'), 'work/bath/progress-2': M('085239-b8d0befe70'), 'work/bath/progress-3': M('085252-093fc591f7'), 'work/bath/progress-4': M('085305-106ea00ba6'), 'work/bath/progress-5': M('085317-0879140cdf'),
  'work/bath/after-1': M('085328-fbd840cbb1'), 'work/bath/after-2': M('085341-ca655fd055'), 'work/bath/after-3': M('085353-54740b9628'), 'work/bath/after-4': M('085405-27a5a27f31'),
  // other genuine photographs used on the old site
  'misc/hob': 'nfne-media-886-1c5b941b8d.webp', 'misc/batten-holder': 'nfne-media-762-e440cfe39c.webp', 'misc/bath-panel': 'nfne-media-483-5ca27939e8.webp',
  'misc/garden': 'nfne-media-93-8804ef5474.webp', 'misc/flooring-wide': 'nfne-media-95-89da079f39.webp', 'misc/cladding': 'nfne-media-89-36b52e8595.webp',
  'misc/electrical': '32471621_e577a365bf-1.webp', 'misc/garden-lawn': 'nfne-garden-maintenance.webp', 'misc/outbuilding-door': 'nfne-outbuilding-door.webp',
  'misc/painted-doors': 'nfne-painted-doors.webp', 'misc/room-finish': 'nfne-room-finish.webp', 'misc/interior-finish': 'nfne-interior-finish.webp',
};
const WIDTHS = [480, 960, 1600, 2400];
const manifest = {};
for (const [key, file] of Object.entries(map)) {
  const src = path.join(SRC, file);
  if (!fs.existsSync(src)) { console.log('MISSING', key, file); continue; }
  const base = sharp(src).rotate();
  const meta = await base.metadata();
  const buf = await base.toBuffer({ resolveWithObject: true });
  const w0 = buf.info.width, h0 = buf.info.height;
  const dir = path.join(OUT, path.dirname(key)); fs.mkdirSync(dir, { recursive: true });
  const widths = WIDTHS.filter((w) => w <= w0); if (!widths.length || widths[widths.length - 1] < Math.min(w0, 2400) - 200) widths.push(Math.min(w0, 2400));
  for (const w of widths) {
    const outFile = path.join(OUT, `${key}-${w}.webp`);
    if (fs.existsSync(outFile)) continue;
    await sharp(buf.data).resize({ width: w }).linear(1.04, -4).modulate({ saturation: 0.94 }).webp({ quality: w >= 1600 ? 74 : 78, effort: 5 }).toFile(outFile);
  }
  // tiny blurred placeholder colour
  const { dominant } = await sharp(buf.data).resize(64).stats();
  manifest[key] = { src: `/img/${key}`, w: w0, h: h0, widths, color: `rgb(${dominant.r},${dominant.g},${dominant.b})`, source: file };
  process.stdout.write('.');
}
fs.writeFileSync(new URL('../src/data/images.json', import.meta.url), JSON.stringify(manifest, null, 1));
console.log('\n', Object.keys(manifest).length, 'images');
