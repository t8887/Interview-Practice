// Content-standard codemods (Part 8.5). Each step: (text, ctx) => text. Idempotent. Pure except frontmatter `updated` lookup via ctx.
import { scan } from './scan.mjs';
import { parse as parseFm, serialize } from './frontmatter.mjs';
import { findQuestions } from './qblock.mjs';
import { headingPlain } from './slug.mjs';

const EMOJI = /[\p{Extended_Pictographic}\u200d\ufe0f\u20e3]/gu;
const ACRONYMS = ['AWS', 'SQL', 'JWT', 'API', 'APIs', 'TDZ', 'DSA', 'LLD', 'CAP', 'ACID', 'HTTP', 'HTTPS', 'TCP', 'UDP', 'DNS', 'CDN', 'S3', 'SQS', 'SNS', 'IAM', 'VPC', 'RDS', 'ECS', 'EKS', 'MERN', 'RTK', 'JSON', 'YAML', 'CSS', 'HTML', 'DOM', 'OS', 'CPU', 'I/O', 'GC', 'V8', 'CI', 'CD', 'IaC', 'RAG', 'LLM', 'MCP', 'UPI', 'PII', 'TCS', 'STAR', 'HR', 'JS', 'TS', 'SRE', 'SSE', 'REST', 'GraphQL', 'ORM', 'SDK', 'AI', 'ML', 'UI', 'UX', 'SPA', 'SSR', 'JD', 'L1', 'L2', 'L3', 'LSA', 'PSP', 'KPI', 'SLA', 'SLO', 'ES6'];
const SERIES_LABEL = { P: 'Output puzzle', C: 'Coding problem', S: 'Scenario', T: 'Technical', M: 'Managerial', B: 'Behavioral', F: 'Finalised answer' };
const DIFFS = /`(Easy|Medium|Hard|Very Hard|Tricky)`/;

const stripMd = (s) => s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '').replace(/`/g, '').replace(/\*+/g, '').replace(/(^|\s)_+|_+(?=\s|$)/g, '$1').trim();

// ---------------------------------------------------------------- 1. whitespace + hard breaks
export function whitespace(text) {
  const sc = scan(text);
  const lines = sc.lines.map((l, i) => {
    const inf = sc.info[i];
    if (inf.fence || inf.fm) return l.replace(/\s+$/, '');
    // two-space hard break (prose, followed by another prose line) -> trailing backslash
    if (/\S {2,}$/.test(l) && !/^\s*(\||#|>?\s*$)/.test(l) && !inf.comment) {
      const nxt = sc.lines[i + 1];
      if (nxt !== undefined && nxt.trim() !== '' && !sc.info[i + 1].fence) return l.replace(/ {2,}$/, '') + '\\';
    }
    return l.replace(/\s+$/, '');
  });
  const out = [];
  let blank = 0;
  lines.forEach((l, i) => {
    const inFence = sc.info[i].fence;
    if (!inFence && l === '') { blank++; if (blank > 1) return; } else blank = 0;
    const prev = out[out.length - 1];
    if (!inFence && prev !== undefined && /^\s*\|/.test(prev) && l !== '' && !/^\s*\|/.test(l) && !sc.info[i - 1]?.fence) out.push('');
    out.push(l);
  });
  return out.join('\n').replace(/\n*$/, '\n');
}

// ---------------------------------------------------------------- 3. headings
function sentenceCase(t) {
  const letters = t.replace(/[^A-Za-z]/g, '');
  if (letters.length < 4 || letters !== letters.toUpperCase()) return t;
  const keep = new Map(ACRONYMS.map((a) => [a.toLowerCase(), a]));
  const lower = t.toLowerCase().replace(/[a-z][a-z0-9/']*/g, (w) => keep.get(w) ?? w);
  const orig = [...t.matchAll(/[A-Z]+\d+[A-Z\d]*/g)].map((m) => m[0]);
  let out = lower;
  for (const o of orig) out = out.replace(new RegExp(o.toLowerCase(), 'g'), o);
  return out.replace(/[a-z]/, (c) => c.toUpperCase());
}
export function cleanHeadingText(raw) {
  let t = raw.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(EMOJI, '').replace(/\*\*(.*?)\*\*/g, '$1').replace(/__(.*?)__/g, '$1');
  t = t.replace(/\s+/g, ' ').trim().replace(/\s*[—–:-]+\s*$/, '').replace(/^[—–:-]+\s*/, '').trim();
  return sentenceCase(t);
}
export function headings(text, ctx) {
  const sc = scan(text);
  const lines = sc.lines.slice();
  const hs = sc.headings.filter((h) => !h.inDetails);
  const map = []; // [oldSlug, newSlug] by heading order (filled by caller after rescan)
  let seenH1 = false, prev = 0;
  let fmTitle = sc.fm.data?.title ?? sc.fm.data?.topic ?? null;
  for (const h of hs) {
    let level = h.level;
    if (level === 1) { if (seenH1) level = 2; seenH1 = true; }
    if (prev && level > prev + 1) level = prev + 1;
    if (!prev && level > 1 && !seenH1) { /* first heading is deeper than H1: handled below by inserting H1 */ }
    prev = level;
    const raw = lines[h.line - 1].replace(/^ {0,3}#{1,6}[ \t]+/, '').replace(/[ \t]+#+[ \t]*$/, '');
    const nt = cleanHeadingText(raw) || raw;
    lines[h.line - 1] = `${'#'.repeat(level)} ${nt}`;
  }
  let out = lines.join('\n');
  const sc2 = scan(out);
  if (!sc2.headings.some((h) => h.level === 1)) {
    const title = ctx.title ?? (fmTitle ? cleanHeadingText(String(fmTitle)) : ctx.stem);
    const l2 = out.split('\n');
    const at = sc2.fmEnd;
    l2.splice(at, 0, ...(l2[at]?.trim() === '' ? [] : ['']), `# ${title}`, '');
    out = l2.join('\n');
  }
  return out;
}

// ---------------------------------------------------------------- 4. fences
const LANG_ALIAS = { javascript: 'js', typescript: 'ts', node: 'js', nodejs: 'js', shell: 'bash', sh: 'bash', zsh: 'bash', console: 'bash', yml: 'yaml', plaintext: 'text', txt: 'text', pwsh: 'powershell', ps1: 'powershell', dockerfile: 'dockerfile', md: 'markdown' };
function guessLang(body) {
  const b = body.join('\n');
  if (/[─│┌┐└┘├┤┬┴┼→←↑↓▼▲╔═╗║╚╝]/.test(b) && !/[;{}]\s*$/m.test(b)) return 'text';
  if (/^\s*[{[]/.test(b) && /"\s*:/.test(b) && !/\b(function|const|let|=>)\b/.test(b)) return 'json';
  if (/^\s*(\$ |npm |npx |yarn |git |docker |kubectl |curl |aws |cd |mkdir |export )/m.test(b)) return 'bash';
  if (/^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|WITH)\b/im.test(b) && /\b(FROM|INTO|TABLE|SET|VALUES|WHERE)\b/i.test(b)) return 'sql';
  if (/\b(const|let|var|function|class|import|export|=>|console\.log|require\()/.test(b)) return /:\s*(string|number|boolean)\b|interface\s|<T>|\bas\s+\w+/.test(b) ? 'ts' : 'js';
  return 'text';
}
export function fences(text) {
  const sc = scan(text);
  const lines = sc.lines.slice();
  for (const f of sc.fences) {
    const open = lines[f.start - 1];
    const m = /^([\s>]*(?:(?:[-*+]|\d+[.)])\s+)?)(`{3,}|~{3,})\s*(.*)$/.exec(open);
    if (!m) continue;
    let lang = (f.lang || '').toLowerCase();
    const rest = f.info.split(/\s+/).slice(1).join(' ');
    const bodyLines = f.end ? lines.slice(f.start, f.end - 1) : lines.slice(f.start);
    if (!lang) lang = guessLang(bodyLines);
    lang = LANG_ALIAS[lang] ?? lang;
    const fenceStr = m[2][0] === '~' ? '`'.repeat(Math.max(3, m[2].length)) : m[2];
    lines[f.start - 1] = `${m[1]}${fenceStr}${lang}${rest ? ' ' + rest : ''}`;
    if (f.end && m[2][0] === '~') lines[f.end - 1] = lines[f.end - 1].replace(/~+/, fenceStr);
  }
  return lines.join('\n');
}

// ---------------------------------------------------------------- 5. details
export function details(text) {
  const sc = scan(text);
  const out = [];
  const L = sc.lines;
  for (let i = 0; i < L.length; i++) {
    const inf = sc.info[i];
    const line = L[i];
    if (inf.fence || inf.fm || inf.comment) { out.push(line); continue; }
    // <details><summary>X</summary> rest
    let m = /^(\s*)<details([^>]*)>\s*<summary>(.*?)<\/summary>\s*(.*)$/i.exec(line);
    if (m) {
      out.push(`${m[1]}<details${m[2]}>`, `${m[1]}<summary>${m[3].trim()}</summary>`, '');
      if (m[4].trim()) out.push(m[4]);
      continue;
    }
    m = /^(\s*)<summary>(.*?)<\/summary>\s*(.*)$/i.exec(line);
    if (m) {
      out.push(`${m[1]}<summary>${m[2].trim()}</summary>`);
      if (m[3].trim()) { out.push('', m[3]); } else if (L[i + 1] !== undefined && L[i + 1].trim() !== '') out.push('');
      else if (L[i + 1] !== undefined) { out.push(''); i++; }
      continue;
    }
    if (/^\s*<\/details>\s*$/i.test(line)) {
      if (out.length && out[out.length - 1].trim() !== '') out.push('');
      out.push(line.trim() ? line.replace(/^\s+/, '') : line);
      continue;
    }
    out.push(line);
  }
  return out.join('\n').replace(/\n{3,}/g, (m) => m); // blank-run collapse is done by whitespace()
}

// ---------------------------------------------------------------- 7. inline HTML
export function inlineHtml(text) {
  const sc = scan(text);
  const lines = sc.lines.slice();
  const ALLOWED = /^(details|summary|br|kbd|sup|sub|picture|source|img)$/i;
  for (let i = 0; i < lines.length; i++) {
    const inf = sc.info[i];
    if (inf.fence || inf.fm || inf.comment) continue;
    let l = lines[i];
    if (/^\s*<!--/.test(l)) continue;
    const parts = l.split(/(`[^`]*`)/);
    const inTable = /^\s*\|/.test(l);
    l = parts.map((p, k) => {
      if (k % 2 === 1) return p;
      p = p.replace(/<a\s+(?:id|name)="[^"]*"\s*><\/a>/gi, '');
      p = p.replace(/<(b|strong)>(.*?)<\/\1>/gi, '**$2**').replace(/<(i|em)>(.*?)<\/\1>/gi, '_$2_');
      if (!inTable) p = p.replace(/<br\s*\/?>\s*$/i, '\\').replace(/<br\s*\/?>/gi, '\\\n');
      // bare <Word> / </Word> placeholders and generics outside code
      p = p.replace(/<\/?([A-Za-z][A-Za-z0-9_.,\s|&-]*)(?:\s[^>]*)?>/g, (m, tag) => {
        const name = tag.trim().split(/[\s/]/)[0];
        if (ALLOWED.test(name)) return m;
        if (/^(a|p|div|span|table|tr|td|th|ul|ol|li|h\d|code|pre|strong|em|b|i|center|hr|font|img)$/i.test(name) && /\s|\/?>$/.test(m) && /=|^<\/?\w+>$/.test(m) && /^(a|p|div|span|center|font|hr)$/i.test(name)) return m;
        if (/^https?:|^mailto:/.test(tag) || /^[\w.+-]+@/.test(tag)) return m; // autolinks
        if (/^\/?(a|p|div|span|table|tbody|thead|tr|td|th|ul|ol|li|h[1-6]|pre|code|center|font|hr)$/i.test(tag.trim())) return m;
        return `\`${m}\``;
      });
      return p;
    }).join('');
    lines[i] = l;
  }
  return lines.join('\n');
}

// ---------------------------------------------------------------- 9. links
export function links(text, ctx) {
  const sc = scan(text);
  const lines = sc.lines.slice();
  for (let i = 0; i < lines.length; i++) {
    const inf = sc.info[i];
    if (inf.fence || inf.fm || inf.comment) continue;
    lines[i] = lines[i].split(/(`[^`]*`)/).map((p, k) => {
      if (k % 2) return p;
      // wikilinks
      p = p.replace(/\[\[([^\]|#]+)(?:#([^\]|]+))?(?:\|([^\]]+))?\]\]/g, (m, name, frag, label) => {
        const target = ctx.stemIndex?.get(name.trim().toLowerCase());
        const text2 = (label ?? name).trim();
        if (!target) { ctx.log?.(`wikilink unresolved: ${name}`); return text2; }
        return `[${text2}](${ctx.rel(target)}${frag ? '#' + frag.trim().toLowerCase().replace(/\s+/g, '-') : ''})`;
      });
      // absolute links to this repo
      p = p.replace(/\]\(https?:\/\/github\.com\/t8887\/interview-practice\/(?:blob|tree)\/[^/]+\/([^)#\s]+)(#[^)\s]*)?\)/g, (m, path, frag) => `](${ctx.rel(decodeURI(path))}${frag ?? ''})`);
      return p;
    }).join('');
  }
  return lines.join('\n');
}

// ---------------------------------------------------------------- 6. question blocks
const LABEL = /^\*\*(Where asked|Why asked|Keyword flow|30-sec answer)\s*:?\*\*\s*:?\s*(.*)$/i;
const FOLLOW = /^\*\*(Follow-?ups?|Likely follow-?ups?|Follow-?up traps(?: to expect)?)\s*:?\*\*\s*:?\s*$/i;
const ASKED_TAIL = /\s*\((?:asked\s+(?:at|by|in)|where asked)\s*:?\s*([^)]+)\)\s*$/i;

function unquoteLeading(rest) {
  // strip label and unquote the first contiguous blockquote group
  let i = 0;
  while (i < rest.length && rest[i].trim() === '') i++;
  if (i < rest.length && /^\s*>/.test(rest[i])) {
    let j = i;
    while (j < rest.length && (/^\s*>/.test(rest[j]))) j++;
    const grp = rest.slice(i, j).map((l) => l.replace(/^\s*>\s?/, ''));
    rest = [...rest.slice(0, i), ...grp, ...rest.slice(j)];
  }
  // strip leading answer label
  for (let k = 0; k < rest.length; k++) {
    if (rest[k].trim() === '') continue;
    rest[k] = rest[k].replace(/^\s*(?:\*\*)?(?:Expected\s+)?(?:A|Answer)\s*(?:\([^)]*\))?\s*:(?:\*\*)?\s*/i, (m) => (/\bshort|use this first/i.test(m) ? m : ''));
    break;
  }
  return rest;
}

export function questions(text, ctx) {
  const sc = scan(text);
  const qs = findQuestions(sc);
  if (!qs.length) return { text, series: {} };
  const lines = sc.lines;
  const nonHq = qs.filter((q) => q.pattern !== 'HQ').length;
  const hqBank = nonHq >= 3 || qs.filter((q) => q.pattern === 'HQ').length >= 3;
  const used = qs.filter((q) => q.pattern !== 'HQ' || hqBank);
  const maxNum = {};
  for (const q of used) if (q.number) maxNum[q.series] = Math.max(maxNum[q.series] ?? 0, q.number);
  const seriesUsed = {};
  // parent heading level for each question line
  const hs = sc.headings.filter((h) => !h.inDetails);
  const qLines = new Set(used.map((q) => q.line));
  const parentLevel = (line) => { let lv = 1; for (const h of hs) { if (h.line >= line) break; if (!qLines.has(h.line)) lv = h.level; } return lv; };

  const repl = []; // {start, end, out[]}
  for (const q of used) {
    if (q.pattern === 'V2' && q.alreadyCanonicalChecked) continue;
    let question = q.question;
    let asked = null;
    const am = ASKED_TAIL.exec(question);
    if (am) { asked = am[1].trim(); question = question.replace(ASKED_TAIL, '').trim(); }
    question = question.replace(/\*\*/g, '').trim();
    let number = q.number;
    if (!number) number = (maxNum[q.series] = (maxNum[q.series] ?? 0) + 1);
    const level = Math.min(4, Math.max(2, parentLevel(q.line) + 1));
    const diff = q.difficulty ? ` \`${q.difficulty}\`` : '';
    const heading = `${'#'.repeat(level)} ${q.series}${number}. ${question}${diff}`;
    seriesUsed[q.series] = true;
    let body = lines.slice(q.line, q.end); // after the question line
    // drop an existing qid comment (kept elsewhere)
    const qidLine = body.findIndex((l) => /^\s*<!--\s*qid:/.test(l));
    let qid = null;
    if (qidLine >= 0 && body.slice(0, qidLine).every((l) => l.trim() === '')) { qid = body[qidLine].trim(); body.splice(qidLine, 1); }
    // trim trailing hr / blank
    while (body.length && /^(\s*|-{3,}|\*{3,})$/.test(body[body.length - 1])) body.pop();
    while (body.length && body[0].trim() === '') body.shift();
    // blockquoted answers: unquote every group outside fences when the block uses an answer label
    if (!body.some((l) => /^\s*<details/i.test(l)) && body.some((l) => /^\s*>\s*(\*\*)?(A|Answer|Expected Answer)\b/i.test(l))) {
      const usc = scan(body.join('\n'));
      body = body.map((l, i) => (!usc.info[i].fence && /^\s*>/.test(l) ? l.replace(/^\s*>\s?/, '') : l));
    }
    // headings inside the answer -> bold labels (outside fences)
    const bsc = scan(body.join('\n'));
    body = body.map((l, i) => (!bsc.info[i].fence && /^ {0,3}#{1,6}\s+\S/.test(l) ? l.replace(/^ {0,3}#{1,6}\s+(.*?)\s*#*\s*$/, (m, t) => `**${cleanHeadingText(t)}**`) : l));
    // "what is the output?" style: the leading code block is question material (stays visible)
    let lead = [];
    if (!body.some((l) => /^\s*<details/i.test(l)) && /output|print|predict|what (will|does|happens)|console\.log/i.test(question)) {
      const lsc = scan(body.join('\n'));
      const first = body.findIndex((l) => l.trim() !== '');
      const f0 = lsc.fences.find((f) => f.start === first + 1 && f.end);
      if (f0) { lead = body.slice(first, f0.end); body = [...body.slice(0, first), ...body.slice(f0.end)]; }
    }
    const sc2 = scan(body.join('\n'));
    // split: visible labelled lines, existing details, rest
    const visible = { 'where asked': null, 'why asked': null, '30-sec answer': null, 'keyword flow': null };
    if (asked) visible['where asked'] = asked;
    let pre = [], rest = [];
    let detailsBody = null, detailsSummary = 'Answer';
    const extra = [];
    for (let i = 0; i < body.length; i++) {
      const inf = sc2.info[i];
      const l = body[i];
      if (!inf.fence && inf.details === 0 && /^\s*<details/i.test(l)) {
        // collect the details block
        const blk = sc2.detailsBlocks.find((b) => b.start === i + 1);
        const end = blk ? blk.end : body.length;
        const chunk = body.slice(i, end);
        const sm = /<summary>(.*?)<\/summary>/i.exec(chunk.slice(0, 3).join(' '));
        const inner = chunk.filter((x, k) => k > 0 && k < chunk.length - 1 && !/^\s*<summary>.*<\/summary>\s*$/i.test(x));
        if (detailsBody === null) { detailsBody = inner; if (sm) detailsSummary = sm[1].trim(); pre = rest; rest = []; }
        else extra.push(['**' + (sm ? sm[1].trim() : 'More') + '**', '', ...inner]);
        i = end - 1;
        continue;
      }
      const lm = !inf.fence && inf.details === 0 ? LABEL.exec(l.trim()) : null;
      if (lm) {
        const key = lm[1].toLowerCase();
        let val = lm[2].trim();
        // value may continue on following non-blank lines
        while (i + 1 < body.length && body[i + 1].trim() !== '' && !/^\s*(\*\*|[-*]\s|>|#|```)/.test(body[i + 1]) && !LABEL.test(body[i + 1].trim())) { val += ' ' + body[i + 1].trim(); i++; }
        if (key === 'where asked' && visible[key]) val = `${val}${val ? ', ' : ''}${visible[key]}`;
        visible[key] = val;
        continue;
      }
      if (!inf.fence && /^\s*>?\s*📌\s*Asked at:/i.test(l)) { const v = l.replace(/^\s*>?\s*📌\s*Asked at:\s*/i, '').trim(); visible['where asked'] = visible['where asked'] ? `${visible['where asked']}, ${v}` : v; continue; }
      rest.push(l);
    }
    let answer;
    let before = [];
    if (detailsBody !== null) {
      before = pre.concat([]); // material before the details block
      answer = [...detailsBody];
      // anything after the details block goes inside the answer
      if (rest.length) { answer.push('', ...rest); }
    } else {
      answer = rest;
    }
    for (const e of extra) answer.push('', ...e);
    // clean answer
    while (answer.length && answer[0].trim() === '') answer.shift();
    while (answer.length && answer[answer.length - 1].trim() === '') answer.pop();
    if (detailsBody === null) answer = unquoteLeading(answer);
    // **A (Short version ...):** paragraph -> 30-sec answer
    for (let i = 0; i < answer.length; i++) {
      const m = /^\*\*A\s*\((?:Short version[^)]*)\)\s*:?\*\*\s*:?\s*(.*)$/i.exec(answer[i].trim());
      if (m) {
        let v = m[1]; let j = i + 1;
        while (j < answer.length && answer[j].trim() !== '' && !/^\s*(\*\*|[-*]\s|>|```)/.test(answer[j])) { v += ' ' + answer[j].trim(); j++; }
        if (!visible['30-sec answer']) visible['30-sec answer'] = v.replace(/^>\s*/, '').trim();
        answer.splice(i, j - i);
        break;
      }
    }
    // normalise follow-up labels
    answer = answer.map((l) => (FOLLOW.test(l.trim()) ? '**Likely follow-ups:**' : l));
    while (answer.length && answer[0].trim() === '') answer.shift();
    const out = [heading, ''];
    if (qid) out.push(qid, '');
    const beforeTrim = [...before, ...(lead.length ? ['', ...lead] : [])].join('\n').trim();
    if (beforeTrim) out.push(beforeTrim, '');
    for (const [k, label] of [['where asked', 'Where asked'], ['why asked', 'Why asked'], ['30-sec answer', '30-sec answer'], ['keyword flow', 'Keyword flow']]) {
      if (visible[k]) out.push(`**${label}:** ${visible[k]}`, '');
    }
    if (answer.some((l) => l.trim() !== '')) {
      out.push('<details>', `<summary>${detailsSummary}</summary>`, '', ...answer, '', '</details>', '');
    }
    repl.push({ start: q.line, end: q.end, out });
  }
  // apply replacements bottom-up
  const res = lines.slice();
  for (const r of repl.sort((a, b) => b.start - a.start)) {
    res.splice(r.start - 1, r.end - r.start + 1, ...r.out);
  }
  const series = {};
  for (const s of Object.keys(seriesUsed)) if (s !== 'Q') series[s] = (s === 'B' && /particle41/.test(ctx.path)) ? 'Bug hunt' : SERIES_LABEL[s] ?? s;
  return { text: res.join('\n'), series };
}

// ---------------------------------------------------------------- 2. frontmatter
const LEVELS = ['beginner', 'intermediate', 'advanced', 'expert', 'reference'];
const STATUSES = ['todo', 'draft', 'solid', 'mastered', 'active'];
function firstSentence(text) {
  const sc = scan(text);
  // only the intro: between the H1 and the next heading
  const h1 = sc.headings.find((h) => h.level === 1);
  const nextH = sc.headings.find((h) => h.line > (h1?.line ?? 0));
  const stop = nextH ? nextH.line - 1 : sc.lines.length;
  for (let i = h1 ? h1.line : 0; i < stop; i++) {
    const inf = sc.info[i];
    if (inf.fm || inf.fence || inf.comment) continue;
    const l = sc.lines[i].trim();
    if (!l || /^(#|>|\||[-*+]\s|\d+[.)]\s|<|!\[|\[!|---|===)/.test(l)) continue;
    let para = l;
    for (let j = i + 1; j < sc.lines.length && sc.lines[j].trim() !== '' && !/^(#|>|\||```|<)/.test(sc.lines[j].trim()); j++) para += ' ' + sc.lines[j].trim();
    const s = stripMd(para).replace(/\s+/g, ' ');
    const m = /^(.{20,}?[.!?])(\s|$)/.exec(s);
    let d = m ? m[1] : s;
    if (d.length > 160) d = d.slice(0, 157).replace(/\s+\S*$/, '') + '…';
    if (d.length >= 15) return d;
  }
  return null;
}
export function frontmatter(text, ctx, seriesMap = {}) {
  const fm = parseFm(text);
  const data = { ...(fm.data ?? {}) };
  const body = fm.hasFm ? fm.body : text;
  const sc = scan(body);
  const h1 = sc.headings.find((h) => h.level === 1);
  if (data.topic && !data.title) data.title = data.topic;
  delete data.topic;
  const title = h1 ? stripMd(h1.raw) : String(data.title ?? ctx.stem);
  data.title = title;
  if (!data.description) data.description = firstSentence(body) ?? `Notes on ${title}.`;
  else data.description = String(data.description).replace(/\s+/g, ' ').slice(0, 160);
  // tags
  let tags = Array.isArray(data.tags) ? data.tags.map((t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).filter(Boolean) : [];
  if (!tags.length) {
    tags = [ctx.folderTag];
    for (const w of ctx.nameWords) if (!tags.includes(w) && tags.length < 4) tags.push(w);
    if (tags.length < 2) tags.push(ctx.kindTag);
  }
  data.tags = [...new Set(tags)].slice(0, 6);
  if (ctx.needsLevel) {
    let lv = String(data.level ?? '').toLowerCase();
    if (!LEVELS.includes(lv)) { if (/senior|expert|deep/.test(lv)) lv = 'advanced'; else lv = ctx.defaultLevel; }
    data.level = lv;
  } else if (data.level && !LEVELS.includes(String(data.level).toLowerCase())) delete data.level;
  if (ctx.needsStatus) {
    let st = String(data.status ?? '').toLowerCase();
    if (!STATUSES.includes(st)) st = ctx.defaultStatus;
    data.status = st;
  }
  data.updated = ctx.updated ?? data.updated ?? new Date().toISOString().slice(0, 10);
  if (Object.keys(seriesMap).length) data.series = { ...(data.series ?? {}), ...seriesMap };
  return serialize(data) + '\n' + body.replace(/^\n+/, '');
}
