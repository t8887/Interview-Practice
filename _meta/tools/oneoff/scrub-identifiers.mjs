// One-off (Phase 3): redact personal identifiers on known lines. Originals -> _meta/private-local/ (git-ignored). Prints masked output only.
import fs from 'node:fs';
import { ROOT } from '../lib/git.mjs';
import { read, write } from '../lib/files.mjs';

const K = '[kept offline]';
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const PHONE = /\+?\d[\d\s-]{8,}\d/g;
const private_ = [];
const idLines = [];

function edit(file, lineNo, fn, note) {
  const lines = read(file).split('\n');
  const orig = lines[lineNo - 1];
  const out = fn(orig);
  if (out === orig) { console.log(`unchanged ${file}:${lineNo}`); return; }
  private_.push(`- ${file}:${lineNo}\t${orig}`);
  lines[lineNo - 1] = out;
  write(file, lines.join('\n'));
  console.log(`redacted ${file}:${lineNo} (${note})`);
}

edit('12-Company/infosys-l2/README.md', 4, (l) => l.replace(/(Candidate ID:\*\*\s*)\S+/, `$1${K}`), 'candidate id');
edit('12-Company/infosys-l2/README.md', 39, (l) => l.replace(/(Candidate ID:\s*\*\*)[^*]+(\*\*)/, `$1${K}$2`), 'candidate id');
edit('12-Company/infosys-l2/README.md', 50, (l) => l.replace(EMAIL, K).replace(PHONE, K), 'support contact');
edit('12-Company/teksystems-hsbc/nodejs-backend-guide.md', 5, (l) => `> **Recruiter:** the recruiter — ${K}`, 'recruiter name and contact');

// owner identifiers inside the salvage instructions: replace values with a pointer, keep the values locally
for (const [file, n] of [['.claude/commands/prep-salvage.md', 25], ['_meta/salvage-plan-12-Company.md', 39]]) {
  const lines = read(file).split('\n');
  const orig = lines[n - 1];
  for (const m of orig.matchAll(PHONE)) idLines.push(`phone: ${m[0]}`);
  for (const m of orig.matchAll(EMAIL)) idLines.push(`email: ${m[0]}`);
  edit(file, n, (l) => l.replace(PHONE, 'the phone number in _meta/private-local/identifiers.md').replace(EMAIL, 'the email in _meta/private-local/identifiers.md'), 'owner identifiers');
}

fs.mkdirSync(`${ROOT}/_meta/private-local`, { recursive: true });
fs.appendFileSync(`${ROOT}/_meta/private-local/redactions.md`, `\n## identifiers (path:line, original line)\n\n${private_.join('\n')}\n`);
fs.writeFileSync(`${ROOT}/_meta/private-local/identifiers.md`, `# Owner identifiers (git-ignored, never commit)\n\n${[...new Set(idLines)].map((x) => '- ' + x).join('\n')}\n`);
