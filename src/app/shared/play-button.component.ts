import { Component, computed, inject, input } from '@angular/core';
import { LangService } from '../core/lang.service';
import { PLAY_URL } from '../core/links';
import { COMMON } from '../content/common';

@Component({
  selector: 'you-play',
  template: `
    <a class="play-btn" [class.light]="tone() === 'light'" [href]="url" target="_blank" rel="noopener" [attr.aria-label]="t().aria">
      <svg class="tri" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 3.6v16.8c0 .5.5.8.9.6l14.4-8.4a.7.7 0 0 0 0-1.2L5.9 3c-.4-.2-.9.1-.9.6Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M5.4 3.3 14.6 12l-9.2 8.7M14.6 12 5.4 3.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" opacity=".55"/>
      </svg>
      <span class="txt"><small>{{ t().small }}</small><b class="latin">{{ t().big }}</b></span>
    </a>
  `,
  styles: [`
    .play-btn { display: inline-flex; align-items: center; gap: 14px; min-height: 60px; padding: 0 26px 0 20px; border-radius: 999px;
      background: var(--mauve); color: var(--mauve-ink); text-decoration: none; transition: transform .25s var(--ease);
      box-shadow: 0 1px 0 rgba(255,255,255,.14) inset, 0 14px 28px -16px rgba(109,61,76,.9); }
    .play-btn:hover { transform: translateY(-2px); }
    .play-btn.light { background: var(--booth-ink); color: var(--booth); box-shadow: none; }
    .tri { width: 24px; height: 24px; flex: none; }
    .txt { display: grid; line-height: 1.1; text-align: start; }
    small { font-size: .72rem; opacity: .85; letter-spacing: .02em; }
    b { font-size: 1.12rem; font-weight: 700; letter-spacing: -.01em; }
    :host-context([dir=rtl]) small { font-size: .8rem; line-height: 1.6; }
  `],
})
export class PlayButtonComponent {
  tone = input<'dark' | 'light'>('dark');
  private lang = inject(LangService);
  t = computed(() => this.lang.pick(COMMON).play);
  url = PLAY_URL;
}
