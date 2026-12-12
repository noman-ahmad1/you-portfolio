import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang.service';
import { FEATURES, FEATURE_LABELS } from '../content/features';
import { FeatureIconComponent } from './feature-icon.component';

@Component({
  selector: 'you-features',
  imports: [FeatureIconComponent, RouterLink],
  template: `
    @let list = items(); @let l = labels(); @let f = list[i()];
    <div class="fx">
      <div class="tabs" role="tablist" aria-orientation="vertical" (keydown)="key($event)">
        @for (it of list; track it.key; let n = $index) {
          <button type="button" role="tab" [id]="'ft-' + it.key" [attr.aria-selected]="i() === n" [attr.aria-controls]="'fp'"
                  [attr.tabindex]="i() === n ? 0 : -1" [class.on]="i() === n" (click)="i.set(n)">
            <span class="n num">{{ (n + 1).toString().padStart(2, '0') }}</span>
            <span class="nm">{{ it.name }}</span>
            <span class="tg">{{ it.tag }}</span>
          </button>
        }
      </div>

      <div class="panel card" role="tabpanel" id="fp" [attr.aria-labelledby]="'ft-' + f.key">
        @for (x of [f]; track x.key) {
          <div class="anim">
            <div class="top">
              <you-ficon [key]="x.key" class="ic" />
              <p class="when serif-i">{{ x.when }}</p>
            </div>
            <h3 class="h3">{{ x.tag }}</h3>
            <p class="body">{{ x.body }}</p>
            <dl class="tiers">
              <div><dt><span class="badge-free">{{ l.free }}</span></dt><dd>{{ x.free }}</dd></div>
              <div><dt><span class="badge-plus latin">{{ l.plus }}</span></dt><dd>{{ x.plus }}</dd></div>
            </dl>
            <div class="sees">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>
              </svg>
              <div><p class="eyebrow no-rule">{{ l.sees }}</p><p>{{ x.sees }}</p></div>
            </div>
            <a class="arrow-link more" [routerLink]="lang.link('/how-it-works')" [fragment]="x.key">{{ l.more }} <span class="ar">→</span></a>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .fx { display: grid; grid-template-columns: 5fr 7fr; gap: clamp(24px, 4vw, 64px); align-items: start; }
    .tabs { display: grid; border-top: 1px solid var(--line); }
    button { display: grid; grid-template-columns: 44px 1fr; grid-template-areas: "n nm" ". tg"; text-align: start; align-items: baseline;
      background: none; border: 0; border-bottom: 1px solid var(--line); padding: 18px 4px; cursor: pointer; color: var(--ink-3); transition: color .25s; }
    .n { grid-area: n; font-size: .95rem; }
    .nm { grid-area: nm; font-family: var(--serif); font-weight: 650; font-size: clamp(1.3rem, 1.9vw, 1.6rem); line-height: 1.2; letter-spacing: -.025em; transition: transform .35s var(--ease); }
    .tg { grid-area: tg; font-size: .92rem; max-height: 0; opacity: 0; overflow: hidden; transition: max-height .35s var(--ease), opacity .3s, margin .3s; }
    button:hover { color: var(--ink-2); }
    button.on { color: var(--ink); }
    button.on .nm { transform: translateX(6px); color: var(--mauve-text); }
    :host-context([dir=rtl]) button.on .nm { transform: translateX(-6px); }
    button.on .tg { max-height: 3em; opacity: 1; margin-top: 4px; color: var(--ink-2); }
    .panel { padding: clamp(26px, 3.4vw, 44px); position: sticky; top: 100px; min-height: 480px; }
    .anim { display: grid; gap: 20px; animation: fade .5s var(--ease); }
    @keyframes fade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
    .ic { color: var(--mauve-text); width: 64px; height: 64px; }
    .when { color: var(--ink-3); font-size: .95rem; text-align: end; max-width: 16em; }
    .tiers { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 4px 0 0; }
    .tiers div { padding: 14px 16px; border-radius: 16px; background: var(--paper); display: grid; gap: 8px; align-content: start; }
    .tiers dd { margin: 0; font-size: .95rem; line-height: 1.4; }
    .more { font-size: .95rem; justify-self: start; }
    .sees { display: flex; gap: 14px; padding: 18px; border-radius: 16px; border: 1px dashed var(--line-2); }
    .sees svg { flex: none; color: var(--walnut-text); margin-top: 2px; }
    .sees .eyebrow { margin-bottom: 4px; color: var(--walnut-text); }
    .sees p:last-child { font-size: .95rem; color: var(--ink-2); line-height: 1.55; }
    :host-context([dir=rtl]) .nm { font-family: var(--urdu); font-size: clamp(1.3rem, 2.1vw, 1.8rem); line-height: 1.9; }
    :host-context([dir=rtl]) .tg, :host-context([dir=rtl]) .tiers dd, :host-context([dir=rtl]) .sees p:last-child { line-height: 2; }
    :host-context([dir=rtl]) .when { font-size: 1rem; }
    @media (max-width: 900px) {
      .fx { grid-template-columns: 1fr; }
      .tabs { display: flex; overflow-x: auto; border: 0; gap: 8px; scrollbar-width: none; margin-inline: calc(var(--pad) * -1); padding-inline: var(--pad); }
      .tabs::-webkit-scrollbar { display: none; }
      button { display: block; flex: none; padding: 10px 18px; border: 1px solid var(--line-2); border-radius: 999px; }
      .n, .tg { display: none; }
      .nm { font-size: 1.15rem; }
      button.on { background: var(--mauve); border-color: transparent; }
      button.on .nm { transform: none; color: var(--mauve-ink); }
      .panel { position: static; min-height: 0; }
      .tiers { grid-template-columns: 1fr; }
    }
  `],
})
export class FeatureExplorerComponent {
  lang = inject(LangService);
  items = computed(() => this.lang.pick(FEATURES));
  labels = computed(() => this.lang.pick(FEATURE_LABELS));
  i = signal(0);

  key(e: KeyboardEvent) {
    const n = this.items().length;
    const next = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    this.i.set((this.i() + next + n) % n);
    (document.getElementById('ft-' + this.items()[this.i()].key) as HTMLElement | null)?.focus();
  }
}
