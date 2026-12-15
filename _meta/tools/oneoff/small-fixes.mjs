// One-off fixes for the last few lint/check findings. Each edit is anchored on exact text.
import fs from 'node:fs';
import { read, write, exists } from '../lib/files.mjs';
import { worktreeFiles } from '../lib/links.mjs';

function lineEdit(file, find, replace, nth = 0) {
  const lines = read(file).split('\n');
  const idxs = lines.map((l, i) => (find(l) ? i : -1)).filter((i) => i >= 0);
  const i = idxs[nth];
  if (i === undefined) { console.log('NOT FOUND', file); return; }
  lines[i] = replace(lines[i]);
  write(file, lines.join('\n'));
  console.log('ok', file, i + 1);
}

// duplicate headings in the last-20-minute list
const P41 = '12-Company/particle41/technical-interview-prep.md';
{
  const lines = read(P41).split('\n');
  const start = lines.findIndex((l) => /^## 23\. Last 20-Minute Revision/.test(l));
  if (start >= 0) for (let i = start; i < lines.length; i++) if (/^## (JavaScript|React|AWS|Node)$/.test(lines[i])) lines[i] += ' quick list';
  write(P41, lines.join('\n'));
}
// HQ-style section headings: drop the question mark (same words, same slug)
lineEdit('05-Redux/01-redux-toolkit-fundamentals.md', (l) => /^#{3,4} What is middleware\?$/.test(l), (l) => l.replace(/\?$/, ''));
lineEdit('06-SQL-MySQL-MongoDB/playground/README.md', (l) => /^#{3,4} 2\.1 Is it already loaded\?$/.test(l), (l) => l.replace(/\?$/, ''));
lineEdit('12-Company/capgemini-l2/01-l2-interview-breakdown-to-self-introduction.md', (l) => /^#{3,4} What is Capgemini L2\?$/.test(l), (l) => l.replace(/\?$/, ''));
lineEdit('12-Company/coforge-tech-lead/README.md', (l) => /^#{3,4} Why a services company \(after product-ish roles\)\?$/.test(l), (l) => l.replace(/\?$/, ''));
// inline <code> in a summary
lineEdit('12-Company/prutech-john-deere/19-java-c-bridge-to-coding-round.md', (l) => l.includes('<code>java.lang.Object</code>'), (l) => l.replace('<code>java.lang.Object</code>', 'java.lang.Object'));
// table rows without a trailing pipe
{
  const f = '14-Design-Patterns/01-fundamentals/01-solid-principles.md';
  const lines = read(f).split('\n');
  const hdr = lines.findIndex((l) => l.startsWith('| Letter | Name'));
  for (let i = hdr; i < lines.length && lines[i].startsWith('|'); i++) if (!/\|\s*$/.test(lines[i])) lines[i] += ' |';
  write(f, lines.join('\n'));
}
// pipe inside code inside a table cell
lineEdit('12-Company/recro-cheq/01-role-snapshot-strategy-to-node-js-deep-dive-30-q.md', (l) => l.includes('{status, value|reason}'), (l) => l.replace('{status, value|reason}', '{status, value\\|reason}'));
// TL;DR alert needs a blank quote line before its list (markdownlint MD032)
let tl = 0;
for (const p of worktreeFiles().filter((x) => x.endsWith('.md') && !/^_meta\/(imported|restructure|tools|templates)\//.test(x))) {
  const t = read(p);
  const n = t.replace(/(> \*\*TL;DR\*\*)\n(> [-*] )/g, '$1\n>\n$2');
  if (n !== t) { write(p, n); tl++; }
}
console.log('TL;DR spacing fixed in', tl, 'files');
