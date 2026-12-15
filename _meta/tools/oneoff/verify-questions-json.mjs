// One-off (Part 5.5): confirm every questions.json item exists in its sibling README (>=90% question-token overlap,
// >=90% of answer tokens present). Appends missing items under "## More questions (from questions.json)", then git rm's the JSON.
import fs from 'node:fs';
import { read, write, exists } from '../lib/files.mjs';
import { gitRm } from '../lib/git.mjs';

const DIRS = ['12-Company/healthsystems', '12-Company/setu-health', '12-Company/teksystems-hsbc'];
const tok = (s) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
const apply = process.argv.includes('--apply');
const report = [];

for (const d of DIRS) {
  const items = JSON.parse(fs.readFileSync(`${d}/questions.json`, 'utf8'));
  const readmePath = `${d}/README.md`;
  let md = read(readmePath);
  const mdTokens = new Set(tok(md));
  const mdLower = md.toLowerCase();
  let found = 0;
  const append = [];
  for (const it of items) {
    const q = tok(it.question);
    const qHit = q.filter((t) => mdTokens.has(t)).length / Math.max(1, q.length);
    // find the best matching region: a heading/bold line containing >=90% of question tokens
    const lines = md.split('\n');
    let best = -1;
    for (let i = 0; i < lines.length; i++) {
      if (!/^(#{2,4}\s|\*\*|\d+\.|\|)/.test(lines[i].trim())) continue;
      const lt = new Set(tok(lines[i]));
      const hit = q.filter((t) => lt.has(t)).length / Math.max(1, q.length);
      if (hit >= 0.9) { best = i; break; }
    }
    let ok = false;
    if (best >= 0) {
      const region = new Set(tok(lines.slice(best, best + 60).join('\n')));
      const a = tok(it.answer);
      ok = a.filter((t) => region.has(t)).length / Math.max(1, a.length) >= 0.9;
    }
    if (ok) found++;
    else append.push(it);
  }
  report.push({ d, total: items.length, found, appended: append.length });
  if (apply) {
    if (append.length) {
      const base = md.replace(/\s+$/, '');
      const blocks = append.map((it, k) => [
        `### Q${k + 1}. ${it.question}${it.difficulty ? ` \`${it.difficulty}\`` : ''}`,
        '',
        `<details>`, `<summary>Answer</summary>`, '', it.answer, '', '</details>',
      ].join('\n'));
      write(readmePath, `${base}\n\n## More questions (from questions.json)\n\n${blocks.join('\n\n')}\n`);
    }
    gitRm(`${d}/questions.json`);
  }
}
console.table(report);
