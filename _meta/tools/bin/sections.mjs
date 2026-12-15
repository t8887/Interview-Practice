import { scan } from '../lib/scan.mjs';
import { read } from '../lib/files.mjs';
const sc = scan(read(process.argv[2]));
const hs = sc.headings;
const h1 = hs.filter((h) => h.level === 1).length;
console.log(`H1 count: ${h1}, lines: ${sc.lines.length}`);
hs.forEach((h, i) => {
  if (h.level !== 2) return;
  const next = hs.slice(i + 1).find((x) => x.level <= 2);
  const end = (next ? next.line : sc.lines.length + 1) - 1;
  const words = sc.lines.slice(h.line, end).join(' ').split(/\s+/).filter(Boolean).length;
  console.log(`${String(h.line).padStart(6)} ${String(words).padStart(6)}w  ${h.text.slice(0, 80)}`);
});
