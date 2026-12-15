import test from 'node:test';
import assert from 'node:assert/strict';
import { scan } from '../lib/scan.mjs';
import { classify, findQuestions, withIds } from '../lib/qblock.mjs';
import { normalize, fallbackId } from '../lib/ids.mjs';
import * as fm from '../lib/frontmatter.mjs';
import { codeBlocks, wordCounts } from '../lib/fp.mjs';

test('scanner: fences in lists, quotes and details are tracked', () => {
  const t = '# T\n\n- item\n  ```js\n  # not heading\n  ```\n\n> ```sh\n> # nope\n> ```\n\n<details><summary>x</summary>\n\n```text\n## no\n```\n\n</details>\n\n## Real\n';
  const sc = scan(t);
  assert.deepEqual(sc.headings.map((h) => h.text), ['T', 'Real']);
  assert.equal(sc.fences.length, 3);
  assert.equal(sc.detailsBlocks.length, 1);
});

test('scanner: split details and unclosed details', () => {
  const sc = scan('<details>\n<summary>A</summary>\n\nbody\n');
  assert.equal(sc.unclosedDetails.length, 1);
});

test('scanner: heading slugs repeat with -1', () => {
  const sc = scan('# A\n## Same\n## Same\n');
  assert.deepEqual(sc.headings.map((h) => h.slug), ['a', 'same', 'same-1']);
});

test('classify: legacy and canonical patterns', () => {
  assert.equal(classify('### Q1: Is Node single-threaded?').pattern, 'QH');
  assert.equal(classify('### Q1 — Explain the event loop `Medium`').difficulty, 'Medium');
  assert.equal(classify('### F1 · Explain your experience').series, 'F');
  assert.equal(classify('**Q: What is 401 vs 403?**').pattern, 'QB');
  assert.equal(classify('### What is middleware?').pattern, 'HQ');
  assert.equal(classify('### Puzzle 7 — Output').series, 'P');
  assert.equal(classify('### Problem 51 — Two sum').series, 'C');
  const c = classify('### Q7. What does `process.nextTick` do? `Hard`');
  assert.equal(c.pattern, 'V2'); assert.equal(c.number, 7); assert.equal(c.difficulty, 'Hard');
  assert.equal(classify('## Intro'), null);
});

test('LN needs three same-letter headings', () => {
  const two = '# T\n\n### L1 — Round one\n\ntext\n\n### L2 — Round two\n';
  assert.equal(findQuestions(two).length, 0);
  const three = '# T\n\n### B1 · a\n\n### B2 · b\n\n### B3 · c\n';
  assert.equal(findQuestions(three).length, 3);
});

test('question blocks end at the next heading of level <= question level; qid is read', () => {
  const t = '# T\n\n### Q1. One\n\n<!-- qid: 3f9c2a7d10b4e6a1 -->\n\nbody\n\n#### sub\n\nmore\n\n### Q2. Two\n\n## Next\n';
  const qs = findQuestions(t);
  assert.equal(qs.length, 2);
  assert.equal(qs[0].qid, '3f9c2a7d10b4e6a1');
  assert.equal(qs[0].end, 12);
});

test('ids: normalise, repeat suffix, pinned wins', () => {
  assert.equal(normalize('Q3. What is **the** `output`? `Easy`'), 'what is the output?');
  const a = fallbackId('x.md', 'What is the output?', 1);
  const b = fallbackId('x.md', 'What is the output?', 2);
  assert.notEqual(a, b);
  assert.match(a, /^[0-9a-f]{16}$/);
  const qs = withIds('x.md', findQuestions('# T\n\n### Q1. What is the output?\n\n### Q2. What is the output?\n'));
  assert.equal(qs[0].id, a);
  assert.equal(qs[1].id, b);
});

test('frontmatter keeps date strings and orders keys', () => {
  const r = fm.parse('---\nupdated: 2026-12-15\ntitle: X\n---\n\n# X\n');
  assert.equal(r.data.updated, '2026-12-15');
  assert.ok(fm.serialize(r.data).startsWith('---\ntitle: X\nupdated: 2026-12-15\n'));
});

test('fingerprint helpers: quoted fences and word counts', () => {
  const cb = codeBlocks('> ```js\n> const a = 1;\n> ```\n');
  assert.equal(cb[0].text, 'const a = 1;');
  const wc = wordCounts('---\ntitle: X\n---\nHello [link](http://x.y) <!-- c --> constructor');
  assert.equal(wc.constructor, 1);
  assert.equal(wc.hello, 1);
  assert.equal(wc.title, undefined);
});
