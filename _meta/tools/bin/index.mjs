// Creates missing folder READMEs, rebuilds <!-- index --> tables and <!-- nav --> footers (Part 8.6). Idempotent.
import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';
import { ROOT } from '../lib/git.mjs';
import { read, write, exists, IGNORED_MD } from '../lib/files.mjs';
import { worktreeFiles } from '../lib/links.mjs';
import { parse as parseFm, serialize } from '../lib/frontmatter.mjs';

const posix = path.posix;
const manifest = yaml.load(fs.readFileSync(`${ROOT}/prepverse.yml`, 'utf8'));
const folderTitle = Object.fromEntries(manifest.folders.map((f) => [f.path, f.title]));
const today = new Date().toISOString().slice(0, 10);
const SKIP_DIR = /(^|\/)(assets|node_modules|expected|solutions)(\/|$)|^\.|^_meta\/(tools|templates|imported|restructure|private-local)(\/|$)/;

const md = worktreeFiles().filter((p) => p.endsWith('.md') && !IGNORED_MD.some((r) => r.test(p)) && !/^_meta\/tools\//.test(p));
const dirs = new Set();
for (const p of md) { let d = posix.dirname(p); while (d && d !== '.') { dirs.add(d); d = posix.dirname(d); } }
for (const f of manifest.folders) if (exists(f.path)) dirs.add(f.path);
const contentDirs = [...dirs].filter((d) => (/^\d\d-/.test(d) || d === '_meta') && !SKIP_DIR.test(d)).sort();

const titleCase = (s) => { const t = s.replace(/^\d+-/, '').replace(/[-_]+/g, ' ').trim(); return t.charAt(0).toUpperCase() + t.slice(1); };
const fmOf = (p) => { const f = parseFm(read(p)); return f.data ?? {}; };
const numOf = (p) => { const m = /^(\d+)-/.exec(posix.basename(p)); return m ? +m[1] : null; };

function entries(dir) {
  const rows = [];
  for (const p of md) {
    if (posix.dirname(p) === dir && posix.basename(p) !== 'README.md') rows.push({ path: p, kind: 'file' });
  }
  for (const d of contentDirs) if (posix.dirname(d) === dir && exists(`${d}/README.md`)) rows.push({ path: `${d}/README.md`, kind: 'dir', dir: d });
  const key = (r) => posix.basename(r.kind === 'dir' ? r.dir : r.path);
  rows.sort((a, b) => key(a).localeCompare(key(b), 'en', { numeric: true }));
  return rows;
}
const rel = (from, to) => { const r = posix.relative(posix.dirname(from), to); return r.startsWith('.') ? r : './' + r; };

function indexTable(dir) {
  const readme = `${dir}/README.md`;
  const rows = entries(dir).map((r, i) => {
    const d = fmOf(r.path);
    const n = numOf(r.kind === 'dir' ? r.dir : r.path) ?? i + 1;
    const title = String(d.title ?? titleCase(posix.basename(r.kind === 'dir' ? r.dir : r.path, '.md'))).replace(/\|/g, '\\|');
    const cov = String(d.description ?? '—').replace(/\|/g, '\\|');
    return `| ${n} | [${title}](${rel(readme, r.path)}) | ${cov} | ${d.level ?? '—'} |`;
  });
  if (!rows.length) return null;
  return `| # | Note | What it covers | Level |\n| --- | --- | --- | --- |\n${rows.join('\n')}`;
}

function newReadme(dir) {
  const title = folderTitle[dir] ?? titleCase(posix.basename(dir));
  const top = dir.split('/')[0];
  const tag = (/^\d\d-/.test(top) ? top.replace(/^\d+-/, '') : 'meta').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const rows = entries(dir);
  const labels = rows.slice(0, 14).map((r) => {
    const d = fmOf(r.path);
    return String(d.title ?? titleCase(posix.basename(r.kind === 'dir' ? r.dir : r.path, '.md'))).split(' — ').pop().replace(/["`]/g, '').split(/\s+/).slice(0, 5).join(' ').replace(/[,&:;-]+$/, '');
  });
  const diagram = rows.length >= 2 ? [
    '', '_Figure: the order in which the notes in this folder build on each other._', '', '```mermaid', 'flowchart TD',
    `  accTitle: ${title} topic map`, `  accDescr: The notes in ${title} in suggested reading order.`,
    ...labels.map((l, i) => `  N${i}["${l}"]`), ...labels.slice(1).map((_, i) => `  N${i} --> N${i + 1}`), '```', '',
  ] : [''];
  const d = serialize({ title, description: `Index of the ${title} notes.`, tags: [tag], updated: today });
  return `${d}\n# ${title}\n\n${rows.length ? `This folder holds ${rows.length} item${rows.length > 1 ? 's' : ''} on ${title}.` : `Notes on ${title}.`}\n\n> [!NOTE]\n> **TL;DR**\n> - Read the notes in the order listed below.\n> - Each note ends with previous and next links.\n> - Questions in a note are review cards in the PrepVerse app.\n${diagram.join('\n')}\n## Notes\n\n<!-- index:start -->\n<!-- index:end -->\n`;
}

let created = 0, tables = 0, navs = 0;
for (const dir of contentDirs) {
  const readme = `${dir}/README.md`;
  if (!exists(readme)) { write(readme, newReadme(dir)); created++; }
}
// 12-Company/README.md keeps its curated table (no markers added)
for (const dir of contentDirs) {
  const readme = `${dir}/README.md`;
  if (dir === '12-Company') continue;
  let t = read(readme);
  const table = indexTable(dir);
  if (!table) continue;
  const block = `<!-- index:start -->\n${table}\n<!-- index:end -->`;
  if (t.includes('<!-- index:start -->')) t = t.replace(/<!-- index:start -->[\s\S]*?<!-- index:end -->/, block);
  else t = t.replace(/\s*(<!-- nav:start -->[\s\S]*?<!-- nav:end -->)?\s*$/, '') + `\n\n## Notes\n\n${block}\n`;
  write(readme, t);
  tables++;
}
// footers
const mdNow = worktreeFiles().filter((p) => p.endsWith('.md'));
for (const dir of contentDirs) {
  if (dir === '_meta') continue;
  const sibs = mdNow.filter((p) => posix.dirname(p) === dir && posix.basename(p) !== 'README.md').sort((a, b) => posix.basename(a).localeCompare(posix.basename(b), 'en', { numeric: true }));
  const readme = `${dir}/README.md`;
  const parentReadme = posix.dirname(dir) === '.' ? 'README.md' : `${posix.dirname(dir)}/README.md`;
  const setNav = (file, nav) => {
    let t = read(file).replace(/\n*<!-- nav:start -->[\s\S]*?<!-- nav:end -->\n*/g, '\n');
    t = t.replace(/\s+$/, '') + `\n\n<!-- nav:start -->\n\n---\n\n${nav}\n\n<!-- nav:end -->\n`;
    write(file, t); navs++;
  };
  setNav(readme, `[↑ ${posix.dirname(dir) === '.' ? 'Repository' : 'Parent'} index](${rel(readme, parentReadme)})`);
  sibs.forEach((f, i) => {
    const parts = [];
    if (i > 0) parts.push(`[← Previous](${rel(f, sibs[i - 1])})`);
    parts.push(`[Folder index](${rel(f, readme)})`);
    if (i < sibs.length - 1) parts.push(`[Next →](${rel(f, sibs[i + 1])})`);
    setNav(f, parts.join(' · '));
  });
}
// generated playground solutions README
const sols = worktreeFiles().filter((p) => /^06-SQL-MySQL-MongoDB\/playground\/solutions\/\d.*\.sql$/.test(p)).sort();
if (sols.length) {
  const rows = sols.map((p, i) => { const first = read(p).split('\n').find((l) => l.startsWith('--')) ?? ''; return `| ${i + 1} | \`${posix.basename(p)}\` | ${first.replace(/^--+\s*/, '').replace(/\|/g, '\\|') || '—'} |`; });
  write('06-SQL-MySQL-MongoDB/playground/solutions/README.md', `---\ntitle: Playground solutions\ndescription: Reference SQL answers for the playground exercises, generated from the .sql files.\ntags: [sql, playground]\nstatus: draft\nupdated: ${today}\n---\n\n# Playground solutions\n\nGenerated from the \`.sql\` files in this folder; edit those files, not this page.\n\n| # | File | First comment line |\n| --- | --- | --- |\n${rows.join('\n')}\n`);
}
console.log(`READMEs created ${created}, index tables ${tables}, nav footers ${navs}`);
