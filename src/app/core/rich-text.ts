/** Content text may contain links written as [descriptive text](/path).
 *  Site paths are written in English ('/peer-support', '/how-it-works#journal');
 *  on Urdu pages they point to the Urdu page. Anything else is plain text. */
export interface RichPart {
  text: string;
  /** Site path without the fragment, e.g. '/how-it-works'. */
  path?: string;
  fragment?: string;
  /** Full https:// address of another site. */
  href?: string;
}

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseRich(s: string): RichPart[] {
  const parts: RichPart[] = [];
  let last = 0;
  for (const m of s.matchAll(LINK)) {
    if (m.index > last) parts.push({ text: s.slice(last, m.index) });
    const [, text, target] = m;
    if (target.startsWith('/')) {
      const [path, fragment] = target.split('#');
      parts.push({ text, path, ...(fragment ? { fragment } : {}) });
    } else if (/^https?:\/\//.test(target)) {
      parts.push({ text, href: target });
    } else {
      parts.push({ text: m[0] }); // not a link we understand: show it as written
    }
    last = m.index + m[0].length;
  }
  if (last < s.length) parts.push({ text: s.slice(last) });
  return parts;
}

/** The same text without link markup, for meta tags and structured data. */
export function plainRich(s: string): string {
  return s.replace(LINK, (_, text: string, target: string) => (target.startsWith('/') || /^https?:\/\//.test(target) ? text : _));
}
