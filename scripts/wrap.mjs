// Wraps a very tall strip into side-by-side columns so it can be reviewed at a readable scale.
import sharp from 'sharp';
const [inp, out, colH = '2400'] = process.argv.slice(2);
const m = await sharp(inp).metadata(); const CH = +colH; const n = Math.ceil(m.height / CH);
const parts = [];
for (let i = 0; i < n; i++) { const h = Math.min(CH, m.height - i * CH); parts.push({ input: await sharp(inp).extract({ left: 0, top: i * CH, width: m.width, height: h }).toBuffer(), left: i * (m.width + 8), top: 0 }); }
await sharp({ create: { width: n * (m.width + 8), height: Math.min(CH, m.height), channels: 3, background: '#d33' } }).composite(parts).jpeg({ quality: 74 }).toFile(out);
console.log(out, n, 'cols');
