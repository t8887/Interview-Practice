import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT } from './git.mjs';
import { scan } from './scan.mjs';
import { read, exists } from './files.mjs';

const posix = path.posix;
export function worktreeFiles() {
  const out = execFileSync('git', ['-c', 'core.quotepath=off', 'ls-files', '-co', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64e6 });
  return out.split('\n').filter(Boolean).filter((p) => exists(p));
}

const stripInlineCode = (l) => l.replace(/`[^`]*`/g, (m) => ' '.repeat(m.length));
const LINK = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

/** All relative link occurrences in a file: { line, target, isImage, text } */
export function extractLinks(sc) {
  const out = [];
  sc.lines.forEach((raw, i) => {
    const inf = sc.info[i];
    if (inf.fm || inf.fence || inf.comment) return;
    const l = stripInlineCode(raw);
    for (const m of l.matchAll(LINK)) out.push({ line: i + 1, target: m[1], isImage: m[0].startsWith('!') });
    const d = /^\s*\[[^\]]+\]:\s*(\S+)/.exec(l);
    if (d) out.push({ line: i + 1, target: d[1], isImage: false });
  });
  return out;
}

export function linkProblems(files) {
  const all = new Set(worktreeFiles());
  const dirs = new Set();
  for (const p of all) { let d = posix.dirname(p); while (d && d !== '.') { dirs.add(d); d = posix.dirname(d); } }
  const slugCache = new Map();
  const slugsOf = (p) => {
    if (!slugCache.has(p)) {
      const sc = scan(read(p));
      const set = new Set(sc.headings.map((h) => h.slug));
      for (const l of sc.lines) for (const m of l.matchAll(/<a\s+(?:id|name)="([^"]+)"/g)) set.add(m[1]);
      slugCache.set(p, set);
    }
    return slugCache.get(p);
  };
  const problems = [];
  for (const f of files) {
    const sc = scan(read(f));
    for (const l of extractLinks(sc)) {
      if (/^(https?:|mailto:|tel:|\/\/|data:)/i.test(l.target)) continue;
      let [p, frag] = l.target.split('#');
      let dec = p; try { dec = decodeURI(p); } catch {}
      const resolved = !p ? f : dec.startsWith('/') ? posix.normalize(dec.slice(1)) : posix.normalize(posix.join(posix.dirname(f), dec));
      const key = resolved.replace(/\/$/, '');
      if (p && !all.has(key)) {
        if (dirs.has(key)) problems.push({ file: f, line: l.line, code: 'folder-link', detail: l.target });
        else problems.push({ file: f, line: l.line, code: l.isImage ? 'missing-image' : 'broken-link', detail: l.target });
        continue;
      }
      if (frag && key.endsWith('.md')) {
        let fr = frag; try { fr = decodeURIComponent(frag); } catch {}
        if (!slugsOf(key).has(fr)) problems.push({ file: f, line: l.line, code: 'broken-anchor', detail: l.target });
      }
    }
  }
  return problems;
}
