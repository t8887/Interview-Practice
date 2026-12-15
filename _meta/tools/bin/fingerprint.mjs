// Lossless gate: compares baseline.json with the working tree, per move group.
import fs from 'node:fs';
import { ROOT } from '../lib/git.mjs';
import { read, exists } from '../lib/files.mjs';
import { scan } from '../lib/scan.mjs';
import { wordCounts, codeBlocks, questionCounts, normCode, normMermaid } from '../lib/fp.mjs';

const bpath = `${ROOT}/_meta/restructure/baseline.json`;
if (!fs.existsSync(bpath)) { console.log('no baseline.json: skipping fingerprint'); process.exit(0); }
const base = JSON.parse(fs.readFileSync(bpath, 'utf8'));
const readJson = (p, d) => (fs.existsSync(`${ROOT}/${p}`) ? JSON.parse(fs.readFileSync(`${ROOT}/${p}`, 'utf8')) : d);
const moves = readJson('_meta/restructure/moves.json', []);
const allow = readJson('_meta/restructure/allowances.json', []); // [{path, tokens, reason}] value-free
const IGNORE_DEFICIT = new Set(['a', 'answer']); // removed answer labels (**A:**, **Answer:**)

// union-find over old and new paths
const parent = new Map();
const find = (x) => { if (!parent.has(x)) parent.set(x, x); while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
const union = (a, b) => parent.set(find(a), find(b));
const oldPaths = new Set(Object.keys(base.files));
const groupsNew = new Map(); // root -> {from:Set,to:Set,kinds}
for (const m of moves) {
  const all = [...(m.from ?? []), ...(m.to ?? [])];
  all.forEach((p) => find(p));
  for (let i = 1; i < all.length; i++) union(all[0], all[i]);
}
const groups = new Map();
const ensure = (p) => { const r = find(p); if (!groups.has(r)) groups.set(r, { from: new Set(), to: new Set(), kinds: new Set() }); return groups.get(r); };
for (const m of moves) {
  for (const f of m.from ?? []) ensure(f).from.add(f);
  for (const t of m.to ?? []) ensure(t).to.add(t);
  ensure([...(m.from ?? []), ...(m.to ?? [])][0]).kinds.add(m.kind);
}
for (const p of oldPaths) {
  if (!parent.has(p)) { const g = ensure(p); g.from.add(p); g.to.add(p); }
}
for (const code of Object.keys(base.code)) if (parent.has(code)) ensure(code).from.add(code);

let failures = 0;
let checked = 0;
for (const [, g] of groups) {
  const fromMd = [...g.from].filter((p) => base.files[p]);
  const fromCode = [...g.from].filter((p) => base.code[p]);
  if (!fromMd.length && !fromCode.length) continue;
  const toExisting = [...g.to].filter((p) => exists(p));
  checked++;
  const label = [...g.from].join(' + ').slice(0, 90);
  const problems = [];

  // words
  const want = Object.create(null);
  let wantTotal = 0;
  for (const p of fromMd) for (const [t, c] of Object.entries(base.files[p].words)) { want[t] = (want[t] ?? 0) + c; wantTotal += c; }
  const have = Object.create(null);
  const newScans = {};
  for (const p of toExisting.filter((x) => x.endsWith('.md'))) {
    const sc = scan(read(p));
    newScans[p] = sc;
    for (const [t, c] of Object.entries(wordCounts(sc))) have[t] = (have[t] ?? 0) + c;
  }
  let missing = 0;
  const worst = [];
  for (const [t, c] of Object.entries(want)) {
    const d = c - (have[t] ?? 0);
    if (d > 0 && !IGNORE_DEFICIT.has(t)) { missing += d; worst.push([t, d]); }
  }
  const allowance = allow.filter((a) => g.from.has(a.path) || g.to.has(a.path)).reduce((s, a) => s + a.tokens, 0);
  const tol = Math.max(25, Math.ceil(0.005 * wantTotal)) + allowance;
  if (fromMd.length && missing > tol) {
    worst.sort((a, b) => b[1] - a[1]);
    problems.push(`words: ${missing} missing (> ${tol}); e.g. ${worst.slice(0, 6).map(([t, d]) => `${t}×${d}`).join(' ')}`);
  }

  // code blocks
  const haveCode = new Set();
  const haveRaw = new Set();
  for (const sc of Object.values(newScans)) for (const b of codeBlocks(sc)) { haveCode.add(b.text); haveRaw.add(b.raw); }
  let lost = 0; const lostEx = [];
  for (const p of fromMd) for (const b of base.files[p].code) {
    if (!haveCode.has(b.text) && !haveRaw.has(normCode(b.text))) { lost++; if (lostEx.length < 2) lostEx.push(`${p}: ${b.text.slice(0, 50).replace(/\n/g, '⏎')}`); }
  }
  const codeAllow = allow.filter((a) => g.from.has(a.path) || g.to.has(a.path)).reduce((s, a) => s + (a.codeBlocks ?? 0), 0);
  if (lost > codeAllow) problems.push(`code: ${lost} block(s) not found (${lostEx.join(' | ')})`);

  // conversions: original code file text must appear verbatim inside a fenced block
  for (const p of fromCode) {
    const t = normCode(base.code[p]);
    const ok = [...haveRaw].some((r) => r.includes(t));
    if (!ok) problems.push(`conversion: ${p} not found verbatim in a fenced block`);
  }

  // questions
  const wantQ = fromMd.filter((p) => p !== '01-JavaScript/06-answers.md').reduce((s, p) => s + base.files[p].questions.strict, 0);
  let haveQ = 0;
  for (const sc of Object.values(newScans)) haveQ += questionCounts(sc).total;
  if (fromMd.length && haveQ < wantQ) problems.push(`questions: ${haveQ} < baseline ${wantQ}`);

  if (problems.length) { failures++; console.log(`FAIL ${label}\n  ${problems.join('\n  ')}`); }
  else if (process.env.VERBOSE) console.log(`ok   ${label}`);
}
console.log(`fingerprint: ${checked} groups checked, ${failures} failed`);
process.exit(failures ? 1 : 0);
