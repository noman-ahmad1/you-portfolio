import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang.service';
import { EMAIL, INSTAGRAM, LINKEDIN } from '../core/links';
import { COMMON } from '../content/common';
import { LogoComponent } from './logo.component';
import { PlayButtonComponent } from './play-button.component';

@Component({
  selector: 'you-footer',
  imports: [RouterLink, LogoComponent, PlayButtonComponent],
  template: `
    @let c = t(); @let n = c.nav; @let f = c.footer;
    <footer class="on-booth foot">
      <div class="jali-band"></div>
      <div class="wrap top">
        <div class="say">
          <you-logo />
          <p class="h2 line">{{ f.line }}</p>
          <p class="sub">{{ f.sub }}</p>
          <you-play tone="light" />
        </div>
        <nav class="cols" aria-label="Footer">
          <div>
            <p class="eyebrow no-rule">{{ f.cols.product }}</p>
            <a [routerLink]="lang.link('/how-it-works')">{{ n.how }}</a>
            <a [routerLink]="lang.link('/guides')">{{ n.guides }}</a>
            <a [routerLink]="lang.link('/listeners')">{{ n.listeners }}</a>
            <a [routerLink]="lang.link('/privacy')">{{ f.privacy }}</a>
          </div>
          <div>
            <p class="eyebrow no-rule">{{ n.guides }}</p>
            @for (g of f.guides; track g.p) {
              <a [routerLink]="lang.link(g.p)">{{ g.t }}</a>
            }
          </div>
          <div>
            <p class="eyebrow no-rule">{{ f.cols.work }}</p>
            <a [routerLink]="lang.link('/organisations')">{{ n.orgs }}</a>
            <a [routerLink]="lang.link('/fund')">{{ n.fund }}</a>
            <a [routerLink]="lang.link('/investors')">{{ n.investors }}</a>
          </div>
          <div>
            <p class="eyebrow no-rule">{{ f.cols.company }}</p>
            <a [routerLink]="lang.link('/story')">{{ n.story }}</a>
            <a [href]="insta" target="_blank" rel="noopener" class="latin">Instagram</a>
            <a [href]="linkedin" target="_blank" rel="noopener" class="latin">LinkedIn</a>
          </div>
          <div>
            <p class="eyebrow no-rule">{{ f.cols.reach }}</p>
            <a [href]="'mailto:' + email" class="latin mail">{{ email }}</a>
          </div>
        </nav>
      </div>
      <div class="wrap"><div class="bottom">
        <p class="legal">{{ f.legal }}</p>
        <p class="copy">{{ f.copy }}</p>
      </div></div>
    </footer>
  `,
  styles: [`
    .foot { padding-bottom: 40px; }
    .top { display: grid; grid-template-columns: 6fr 6fr; gap: clamp(40px, 6vw, 96px); padding-block: clamp(64px, 8vw, 112px) 56px; }
    .say { display: grid; gap: 24px; justify-items: start; }
    .line { max-width: 13em; }
    .sub { color: var(--ink-2); max-width: 30em; }
    .cols { display: grid; grid-template-columns: repeat(2, 1fr); gap: 36px 28px; align-content: start; }
    .cols div { display: grid; gap: 10px; align-content: start; }
    .cols .eyebrow { margin-bottom: 6px; }
    .cols a { color: var(--ink); text-decoration: none; opacity: .86; width: fit-content; }
    .cols a:hover { opacity: 1; text-decoration: underline; text-underline-offset: 4px; }
    .mail { word-break: break-all; font-size: .95rem; }
    .bottom { display: flex; justify-content: space-between; gap: 32px; padding-top: 28px; border-top: 1px solid var(--line); font-size: .84rem; color: var(--ink-3); }
    .legal { max-width: 52em; }
    .copy { white-space: nowrap; }
    @media (max-width: 900px) { .top { grid-template-columns: 1fr; } .bottom { flex-direction: column; } }
  `],
})
export class FooterComponent {
  lang = inject(LangService);
  t = computed(() => this.lang.pick(COMMON));
  email = EMAIL; insta = INSTAGRAM; linkedin = LINKEDIN;
}
