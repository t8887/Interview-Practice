// Runs every content check, writes _meta/restructure/CHECK.md, exits non-zero on any error.
// usage: node bin/check.mjs [--fast] [--ci] [-- <file prefixes>]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import * as yaml from 'js-yaml';
import { ROOT } from '../lib/git.mjs';
import { read, exists, IGNORED_MD } from '../lib/files.mjs';
import { worktreeFiles, linkProblems } from '../lib/links.mjs';
import { scan } from '../lib/scan.mjs';
import { findQuestions } from '../lib/qblock.mjs';
import { parse as parseFm } from '../lib/frontmatter.mjs';
import { wordCounts } from '../lib/fp.mjs';

const posix = path.posix;
const FAST = process.argv.includes('--fast');
const CI = process.argv.includes('--ci');
const dd = process.argv.indexOf('--');
const FILTER = dd >= 0 ? process.argv.slice(dd + 1) : [];
const errors = [];
const warns = [];
const E = (file, line, code, msg) => errors.push({ file, line, code, msg });
const W = (file, line, code, msg) => warns.push({ file, line, code, msg });
const keep = (p) => !FILTER.length || FILTER.some((f) => p.startsWith(f));

const all = worktreeFiles();
const mdAll = all.filter((p) => p.endsWith('.md'));
const checked = mdAll.filter((p) => !IGNORED_MD.some((r) => r.test(p)) && !/^_meta\/tools\//.test(p) && !/^06-SQL-MySQL-MongoDB\/playground\/(solutions|expected)\//.test(p));
const isMetaDoc = (p) => /^_meta\//.test(p);
const isReadme = (p) => posix.basename(p) === 'README.md';

// ---- markdownlint
{
  const r = spawnSync('node', ['_meta/tools/node_modules/markdownlint-cli2/markdownlint-cli2-bin.mjs', '--config', '_meta/tools/.markdownlint-cli2.jsonc', '**/*.md'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64e6 });
  for (const l of (r.stdout + r.stderr).split('\n')) {
    const m = /^(.+?):(\d+)(?::\d+)? (?:error|warning) (MD\d+)\/(\S+) (.*)$/.exec(l);
    if (m && keep(m[1])) E(m[1], +m[2], m[3], `${m[4]} ${m[5].slice(0, 80)}`);
  }
}
// ---- links, anchors, images
for (const p of linkProblems(checked)) if (keep(p.file)) E(p.file, p.line, p.code, p.detail);

// ---- manifest
const manifest = yaml.load(read('prepverse.yml'));
{
  const allowedKeys = ['version', 'standard', 'home', 'folders', 'meta', 'exclude', 'assets'];
  for (const k of Object.keys(manifest)) if (!allowedKeys.includes(k)) E('prepverse.yml', 1, 'manifest', `unknown key ${k}`);
  if (manifest.version !== 2) E('prepverse.yml', 1, 'manifest', 'version must be 2');
  const listed = new Set(manifest.folders.map((f) => f.path));
  for (const f of manifest.folders) { if (!exists(f.path)) E('prepverse.yml', 1, 'manifest', `listed folder missing: ${f.path}`); if (f.private !== undefined && typeof f.private !== 'boolean') E('prepverse.yml', 1, 'manifest', 'private must be boolean'); }
  const top = new Set(all.map((p) => p.split('/')[0]).filter((d) => /^\d\d-/.test(d) && all.some((p) => p.startsWith(d + '/'))));
  for (const d of top) if (!listed.has(d)) E('prepverse.yml', 1, 'manifest', `numbered folder not listed: ${d}`);
}

// ---- structure / naming
const R4 = [/^06-SQL-MySQL-MongoDB\/playground\//, /(^|\/)assets\//, /^_meta\/tools\//, /^_meta\/.*\.json$/, /^\.claude\//, /^\.github\//, /^\.vscode\/extensions\.json$/, /^prepverse\.yml$/, /^\.[^/]+$/];
for (const p of all) {
  if (!p.endsWith('.md') && !R4.some((r) => r.test(p)) && keep(p)) E(p, 0, 'non-markdown', 'non-Markdown file outside the allowed locations');
}
const dirs = new Set();
for (const p of checked) { let d = posix.dirname(p); while (d && d !== '.') { dirs.add(d); d = posix.dirname(d); } }
for (const d of dirs) {
  if (!(/^\d\d-/.test(d) || d === '_meta' || /^\d\d-/.test(d.split('/')[0])) || /(^|\/)(assets|expected|solutions)$/.test(d) || /^_meta\//.test(d) && d !== '_meta') continue;
  if (!exists(`${d}/README.md`) && keep(d)) E(`${d}/`, 0, 'readme', 'folder has no README.md');
}
for (const p of checked) {
  if (!keep(p)) continue;
  const base = posix.basename(p);
  const UP = /^(README|CLAUDE|TRACKING|LOG)\.md$/.test(base) || isMetaDoc(p) || /^06-SQL-MySQL-MongoDB\/playground\//.test(p);
  if (!UP && !/^(\d\d-)?[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(base)) E(p, 0, 'naming', 'file name must be lowercase ASCII, digits and hyphens');
  if (base.length > 64) E(p, 0, 'naming', 'file name over 60 characters');
  if (p.split('/').length > 4) E(p, 0, 'depth', 'more than 3 levels below the root');
  const wc = Object.values(wordCounts(read(p))).reduce((a, b) => a + b, 0);
  if (!isMetaDoc(p) && wc > 15000) E(p, 0, 'size', `file has ${wc} words (limit 15000)`);
}

// ---- per-file content rules
const ALLOWED_HTML = new Set(['details', 'summary', 'br', 'kbd', 'sup', 'sub', 'picture', 'source', 'img']);
const MERMAID_TYPES = /^(flowchart|sequenceDiagram|classDiagram|stateDiagram-v2|erDiagram|gitGraph|pie)\b/;
const FM_LEVELS = ['beginner', 'intermediate', 'advanced', 'expert', 'reference'];
const FM_STATUS = ['todo', 'draft', 'solid', 'mastered', 'active'];
let diagrams = 0;
const stats = { cards: 0, tldr: 0, files: 0 };
for (const p of checked) {
  if (!keep(p) || p === 'README.md') continue;
  const text = read(p);
  const sc = scan(text);
  stats.files++;
  // frontmatter
  const fm = sc.fm;
  if (!fm.hasFm || fm.error || !fm.data) E(p, 1, 'frontmatter', fm.error ?? 'missing frontmatter');
  else {
    const d = fm.data;
    for (const k of ['title', 'description', 'tags', 'updated']) if (d[k] === undefined || d[k] === '') E(p, 1, 'frontmatter', `missing ${k}`);
    if (typeof d.description === 'string' && d.description.length > 160) E(p, 1, 'frontmatter', 'description over 160 characters');
    if (d.tags && (!Array.isArray(d.tags) || d.tags.length < 1 || d.tags.length > 6)) E(p, 1, 'frontmatter', 'tags must be 1-6 items');
    if (d.updated && !/^\d{4}-\d{2}-\d{2}$/.test(String(d.updated))) E(p, 1, 'frontmatter', 'updated must be YYYY-MM-DD');
    if (d.level && !FM_LEVELS.includes(d.level)) E(p, 1, 'frontmatter', `bad level ${d.level}`);
    if (d.status && !FM_STATUS.includes(d.status)) E(p, 1, 'frontmatter', `bad status ${d.status}`);
  }
  // headings
  const h1 = sc.headings.filter((h) => h.level === 1);
  if (h1.length !== 1) E(p, h1[1]?.line ?? 1, 'h1', `expected one H1, found ${h1.length}`);
  else if (fm.data?.title && String(fm.data.title).replace(/`/g, '') !== h1[0].text.replace(/`/g, '')) E(p, h1[0].line, 'title', 'frontmatter title differs from the H1');
  let prev = 0;
  for (const h of sc.headings) {
    if (prev && h.level > prev + 1) E(p, h.line, 'heading-jump', `H${prev} to H${h.level}`);
    prev = h.level;
    if (/\p{Extended_Pictographic}/u.test(h.raw) || /\*\*/.test(h.raw)) E(p, h.line, 'heading-style', 'emoji or bold in heading');
    if (h.text.length > 90) W(p, h.line, 'heading-length', `${h.text.length} characters`);
  }
  // questions
  const qs = findQuestions(sc);
  stats.cards += qs.length;
  if (!isMetaDoc(p)) {
    for (const q of qs) {
      if (q.pattern !== 'V2') {
        if (q.pattern === 'HQ') E(p, q.line, 'legacy-question', 'HQ-style heading left (convert it or reword it)');
        else E(p, q.line, 'legacy-question', `${q.pattern} pattern left`);
        continue;
      }
      const body = sc.lines.slice(q.line, q.end);
      const dIdx = body.findIndex((l) => /^\s*<details/i.test(l));
      const topDetails = body.filter((l, i) => /^\s*<details/i.test(l) && sc.info[q.line + i].details === 0).length;
      if (topDetails > 1) E(p, q.line, 'details', 'more than one top-level <details> in a question');
      const visible = dIdx >= 0 ? body.slice(0, dIdx) : body;
      const loose = visible.filter((l) => l.trim() && !/^\s*(<!--|\*\*(Where asked|Why asked|Keyword flow|30-sec answer)\b)/i.test(l));
      if (dIdx < 0 && loose.length && !/output|print|predict|what (will|does)/i.test(q.question)) E(p, q.line, 'no-details', 'answer text outside <details>');
      if (!q.qid && process.env.NEED_QIDS) E(p, q.line, 'qid', 'missing qid');
      const hasAnswer = dIdx >= 0;
      const text2 = body.join('\n');
      if (!hasAnswer) W(p, q.line, 'card-no-answer', 'question without an answer');
      else if (!/\*\*30-sec answer:\*\*/i.test(text2) && !/^12-|^06-|^16-|^21-|^22-/.test(p)) W(p, q.line, 'no-short-answer', 'no 30-sec answer');
    }
  }
  // alerts
  let lastAlertEnd = -5;
  sc.lines.forEach((l, i) => {
    const inf = sc.info[i];
    if (inf.fence || inf.fm) return;
    if (/^\s*>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/.test(l)) {
      if (!/^>/.test(l) || inf.details > 0) E(p, i + 1, 'alert', 'alert nested in a list, details block or quote');
      if (i - lastAlertEnd <= 2) E(p, i + 1, 'alert', 'two alerts in a row');
      let j = i; while (j + 1 < sc.lines.length && /^>/.test(sc.lines[j + 1])) j++;
      lastAlertEnd = j;
    } else if (/^\s*[-*+]\s+>\s*\[!/.test(l)) E(p, i + 1, 'alert', 'alert nested in a list');
  });
  if (!isMetaDoc(p) && !isReadme(p) && qs.length + sc.lines.length > 0 && !/^>\s*\[!NOTE\]\s*\n?/m.test(text.replace(/\r/g, '')) ) W(p, 1, 'no-tldr', 'no TL;DR alert');
  else if (/\[!NOTE\]\n>\s*\*\*TL;DR\*\*/.test(text)) stats.tldr++;
  // html
  sc.lines.forEach((l, i) => {
    const inf = sc.info[i];
    if (inf.fence || inf.fm || inf.comment) return;
    const stripped = l.replace(/`[^`]*`/g, '').replace(/<!--.*?-->/g, '').replace(/<(https?:\/\/|mailto:)[^>]*>/g, '').replace(/<[\w.+-]+@[\w.-]+>/g, '');
    for (const m of stripped.matchAll(/<\/?([A-Za-z][\w:-]*)\b[^>]*>/g)) if (!ALLOWED_HTML.has(m[1].toLowerCase())) E(p, i + 1, 'html', `<${m[1]}> is not allowed`);
    if (/^\s*>?\s*\|/.test(l)) { const cols = l.replace(/\\\|/g, '').split('|').length - 2; if (cols > 4 && /^\s*\|\s*:?-{3,}/.test(sc.lines[i + 1] ?? '') === false && /^\s*\|\s*:?-{3,}/.test(l)) W(p, i + 1, 'wide-table', `${cols} columns`); }
  });
  // paragraphs
  let run = [];
  const flush = (end) => { const w = run.join(' ').split(/\s+/).filter(Boolean).length; if (w > 120) W(p, end - run.length + 1, 'long-paragraph', `${w} words`); run = []; };
  sc.lines.forEach((l, i) => { const inf = sc.info[i]; if (inf.fence || inf.fm || !l.trim() || /^(#|\||>|<|[-*+]\s|\d+[.)]\s|---|\*\*)/.test(l.trim())) { if (run.length) flush(i); } else run.push(l); });
  // mermaid
  for (const f of sc.fences) {
    if (f.lang !== 'mermaid' || !f.end) continue;
    diagrams++;
    const body = sc.lines.slice(f.start, f.end - 1);
    const first = body.find((l) => l.trim() && !/^\s*(accTitle|accDescr)/.test(l));
    if (!MERMAID_TYPES.test((first ?? '').trim())) E(p, f.start, 'mermaid', 'diagram type not allowed');
    const hasAcc = body.some((l) => /^\s*accTitle:/.test(l)) && body.some((l) => /^\s*accDescr:/.test(l));
    if (!hasAcc) E(p, f.start, 'mermaid', 'missing accTitle/accDescr');
    if (body.some((l) => /%%\{init|^\s*(classDef|style|linkStyle|click)\b/.test(l))) E(p, f.start, 'mermaid', 'styling directive not allowed');
    let k = f.start - 2; while (k >= 0 && sc.lines[k].trim() === '') k--;
    if (!/^_Figure: .+_$/.test(sc.lines[k] ?? '')) E(p, f.start, 'mermaid', 'missing _Figure: caption line above the diagram');
    const nodes = new Set(body.join('\n').match(/\b[A-Za-z_][\w]*(?=[\[({])/g) ?? []).size;
    if (nodes > 20) W(p, f.start, 'mermaid-size', `${nodes} nodes`);
  }
  // images
  sc.lines.forEach((l, i) => { if (sc.info[i].fence) return; for (const m of l.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) if (!m[1].trim()) E(p, i + 1, 'image-alt', 'image without alt text'); });
}

// ---- privacy
{
  const r = spawnSync('node', ['_meta/tools/bin/privacy-scan.mjs', '--json'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64e6 });
  try { for (const h of JSON.parse(r.stdout)) if (keep(h.path)) E(h.path, h.line, 'privacy', `${h.cat} hit`); } catch {}
}
// ---- fingerprint
if (!FILTER.length && fs.existsSync(`${ROOT}/_meta/restructure/baseline.json`)) {
  const r = spawnSync('node', ['_meta/tools/bin/fingerprint.mjs'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64e6 });
  if (r.status !== 0) E('_meta/restructure/baseline.json', 0, 'fingerprint', (r.stdout.split('\n').find((l) => l.startsWith('FAIL')) ?? 'fingerprint failed'));
}
// ---- mermaid render + svg
if (!FAST) {
  for (const s of ['mermaid-check', 'svg-check']) {
    if (!fs.existsSync(`${ROOT}/_meta/tools/bin/${s}.mjs`)) { W('_meta/tools', 0, s, 'script missing'); continue; }
    const r = spawnSync('node', [`_meta/tools/bin/${s}.mjs`, ...(CI ? ['--ci'] : [])], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64e6 });
    for (const l of r.stdout.split('\n')) { const m = /^(ERROR|WARN) (\S+?)(?::(\d+))? (.*)$/.exec(l); if (m) (m[1] === 'ERROR' ? E : W)(m[2], +(m[3] ?? 0), s, m[4]); }
    if (r.status !== 0 && !r.stdout.includes('ERROR')) E('_meta/tools', 0, s, `${s} failed to run: ${(r.stderr || r.stdout).split('\n')[0].slice(0, 120)}`);
  }
}

// ---- report
const cnt = (arr) => arr.reduce((a, x) => ((a[x.code] = (a[x.code] ?? 0) + 1), a), {});
const table = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n');
const sample = (arr, n = 40) => arr.slice(0, n).map((x) => `- \`${x.file}${x.line ? ':' + x.line : ''}\` ${x.code}: ${String(x.msg).replace(/\|/g, '/')}`).join('\n');
const out = `# Check report\n\nGenerated by \`npm --prefix _meta/tools run check\`${FAST ? ' (fast)' : ''}.\n\n**${errors.length} errors · ${warns.length} warnings** · files ${stats.files} · questions ${stats.cards} · Mermaid diagrams ${diagrams}\n\n## Errors by rule\n\n| Rule | Count |\n| --- | --- |\n${table(cnt(errors)) || '| — | 0 |'}\n\n## Warnings by rule\n\n| Rule | Count |\n| --- | --- |\n${table(cnt(warns)) || '| — | 0 |'}\n\n## First errors\n\n${sample(errors) || 'none'}\n`;
if (!FILTER.length) fs.writeFileSync(`${ROOT}/_meta/restructure/CHECK.md`, out);
if (FILTER.length) console.log(sample(errors, 60));
console.log(`${errors.length} errors · ${warns.length} warnings`);
if (errors.length && !FILTER.length) console.log(table(cnt(errors)).split('\n').map((l) => '  ' + l).join('\n'));
process.exit(errors.length ? 1 : 0);
