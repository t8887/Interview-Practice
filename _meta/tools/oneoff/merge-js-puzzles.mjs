// One-off (Part 5.5): merge 01-JavaScript/05-tricky-output-puzzles.md + 06-answers.md
// into 05-output-puzzles.md (P1-P48) and 06-coding-problems.md (C49-C102). Answers go in <details>.
import { scan } from '../lib/scan.mjs';
import { read, write, exists } from '../lib/files.mjs';
import { gitRm } from '../lib/git.mjs';

const SRC = '01-JavaScript/05-tricky-output-puzzles.md';
const ANS = '01-JavaScript/06-answers.md';
const OUT1 = '01-JavaScript/05-output-puzzles.md';
const OUT2 = '01-JavaScript/06-coding-problems.md';
const ITEM = /^(Puzzle|Problem)\s+(\d+)\s*[—–-]\s*(.+)$/;

function items(text) {
  const sc = scan(text);
  const hs = sc.headings;
  const out = [];
  hs.forEach((h, i) => {
    const m = ITEM.exec(h.text);
    if (!m || h.level !== 3) return;
    const next = hs.slice(i + 1).find((x) => x.level <= 3);
    let end = (next ? next.line : sc.lines.length + 1) - 1;
    // trim trailing blank / hr lines
    while (end > h.line && /^(\s*|-{3,})$/.test(sc.lines[end - 1])) end--;
    out.push({ kind: m[1], n: +m[2], title: m[3].trim(), start: h.line, end });
  });
  return { sc, items: out };
}

function unquote(lines) {
  const nonBlank = lines.filter((l) => l.trim() !== '');
  if (nonBlank.length && nonBlank.every((l) => /^\s*>/.test(l))) return lines.map((l) => l.replace(/^\s*>\s?/, ''));
  return lines;
}

const a = items(read(ANS));
const answers = new Map();
for (const it of a.items) {
  const body = a.sc.lines.slice(it.start, it.end); // after heading line
  answers.set(`${it.kind}${it.n}`, unquote(body));
}

const s = items(read(SRC));
const lines = s.sc.lines.slice();
const part2Idx = s.sc.headings.find((h) => h.level === 1 && /^PART 2/.test(h.text)).line - 1;
const replaced = new Array(lines.length).fill(null); // replacement text per original line index
const missing = [];
let placed = 0;
for (const it of [...s.items].reverse()) {
  const isPuzzle = it.kind === 'Puzzle';
  const letter = isPuzzle ? 'P' : 'C';
  const ans = answers.get(`${it.kind}${it.n}`);
  const bodyLines = lines.slice(it.start, it.end).map((l) => l.replace(/^>\s*📌\s*Asked at:\s*(.*)$/, '**Where asked:** $1'));
  const block = [`### ${letter}${it.n}. ${it.title}`, ...bodyLines];
  if (ans) {
    const trimmed = ans.slice();
    while (trimmed.length && trimmed[0].trim() === '') trimmed.shift();
    while (trimmed.length && /^(\s*|-{3,})$/.test(trimmed[trimmed.length - 1])) trimmed.pop();
    const cleaned = trimmed.map((l) => l.replace(/^#{1,6}\s+(.*)$/, '**$1**'));
    block.push('', '<details>', `<summary>${isPuzzle ? 'Output and why' : 'Solution'}</summary>`, '', ...cleaned, '', '</details>');
    placed++;
  } else missing.push(`${it.kind} ${it.n}`);
  lines.splice(it.start - 1, it.end - it.start + 1, ...block);
}

const text = lines.join('\n');
const p2 = lines.findIndex((l) => /^# PART 2:/.test(l));
const part1 = lines.slice(0, p2).join('\n').replace(/\n(---\n)+\s*$/, '\n').replace(/^> 📂 \*\*Answers:\*\*.*$/m, '> 📂 **Answers:** inside each puzzle, under “Output and why”.');
const part2 = lines.slice(p2).join('\n').replace(/^> 📂 \*\*Solutions:\*\*.*$/m, '> 📂 **Solutions:** inside each problem, under “Solution”.');
write(OUT1, part1.replace(/\s+$/, '') + '\n');
write(OUT2, part2.replace(/\s+$/, '') + '\n');
console.log(`placed ${placed} answers; missing: ${missing.join(', ') || 'none'}; answers unused: ${[...answers.keys()].filter((k) => !s.items.some((i) => `${i.kind}${i.n}` === k)).join(', ') || 'none'}`);
