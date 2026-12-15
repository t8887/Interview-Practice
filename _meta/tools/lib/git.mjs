import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

function git(args, opts = {}) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'], ...opts });
}

export const ROOT = git(['rev-parse', '--show-toplevel']).trim();

/** Tracked file paths (forward slashes), optionally filtered. */
export function trackedFiles() {
  return git(['-c', 'core.quotepath=off', 'ls-files'], { cwd: ROOT }).split('\n').filter(Boolean);
}

export function gitMv(from, to) {
  fs.mkdirSync(path.dirname(path.join(ROOT, to)), { recursive: true });
  git(['mv', '--', from, to], { cwd: ROOT });
}

export function gitRm(p) {
  git(['rm', '-q', '-f', '--', p], { cwd: ROOT });
}

/** Date (YYYY-MM-DD) of the last commit touching a path, or null. */
export function lastCommitDate(p, ref = 'HEAD') {
  try {
    const out = git(['log', '-1', '--format=%cs', ref, '--', p], { cwd: ROOT }).trim();
    return out || null;
  } catch {
    return null;
  }
}

export function gitShow(ref, p) {
  return git(['show', `${ref}:${p}`], { cwd: ROOT });
}

export function headSha() {
  return git(['rev-parse', 'HEAD'], { cwd: ROOT }).trim();
}
