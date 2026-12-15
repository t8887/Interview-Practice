// One-off (Part 5.6): convert practice scripts and DSA solutions to Markdown with the original text verbatim in one fenced block.
import fs from 'node:fs';
import { write, exists } from '../lib/files.mjs';
import { gitRm, lastCommitDate } from '../lib/git.mjs';

const TODAY = new Date().toISOString().slice(0, 10);
const readSrc = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n').replace(/\s+$/, '') + '\n';
const fenceFor = (t) => '`'.repeat(Math.max(3, ...[...t.matchAll(/`+/g)].map((m) => m[0].length + 1)));

const fm = (o) => `---\n${Object.entries(o).map(([k, v]) => `${k}: ${Array.isArray(v) ? `[${v.join(', ')}]` : /[:#]/.test(String(v)) ? JSON.stringify(v) : v}`).join('\n')}\n---\n`;

const scratch = [
  { src: '01-JavaScript/Practice/1.js', out: '01-JavaScript/practice/01-scratchpad.md', lang: 'js', title: 'JavaScript scratchpad', desc: 'Raw practice code kept as written: closures, async and array experiments.', tags: ['javascript', 'practice'] },
  { src: '01-JavaScript/Practice/debounce-throttle.js', out: '01-JavaScript/practice/02-debounce-throttle.md', lang: 'js', title: 'Debounce and throttle practice', desc: 'A hand-written debounce and throttle attempt, kept as written.', tags: ['javascript', 'practice', 'debounce'] },
  { src: '02-TypeScript/Practice/Test.ts', out: '02-TypeScript/practice/01-scratchpad.md', lang: 'ts', title: 'TypeScript scratchpad', desc: 'Raw TypeScript practice code kept as written.', tags: ['typescript', 'practice'] },
];
for (const s of scratch) {
  const code = readSrc(s.src);
  const f = fenceFor(code);
  write(s.out, `${fm({ title: s.title, description: s.desc, tags: s.tags, level: 'beginner', status: 'draft', updated: lastCommitDate(s.src) ?? TODAY })}\n# ${s.title}\n\nWhat this is: a scratchpad file converted from \`${s.src.split('/').pop()}\`; the code below is the original text, unchanged.\n\n${f}${s.lang}\n${code}${f}\n`);
  gitRm(s.src);
}

const dsa = [
  { src: '16-DSA-Practice/design/lru-cache.js', out: '16-DSA-Practice/design/01-lru-cache.md', title: 'LC 146 · LRU cache', problem: 'LeetCode 146 · Medium (asked as Hard in interviews)', tags: ['dsa-practice', 'design', 'lru-cache', 'hash-map'], desc: 'Reference LRU cache in two versions (Map-only and doubly linked list), not yet a logged timed attempt.' },
  { src: '16-DSA-Practice/design/lfu-cache.js', out: '16-DSA-Practice/design/02-lfu-cache.md', title: 'LC 460 · LFU cache', problem: 'LeetCode 460 · Hard', tags: ['dsa-practice', 'design', 'lfu-cache', 'hash-map'], desc: 'Reference LFU cache tracking minimum frequency, not yet a logged timed attempt.' },
  { src: '16-DSA-Practice/design/trie.js', out: '16-DSA-Practice/design/03-trie.md', title: 'LC 208 · Implement trie', problem: 'LeetCode 208 · Medium', tags: ['dsa-practice', 'design', 'trie'], desc: 'Reference trie with insert, search, startsWith and delete, not yet a logged timed attempt.' },
];
for (const s of dsa) {
  const code = readSrc(s.src);
  const f = fenceFor(code);
  write(s.out, `${fm({ title: s.title, description: s.desc, tags: s.tags, level: 'advanced', status: 'draft', updated: lastCommitDate(s.src) ?? TODAY })}\n# ${s.title}\n\n| Field | Value |\n| --- | --- |\n| Problem | ${s.problem} |\n| Date | — |\n| Attempt | not yet logged (reference implementation) |\n| Result | — |\n| Redo | — |\n\n## Solution\n\nThe original file follows unchanged, header comments included (they hold the status, edge cases and redo notes).\n\n${f}js\n${code}${f}\n`);
  gitRm(s.src);
}
console.log('converted', scratch.length + dsa.length);
