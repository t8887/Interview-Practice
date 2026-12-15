// Builds _meta/restructure/baseline.json from the pre-restructure-v2 tag (reproducible; the file is git-ignored).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { ROOT } from '../lib/git.mjs';
import { wordCounts, codeBlocks, questionCounts, linkTargets } from '../lib/fp.mjs';
import { scan } from '../lib/scan.mjs';

const REF = process.env.BASELINE_REF || 'pre-restructure-v2';
const g = (...a) => execFileSync('git', ['-c', 'core.quotepath=off', ...a], { cwd: ROOT, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
const files = g('ls-tree', '-r', '--name-only', REF).split('\n').filter(Boolean);
const CONVERT = /^(01-JavaScript\/Practice\/.*\.js|02-TypeScript\/Practice\/.*\.ts|16-DSA-Practice\/design\/.*\.js)$/;
const out = { ref: REF, files: {}, code: {} };
for (const p of files) {
  if (p.endsWith('.md') && !p.startsWith('.claude/') && p !== 'CLAUDE.md') {
    // source typo: a closing fence followed by a stray quote never closed the block
    const text = g('show', `${REF}:${p}`).replace(/\r\n/g, '\n').replace(/^(\s*```)"[ \t]*$/gm, '$1');
    const sc = scan(text);
    out.files[p] = {
      words: wordCounts(sc),
      code: codeBlocks(sc).map((b) => ({ lang: b.lang, text: b.text })),
      questions: questionCounts(sc),
      links: linkTargets(sc),
    };
  } else if (CONVERT.test(p)) {
    out.code[p] = g('show', `${REF}:${p}`).replace(/\r\n/g, '\n');
  }
}
fs.mkdirSync(`${ROOT}/_meta/restructure`, { recursive: true });
fs.writeFileSync(`${ROOT}/_meta/restructure/baseline.json`, JSON.stringify(out));
const n = Object.keys(out.files).length;
const w = Object.values(out.files).reduce((a, f) => a + Object.values(f.words).reduce((x, y) => x + y, 0), 0);
console.log(`baseline from ${REF}: ${n} md files, ${w} words, ${Object.keys(out.code).length} code files to convert`);
