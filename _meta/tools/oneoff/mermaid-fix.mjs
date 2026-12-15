// Brings existing Mermaid blocks to the guide: accTitle/accDescr, caption line, no styling directives. Idempotent.
import { read, write } from '../lib/files.mjs';
import { worktreeFiles } from '../lib/links.mjs';
import { scan } from '../lib/scan.mjs';

let fixed = 0, dropped = 0;
const STYLE = /^\s*(%%\{init|classDef\b|class\s+\S|style\s+\S|linkStyle\b|click\s+\S)/;
for (const p of worktreeFiles().filter((x) => x.endsWith('.md') && !/^_meta\/(imported|restructure|tools|templates)\//.test(x) && !x.startsWith('.claude/'))) {
  const text = read(p);
  const sc = scan(text);
  const blocks = sc.fences.filter((f) => f.lang === 'mermaid' && f.end);
  if (!blocks.length) continue;
  const lines = sc.lines.slice();
  for (const f of blocks.sort((a, b) => b.start - a.start)) {
    let body = lines.slice(f.start, f.end - 1);
    const heading = [...sc.headings].filter((h) => h.line < f.start).pop()?.text ?? 'Diagram';
    const short = heading.replace(/["`]/g, '').slice(0, 70);
    const before = body.length;
    body = body.filter((l) => !STYLE.test(l));
    dropped += before - body.length;
    const hasAcc = body.some((l) => /^\s*accTitle:/.test(l)) && body.some((l) => /^\s*accDescr:/.test(l));
    if (!hasAcc) {
      const ti = body.findIndex((l) => l.trim() && !/^\s*accTitle|accDescr/.test(l));
      const typeLine = ti >= 0 ? body[ti] : '';
      const ind = /^(\s*)/.exec(body[ti + 1] ?? '  ')[1] || '  ';
      body = body.filter((l) => !/^\s*(accTitle|accDescr):/.test(l));
      body.splice(ti + 1, 0, `${ind}accTitle: ${short}`, `${ind}accDescr: Diagram of ${short.toLowerCase()}.`);
    }
    // caption above the fence
    let k = f.start - 2;
    while (k >= 0 && lines[k].trim() === '') k--;
    const hasCap = /^_Figure: .+_$/.test(lines[k] ?? '');
    const out = [...(hasCap ? [] : [`_Figure: ${short}._`, '']), lines[f.start - 1], ...body, lines[f.end - 1]];
    lines.splice(f.start - 1, f.end - f.start + 1, ...out);
    fixed++;
  }
  write(p, lines.join('\n'));
}
console.log(`mermaid blocks processed ${fixed}, styling lines removed ${dropped}`);
