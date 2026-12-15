// Runs the content-standard codemods over every in-scope Markdown file, then repairs anchors repo-wide.
// usage: node bin/normalize.mjs [--check] [--only=<path-prefix>] [--skip-questions]
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, lastCommitDate } from '../lib/git.mjs';
import { read, write, mdFiles, IGNORED_MD } from '../lib/files.mjs';
import { worktreeFiles } from '../lib/links.mjs';
import { scan } from '../lib/scan.mjs';
import * as cm from '../lib/codemods.mjs';

const posix = path.posix;
const CHECK = process.argv.includes('--check');
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) ?? '').slice(7);
const SKIPQ = process.argv.includes('--skip-questions');

const all = worktreeFiles().filter((p) => p.endsWith('.md'));
const inScope = (p) => !IGNORED_MD.some((r) => r.test(p)) && p !== 'README.md' && !/^06-SQL-MySQL-MongoDB\/playground\/(solutions|expected)\//.test(p) && !/^_meta\/tools\//.test(p);
const files = all.filter(inScope).filter((p) => !ONLY || p.startsWith(ONLY));

const stemIndex = new Map();
for (const p of all) { const s = posix.basename(p, '.md').toLowerCase(); if (!stemIndex.has(s)) stemIndex.set(s, p); }
const moves = fs.existsSync(`${ROOT}/_meta/restructure/moves.json`) ? JSON.parse(fs.readFileSync(`${ROOT}/_meta/restructure/moves.json`, 'utf8')) : [];
const origin = new Map();
for (const m of moves) for (const t of m.to ?? []) if (!origin.has(t) && m.from?.length) origin.set(t, m.from[0]);

const STOP = new Set(['readme', 'mnc', 'frequently', 'asked', 'prep', 'interview', 'guide', 'part', 'the', 'and', 'of', 'to', 'in', 'for', 'a']);
const anchorMaps = {};
let changed = 0;
const hqLeft = [];
const tokKey = (s) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).join(' ');

for (const p of files) {
  const orig = read(p);
  const top = p.split('/')[0];
  const isMetaFile = /^_meta\//.test(p) || /^(TRACKING)\.md$/.test(p);
  const stem = posix.basename(p, '.md');
  const folderTag = /^\d\d-/.test(top) ? top.replace(/^\d+-/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'meta';
  const nameWords = (stem === 'README' ? posix.basename(posix.dirname(p)) : stem).toLowerCase().replace(/^\d+-/, '').split(/[^a-z0-9]+/).filter((w) => w && !/^\d+$/.test(w) && !STOP.has(w));
  const num = +(top.match(/^(\d+)-/)?.[1] ?? 0);
  const isReadme = stem === 'README';
  const needsLevel = !isMetaFile && !isReadme && ![12, 16, 21, 22].includes(num) && !/\/(practice|playground)\//.test(p) && !/^06-SQL-MySQL-MongoDB\/playground/.test(p);
  const ctx = {
    path: p, stem, folderTag, nameWords, kindTag: 'notes', needsLevel, defaultLevel: 'intermediate',
    needsStatus: !isMetaFile, defaultStatus: num === 12 ? 'active' : 'draft',
    updated: lastCommitDate(origin.get(p) ?? p, 'pre-restructure-v2') ?? null,
    stemIndex, rel: (target) => { let r = posix.relative(posix.dirname(p), target); return r.startsWith('.') ? r : './' + r; },
    log: (m) => fs.appendFileSync(`${ROOT}/_meta/restructure/tmp-normalize.log`, `${p}: ${m}\n`),
  };
  const before = scan(orig);
  let t = orig;
  t = cm.whitespace(t);
  t = cm.headings(t, ctx);
  t = cm.fences(t);
  t = cm.details(t);
  let series = {};
  if (!isMetaFile && !SKIPQ) {
    const q = cm.questions(t, ctx);
    t = q.text; series = q.series;
    const left = scan(t).lines.filter((l, i) => false);
  }
  t = cm.inlineHtml(t);
  t = cm.links(t, ctx);
  t = cm.frontmatter(t, ctx, series);
  t = cm.whitespace(t);
  // anchor map for this file (token key + occurrence)
  const after = scan(t);
  const bucket = new Map();
  after.headings.forEach((h) => { const k = tokKey(h.text); (bucket.get(k) ?? bucket.set(k, []).get(k)).push(h.slug); });
  const seen = new Map();
  const map = {};
  before.headings.forEach((h) => {
    const k = tokKey(cm.cleanHeadingText(h.raw));
    const n = seen.get(k) ?? 0; seen.set(k, n + 1);
    const cand = bucket.get(k)?.[n];
    if (cand && cand !== h.slug) map[h.slug] = cand;
  });
  if (Object.keys(map).length) anchorMaps[p] = map;
  if (t !== orig) { changed++; if (!CHECK) write(p, t); }
}

// repo-wide anchor rewrite
let relinked = 0;
if (!CHECK) {
  const LINK = /(\]\()([^)\s#]*)#([^)\s]+)((?:\s+"[^"]*")?\))/g;
  for (const f of worktreeFiles().filter((x) => x.endsWith('.md') && !/^(_meta\/(imported|restructure|tools)|\.claude)\//.test(x))) {
    const sc = scan(read(f));
    const lines = sc.lines.slice();
    let ch = false;
    lines.forEach((l, i) => {
      if (sc.info[i].fence || sc.info[i].fm) return;
      const out = l.replace(LINK, (m, a, p, frag, c) => {
        const target = p ? posix.normalize(posix.join(posix.dirname(f), decodeURI(p))) : f;
        const map = anchorMaps[target];
        if (!map || !(frag in map)) return m;
        relinked++;
        return `${a}${p}#${map[frag]}${c}`;
      });
      if (out !== l) { lines[i] = out; ch = true; }
    });
    if (ch) write(f, lines.join('\n'));
  }
}
fs.writeFileSync(`${ROOT}/_meta/restructure/anchors.json`, JSON.stringify(anchorMaps));
console.log(`${CHECK ? 'would change' : 'changed'} ${changed}/${files.length} files; anchor links rewritten: ${relinked}`);
