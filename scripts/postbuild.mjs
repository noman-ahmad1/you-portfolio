// Runs automatically after `npm run build`.
// 1. 404.html: Firebase serves it (with a real 404 status) for unknown addresses.
// 2. sitemap.xml: every pre-rendered page, with English/Urdu pairs and the date
//    its content last changed (Google ignores lastmod if it's always "today").
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'dist/you-portfolio/browser';
const SITE = 'https://youpakistan.com';
const SKIP = new Set(['/404', '/journey', '/partner', '/volunteers', '/universities']);

if (!existsSync(join(OUT, '404', 'index.html'))) throw new Error('404 page was not pre-rendered');
copyFileSync(join(OUT, '404', 'index.html'), join(OUT, '404.html'));

const pages = [];
const walk = (dir, url) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (existsSync(join(full, 'index.html'))) pages.push(`${url}/${name}`);
      walk(full, `${url}/${name}`);
    }
  }
};
walk(OUT, '');
const en = ['/', ...pages.filter(p => !p.startsWith('/ur') && !SKIP.has(p) && p !== '/assets')].sort();

const priority = p => (p === '/' ? '1.0' : p === '/how-it-works' ? '0.9' : p.startsWith('/guides') ? '0.8' : p === '/privacy' ? '0.3' : '0.7');
const today = new Date().toISOString().slice(0, 10);
const urOf = p => (p === '/' ? '/ur' : `/ur${p}`);

// Source files whose text each page shows (shared header/footer left out on purpose).
const SOURCES = {
  '/': ['src/app/pages/home', 'src/app/content/home.ts', 'src/app/content/features.ts', 'src/app/content/mood-demo.ts'],
  '/how-it-works': ['src/app/pages/how', 'src/app/content/features.ts'],
  '/guides': ['src/app/pages/guides/guides.page.ts', 'src/app/content/guides.ts', 'src/app/content/guides-more.ts'],
  '/organisations': ['src/app/pages/orgs'],
};
const git = args => { try { return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
const lastmod = p => {
  // Guides carry their own date in the Article schema (dateModified).
  const html = readFileSync(join(OUT, p === '/' ? '' : p.slice(1), 'index.html'), 'utf8');
  const fromSchema = html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/)?.[1];
  if (fromSchema) return fromSchema;
  const files = SOURCES[p] ?? [`src/app/pages${p}`];
  if (git(['status', '--porcelain', '--', ...files])) return today; // edited, not yet committed
  return git(['log', '-1', '--format=%cs', '--', ...files]) || undefined; // no git: leave it out
};
const dates = Object.fromEntries(en.map(p => [p, lastmod(p)]));
// A page without an Urdu alternate in its head is English-only (src/app/core/en-only.ts).
const htmlOf = p => readFileSync(join(OUT, p === '/' ? '' : p.slice(1), 'index.html'), 'utf8');
const hasUr = Object.fromEntries(en.map(p => [p, htmlOf(p).includes('hreflang="ur"')]));

const entry = (loc, p) => `  <url>
    <loc>${SITE}${loc}</loc>${dates[p] ? `
    <lastmod>${dates[p]}</lastmod>` : ''}
    <priority>${priority(p)}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${p}"/>
${hasUr[p] ? `    <xhtml:link rel="alternate" hreflang="ur" href="${SITE}${urOf(p)}"/>
` : ''}    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${p}"/>
  </url>`;
const missing = en.filter(p => hasUr[p] && !existsSync(join(OUT, urOf(p).slice(1), 'index.html')));
if (missing.length) throw new Error('No Urdu page for: ' + missing.join(', '));
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${en.flatMap(p => (hasUr[p] ? [entry(p, p), entry(urOf(p), p)] : [entry(p, p)])).join('\n')}
</urlset>
`;
writeFileSync(join(OUT, 'sitemap.xml'), xml);

// 3. llms.txt: the hand-written file from public/, plus any guide or landing page it
//    doesn't mention yet (title and meta description from the pre-rendered page).
const LLMS = join(OUT, 'llms.txt');
let llms = readFileSync(LLMS, 'utf8');
const added = [];
const addTo = (heading, line) => {
  const at = llms.indexOf(`\n${heading}\n`);
  if (at < 0) throw new Error(`llms.txt has no "${heading}" section`);
  const next = llms.indexOf('\n## ', at + heading.length + 2);
  const end = next < 0 ? llms.length : next;
  llms = llms.slice(0, end).replace(/\n*$/, '\n') + line + '\n' + (next < 0 ? '' : '\n' + llms.slice(end + 1));
};
for (const p of en) {
  if (llms.includes(`(${SITE}${p})`)) continue;
  const html = readFileSync(join(OUT, p === '/' ? '' : p.slice(1), 'index.html'), 'utf8');
  const isGuide = p.startsWith('/guides/');
  const isLanding = /"@type":"WebPage"[^<]*"datePublished"/.test(html) && p.split('/').length === 2;
  if (!isGuide && !isLanding) continue;
  const title = html.match(/<meta property="og:title" content="([^"]*)"/)[1].replace(/ \| You$/, '').replace(/&amp;/g, '&');
  const desc = html.match(/<meta name="description" content="([^"]*)"/)[1].replace(/&amp;/g, '&');
  addTo(isGuide ? '## Guides' : '## Main pages', `- [${title}](${SITE}${p}): ${desc}`);
  added.push(p);
}
writeFileSync(LLMS, llms);
console.log(`postbuild: 404.html + sitemap.xml (${en.length * 2} URLs) + llms.txt${added.length ? ` (added ${added.join(', ')})` : ''}`);
