// Splits one big Markdown file into a folder: README.md (index) + parts (Part 5.4). Rewrites links repo-wide.
// usage: node bin/split.mjs <key|all>
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, gitRm, lastCommitDate } from '../lib/git.mjs';
import { read, write, exists } from '../lib/files.mjs';
import { scan } from '../lib/scan.mjs';
import { serialize } from '../lib/frontmatter.mjs';
import { worktreeFiles, extractLinks } from '../lib/links.mjs';

const posix = path.posix;
const CFG = {
  managerial: { src: '10-Interview-Prep/02-managerial-technical-round-prep.md', dir: '10-Interview-Prep/02-managerial-technical-round' },
  capgemini: { src: '12-Company/capgemini-L2-interview-prep.md', dir: '12-Company/capgemini-l2' },
  recro: { src: '12-Company/recro-cheq-nodejs-prep.md', dir: '12-Company/recro-cheq' },
  particle41: { src: '12-Company/particle41/particle41-interview-prep.md', dir: '12-Company/particle41' },
  prutech: { src: '12-Company/prutech-john-deere/prutech-john-deere-nodejs-aws-prep.md', dir: '12-Company/prutech-john-deere' },
};
const MIN = 2000, MAX = 6000, BIG = 8000;
const INDEX_RE = /table of contents|read this (before|first)|quick start|how to use this file/i;
const EMOJI = /[\p{Extended_Pictographic}‍️]/gu;

const clean = (t) => t.replace(EMOJI, '').replace(/\s+/g, ' ').replace(/^[\s§\d.—–:-]+(?=[A-Za-z])/, '').trim();
const slugify = (t, n = 44) => clean(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, n).replace(/-+$/, '') || 'part';
const words = (lines) => lines.join(' ').split(/\s+/).filter(Boolean).length;
const sentence = (t) => { const c = clean(t); return c ? c[0].toUpperCase() + c.slice(1) : c; };

function plan(sc) {
  const hs = sc.headings;
  const h2 = hs.filter((h) => h.level === 2 && !h.inDetails);
  const total = sc.lines.length;
  const secs = h2.map((h, i) => ({ h, start: h.line, end: (h2[i + 1]?.line ?? total + 1) - 1 }));
  secs.forEach((s) => { s.words = words(sc.lines.slice(s.start, s.end)); });
  const preEnd = secs[0].start - 1;
  const indexSecs = [];
  let k = 0;
  while (k < secs.length && INDEX_RE.test(secs[k].h.text)) indexSecs.push(secs[k++]);
  const rest = secs.slice(k);
  // units: whole H2, or H3-based pieces for oversized H2
  const units = [];
  for (const s of rest) {
    if (s.words <= BIG) { units.push({ kind: 'h2', start: s.start, end: s.end, words: s.words, h2: s.h, label: s.h }); continue; }
    const h3 = hs.filter((h) => h.level === 3 && h.line > s.start && h.line <= s.end && !h.inDetails);
    const subs = h3.map((h, i) => ({ start: h.line, end: (h3[i + 1]?.line ?? s.end + 1) - 1, h }));
    subs.forEach((x) => { x.words = words(sc.lines.slice(x.start, x.end)); });
    const intro = { start: s.start, end: (subs[0]?.start ?? s.end + 1) - 1 };
    let cur = null, pieceNo = 0;
    const flush = () => { if (cur) { units.push(cur); cur = null; } };
    for (const x of subs) {
      if (!cur) { pieceNo++; cur = { kind: 'piece', pieceNo, h2: s.h, ranges: pieceNo === 1 ? [intro] : [], words: pieceNo === 1 ? words(sc.lines.slice(intro.start, intro.end)) : 0, label: x.h }; }
      else if (cur.words + x.words > MAX) { flush(); pieceNo++; cur = { kind: 'piece', pieceNo, h2: s.h, ranges: [], words: 0, label: x.h }; }
      cur.ranges.push({ start: x.start, end: x.end });
      cur.words += x.words;
    }
    flush();
    units.forEach((u) => { if (u.kind === 'piece') u.ranges = u.ranges.map((r) => r); });
  }
  // group units into parts
  const groups = [];
  let cur = null;
  for (const u of units) {
    if (u.kind === 'piece') { if (cur) { groups.push(cur); cur = null; } groups.push({ units: [u], words: u.words }); continue; }
    if (!cur) cur = { units: [u], words: u.words };
    else if ((cur.words + u.words > MAX && cur.words >= MIN) || cur.words + u.words > BIG) { groups.push(cur); cur = { units: [u], words: u.words }; }
    else { cur.units.push(u); cur.words += u.words; }
  }
  if (cur) groups.push(cur);
  // merge a tiny trailing group into the previous one
  if (groups.length > 1 && groups[groups.length - 1].words < 800 && groups[groups.length - 1].units[0].kind === 'h2' && groups[groups.length - 2].units.every((u) => u.kind === 'h2')) {
    const l = groups.pop(); groups[groups.length - 1].units.push(...l.units); groups[groups.length - 1].words += l.words;
  }
  return { preEnd, indexSecs, groups };
}

function shiftHeadings(sc, lines, from, to, shift) {
  const out = [];
  for (let n = from; n <= to; n++) {
    let L = lines[n - 1];
    const h = sc.byLine.get(n);
    if (h && shift) L = L.replace(/^( {0,3})(#{1,6})/, (m, sp, hs) => sp + '#'.repeat(Math.max(1, hs.length + shift)));
    out.push(L);
  }
  return out;
}

function splitOne(key) {
  const { src, dir } = CFG[key];
  const text = read(src);
  const sc = scan(text);
  sc.byLine = new Map(sc.headings.map((h) => [h.line, h]));
  const h1s = sc.headings.filter((h) => h.level === 1);
  if (h1s.length !== 1) throw new Error(`${src}: expected one H1, found ${h1s.length}`);
  const { preEnd, indexSecs, groups } = plan(sc);
  const parentFm = sc.fm.data ?? {};
  const folderTag = dir.split('/')[0].replace(/^\d+-/, '').toLowerCase();
  const updated = parentFm.updated ?? lastCommitDate(src, 'pre-restructure-v2') ?? new Date().toISOString().slice(0, 10);
  const files = []; // { path, text, origHeadingLines: [], extraFirst: bool, extraLast: bool }
  const N = groups.length;
  const used = new Set();
  const parentTitle = sentence(h1s[0].text);

  groups.forEach((g, gi) => {
    const first = g.units[0], last = g.units[g.units.length - 1];
    const single = g.units.length === 1;
    const lines = [];
    const orig = [];
    const addRange = (from, to, shift) => {
      lines.push(...shiftHeadings(sc, sc.lines, from, to, shift));
      sc.headings.filter((h) => h.line >= from && h.line <= to).forEach((h) => orig.push(h));
    };
    let title, extraFirst = false;
    if (single && first.kind === 'h2') {
      title = sentence(first.h2.text);
      addRange(first.start, first.end, -1);
    } else if (single) {
      const part = first.pieceNo;
      if (part === 1) {
        title = sentence(first.h2.text);
        first.ranges.forEach((r, i) => { addRange(r.start, r.end, -1); });
        // first piece: H2 -> H1, H3 -> H2 (shift -1 applies to the whole range)
      } else {
        title = `${sentence(first.h2.text)} (continued ${part})`;
        lines.push(`# ${title}`, '');
        extraFirst = true;
        first.ranges.forEach((r) => addRange(r.start, r.end, -1));
      }
    } else {
      title = `${sentence(first.h2.text)} to ${sentence(last.h2.text)}`;
      lines.push(`# ${title}`, '');
      extraFirst = true;
      g.units.forEach((u) => addRange(u.start, u.end, 0));
    }
    let name = `${String(gi + 1).padStart(2, '0')}-${(single ? slugify(first.h2.text, 44) : `${slugify(first.h2.text, 22)}-to-${slugify(last.h2.text, 22)}`)}`;
    if (!single || (first.kind === 'piece' && first.pieceNo > 1)) name += single ? `-part-${first.pieceNo}` : '';
    if (single && first.kind === 'piece' && first.pieceNo === 1) name += '-part-1';
    while (used.has(name)) name += 'x';
    used.add(name);
    const covers = g.units.map((u) => sentence(u.h2.text) + (u.kind === 'piece' ? ` (${u.label ? sentence(u.label.text) : ''}…)` : '')).join('; ');
    const desc = `Part ${gi + 1} of ${N} of ${parentTitle}: ${covers}`.replace(/\s+/g, ' ').slice(0, 157).replace(/[\s;(:]+$/, '') + (`Part ${gi + 1} of ${N} of ${parentTitle}: ${covers}`.length > 157 ? '…' : '');
    const fmData = { title, description: desc, tags: parentFm.tags ?? [folderTag, 'prep'], ...(parentFm.level ? { level: parentFm.level } : {}), ...(parentFm.status ? { status: parentFm.status } : {}), updated, part: `${gi + 1}/${N}` };
    const body = lines.join('\n').replace(/\n+$/, '\n');
    files.push({ path: `${dir}/${name}.md`, text: serialize(fmData) + '\n' + body, orig, extraFirst, extraLast: false, kind: 'part' });
  });

  // index
  const idxLines = [];
  const idxOrig = [];
  const addIdx = (from, to) => { idxLines.push(...sc.lines.slice(from - 1, to)); sc.headings.filter((h) => h.line >= from && h.line <= to).forEach((h) => idxOrig.push(h)); };
  addIdx(sc.fmEnd + 1, preEnd);
  indexSecs.forEach((s) => addIdx(s.start, s.end));
  const idxFm = { ...parentFm, title: parentFm.title ?? parentFm.topic ?? parentTitle, updated };
  delete idxFm.topic;
  if (!idxFm.description) idxFm.description = `Index of the ${N}-part guide: ${parentTitle}.`.slice(0, 160);
  if (!idxFm.tags) idxFm.tags = [folderTag, 'prep'];
  const idxBody = idxLines.join('\n').replace(/\n+$/, '\n') + '\n## Parts\n\n<!-- index:start -->\n<!-- index:end -->\n';
  files.push({ path: `${dir}/README.md`, text: serialize(idxFm) + '\n' + idxBody.replace(/^\n+/, ''), orig: idxOrig, extraFirst: false, extraLast: true, kind: 'index' });

  // anchor map: original slug -> { file, slug }
  const map = new Map();
  for (const f of files) {
    const nsc = scan(f.text);
    const nh = nsc.headings;
    const expected = f.orig.length + (f.extraFirst ? 1 : 0) + (f.extraLast ? 1 : 0);
    if (nh.length !== expected) throw new Error(`${f.path}: heading count ${nh.length} != expected ${expected}`);
    f.orig.forEach((oh, i) => { map.set(oh.slug, { file: f.path, slug: nh[i + (f.extraFirst ? 1 : 0)].slug }); });
  }
  return { src, dir, files, map };
}

function relLink(fromFile, toFile, frag) {
  let rel = posix.relative(posix.dirname(fromFile), toFile) || posix.basename(toFile);
  if (!rel.startsWith('.')) rel = './' + rel;
  return frag ? `${rel}#${frag}` : rel;
}

const LINK = /(\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g;
function rewrite(sc, f, fn) {
  const lines = sc.lines.slice();
  let n = 0;
  lines.forEach((L, i) => {
    const inf = sc.info[i];
    if (inf.fm || inf.fence) return;
    const out = L.replace(LINK, (m, a, t, c) => { const r = fn(t); if (r == null || r === t) return m; n++; return a + r + c; });
    lines[i] = out;
  });
  return { text: lines.join('\n'), n };
}

function run(key) {
  const r = splitOne(key);
  const index = r.files.find((f) => f.kind === 'index');
  for (const f of r.files) write(f.path, f.text);
  const created = new Set(r.files.map((f) => f.path));
  // links in the new files
  let edits = 0;
  for (const f of r.files) {
    const sc = scan(read(f.path));
    const res = rewrite(sc, f.path, (t) => {
      const [p, frag] = t.split('#');
      if (/^(https?:|mailto:|tel:|\/\/|data:)/i.test(t)) return null;
      if (p) {
        let dec = p; try { dec = decodeURI(p); } catch {}
        const abs = posix.normalize(posix.join(posix.dirname(r.src), dec));
        if (abs !== r.src) {
          if (posix.dirname(f.path) === posix.dirname(r.src)) return null;
          const rel = relLink(f.path, abs.replace(/\/$/, ''), frag);
          return dec.endsWith('/') ? rel.replace(/(#.*)?$/, '/$1') : rel;
        }
        if (!frag) return relLink(f.path, index.path);
      }
      const dest = r.src;
      const m = r.map.get(frag);
      if (!m) return p ? relLink(f.path, index.path, frag) : null;
      return m.file === f.path ? `#${m.slug}` : relLink(f.path, m.file, m.slug);
    });
    if (res.n) { write(f.path, res.text); edits += res.n; }
  }
  // links elsewhere pointing at the old file
  let others = 0;
  for (const p of worktreeFiles().filter((x) => x.endsWith('.md') && !created.has(x) && x !== r.src && !/^_meta\/(restructure|imported|tools)\//.test(x))) {
    const sc = scan(read(p));
    const res = rewrite(sc, p, (t) => {
      if (/^(https?:|mailto:|#)/.test(t)) return null;
      const [pp, frag] = t.split('#');
      if (!pp) return null;
      const abs = posix.normalize(posix.join(posix.dirname(p), pp));
      if (abs !== r.src) return null;
      const m = frag ? r.map.get(frag) : null;
      return m ? relLink(p, m.file, m.slug) : relLink(p, index.path, frag);
    });
    if (res.n) { write(p, res.text); others += res.n; }
  }
  gitRm(r.src);
  const mp = `${ROOT}/_meta/restructure/moves.json`;
  const moves = JSON.parse(fs.readFileSync(mp, 'utf8'));
  moves.push({ kind: 'split', from: [r.src], to: r.files.map((f) => f.path) });
  fs.writeFileSync(mp, JSON.stringify(moves, null, 1));
  console.log(`${key}: ${r.files.length - 1} parts; in-file link edits ${edits}; links elsewhere ${others}`);
  r.files.filter((f) => f.kind === 'part').forEach((f) => console.log('  ', posix.basename(f.path), f.text.split(/\s+/).length + 'w'));
}

const arg = process.argv[2];
for (const k of arg === 'all' ? Object.keys(CFG) : [arg]) run(k);
