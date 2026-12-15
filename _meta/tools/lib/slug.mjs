import GithubSlugger from 'github-slugger';

/** Slugs for headings in document order, GitHub style (fresh slugger per file). */
export function slugs(headingTexts) {
  const s = new GithubSlugger();
  return headingTexts.map((t) => s.slug(t));
}

/** Plain text of a heading as GitHub computes anchors (markdown stripped to rendered text). */
export function headingPlain(raw) {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .trim();
}
