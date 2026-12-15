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
                <b class="name">{{ c.lines[l.key].name }}</b>
                <span class="ph num ltr">{{ l.phone }}</span>
                <span class="desc">{{ c.lines[l.key].desc }}</span>
                <span class="call" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 3.5h2.7l1.5 4-2 1.5a12 12 0 0 0 6.2 6.2l1.5-2 4 1.5v2.7a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"/></svg>
                </span>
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
    .lines { list-style: none; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 1fr; gap: 14px; }
    .lines li { display: grid; }
    .lines a { display: grid; grid-template-columns: 1fr auto; column-gap: 16px; align-content: start; padding: 22px 24px; border-radius: var(--radius);
      background: var(--surface); border: 1px solid var(--line); text-decoration: none; transition: border-color .2s, transform .25s var(--ease); }
    .lines a:hover { border-color: var(--mauve-text); transform: translateY(-2px); }
    .name { font-weight: 700; }
    .ph { grid-column: 1; justify-self: start; margin-top: 4px; font-size: 1.6rem; line-height: 1.25; color: var(--mauve-text); white-space: nowrap; }
    .desc { grid-column: 1 / -1; margin-top: 10px; font-size: .9rem; color: var(--ink-2); line-height: 1.45; text-wrap: balance; }
    .call { grid-column: 2; grid-row: 1 / span 2; align-self: center; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center;
      background: var(--mauve-soft); color: var(--mauve-text); transition: background .2s, color .2s; }
    .lines a:hover .call { background: var(--mauve); color: var(--mauve-ink); }
    :host-context([dir=rtl]) .desc { line-height: 1.9; margin-top: 6px; }
    @media (max-width: 900px) { .inner { grid-template-columns: 1fr; } }
    @media (max-width: 560px) { .lines { grid-template-columns: 1fr; grid-auto-rows: auto; gap: 12px; } .lines a { padding: 18px 20px; } }
  `],
})
export class CrisisComponent {
  private lang = inject(LangService);
  t = computed(() => this.lang.pick(COMMON).crisis);
  lines = HELPLINES;
}
