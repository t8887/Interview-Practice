// Applies moves.json (git mv) and rewrites links/paths repo-wide. Idempotent.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, trackedFiles, gitMv } from '../lib/git.mjs';
import { read, write, exists } from '../lib/files.mjs';
import { scan } from '../lib/scan.mjs';

const posix = path.posix;
const REF = 'pre-restructure-v2';
const oldTree = new Set(execFileSync('git', ['-c', 'core.quotepath=off', 'ls-tree', '-r', '--name-only', REF], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64e6 }).split('\n').filter(Boolean));
const oldDirs = new Set();
for (const p of oldTree) { let d = posix.dirname(p); while (d && d !== '.') { oldDirs.add(d); d = posix.dirname(d); } }

const moves = JSON.parse(fs.readFileSync(`${ROOT}/_meta/restructure/moves.json`, 'utf8'));
const fileMap = new Map(); // old -> new (1:1 moves only; splits/merges handled by their own link-fix passes)
for (const m of moves) if (m.kind === 'move' && m.from.length === 1 && m.to.length === 1) fileMap.set(m.from[0], m.to[0]);
const dirMap = new Map();
for (const [o, n] of fileMap) if (posix.basename(o) === 'README.md' && posix.basename(n) === 'README.md') dirMap.set(posix.dirname(o), posix.dirname(n));
const reverse = new Map([...fileMap].map(([o, n]) => [n, o]));

// 1. apply moves
let applied = 0;
for (const [o, n] of fileMap) {
  if (!exists(o) || exists(n)) continue;
  const od = posix.dirname(n), lower = od.toLowerCase();
  const caseOnly = posix.dirname(o).toLowerCase() === lower && posix.dirname(o) !== od;
  if (caseOnly) { const tmp = `${posix.dirname(n)}__tmp/${posix.basename(n)}`; gitMv(o, tmp); gitMv(tmp, n); }
  else gitMv(o, n);
  applied++;
}
console.log(`moves applied: ${applied}`);

// 2. rewrite links
const LINK = /(\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g;
const REFDEF = /^(\s*\[[^\]]+\]:\s*)(\S+)/;
const SKIP = /^(https?:|mailto:|#|\/\/|tel:|data:)/i;

function mapTarget(oldFile, newFile, target) {
  if (SKIP.test(target)) return null;
  let [p, frag] = target.split('#');
  if (!p) return null;
  let dec = p; try { dec = decodeURI(p); } catch {}
  const trailing = dec.endsWith('/');
  const resolvedOld = dec.startsWith('/') ? posix.normalize(dec.slice(1)) : posix.normalize(posix.join(posix.dirname(oldFile), dec));
  const key = resolvedOld.replace(/\/$/, '');
  let newTarget;
  if (oldTree.has(key) && fileMap.has(key)) newTarget = fileMap.get(key);
  else if (oldDirs.has(key) && dirMap.has(key)) newTarget = dirMap.get(key);
  else if (oldTree.has(key) || oldDirs.has(key)) newTarget = key;
  else return null; // not an original link
  const fileMoved = oldFile !== newFile;
  if (!fileMoved && newTarget === key) return null;
  let rel = posix.relative(posix.dirname(newFile), newTarget) || '.';
  if (dec.startsWith('/')) rel = '/' + newTarget;
  else if (dec.startsWith('./') && !rel.startsWith('.')) rel = './' + rel;
  if (trailing && !rel.endsWith('/')) rel += '/';
  if (rel === dec) return null;
  const enc = rel.replace(/ /g, '%20');
  return frag !== undefined ? `${enc}#${frag}` : enc;
}

const textFiles = trackedFiles().filter((p) => exists(p) && /\.(md|mdx)$/.test(p) && !/^_meta\/(imported|restructure|tools)\//.test(p));
const plainScope = (p) => /^\.claude\/commands\//.test(p) || ['CLAUDE.md', 'README.md', 'TRACKING.md'].includes(p) || /^_meta\/[^/]+\.md$/.test(p);
const oldPaths = [...fileMap.keys()].sort((a, b) => b.length - a.length);
let changedFiles = 0, linkEdits = 0, plainEdits = 0;
for (const f of textFiles) {
  const oldFile = reverse.get(f) ?? f;
  const text = read(f);
  const sc = scan(text);
  const lines = text.split('\n');
  let changed = false;
  for (let i = 0; i < lines.length; i++) {
    if (sc.info[i].fence || sc.info[i].fm) continue;
    let L = lines[i];
    L = L.replace(LINK, (m, a, t, c) => { const r = mapTarget(oldFile, f, t); if (r == null) return m; linkEdits++; return a + r + c; });
    const rd = REFDEF.exec(L);
    if (rd) { const r = mapTarget(oldFile, f, rd[2]); if (r != null) { L = L.replace(REFDEF, `$1${r}`); linkEdits++; } }
    if (plainScope(f) && !sc.info[i].fence) {
      for (const op of oldPaths) {
        if (!L.includes(op)) continue;
        const esc = op.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`(^|[^\\w./-])${esc}(?![\\w-])`, 'g');
        L = L.replace(re, (m, pre) => { plainEdits++; return pre + fileMap.get(op); });
      }
    }
    if (L !== lines[i]) { lines[i] = L; changed = true; }
  }
  if (changed) { write(f, lines.join('\n')); changedFiles++; }
}
console.log(`files rewritten: ${changedFiles}, link edits: ${linkEdits}, plain-path edits: ${plainEdits}`);
