import { createHash } from 'node:crypto';

const DIFF_TAIL = /\s*`(?:Easy|Medium|Hard|Very Hard|Tricky)`\s*$/;
const PREFIXES = [
  /^[A-Z]\d{1,3}\s*[.:)·—–-]\s*/,
  /^Q\d*\s*[:.)]\s*/,
  /^Q\d+\s*[—–-]\s*/,
  /^(?:Puzzle|Problem|Question)\s*#?\d+\s*[—–:.-]\s*/i,
];

/** Strip markdown to rendered-ish plain text (shared by ids and cards). */
export function stripMd(s) {
  return s
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/`+/g, '')
    .replace(/\*+/g, '')
    .replace(/~~/g, '')
    .replace(/(^|[\s(])_+|_+(?=$|[\s).,;:!?])/g, '$1');
}

/** Normalise a question heading (or its text) for hashing. */
export function normalize(question) {
  let s = question.trim().replace(DIFF_TAIL, '');
  for (const p of PREFIXES) if (p.test(s)) { s = s.replace(p, ''); break; }
  return stripMd(s).toLowerCase().replace(/\s+/g, ' ').trim();
}

export function fallbackId(path, question, k = 1) {
  const suffix = k >= 2 ? `\n#${k}` : '';
  return createHash('sha1').update(`${path}\n${normalize(question)}${suffix}`).digest('hex').slice(0, 16);
}

/** Assign ids to an ordered list of {question} in one file, handling repeats. */
export function assignIds(path, questions) {
  const seen = new Map();
  return questions.map((q) => {
    const n = normalize(q);
    const k = (seen.get(n) ?? 0) + 1;
    seen.set(n, k);
    return fallbackId(path, q, k);
  });
}
