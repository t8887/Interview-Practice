// Last resort for links whose target section does not exist: keep the text, drop the link, log it (no values).
// usage: node bin/unlink.mjs
import fs from 'node:fs';
import { ROOT } from '../lib/git.mjs';
import { read, write, IGNORED_MD } from '../lib/files.mjs';
import { linkProblems, worktreeFiles } from '../lib/links.mjs';

const files = worktreeFiles().filter((p) => p.endsWith('.md') && !IGNORED_MD.some((r) => r.test(p)));
const probs = linkProblems(files).filter((p) => p.code === 'broken-anchor' || p.code === 'broken-link');
const byFile = new Map();
for (const p of probs) (byFile.get(p.file) ?? byFile.set(p.file, []).get(p.file)).push(p);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let n = 0;
const logLines = [];
for (const [f, list] of byFile) {
  const lines = read(f).split('\n');
  for (const p of list) {
    const re = new RegExp(`\\[([^\\]]*)\\]\\(${esc(p.detail)}(?:\\s+"[^"]*")?\\)`, 'g');
    const before = lines[p.line - 1];
    lines[p.line - 1] = before.replace(re, '$1');
    if (lines[p.line - 1] !== before) { n++; logLines.push(`| \`${f}\` | ${p.line} | ${p.code} |`); }
  }
  write(f, lines.join('\n'));
}
if (n) fs.appendFileSync(`${ROOT}/_meta/restructure/LEDGER.md`, `\n### Links removed (target section or file does not exist)\n\n| File | Line | Kind |\n| --- | --- | --- |\n${logLines.join('\n')}\n`);
console.log(`unlinked ${n}`);
