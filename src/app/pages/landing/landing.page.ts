import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Bi } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { PageMeta, SITE } from '../../core/seo.service';
import { RevealDirective } from '../../core/reveal.directive';
import { faqPage, ORG, reviewed, WEBSITE } from '../../core/schema';
import { Landing } from '../../content/landing/landing';
import { LANDING_UI } from '../../content/landing/ui';
import { PlayButtonComponent } from '../../shared/play-button.component';
import { RichTextComponent } from '../../shared/rich-text.component';

function page(l: Landing, lang: 'en' | 'ur') {
  const url = `${SITE}${lang === 'ur' ? '/ur' : ''}/${l.slug}`;
  const updated = l.updated ?? l.published;
  const meta: PageMeta = {
    title: l.metaTitle,
    description: l.description,
    crumb: l.crumb,
    jsonLd: { '@context': 'https://schema.org', '@graph': [{
      '@type': 'WebPage',
      '@id': url,
      url,
      name: l.title,
      description: l.description,
      inLanguage: lang,
      datePublished: l.published,
      dateModified: updated,
      isPartOf: WEBSITE,
      publisher: ORG,
      ...(l.reviewer ? reviewed(l.reviewer) : {}),
      ...(l.sources?.length ? { citation: l.sources.map(x => x.url) } : {}),
    },
    ...(l.faq?.length ? [faqPage(l.faq, lang)] : []),
    ] },
  };
  const updatedLabel = new Date(updated + 'T00:00:00Z').toLocaleDateString(lang === 'ur' ? 'ur-PK' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return { meta, l, ui: LANDING_UI[lang], updated, updatedLabel };
}

/** Template for the root-level landing pages listed in content/landing/landing.ts. */
@Component({
  selector: 'you-landing',
  imports: [RevealDirective, PlayButtonComponent, RichTextComponent],
  template: `
    @let c = t(); @let l = c.l; @let ui = c.ui;
    <article>
      <header class="page-hero">
        <div class="wrap lh">
          <p class="eyebrow">{{ l.eyebrow }}</p>
          <h1 class="h1">{{ l.title }}</h1>
          <p class="small">{{ ui.updated }} <time [attr.datetime]="c.updated">{{ c.updatedLabel }}</time>@if (l.reviewer) { · {{ ui.reviewedBy }} {{ l.reviewer.name }}, {{ l.reviewer.credential }}}</p>
          <p class="lede" [youRich]="l.intro"></p>
          @if (l.topNote) { <p class="top-note" [youRich]="l.topNote"></p> }
        </div>
      </header>
      <div class="section on-surface">
        <div class="wrap body-col">
          @for (s of l.sections; track s.h) {
            <section class="sec" rv>
              <h2 class="h2">{{ s.h }}</h2>
              @for (p of s.p ?? []; track $index) { <p class="lede" [youRich]="p"></p> }
              @if (s.list) { <ul class="check">@for (li of s.list; track li) { <li [youRich]="li"></li> }</ul> }
              @if (s.table) {
                <div class="table-wrap">
                  <table class="table">
                    <thead><tr>@for (h of s.table.head; track $index) { <th scope="col">{{ h }}</th> }</tr></thead>
                    <tbody>
                      @for (row of s.table.rows; track $index) {
                        <tr>@for (cell of row; track $index) { <td [youRich]="cell"></td> }</tr>
                      }
                    </tbody>
                  </table>
                </div>
              }
              @if (s.quote) { <blockquote class="q" [youRich]="s.quote"></blockquote> }
            </section>
          }
          @if (l.faq?.length) {
            <section class="sec" rv>
              <h2 class="h2">{{ ui.faq }}</h2>
              @for (f of l.faq; track f.q) {
                <div class="qa"><h3 class="h3">{{ f.q }}</h3><p class="lede" [youRich]="f.a"></p></div>
              }
            </section>
          }
          @if (l.sources?.length) {
            <section class="src" aria-labelledby="src-h">
              <p class="eyebrow" id="src-h">{{ ui.sources }}</p>
              <ul>@for (x of l.sources; track x.url) { <li><a [href]="x.url" target="_blank" rel="noopener">{{ x.t }}</a></li> }</ul>
            </section>
          }
          <section class="cta" rv>
            <h2 class="h3">{{ l.cta.title }}</h2>
            @if (l.cta.note) { <p class="lede" [youRich]="l.cta.note"></p> }
            <you-play />
          </section>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .lh { max-width: 760px; }
    .top-note { margin: 0; padding: 14px 18px; border-radius: 14px; background: var(--paper); border: 1px solid var(--line); font-size: .98rem; color: var(--ink); max-width: 46em; }
    .body-col { max-width: 760px; display: grid; gap: clamp(36px, 5vw, 56px); }
    .sec { display: grid; gap: 16px; }
    .sec .lede { color: var(--ink); font-size: 1.06rem; }
    .check li { font-size: 1.04rem; }
    .q { margin: 0; padding: 18px 22px; border-inline-start: 3px solid var(--mauve-text); background: var(--paper); border-radius: 12px; font-size: 1.1rem; }
    .qa { display: grid; gap: 6px; }
    .src ul { margin: 8px 0 0; padding-inline-start: 18px; display: grid; gap: 6px; font-size: .92rem; color: var(--ink-2); }
    .src a { color: inherit; }
    .cta { display: grid; gap: 14px; justify-items: start; padding-top: 28px; border-top: 1px solid var(--line); }
  `],
})
export class LandingPage {
  private content: Bi<Landing> = inject(ActivatedRoute).snapshot.data['content'];
  t = pageContent({ en: page(this.content.en, 'en'), ur: page(this.content.ur, 'ur') }, `/${this.content.en.slug}`);
}
