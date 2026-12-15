import fs from 'node:fs';
import path from 'node:path';
import { ROOT, trackedFiles } from './git.mjs';

export const abs = (p) => path.join(ROOT, p);
export const read = (p) => fs.readFileSync(abs(p), 'utf8').replace(/\r\n/g, '\n');
export function write(p, text) {
  fs.mkdirSync(path.dirname(abs(p)), { recursive: true });
  fs.writeFileSync(abs(p), text.replace(/\r\n/g, '\n'), 'utf8');
}
export const exists = (p) => fs.existsSync(abs(p));

/** Files the content standard applies to: tracked or working-tree .md, minus tool-ignored areas. */
export const IGNORED_MD = [/^\.claude\//, /^CLAUDE\.md$/, /^_meta\/imported\//, /^_meta\/restructure\//, /^_meta\/private-local\//, /^_meta\/templates\//, /(^|\/)node_modules\//];

export function allFiles() {
  const set = new Set(trackedFiles().filter((p) => exists(p)));
  // include untracked, non-ignored working-tree files via a walk of known dirs
  return [...set];
}
export const mdFiles = () => allFiles().filter((p) => p.endsWith('.md'));
export const contentMd = () => mdFiles().filter((p) => !IGNORED_MD.some((r) => r.test(p)));
export const isMeta = (p) => /^_meta\//.test(p) || /^(README|TRACKING)\.md$/.test(p);
export const sha1 = (s) => import('node:crypto').then((c) => c.createHash('sha1').update(s).digest('hex'));
