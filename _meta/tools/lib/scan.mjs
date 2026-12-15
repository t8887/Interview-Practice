import { headingPlain, slugs } from './slug.mjs';
import { parse as parseFm } from './frontmatter.mjs';

const FENCE_OPEN = /^[\s>]*(?:(?:[-*+]|\d+[.)])\s+)?(`{3,}|~{3,})(.*)$/;
const HEADING = /^ {0,3}(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/;

/**
 * One-pass line scanner shared by every tool.
 * info[i] (0-based) = { fm, fence, fenceOpen, fenceClose, comment, details (depth at line start), quote }
 */
export function scan(text) {
  const src = text.replace(/\r\n/g, '\n');
  const lines = src.split('\n');
  const fmRes = parseFm(src);
  const fmEnd = fmRes.hasFm ? fmRes.endLine : 0;
  const info = lines.map(() => ({ fm: false, fence: false, fenceOpen: false, fenceClose: false, comment: false, details: 0, quote: false }));
  const fences = [];
  const detailsBlocks = [];
  const detailsStack = [];
  let fence = null; // { ch, len, startIdx, lang }
  let inComment = false;
  let depth = 0;

  for (let i = 0; i < lines.length; i++) {
    const L = lines[i];
    const inf = info[i];
    if (i < fmEnd) { inf.fm = true; continue; }
    inf.details = depth;
    inf.quote = /^\s{0,3}>/.test(L);
    if (fence) {
      inf.fence = true;
      const m = FENCE_OPEN.exec(L);
      if (m && m[1][0] === fence.ch && m[1].length >= fence.len && m[2].trim() === '') {
        inf.fenceClose = true;
        fences.push({ start: fence.startIdx + 1, end: i + 1, lang: fence.lang, info: fence.info, ch: fence.ch, len: fence.len, details: fence.details, quote: fence.quote });
        fence = null;
      }
      continue;
    }
    if (inComment) {
      inf.comment = true;
      if (L.includes('-->')) inComment = false;
      continue;
    }
    const m = FENCE_OPEN.exec(L);
    if (m && !(m[1][0] === '`' && m[2].includes('`'))) {
      const infoStr = m[2].trim();
      fence = { ch: m[1][0], len: m[1].length, startIdx: i, info: infoStr, lang: infoStr.split(/\s+/)[0] || '', details: depth, quote: inf.quote };
      inf.fence = true;
      inf.fenceOpen = true;
      continue;
    }
    const ci = L.indexOf('<!--');
    if (ci >= 0 && !L.slice(ci).includes('-->')) { inComment = true; inf.comment = true; continue; }
    for (const mm of L.matchAll(/<details\b|<\/details\s*>/gi)) {
      if (mm[0][1] === '/') {
        depth = Math.max(0, depth - 1);
        const s = detailsStack.pop();
        if (s !== undefined) detailsBlocks.push({ start: s + 1, end: i + 1 });
      } else {
        depth += 1;
        detailsStack.push(i);
      }
    }
  }
  if (fence) fences.push({ start: fence.startIdx + 1, end: null, lang: fence.lang, info: fence.info, unclosed: true, ch: fence.ch, len: fence.len, details: fence.details, quote: fence.quote });
  const unclosedDetails = detailsStack.map((s) => s + 1);

  const headings = [];
  for (let i = 0; i < lines.length; i++) {
    const inf = info[i];
    if (inf.fm || inf.fence || inf.comment || inf.quote) continue;
    const m = HEADING.exec(lines[i]);
    if (m) headings.push({ line: i + 1, level: m[1].length, raw: m[2].trim(), text: headingPlain(m[2].trim()), inDetails: inf.details > 0 });
  }
  const sl = slugs(headings.map((h) => h.text));
  headings.forEach((h, k) => { h.slug = sl[k]; });
  return { lines, info, fences, detailsBlocks, unclosedDetails, headings, fm: fmRes, fmEnd, text: src };
}

/** Lines (0-based indexes) that are plain prose: not frontmatter, fence, comment. */
export const isProse = (inf) => !inf.fm && !inf.fence && !inf.comment;
