import { scan } from '../lib/scan.mjs';
import { read } from '../lib/files.mjs';
const file = process.argv[2];
if (!file) { console.error('usage: outline <file>'); process.exit(2); }
const sc = scan(read(file));
const hs = sc.headings;
hs.forEach((h, i) => {
  const end = (hs[i + 1]?.line ?? sc.lines.length + 1) - 1;
  const words = sc.lines.slice(h.line, end).join(' ').split(/\s+/).filter(Boolean).length;
  console.log(`${String(h.line).padStart(6)} ${'#'.repeat(h.level)} ${h.text.slice(0, 90)}  (${words}w, to ${end})`);
});
