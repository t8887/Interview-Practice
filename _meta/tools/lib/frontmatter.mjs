import * as yaml from 'js-yaml';

const KEY_ORDER = ['title', 'description', 'tags', 'level', 'status', 'updated'];

/** Split frontmatter. Returns { data, body, hasFm, error, endLine } (endLine = 1-based closing --- line). */
export function parse(text) {
  const t = text.replace(/\r\n/g, '\n');
  if (!t.startsWith('---\n')) return { data: null, body: t, hasFm: false, endLine: 0 };
  const m = /^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/.exec(t);
  if (!m) return { data: null, body: t, hasFm: false, endLine: 0 };
  let data = null;
  let error = null;
  try {
    data = yaml.load(m[1], { schema: yaml.CORE_SCHEMA }) ?? {};
    if (typeof data !== 'object' || Array.isArray(data)) { error = 'frontmatter is not a mapping'; data = null; }
  } catch (e) {
    error = String(e.message).split('\n')[0];
  }
  const endLine = m[0].split('\n').length - (m[0].endsWith('\n') ? 1 : 0);
  return { data, body: t.slice(m[0].length), hasFm: true, error, endLine, raw: m[1] };
}

export function ordered(data) {
  const out = {};
  for (const k of KEY_ORDER) if (k in data) out[k] = data[k];
  for (const k of Object.keys(data)) if (!(k in out)) out[k] = data[k];
  return out;
}

export function serialize(data) {
  const y = yaml.dump(ordered(data), { schema: yaml.CORE_SCHEMA, flowLevel: 1, lineWidth: -1, noRefs: true });
  return `---\n${y}---\n`;
}

/** Re-assemble a document from data + body. */
export function assemble(data, body) {
  return serialize(data) + (body.startsWith('\n') ? body : `\n${body}`);
}
