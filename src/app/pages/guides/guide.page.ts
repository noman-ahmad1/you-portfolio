import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { PageMeta, SITE } from '../../core/seo.service';
import { RevealDirective } from '../../core/reveal.directive';
import { faqPage, ORG, reviewed } from '../../core/schema';
import { GUIDE_DATE, GUIDES, GUIDES_INDEX, Guide } from '../../content/guides';
import { PlayButtonComponent } from '../../shared/play-button.component';
import { RichTextComponent } from '../../shared/rich-text.component';

function page(g: Guide, lang: 'en' | 'ur', more: string) {
  const url = `${SITE}${lang === 'ur' ? '/ur' : ''}/guides/${g.slug}`;
  const published = g.published ?? GUIDE_DATE;
  const updated = g.updated ?? published;
  const meta: PageMeta = {
    title: g.metaTitle,
    description: g.description,
    crumb: g.crumb,
    article: { published, modified: updated },
    jsonLd: { '@context': 'https://schema.org', '@graph': [{
      '@type': 'Article',
      headline: g.title,
      description: g.description,
      inLanguage: lang,
      datePublished: published,
      dateModified: updated,
      mainEntityOfPage: url,
      image: `${SITE}/assets/og/share-${lang}.jpg`,
      author: ORG,
      publisher: ORG,
      ...(g.sources?.length ? { citation: g.sources.map(x => x.url) } : {}),
    },
    ...(g.faq?.length ? [faqPage(g.faq, lang)] : []),
    // The page the Article lives on, carrying the clinical sign-off.
    ...(g.reviewer ? [{ '@type': 'WebPage', '@id': url, url, inLanguage: lang, ...reviewed(g.reviewer) }] : []),
    ] },
  };
  const updatedLabel = new Date(updated + 'T00:00:00Z').toLocaleDateString(lang === 'ur' ? 'ur-PK' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return { meta, g, more, updated, updatedLabel };
}

@Component({
  selector: 'you-guide',
  imports: [RouterLink, RevealDirective, PlayButtonComponent, RichTextComponent],
  template: `
    @let c = t(); @let g = c.g;
    <article>
      <header class="page-hero">
        <div class="wrap gh">
          <a class="eyebrow back" [routerLink]="lang.link('/guides')">{{ idx().eyebrow }}</a>
          <h1 class="h1">{{ g.title }}</h1>
          <p class="small">{{ idx().updated }} <time [attr.datetime]="c.updated">{{ c.updatedLabel }}</time> · {{ g.read }}@if (g.reviewer) { · {{ idx().reviewedBy }} {{ g.reviewer.name }}, {{ g.reviewer.credential }}}</p>
          <p class="lede" [youRich]="g.intro"></p>
          @if (g.topNote) { <p class="top-note" [youRich]="g.topNote"></p> }
        </div>
      </header>
      <div class="section on-surface">
        <div class="wrap body-col">
          @for (s of g.sections; track s.h) {
            <section class="sec" rv>
              <h2 class="h2">{{ s.h }}</h2>
              @for (p of s.p ?? []; track $index) { <p class="lede" [youRich]="p"></p> }
              @if (s.list) { <ul class="check">@for (li of s.list; track li) { <li [youRich]="li"></li> }</ul> }
              @if (s.quote) { <blockquote class="q" [youRich]="s.quote"></blockquote> }
            </section>
          }
          @if (g.faq?.length) {
            <section class="sec" rv>
              <h2 class="h2">{{ idx().faq }}</h2>
              @for (f of g.faq; track f.q) {
                <div class="qa"><h3 class="h3">{{ f.q }}</h3><p class="lede" [youRich]="f.a"></p></div>
              }
            </section>
          }
          @if (g.sources?.length) {
            <section class="src" aria-labelledby="src-h">
              <p class="eyebrow" id="src-h">{{ idx().sources }}</p>
              <ul>@for (x of g.sources; track x.url) { <li><a [href]="x.url" target="_blank" rel="noopener">{{ x.t }}</a></li> }</ul>
            </section>
          }
          <div class="cta" rv><you-play /></div>
          <nav class="next" aria-label="More guides">
            <p class="eyebrow">{{ c.more }}</p>
            @for (n of g.next; track n.p) {
              <a class="arrow-link" [routerLink]="lang.link(n.p)">{{ n.t }} <span class="ar">→</span></a>
            }
          </nav>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .back { text-decoration: none; }
    .gh { max-width: 760px; }
    .body-col { max-width: 760px; display: grid; gap: clamp(36px, 5vw, 56px); }
    .sec { display: grid; gap: 16px; }
    .sec .lede { color: var(--ink); font-size: 1.06rem; }
    .check li { font-size: 1.04rem; }
    .top-note { margin: 0; padding: 14px 18px; border-radius: 14px; background: var(--paper); border: 1px solid var(--line); font-size: .98rem; color: var(--ink); max-width: 46em; }
    .q { margin: 0; padding: 18px 22px; border-inline-start: 3px solid var(--mauve-text); background: var(--paper); border-radius: 12px; font-size: 1.1rem; }
    .qa { display: grid; gap: 6px; }
    .src ul { margin: 8px 0 0; padding-inline-start: 18px; display: grid; gap: 6px; font-size: .92rem; color: var(--ink-2); }
    .src a { color: inherit; }
    .next { display: grid; gap: 12px; padding-top: 28px; border-top: 1px solid var(--line); }
  `],
})
export class GuidePage {
  lang = inject(LangService);
  private slug: string = inject(ActivatedRoute).snapshot.data['slug'];
  private find = (l: 'en' | 'ur') => GUIDES[l].find(x => x.slug === this.slug)!;
  t = pageContent({ en: page(this.find('en'), 'en', GUIDES_INDEX.en.more), ur: page(this.find('ur'), 'ur', GUIDES_INDEX.ur.more) }, `/guides/${this.slug}`);
  idx = computed(() => this.lang.pick(GUIDES_INDEX));
}
