import { scan } from './scan.mjs';
import { fallbackId, normalize } from './ids.mjs';

export const LEGACY = [
  ['QH', /^(#{2,4})\s*Q(\d+[a-z]?)?\s*[:.)]\s*(.+)$/],
  ['QD', /^(#{2,4})\s*Q(\d+)\s*[—–-]\s*(.+)$/],
  ['PZ', /^(#{2,4})\s*Puzzle\s*#?(\d+)\s*[—–:.-]\s*(.+)$/],
  ['PR', /^(#{2,4})\s*Problem\s*#?(\d+)\s*[—–:.-]\s*(.+)$/],
  ['QN', /^(#{2,4})\s*Question\s*#?(\d+)\s*[—–:.-]\s*(.+)$/],
  ['LN', /^(#{2,4})\s*([A-Z])(\d{1,3})\s*[·:—–-]\s*(.+)$/],
  ['QB', /^\*\*Q(\d+)?\s*[:.)]\s*(.+?)\*\*\s*$/],
  ['HQ', /^(#{3,4})\s+(?![A-Z]\d)(.+\?)\s*(`[^`]+`)?\s*$/],
];
export const CANONICAL = /^(#{2,4}) ([A-Z])([1-9]\d{0,2})\. (.+?)(?: `(Easy|Medium|Hard|Very Hard|Tricky)`)?$/;
export const QID = /^<!--\s*qid:\s*([0-9a-f]{16})\s*-->$/;
const DIFF = /\s*`(Easy|Medium|Hard|Very Hard|Tricky)`\s*$/;

/** Classify one trimmed line. Returns null or { pattern, level, series, number, question, difficulty }. */
export function classify(line) {
  let m = CANONICAL.exec(line);
  if (m) return { pattern: 'V2', level: m[1].length, series: m[2], number: +m[3], question: m[4], difficulty: m[5] ?? null };
  for (const [name, re] of LEGACY) {
    m = re.exec(line);
    if (!m) continue;
    let level = 0, series = 'Q', number = null, q;
    if (name === 'QH') { level = m[1].length; number = m[2] && /^\d+$/.test(m[2]) ? +m[2] : null; q = m[3]; }
    else if (name === 'QD') { level = m[1].length; number = +m[2]; q = m[3]; }
    else if (name === 'PZ') { level = m[1].length; series = 'P'; number = +m[2]; q = m[3]; }
    else if (name === 'PR') { level = m[1].length; series = 'C'; number = +m[2]; q = m[3]; }
    else if (name === 'QN') { level = m[1].length; number = +m[2]; q = m[3]; }
    else if (name === 'LN') { level = m[1].length; series = m[2]; number = +m[3]; q = m[4]; }
    else if (name === 'QB') { level = 0; number = m[1] ? +m[1] : null; q = m[2]; }
    else { level = m[1].length; q = m[2]; }
    const d = DIFF.exec(q);
    const difficulty = d ? d[1] : (name === 'HQ' && m[3] ? m[3].replace(/`/g, '') : null);
    if (d) q = q.replace(DIFF, '');
    return { pattern: name, level, series, number, question: q.trim(), difficulty };
  }
  return null;
}

/**
 * Find question blocks in a scanned document (outside fences, details, quotes, comments).
 * Returns blocks: { pattern, level, series, number, question, difficulty, line (1-based), end (1-based inclusive), qid }.
 */
export function findQuestions(text, { legacy = true } = {}) {
  const sc = typeof text === 'string' ? scan(text) : text;
  const { lines, info, headings } = sc;
  const cand = [];
  for (let i = 0; i < lines.length; i++) {
    const inf = info[i];
    if (inf.fm || inf.fence || inf.comment || inf.quote || inf.details > 0) continue;
    const t = lines[i].trim();
    const c = classify(t);
    if (!c) continue;
    if (!legacy && c.pattern !== 'V2') continue;
    cand.push({ ...c, line: i + 1 });
  }
  // LN counts only with >= 3 same-letter headings in the file
  const lnCount = Object.create(null);
  for (const c of cand) if (c.pattern === 'LN') lnCount[c.series] = (lnCount[c.series] ?? 0) + 1;
  const qs = cand.filter((c) => c.pattern !== 'LN' || lnCount[c.series] >= 3);
  // block ends
  const hdrLines = headings.map((h) => ({ line: h.line, level: h.level }));
  qs.forEach((q, k) => {
    const next = qs[k + 1]?.line ?? Infinity;
    let end = lines.length;
    const lim = q.pattern === 'QB' ? 4 : q.level;
    for (const h of hdrLines) {
      if (h.line > q.line && h.level <= lim) { end = Math.min(end, h.line - 1); break; }
    }
    end = Math.min(end, next - 1);
    q.end = end;
    // pinned qid: first non-blank line after the question line
    let j = q.line;
    while (j < lines.length && lines[j].trim() === '') j++;
    const m = j < lines.length ? QID.exec(lines[j].trim()) : null;
    q.qid = m ? m[1] : null;
    q.qidLine = m ? j + 1 : null;
  });
  return qs;
}

/** Fill in ids: pinned wins, else fallback with repeat suffix. */
export function withIds(path, qs) {
  const seen = new Map();
  for (const q of qs) {
    const n = normalize(q.question);
    const k = (seen.get(n) ?? 0) + 1;
    seen.set(n, k);
    q.pinned = !!q.qid;
    q.id = q.qid ?? fallbackId(path, q.question, k);
    q.fallbackId = fallbackId(path, q.question, k);
  }
  return qs;
}
