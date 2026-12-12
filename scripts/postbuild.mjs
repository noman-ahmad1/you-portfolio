// Runs automatically after `npm run build`.
// 1. 404.html: Firebase serves it (with a real 404 status) for unknown addresses.
// 2. sitemap.xml: every pre-rendered page, with English/Urdu pairs and today's date.
import { copyFileSync, existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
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
const entry = (loc, p) => `  <url>
    <loc>${SITE}${loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority(p)}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${p}"/>
    <xhtml:link rel="alternate" hreflang="ur" href="${SITE}${urOf(p)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${p}"/>
  </url>`;
const missing = en.filter(p => !existsSync(join(OUT, urOf(p).slice(1), 'index.html')));
if (missing.length) throw new Error('No Urdu page for: ' + missing.join(', '));
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${en.flatMap(p => [entry(p, p), entry(urOf(p), p)]).join('\n')}
</urlset>
`;
writeFileSync(join(OUT, 'sitemap.xml'), xml);
console.log(`postbuild: 404.html + sitemap.xml (${en.length * 2} URLs)`);
