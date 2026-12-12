import { Component, computed, inject } from '@angular/core';
import { LangService } from '../core/lang.service';
import { HELPLINES } from '../core/links';
import { COMMON } from '../content/common';

/** "Get help now", above the footer on every page. Mirrors the app's help screen. */
@Component({
  selector: 'you-crisis',
  template: `
    @let c = t();
    <section class="crisis" id="help" aria-labelledby="help-title">
      <div class="wrap inner">
        <div class="head">
          <p class="eyebrow">{{ c.eyebrow }}</p>
          <h2 id="help-title" class="h3">{{ c.title }}</h2>
          <p class="small">{{ c.note }}</p>
        </div>
        <ul class="lines">
          @for (l of lines; track l.key) {
            <li>
              <a [href]="'tel:' + l.tel">
                <span class="who"><b>{{ c.lines[l.key].name }}</b><span>{{ c.lines[l.key].desc }}</span></span>
                <span class="ph num ltr">{{ l.phone }}</span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: [`
    .crisis { background: var(--paper); border-top: 1px solid var(--line); }
    .inner { display: grid; grid-template-columns: 5fr 7fr; gap: clamp(28px, 5vw, 80px); padding-block: clamp(56px, 7vw, 88px); align-items: start; }
    .head { display: grid; gap: 16px; }
    .eyebrow { color: var(--mauve-text); }
    .lines { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .lines a { display: flex; justify-content: space-between; align-items: center; gap: 16px; min-height: 92px; padding: 18px 22px; border-radius: 20px;
      background: var(--surface); border: 1px solid var(--line); text-decoration: none; transition: border-color .2s, transform .25s var(--ease); }
    .lines a:hover { border-color: var(--mauve-text); transform: translateY(-2px); }
    .who { display: grid; gap: 2px; }
    .who b { font-weight: 700; }
    .who span { font-size: .86rem; color: var(--ink-3); line-height: 1.4; }
    .ph { font-size: 1.5rem; color: var(--mauve-text); white-space: nowrap; }
    :host-context([dir=rtl]) .who span { line-height: 1.9; }
    @media (max-width: 900px) { .inner { grid-template-columns: 1fr; } }
    @media (max-width: 560px) { .lines { grid-template-columns: 1fr; } }
  `],
})
export class CrisisComponent {
  private lang = inject(LangService);
  t = computed(() => this.lang.pick(COMMON).crisis);
  lines = HELPLINES;
}
