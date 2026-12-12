import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Bi, LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { RevealDirective } from '../../core/reveal.directive';
import { Guide } from '../../content/guides/guide';
import { GUIDES_INDEX } from '../../content/guides/ui';

@Component({
  selector: 'you-guides',
  imports: [RouterLink, RevealDirective],
  template: `
    @let c = t();
    <section class="page-hero">
      <div class="wrap">
        <p class="eyebrow">{{ c.eyebrow }}</p>
        <h1 class="h1" rv>{{ c.title }}</h1>
        <p class="lede" rv>{{ c.lede }}</p>
      </div>
    </section>
    <section class="section on-surface">
      <div class="wrap cols-3">
        @for (g of guides(); track g.slug) {
          <a class="card tile g" rv [routerLink]="lang.link('/guides/' + g.slug)">
            <span class="small">{{ g.read }}</span>
            <h2 class="h3">{{ g.title }}</h2>
            <p class="body">{{ g.description }}</p>
            <span class="arrow-link">{{ c.readGuide }} <span class="ar">→</span></span>
          </a>
        }
      </div>
    </section>
  `,
  styles: [`
    .g { text-decoration: none; color: inherit; grid-template-rows: auto auto 1fr auto; transition: transform .3s var(--ease), border-color .2s; }
    .g:hover { transform: translateY(-3px); border-color: var(--line-2); }
    .g:hover .ar { transform: translateX(4px); }
  `],
})
export class GuidesPage {
  lang = inject(LangService);
  t = pageContent(GUIDES_INDEX, '/guides');
  private all: Bi<Guide>[] = inject(ActivatedRoute).snapshot.data['guides'];
  guides = computed(() => this.all.map(g => this.lang.pick(g)));
}
