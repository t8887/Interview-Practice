// Parses every file the way the PrepVerse app will and writes _meta/restructure/cards.json (+ summary).
import fs from 'node:fs';
import { ROOT, headSha } from '../lib/git.mjs';
import { read, IGNORED_MD } from '../lib/files.mjs';
import { worktreeFiles } from '../lib/links.mjs';
import { scan } from '../lib/scan.mjs';
import { findQuestions, withIds } from '../lib/qblock.mjs';

export function collectCards() {
  const files = worktreeFiles().filter((p) => p.endsWith('.md') && !IGNORED_MD.some((r) => r.test(p)) && !/^_meta\/tools\//.test(p));
  const cards = [];
  for (const p of files) {
    const sc = scan(read(p));
    const qs = withIds(p, findQuestions(sc));
    for (const q of qs) {
      const body = sc.lines.slice(q.line, q.end);
      const text = body.join('\n');
      const detailsIdx = body.findIndex((l) => /^\s*<details/i.test(l));
      let answerText = '';
      if (detailsIdx >= 0) answerText = body.slice(detailsIdx).join('\n').replace(/<\/?(details|summary)[^>]*>/gi, '').trim();
      else answerText = body.filter((l) => !/^\s*(<!--|\*\*(Where asked|Why asked|Keyword flow|30-sec answer))/i.test(l)).join('\n').trim();
      const hasShort = /\*\*30-sec answer:\*\*/i.test(text) || /\*\*A\s*\(Short version/i.test(text);
      cards.push({ path: p, line: q.line, pattern: q.pattern, series: q.series, number: q.number, qid: q.id, pinned: q.pinned, question: q.question, hasAnswer: answerText.replace(/<summary>.*<\/summary>/i, '').trim().length > 0, hasShortAnswer: hasShort });
    }
  }
  return cards;
}

if (process.argv[1]?.endsWith('cards.mjs')) {
  const cards = collectCards();
  fs.writeFileSync(`${ROOT}/_meta/restructure/cards.json`, JSON.stringify({ version: 1, commit: headSha(), cards }, null, 1));
  const by = {};
  for (const c of cards) {
    const f = c.path.split('/')[0];
    const r = (by[f] ??= { cards: 0, answered: 0, short: 0, noQid: 0, legacy: 0 });
    r.cards++; if (c.hasAnswer) r.answered++; if (c.hasShortAnswer) r.short++; if (!c.pinned) r.noQid++; if (c.pattern !== 'V2') r.legacy++;
  }
  console.table(by);
  const tot = cards.length;
  console.log(`cards: ${tot} | answered ${cards.filter((c) => c.hasAnswer).length} | 30-sec ${cards.filter((c) => c.hasShortAnswer).length} | without pinned qid ${cards.filter((c) => !c.pinned).length} | legacy ${cards.filter((c) => c.pattern !== 'V2').length}`);
}
