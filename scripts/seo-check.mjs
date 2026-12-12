// Checks the pre-rendered site for SEO mistakes. Runs after every build (npm run build)
// or on its own: npm run seo-check.
//
// Base rules (every indexable page; any failure fails the build):
//   unique title and description, one canonical pointing at itself, en/ur/x-default
//   hreflang to pages that exist (an English page with no Urdu twin and no ur hreflang is
//   English-only, src/app/core/en-only.ts), matching <html lang>, share tags, exactly one <h1>,
//   valid JSON-LD, internal links that resolve (and not to a redirect), no unconverted
//   [text](/path) link markup, no draft markers (TODO), every page in the sitemap.
//
// Strategy rules (You Pakistan 3-month SEO content strategy). They fail the build for
// pages first published on or after STRATEGY_START, or with a clinical reviewer, and are
// listed as warnings for older ones:
//   articles link to the helplines guide before their first section, and to both
//   pillars (/peer-support and the free support guide); at least 3 FAQ questions;
//   no page linked twice; at least 2 links in from other pages' content; a named
//   clinical reviewer (standard 1: no strategy page goes live without sign-off).
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'dist/you-portfolio/browser';
const SITE = 'https://youpakistan.com';
const STRATEGY_START = '2026-12-14';
const HELPLINES = '/guides/mental-health-helplines-pakistan';
const PILLARS = ['/peer-support', '/guides/free-mental-health-support-pakistan'];
const HUBS = new Set(['/guides', '/ur/guides']); // a hub listing doesn't count as a link in

const file = p => join(OUT, p === '/' ? '' : p.slice(1), 'index.html');
const read = p => readFileSync(file(p), 'utf8');
const isRedirect = h => /<meta http-equiv="refresh"/.test(h);
const exists = p => p === '/' || existsSync(file(p));
const urOf = p => (p === '/' ? '/ur' : `/ur${p}`);
const enOf = p => (p === '/ur' ? '/' : p.replace(/^\/ur(?=\/)/, ''));
const attr = (h, re) => [...h.matchAll(re)].map(m => m[1]);
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

// Every pre-rendered page.
const all = [];
const walk = (dir, url) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (existsSync(join(full, 'index.html'))) all.push(`${url}/${name}`);
    walk(full, `${url}/${name}`);
  }
};
walk(OUT, '');
all.push('/');

const pages = {};
for (const p of all) {
  const h = read(p);
  if (isRedirect(h) || p === '/assets') continue;
  const noindex = /<meta name="robots" content="noindex/.test(h);
  const main = h.split(/<main\b/)[1]?.split('</main>')[0] ?? '';
  const links = attr(main, /<a\b[^>]*?href="(\/[^"]*)"/g).map(x => x.split(/[?#]/)[0] || '/');
  const ld = attr(h, /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g);
  pages[p] = { h, main, noindex, links, ld };
}

const errors = [];
const warnings = [];
const err = (p, m) => errors.push(`${p}: ${m}`);

// ---------- base rules ----------
const indexable = Object.keys(pages).filter(p => !pages[p].noindex).sort();
const seen = { title: {}, description: {} };
const sitemap = existsSync(join(OUT, 'sitemap.xml')) ? readFileSync(join(OUT, 'sitemap.xml'), 'utf8') : '';
const nodes = {};

for (const p of indexable) {
  const { h, main, ld } = pages[p];
  const url = SITE + (p === '/' ? '/' : p);
  const ur = p === '/ur' || p.startsWith('/ur/');
  const title = attr(h, /<title>([^<]*)<\/title>/g)[0];
  const desc = attr(h, /<meta name="description" content="([^"]*)"/g)[0];
  if (!title) err(p, 'no <title>'); else (seen.title[title] ||= []).push(p);
  if (!desc) err(p, 'no meta description'); else (seen.description[desc] ||= []).push(p);

  const canon = attr(h, /<link rel="canonical" href="([^"]*)"/g);
  if (canon.length !== 1 || canon[0] !== url) err(p, `canonical should be ${url}, found [${canon.join(', ')}]`);
  const enOnly = !ur && !exists(urOf(p)) && !h.includes('hreflang="ur"');
  for (const [lang, target] of [['en', enOf(p)], ['ur', ur ? p : urOf(p)], ['x-default', enOf(p)]]) {
    if (enOnly && lang === 'ur') continue;
    const href = attr(h, new RegExp(`<link rel="alternate" hreflang="${lang}" href="([^"]*)"`, 'g'))[0];
    const want = SITE + (target === '/' ? '/' : target);
    if (href !== want) err(p, `hreflang ${lang} should be ${want}, found ${href}`);
    else if (!exists(target)) err(p, `hreflang ${lang} points to a page that doesn't exist: ${target}`);
  }
  if (!h.includes(`<html lang="${ur ? 'ur' : 'en'}"`)) err(p, `<html lang> should be ${ur ? 'ur' : 'en'}`);
  for (const tag of ['og:title', 'og:description', 'og:image', 'twitter:card']) {
    if (!h.includes(`"${tag}"`)) err(p, `missing ${tag}`);
  }
  const ogUrl = attr(h, /<meta property="og:url" content="([^"]*)"/g)[0];
  if (ogUrl !== url) err(p, `og:url should be ${url}, found ${ogUrl}`);
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(p, `${h1} <h1> elements (want exactly 1)`);

  nodes[p] = [];
  for (const j of ld) {
    try {
      const o = JSON.parse(j);
      nodes[p].push(...(o['@graph'] ?? [o]));
    } catch (e) { err(p, `invalid JSON-LD: ${e.message}`); }
  }
  const leftover = main.replace(/<[^>]+>/g, '').match(/\[[^\]]+\]\([^)\s]+\)/);
  if (leftover) err(p, `link markup shown as text: ${leftover[0]} (links must start with / or https://)`);
  if (!sitemap.includes(`<loc>${url}</loc>`)) err(p, 'not in sitemap.xml');
  const todo = h.match(/TODO[-\w]*/);
  if (todo) err(p, `draft marker ${todo[0]} still in the page`);
}
for (const p of Object.keys(pages)) {
  for (const l of new Set(pages[p].links)) {
    if (!exists(l)) err(p, `broken link to ${l}`);
    else if (isRedirect(read(l))) err(p, `links to ${l}, which only redirects; link to the final address`);
  }
}
for (const [kind, map] of Object.entries(seen)) {
  for (const [v, ps] of Object.entries(map)) if (ps.length > 1) err(ps.join(', '), `same ${kind}: "${decode(v)}"`);
}

// ---------- strategy rules ----------
const inbound = {};
for (const p of indexable) {
  if (HUBS.has(p)) continue;
  for (const l of new Set(pages[p].links)) if (l !== p) (inbound[l] ||= new Set()).add(p);
}
const backlog = [];
for (const p of indexable) {
  const found = nodes[p] ?? [];
  const article = found.find(n => n['@type'] === 'Article');
  const dated = article ?? found.find(n => n['@type'] === 'WebPage' && n.datePublished);
  if (!dated) continue; // home, about pages etc. aren't strategy pages
  const ur = p === '/ur' || p.startsWith('/ur/');
  const local = x => (ur ? urOf(x) : x);
  const { links, main } = pages[p];
  const problems = [];

  if (article) {
    if (enOf(p) !== HELPLINES) {
      const firstH2 = main.search(/<h2[\s>]/);
      const top = firstH2 < 0 ? main : main.slice(0, firstH2);
      if (!top.includes(`href="${local(HELPLINES)}"`)) problems.push('no link to the helplines guide before the first section');
    }
    for (const pillar of PILLARS) {
      if (enOf(p) !== pillar && !links.includes(local(pillar))) problems.push(`no link to ${pillar}`);
    }
  }
  const faq = found.find(n => n['@type'] === 'FAQPage');
  if ((faq?.mainEntity?.length ?? 0) < 3) problems.push(`${faq?.mainEntity?.length ?? 0} FAQ questions (want 3)`);
  const twice = [...new Set(links.filter((l, i) => links.indexOf(l) !== i))];
  if (twice.length) problems.push(`links more than once to ${twice.join(', ')}`);
  const into = inbound[p]?.size ?? 0;
  if (into < 2) problems.push(`${into} links in from other pages' content (want 2+)`);
  if (!found.some(n => n.reviewedBy)) problems.push('no clinical reviewer');

  if (!problems.length) continue;
  if (dated.datePublished >= STRATEGY_START || found.some(n => n.reviewedBy)) problems.forEach(m => err(p, m));
  else backlog.push(`${p}: ${problems.join('; ')}`);
}
warnings.push(...backlog);

// ---------- report ----------
if (warnings.length) {
  console.log(`seo-check: ${warnings.length} older page(s) don't meet the content strategy yet (warnings only):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.error(`seo-check: ${errors.length} problem(s):`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log(`seo-check: ${indexable.length} indexable pages OK`);
