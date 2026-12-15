// Pins <!-- qid: ... --> under every canonical question that lacks one. Never changes an existing qid.
import { read, write, IGNORED_MD } from '../lib/files.mjs';
import { worktreeFiles } from '../lib/links.mjs';
import { scan } from '../lib/scan.mjs';
import { findQuestions, withIds } from '../lib/qblock.mjs';

let pinned = 0;
for (const p of worktreeFiles().filter((x) => x.endsWith('.md') && !IGNORED_MD.some((r) => r.test(x)) && !/^_meta\//.test(x) && !/^_meta\/tools\//.test(x))) {
  const sc = scan(read(p));
  const qs = withIds(p, findQuestions(sc)).filter((q) => q.pattern === 'V2' && !q.pinned);
  if (!qs.length) continue;
  const lines = sc.lines.slice();
  for (const q of qs.sort((a, b) => b.line - a.line)) {
    lines.splice(q.line, 0, '', `<!-- qid: ${q.id} -->`, ...(lines[q.line]?.trim() === '' ? [] : ['']));
    pinned++;
  }
  write(p, lines.join('\n'));
}
console.log(`pinned ${pinned} qid(s)`);
