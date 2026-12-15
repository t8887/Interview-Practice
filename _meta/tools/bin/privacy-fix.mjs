// Phase 3 helper: redact compensation figures (Part 11) on salary-context lines.
// Originals go to _meta/private-local/redactions.md (git-ignored). Prints counts and unresolved lines only.
// usage: node bin/privacy-fix.mjs [--apply] [--list-rest]
import fs from 'node:fs';
import { ROOT } from '../lib/git.mjs';
import { read, write, exists } from '../lib/files.mjs';
import { worktreeFiles } from '../lib/links.mjs';
import { scan } from '../lib/scan.mjs';

const APPLY = process.argv.includes('--apply');
const LIST = process.argv.includes('--list-rest');
const MARK = '[figure kept offline]';
const CTX = /reports|salaries|years? exp|salar|ctc|lpa|compens|negotiat|offer|package|\bpay\b|hike|bonus|variable|fixed|band|expected|buyout|counter|joining|\bL\/yr|stock|esop|rsu/i;
const HEAD_CTX = /salar|ctc|compens|negotiat|offer|package|\bpay\b|hike|buyout|counter-?offer/i;
const AMT = [
  /₹\s?\d[\d,]*(?:\.\d+)?\s?(?:L|LPA|Cr|lakhs?|k|K)?(?:\s?(?:[–—-]|to)\s?(?:₹\s?)?\d[\d,]*(?:\.\d+)?\s?(?:L|LPA|Cr|lakhs?|k|K)?)?(?:\/(?:yr|year|month|mo))?/g,
  /\b\d+(?:\.\d+)?(?:\s?[–—-]\s?\d+(?:\.\d+)?)?\s?(?:LPA|lakhs?)\b/gi,
  /\b\d+(?:\.\d+)?\s?L\b(?=\s|\)|,|\.|$)/g,
];
const SKIP = /^(_meta\/(tools|restructure|imported|private-local)\/|\.claude\/settings)/;

const files = worktreeFiles().filter((p) => p.endsWith('.md') && !SKIP.test(p));
const tokDiff = {};
const fenceHits = {};
const tk = (s) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
function lostTokens(a, b) { const m = new Map(); for (const t of tk(b)) m.set(t, (m.get(t) ?? 0) + 1); let n = 0; for (const t of tk(a)) { if ((m.get(t) ?? 0) > 0) m.set(t, m.get(t) - 1); else n++; } return n; }
const log = [];
let nLines = 0, nFiles = 0;
const rest = [];
for (const p of files) {
  const text = read(p);
  const sc = scan(text);
  const lines = sc.lines.slice();
  // nearest heading context per line
  let headCtx = false;
  const hmap = new Map(sc.headings.map((h) => [h.line, h]));
  let changed = false;
  for (let i = 0; i < lines.length; i++) {
    const h = hmap.get(i + 1);
    if (h && h.level <= 3) headCtx = HEAD_CTX.test(h.text);
    if (sc.info[i].fm) continue;
    const L = lines[i];
    if (!/₹|LPA|\b\d+(?:\.\d+)?\s?L\b|lakh/i.test(L)) continue;
    if (!(CTX.test(L) || headCtx)) { rest.push(`${p}:${i + 1}`); continue; }
    let out = L;
    for (const re of AMT) out = out.replace(re, MARK);
    out = out.replace(/(\[figure kept offline\])(?:\s*(?:[–—-]|\/|to)\s*\[figure kept offline\])+/g, '$1');
    if (out !== L) { log.push(`${p}:${i + 1}	${L}`); lines[i] = out; changed = true; nLines++; tokDiff[p] = (tokDiff[p] ?? 0) + lostTokens(L, out); const fi = sc.fences.findIndex((fc) => fc.end != null && i + 1 >= fc.start && i + 1 <= fc.end); if (fi >= 0) (fenceHits[p] ??= new Set()).add(fi); }
  }
  if (changed) { nFiles++; if (APPLY) write(p, lines.join('\n')); }
}
if (APPLY) {
  fs.mkdirSync(`${ROOT}/_meta/private-local`, { recursive: true });
  fs.appendFileSync(`${ROOT}/_meta/private-local/redactions.md`, `\n## ${new Date().toISOString()} compensation redactions (path:line, original text)\n\n${log.map((l) => '- ' + l).join('\n')}\n`);
  const ap = `${ROOT}/_meta/restructure/allowances.json`;
  const al = fs.existsSync(ap) ? JSON.parse(fs.readFileSync(ap, 'utf8')) : [];
  for (const [p, n] of Object.entries(tokDiff)) { const k = al.findIndex((x) => x.path === p && x.reason.startsWith('privacy')); const e = { path: p, tokens: n, codeBlocks: fenceHits[p]?.size ?? 0, reason: 'privacy redaction (Part 11): tokens of removed compensation figures' }; if (k >= 0) al[k] = e; else al.push(e); }
  fs.writeFileSync(ap, JSON.stringify(al, null, 1));
}
console.log(`${APPLY ? 'redacted' : 'would redact'} ${nLines} line(s) in ${nFiles} file(s); non-compensation ₹/L lines left: ${rest.length}`);
if (LIST) {
  const lineOf = (loc) => { const [p, n] = loc.split(/:(?=\d+$)/); return read(p).split('\n')[+n - 1].slice(0, 130); };
  for (const loc of rest.slice(0, 80)) console.log(loc, '|', lineOf(loc));
}
