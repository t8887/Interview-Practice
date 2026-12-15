// One-off (Phase 3): allowlist reviewed content hits. Stores {path, h (sha1 of match), reason}; never the text itself.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { ROOT } from '../lib/git.mjs';

let raw;
try { raw = execFileSync('node', ['_meta/tools/bin/privacy-scan.mjs', '--internal'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64e6, stdio: ['ignore', 'pipe', 'ignore'] }); }
catch (e) { raw = e.stdout.toString(); }
const hits = JSON.parse(raw);
const file = `${ROOT}/_meta/tools/privacy-allowlist.json`;
const allow = JSON.parse(fs.readFileSync(file, 'utf8'));
const seen = new Set(allow.hits.map((a) => `${a.path}|${a.h}`));
const rest = [];
for (const h of hits) {
  let reason = null;
  if (/^(CTC|LPA)$/.test(h.text)) reason = 'bare term in interview-question text, no figure';
  else if (/^(Candidate|Applicant|Application) ID$/.test(h.text)) reason = 'bare field label in prep text, no number';
  else if (h.cat === 'money' && ['CLAUDE.md', '_meta/REPOSITORY_ANALYSIS.md'].includes(h.path)) reason = 'project cost rule or regulatory fine amount, not compensation';
  else if (/hirevue/i.test(h.text) && /^12-Company\//.test(h.path)) reason = 'name of a public video-interview platform';
  else if (h.cat === 'money' && /^12-Company\/(setu-health|recro-cheq|healthsystems|teksystems-hsbc)\//.test(h.path)) reason = 'domain amount in a payments/regulatory example, not compensation';
  else if (/^\d+L$/.test(h.text) && /guardian-india/.test(h.path)) reason = 'Java long literal';
  else if (/^_meta\/(restructure|tools)\//.test(h.path) || h.path === '_meta/tools/bin/privacy-scan.mjs') reason = 'tooling or rule documentation, patterns not data';
  if (!reason) { rest.push(`${h.cat} ${h.path}:${h.line}`); continue; }
  const k = `${h.path}|${h.h}`;
  if (!seen.has(k)) { seen.add(k); allow.hits.push({ path: h.path, h: h.h, reason }); }
}
fs.writeFileSync(file, JSON.stringify(allow, null, 1));
console.log(`allowlist entries: ${allow.hits.length}; unresolved: ${rest.length}`);
rest.forEach((r) => console.log(' ', r));
