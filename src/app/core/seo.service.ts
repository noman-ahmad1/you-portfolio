import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Lang } from './lang.service';
import { EN_ONLY } from './en-only';

export interface PageMeta {
  title: string;
  description: string;
  /** Short page name for the breadcrumb trail (omit on the home page). */
  crumb?: string;
  /** Page-specific structured data (schema.org), e.g. a FAQPage or Article. */
  jsonLd?: object;
  /** Keep this page out of search results (the 404 page). */
  noindex?: boolean;
  /** Set on guides: share cards become og:type=article with these ISO dates. */
  article?: { published: string; modified: string };
}

export const SITE = 'https://youpakistan.com';

/** Titles, descriptions, robots, canonical + language alternates, share cards,
 *  breadcrumbs and page structured data. Runs at build time too, so it lands
 *  in the pre-rendered HTML. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);

  /** basePath is the English path, e.g. '/story'. */
  set(m: PageMeta, basePath: string, lang: Lang) {
    const en = basePath === '/' ? '/' : basePath;
    const ur = basePath === '/' ? '/ur' : `/ur${basePath}`;
    const url = SITE + (lang === 'ur' ? ur : en);
    const hasUr = !EN_ONLY.has(en);
    const image = `${SITE}/assets/og/${lang === 'ur' ? 'share-ur' : 'share-en'}.jpg`;

    this.title.setTitle(m.title);
    const tags: [string, string, string][] = [
      ['name', 'description', m.description],
      ['name', 'robots', m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
      ['property', 'og:title', m.title],
      ['property', 'og:description', m.description],
      ['property', 'og:url', url],
      ['property', 'og:image', image],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['property', 'og:image:alt', lang === 'ur' ? 'You — یہاں کسی کو پتا نہیں کہ آپ کون ہیں' : 'You — here, nobody knows it’s you'],
      ['property', 'og:locale', lang === 'ur' ? 'ur_PK' : 'en_PK'],
      ['property', 'og:locale:alternate', lang === 'ur' ? 'en_PK' : 'ur_PK'],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', m.title],
      ['name', 'twitter:description', m.description],
      ['name', 'twitter:image', image],
      ['property', 'og:type', m.article ? 'article' : 'website'],
    ];
    // An English-only page has no Urdu twin to point to.
    if (!hasUr) this.meta.removeTag('property="og:locale:alternate"');
    for (const [attr, key, content] of tags.filter(([, key]) => hasUr || key !== 'og:locale:alternate')) this.meta.updateTag({ [attr]: key, content } as any, `${attr}="${key}"`);

    // Article dates only on guides; removed again when navigating to any other page.
    for (const [key, value] of [['published_time', m.article?.published], ['modified_time', m.article?.modified]]) {
      if (value) this.meta.updateTag({ property: `article:${key}`, content: value }, `property="article:${key}"`);
      else this.meta.removeTag(`property="article:${key}"`);
    }

    if (m.noindex) {
      // A 404 has no canonical, language twin or shareable address.
      this.doc.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach(l => l.remove());
      this.meta.removeTag('property="og:url"');
    } else {
      this.link('canonical', url);
      this.link('alternate', SITE + en, 'en');
      if (hasUr) this.link('alternate', SITE + ur, 'ur');
      else this.doc.head.querySelector('link[rel="alternate"][hreflang="ur"]')?.remove();
      this.link('alternate', SITE + en, 'x-default');
    }

    this.ld('ld-page', m.jsonLd);
    this.ld('ld-crumbs', m.crumb && !m.noindex ? {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'You', item: SITE + (lang === 'ur' ? '/ur' : '/') },
        { '@type': 'ListItem', position: 2, name: m.crumb, item: url },
      ],
    } : undefined);
  }

  private ld(id: string, data?: object) {
    this.doc.getElementById(id)?.remove();
    if (!data) return;
    const s = this.doc.createElement('script');
    s.id = id;
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(data);
    this.doc.head.appendChild(s);
  }

  private link(rel: string, href: string, hreflang?: string) {
    const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
    let el = this.doc.head.querySelector(sel) as HTMLLinkElement | null;
    if (!el) {
      el = this.doc.createElement('link');
      el.setAttribute('rel', rel);
      if (hreflang) el.setAttribute('hreflang', hreflang);
      this.doc.head.appendChild(el);
    }
    el.setAttribute('href', href);
  }
}
