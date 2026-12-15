// Privacy scan (Part 8.8). Prints locations and categories only, never matched values.
// usage: node bin/privacy-scan.mjs [--json] [--all]   (--all includes allowlisted hits)
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { ROOT } from '../lib/git.mjs';
import { read, exists } from '../lib/files.mjs';
import { worktreeFiles } from '../lib/links.mjs';

const RULES = [
  ['phone', /(?<!\d)(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/g],
  ['phone', /\+\d{1,3}[\s-]?\d{3,5}[\s-]?\d{3,5}[\s-]?\d{0,5}/g],
  ['email', /[A-Za-z0-9._%+-]+@(?!(?:example\.|test\.com|email\.com|domain\.com|company\.com|x\.com|acme\.))[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g],
  ['money', /₹\s?\d[\d,.]*\w*/g],
  ['money', /d+(?:.d+)?s?LPA/gi],
  ['money', /\bLPA\b/g],
  ['money', /\bCTC\b/g],
  ['money', /\b\d+(?:\.\d+)?\s?(?:lakhs?|L|Cr|crore)\b/g],
  ['id', /Candidate ID|Applicant ID|Application ID/g],
  ['link', /zoom\.us\/j\/|teams\.microsoft\.com\/l\/meetup-join|meet\.google\.com\/|doselect\.com|hackerrank\.com\/test|codility\.com|hirevue/gi],
  ['person', /^\s*(?:[-*>]\s*)?(?:\*\*)?(?:Recruiter|Interviewer|HR|Panel|Hiring manager|TA)(?:\*\*)?:\s*(?:\*\*)?[A-Z][a-z]+/gm],
];
const TEXT = /\.(md|json|ya?ml|sql|ts|js|mjs|sh|txt|ini|env|example)$|(^|\/)(Makefile|\.gitignore|\.gitattributes)$/;
const SKIP = /^(_meta\/tools\/node_modules|_meta\/restructure\/(baseline|moves|cards)\.json|_meta\/tools\/package-lock\.json|_meta\/private-local\/|_meta\/imported\/)/;
const allowPath = '_meta/tools/privacy-allowlist.json';
const allow = exists(allowPath) ? JSON.parse(read(allowPath)) : { paths: [], hits: [] };
const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 12);

export function scanFile(p, text) {
  const out = [];
  const lines = text.split('\n');
  lines.forEach((L, i) => {
    for (const [cat, re] of RULES) {
      re.lastIndex = 0;
      for (const m of L.matchAll(re)) out.push({ path: p, line: i + 1, cat, h: hash(m[0]), text: m[0] });
    }
  });
  return out;
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('privacy-scan.mjs')) {
  const showAll = process.argv.includes('--all');
  const files = worktreeFiles().filter((p) => TEXT.test(p) && !SKIP.test(p));
  const hits = [];
  for (const p of files) {
    let t; try { t = read(p); } catch { continue; }
    for (const h of scanFile(p, t)) {
      const al = allow.paths.some((r) => new RegExp(r).test(p)) || allow.hits.some((a) => a.path === p && a.h === h.h);
      if (al && !showAll) continue;
      hits.push({ ...h, allowed: al });
    }
  }
  if (process.argv.includes('--json')) console.log(JSON.stringify(hits.map(({ text, ...r }) => r)));
  else if (process.argv.includes('--internal')) console.log(JSON.stringify(hits));
  else {
    const byCat = {}, byFile = {};
    for (const h of hits) { byCat[h.cat] = (byCat[h.cat] ?? 0) + 1; byFile[h.path] = (byFile[h.path] ?? 0) + 1; }
    console.log('by category:', JSON.stringify(byCat));
    console.log('files:', Object.keys(byFile).length);
    for (const [f, n] of Object.entries(byFile).sort((a, b) => b[1] - a[1]).slice(0, 40)) console.log(String(n).padStart(4), f);
    console.log(`privacy-scan: ${hits.length} unallowlisted hit(s)`);
  }
  process.exit(hits.length ? 1 : 0);
}
