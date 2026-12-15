import { scan } from './scan.mjs';
import { findQuestions } from './qblock.mjs';

const DROP_MERMAID = /^\s*(accTitle:|accDescr:|%%\{init|classDef\b|class\s|style\s|linkStyle\b)/;

/** Word multiset: lowercase letter/number tokens from the body (no frontmatter, comments, URLs). */
export function wordCounts(text) {
  const sc = typeof text === 'string' ? scan(text) : text;
  const out = Object.create(null);
  const body = sc.lines
    .map((l, i) => (sc.info[i].fm || sc.info[i].fenceOpen ? '' : l))
    .join('\n')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/\]\((?:[^()\s]|\([^)]*\))*\)/g, ']( )')
    .replace(/<?https?:\/\/[^\s>)\]]+>?/g, ' ');
  for (const m of body.matchAll(/[\p{L}\p{N}]+/gu)) {
    const t = m[0].toLowerCase();
    out[t] = (out[t] ?? 0) + 1;
  }
  return out;
}

export function totalWords(counts) { let n = 0; for (const k in counts) n += counts[k]; return n; }

export function normCode(s) {
  return s.split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/^\n+|\n+$/g, '');
}

export function normMermaid(s) {
  return normCode(s.split('\n').filter((l) => !DROP_MERMAID.test(l)).join('\n')).replace(/\s+/g, ' ');
}

/** Fenced code contents (normalised), as an array of { lang, text }. */
export function codeBlocks(text) {
  const sc = typeof text === 'string' ? scan(text) : text;
  const out = [];
  for (const f of sc.fences) {
    if (f.end == null) continue;
    const open = sc.lines[f.start - 1];
    const indent = /^\s*/.exec(open.replace(/^[\s>]*(?=[-*+\d]|`|~)/, (m) => m))[0].length;
    let body = sc.lines.slice(f.start, f.end - 1);
    if (f.quote) body = body.map((l) => l.replace(/^\s{0,3}>\s?/, ''));
    else if (indent) body = body.map((l) => l.replace(new RegExp(`^ {0,${indent}}`), ''));
    const raw = body.join('\n');
    out.push({ lang: f.lang, text: f.lang === 'mermaid' ? normMermaid(raw) : normCode(raw), raw: normCode(raw) });
  }
  return out;
}

/** Strict legacy question count by pattern (HQ excluded from totals; reported apart). */
export function questionCounts(text) {
  const qs = findQuestions(text);
  const by = Object.create(null);
  for (const q of qs) by[q.pattern] = (by[q.pattern] ?? 0) + 1;
  const strict = qs.filter((q) => q.pattern !== 'HQ').length;
  return { by, strict, total: qs.length };
}

export function linkTargets(text) {
  const sc = typeof text === 'string' ? scan(text) : text;
  const out = [];
  sc.lines.forEach((l, i) => {
    const inf = sc.info[i];
    if (inf.fm || inf.fence) return;
    for (const m of l.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) out.push(m[1]);
  });
  return out;
}
