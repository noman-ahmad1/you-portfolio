import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Bi, LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { RevealDirective } from '../../core/reveal.directive';
import { Guide } from '../../content/guides/guide';
import { Cluster, GROUP_AFTER, guidesIn } from '../../content/guides/registry';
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
      @if (groups(); as gs) {
        <!-- More than GROUP_AFTER guides: grouped, so card titles step down to h3. -->
        @for (grp of gs; track grp.key) {
          <div class="wrap grp"><h2 class="h2" rv>{{ c.groups[grp.key] }}</h2></div>
          <div class="wrap cols-3">
            @for (g of grp.guides; track g.slug) {
              <a class="card tile g" rv [routerLink]="lang.link('/guides/' + g.slug)">
                <span class="small">{{ g.read }}</span>
                <h3 class="h3">{{ g.title }}</h3>
                <p class="body">{{ g.description }}</p>
                <span class="arrow-link">{{ c.readGuide }} <span class="ar">→</span></span>
              </a>
            }
          </div>
        }
      } @else {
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
      }
    </section>
  `,
  styles: [`
    .g { text-decoration: none; color: inherit; grid-template-rows: auto auto 1fr auto; transition: transform .3s var(--ease), border-color .2s; }
    .g:hover { transform: translateY(-3px); border-color: var(--line-2); }
    .g:hover .ar { transform: translateX(4px); }
    .grp { padding-block: 8px 20px; }
    .grp:not(:first-child) { padding-top: clamp(48px, 6vw, 72px); }
  `],
})
export class GuidesPage {
  lang = inject(LangService);
  t = pageContent(GUIDES_INDEX, '/guides');
  private all: Bi<Guide>[] = inject(ActivatedRoute).snapshot.data['guides'];
  /** Registry entries in the same order as `all` (the route loaded only this language's guides). */
  private entries = guidesIn(this.lang.isUr());
  guides = computed(() => this.all.map(g => this.lang.pick(g)));
  /** Null while the hub is short enough to show as one list. */
  groups = computed(() => {
    if (this.all.length <= GROUP_AFTER) return null;
    const list = this.guides();
    return (['feelings', 'help', 'life'] as Cluster[])
      .map(key => ({ key, guides: list.filter((_, i) => this.entries[i].cluster === key) }))
      .filter(grp => grp.guides.length);
  });
}
