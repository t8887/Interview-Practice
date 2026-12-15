// Repairs links after merges/conversions/splits:
//  1. retargets links to removed files (RETARGET table) and folder links -> folder README.md
//  2. repairs broken #anchors by fuzzy heading match (same file, or siblings of a split index), incl. <a id> ids from the baseline
// usage: node bin/relink.mjs [--dry]
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT } from '../lib/git.mjs';
import { read, write, exists, IGNORED_MD } from '../lib/files.mjs';
import { scan } from '../lib/scan.mjs';
import { worktreeFiles } from '../lib/links.mjs';

const posix = path.posix;
const DRY = process.argv.includes('--dry');
const RETARGET = {
  '01-JavaScript/05-tricky-output-puzzles.md': '01-JavaScript/05-output-puzzles.md',
  '01-JavaScript/06-answers.md': '01-JavaScript/05-output-puzzles.md',
  '01-JavaScript/Practice/1.js': '01-JavaScript/practice/01-scratchpad.md',
  '01-JavaScript/Practice/debounce-throttle.js': '01-JavaScript/practice/02-debounce-throttle.md',
  '02-TypeScript/Practice/Test.ts': '02-TypeScript/practice/01-scratchpad.md',
  '16-DSA-Practice/design/lru-cache.js': '16-DSA-Practice/design/01-lru-cache.md',
  '16-DSA-Practice/design/lfu-cache.js': '16-DSA-Practice/design/02-lfu-cache.md',
  '16-DSA-Practice/design/trie.js': '16-DSA-Practice/design/03-trie.md',
};
const files = new Set(worktreeFiles());
const dirs = new Set();
for (const p of files) { let d = posix.dirname(p); while (d && d !== '.') { dirs.add(d); d = posix.dirname(d); } }
const mdAll = [...files].filter((p) => p.endsWith('.md') && !IGNORED_MD.some((r) => r.test(p)));
const cache = new Map();
const scanOf = (p) => { if (!cache.has(p)) cache.set(p, scan(read(p))); return cache.get(p); };
const toks = (s) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);

// baseline <a id> ids -> heading text
const idHeading = new Map();
try {
  const hits = execFileSync('git', ['grep', '-l', '<a id=', 'pre-restructure-v2', '--', '*.md'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
  for (const h of hits) {
    const text = execFileSync('git', ['show', h], { cwd: ROOT, encoding: 'utf8' }).replace(/\r\n/g, '\n').split('\n');
    text.forEach((l, i) => {
      for (const m of l.matchAll(/<a\s+id="([^"]+)"/g)) {
        const nxt = [l.replace(/<a[^>]*><\/a>/g, ''), ...text.slice(i + 1, i + 4)].find((x) => /^#{1,6}\s/.test(x.trim()));
        if (nxt) idHeading.set(m[1], nxt.replace(/^#+\s*/, ''));
      }
    });
  }
} catch {}

function siblings(target) {
  const sc = scanOf(target);
  const dir = posix.dirname(target);
  if (posix.basename(target) === 'README.md' && sc.fm.data?.title && [...files].some((f) => posix.dirname(f) === dir && f !== target && /^---\npart:|\npart: "?\d+\/\d+/.test(read(f).slice(0, 600)))) {
    return [...files].filter((f) => posix.dirname(f) === dir && f.endsWith('.md'));
  }
  return [target];
}

function findHeading(frag, scope) {
  const want = idHeading.has(frag) ? toks(idHeading.get(frag)) : toks(frag);
  if (!want.length) return null;
  const exact = [], prefix = [];
  for (const f of scope) {
    for (const h of scanOf(f).headings) {
      const t = toks(h.text);
      if (t.join(' ') === want.join(' ')) exact.push({ f, h });
      else if (t.join(' ').startsWith(want.join(' '))) prefix.push({ f, h });
    }
  }
  if (exact.length === 1) return exact[0];
  if (!exact.length && prefix.length === 1) return prefix[0];
  return null;
}

const LINK = /(\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g;
let nRetarget = 0, nFolder = 0, nAnchor = 0, nUnfixed = 0;
for (const f of mdAll) {
  const sc = scanOf(f);
  const lines = sc.lines.slice();
  let changed = false;
  lines.forEach((L, i) => {
    if (sc.info[i].fence || sc.info[i].fm) return;
    // drop obsolete questions.json links like " · [JSON](./x/questions.json)"
    let out = L.replace(/\s*·\s*\[JSON\]\([^)]*questions\.json\)/g, () => { nRetarget++; return ''; });
    out = out.replace(LINK, (m, a, t, c) => {
      if (/^(https?:|mailto:|tel:|\/\/|data:)/i.test(t)) return m;
      let [p, frag] = t.split('#');
      let dec = p; try { dec = decodeURI(p); } catch {}
      let target = !p ? f : posix.normalize(posix.join(posix.dirname(f), dec));
      let newLink = null;
      if (p) {
        const key = target.replace(/\/$/, '');
        if (RETARGET[key]) { target = RETARGET[key]; newLink = posix.relative(posix.dirname(f), target) || posix.basename(target); nRetarget++; }
        else if (!files.has(key) && dirs.has(key) && files.has(`${key}/README.md`)) { target = `${key}/README.md`; newLink = posix.relative(posix.dirname(f), target); nFolder++; }
        if (newLink && !newLink.startsWith('.')) newLink = './' + newLink;
      }
      let outFrag = frag;
      if (frag && target.endsWith('.md') && files.has(target)) {
        const slugs = new Set(scanOf(target).headings.map((h) => h.slug));
        let fr = frag; try { fr = decodeURIComponent(frag); } catch {}
        const hasId = scanOf(target).lines.some((l) => l.includes(`id="${fr}"`));
        if (!slugs.has(fr) && !hasId) {
          const hit = findHeading(fr, siblings(target));
          if (hit) {
            outFrag = hit.h.slug;
            nAnchor++;
            if (hit.f !== target) { const rel = posix.relative(posix.dirname(f), hit.f) || posix.basename(hit.f); newLink = rel.startsWith('.') ? rel : './' + rel; if (!p) newLink = rel.startsWith('.') ? rel : './' + rel; }
          } else if (RETARGET[target] === undefined) nUnfixed++;
        }
      }
      if (newLink == null && outFrag === frag) return m;
      const base = newLink ?? p;
      const res = a + base + (outFrag !== undefined ? '#' + outFrag : '') + c;
      return res;
    });
    if (out !== L) { lines[i] = out; changed = true; }
  });
  if (changed && !DRY) write(f, lines.join('\n'));
}
console.log(`retargeted ${nRetarget}, folder->README ${nFolder}, anchors repaired ${nAnchor}, anchors unfixed ${nUnfixed}${DRY ? ' (dry)' : ''}`);
