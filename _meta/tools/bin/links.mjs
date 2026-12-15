import { mdFiles, IGNORED_MD } from '../lib/files.mjs';
import { linkProblems, worktreeFiles } from '../lib/links.mjs';
const files = worktreeFiles().filter((p) => p.endsWith('.md') && !IGNORED_MD.some((r) => r.test(p)));
const probs = linkProblems(files);
const by = {};
for (const p of probs) by[p.code] = (by[p.code] ?? 0) + 1;
if (process.argv.includes('-v') || probs.length < 60) for (const p of probs) console.log(`${p.file}:${p.line} ${p.code} ${p.detail}`);
console.log(JSON.stringify(by));
