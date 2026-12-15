import { mdFiles, read, IGNORED_MD } from '../lib/files.mjs';
import { scan } from '../lib/scan.mjs';
import { findQuestions } from '../lib/qblock.mjs';
import { wordCounts } from '../lib/fp.mjs';

const files = mdFiles().filter((p) => !p.startsWith('.claude/') && p !== 'CLAUDE.md' && !/^_meta\/(restructure|tools)\//.test(p));
const t = { files: files.length, words: 0, fences: 0, noLang: 0, mermaid: 0, details: 0, detailsNoBlank: 0, headings: 0, emojiHeadings: 0, boldHeadings: 0, relLinks: 0, wikilinks: 0, hardBreaks: 0, tables: 0, noH1: 0, multiH1: 0, fm: 0 };
const q = {};
const emoji = /\p{Extended_Pictographic}/u;
for (const p of files) {
  const text = read(p);
  const sc = scan(text);
  t.words += Object.values(wordCounts(sc)).reduce((a, b) => a + b, 0);
  t.fences += sc.fences.length;
  t.noLang += sc.fences.filter((f) => !f.lang).length;
  t.mermaid += sc.fences.filter((f) => f.lang === 'mermaid').length;
  t.details += sc.detailsBlocks.length;
  sc.lines.forEach((l, i) => {
    if (sc.info[i].fence || sc.info[i].fm) return;
    if (/<\/summary>\s*$/.test(l) && sc.lines[i + 1]?.trim() !== '') t.detailsNoBlank++;
    if (/\[\[[^\]]+\]\]/.test(l)) t.wikilinks++;
    if (/\S {2,}$/.test(l) && !/^\s*[|#]/.test(l)) t.hardBreaks++;
    if (/^\s*\|?\s*:?-{3,}:?\s*\|/.test(l)) t.tables++;
    t.relLinks += [...l.matchAll(/\]\((?!https?:|#|mailto:)[^)\s]+\)/g)].length;
  });
  t.headings += sc.headings.length;
  t.emojiHeadings += sc.headings.filter((h) => emoji.test(h.raw)).length;
  t.boldHeadings += sc.headings.filter((h) => /\*\*/.test(h.raw)).length;
  const h1 = sc.headings.filter((h) => h.level === 1).length;
  if (h1 === 0) t.noH1++; else if (h1 > 1) t.multiH1++;
  if (sc.fm.hasFm) t.fm++;
  for (const x of findQuestions(sc)) q[x.pattern] = (q[x.pattern] ?? 0) + 1;
}
console.log(JSON.stringify({ ...t, questions: q }, null, 1));
