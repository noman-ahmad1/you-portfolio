import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, PLATFORM_ID, inject, input, viewChild } from '@angular/core';

export interface JaliBubble { who: string; text: string; }

/**
 * The brand image: a pierced jali screen in a Mughal arch.
 * Light gets through; nobody sees in. Moving the pointer moves the light.
 */
@Component({
  selector: 'you-jali',
  template: `
    <div class="stage">
      <svg #svg class="arch" viewBox="0 0 400 560" role="img" [attr.aria-label]="label()"
           >
        <defs>
          <radialGradient #glow id="jGlow" gradientUnits="userSpaceOnUse" cx="250" cy="210" r="300">
            <stop offset="0" stop-color="#FBE6BF" stop-opacity="1"/>
            <stop offset=".28" stop-color="#E7B27E" stop-opacity=".85"/>
            <stop offset=".62" stop-color="#8A5A3B" stop-opacity=".35"/>
            <stop offset="1" stop-color="#8A5A3B" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="jStone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style="stop-color: var(--stone)"/>
            <stop offset="1" style="stop-color: var(--stone-shade)"/>
          </linearGradient>
          <pattern id="jTile" width="40" height="40" patternUnits="userSpaceOnUse" x="0" y="0">
            <path [attr.d]="star" fill="#000"/>
            <path d="M0 -6.5L6.5 0L0 6.5L-6.5 0Z M40 -6.5L46.5 0L40 6.5L33.5 0Z M0 33.5L6.5 40L0 46.5L-6.5 40Z M40 33.5L46.5 40L40 46.5L33.5 40Z" fill="#000"/>
            <circle cx="20" cy="0" r="2.4" fill="#000"/><circle cx="20" cy="40" r="2.4" fill="#000"/><circle cx="0" cy="20" r="2.4" fill="#000"/><circle cx="40" cy="20" r="2.4" fill="#000"/>
          </pattern>
          <clipPath id="jInner"><path [attr.d]="inner"/></clipPath>
          <mask id="jMask" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="560">
            <path [attr.d]="outer" fill="#fff"/>
            <g clip-path="url(#jInner)"><rect x="0" y="0" width="400" height="560" fill="url(#jTile)"/></g>
          </mask>
        </defs>
        <path [attr.d]="outer" style="fill: var(--booth)"/>
        <path [attr.d]="outer" fill="url(#jGlow)"/>
        <g mask="url(#jMask)">
          <path [attr.d]="outer" fill="url(#jStone)"/>
        </g>
        <path [attr.d]="inner" fill="none" style="stroke: var(--stone-shade)" stroke-width="2"/>
        <path [attr.d]="outer" fill="none" style="stroke: var(--line-2)" stroke-width="1"/>
      </svg>
      <div class="floor" aria-hidden="true"></div>

      @if (bubbles().length) {
        <div class="b b1"><bdi class="who">{{ bubbles()[0].who }}</bdi><p>{{ bubbles()[0].text }}</p></div>
      }
      @if (bubbles().length > 1) {
        <div class="b b2"><bdi class="who">{{ bubbles()[1].who }}</bdi><p>{{ bubbles()[1].text }}</p></div>
      }
      @if (caption()) { <p class="cap">{{ caption() }}</p> }
    </div>
  `,
  styles: [`
    :host { display: block; }
    .stage { position: relative; width: min(100%, 460px); margin-inline: auto; padding-block: 18px 40px; }
    .arch { width: 100%; height: auto; touch-action: pan-y; filter: drop-shadow(0 40px 50px rgba(34,39,42,.22)); }
    .floor { position: absolute; inset-inline: 12% 12%; bottom: 22px; height: 36px; border-radius: 50%;
      background: radial-gradient(closest-side, rgba(138,90,59,.28), transparent); filter: blur(4px); }
    .b { position: absolute; max-width: 250px; padding: 12px 16px 13px; border-radius: 20px; background: var(--surface); border: 1px solid var(--line);
      box-shadow: 0 22px 40px -24px rgba(34,39,42,.5); animation: rise 1s var(--ease) both; }
    .b p { font-family: var(--serif); font-size: .98rem; font-weight: 500; line-height: 1.4; }
    .who { display: block; font-size: .72rem; font-weight: 700; letter-spacing: .04em; color: var(--ink-3); margin-bottom: 2px; font-family: var(--sans); font-style: normal; }
    .b1 { top: 22%; inset-inline-start: -14%; border-end-start-radius: 6px; }
    .b1 .who { color: var(--walnut-text); }
    .b2 { bottom: 18%; inset-inline-end: -10%; background: var(--mauve); color: var(--mauve-ink); border-color: transparent; border-end-end-radius: 6px; animation-delay: .7s; }
    .b2 .who { color: color-mix(in srgb, var(--mauve-ink) 75%, transparent); }
    .cap { position: absolute; bottom: 0; inset-inline: 0; text-align: center; font-size: .78rem; color: var(--ink-3); }
    :host-context([dir=rtl]) .b p { font-family: var(--urdu); font-style: normal; font-size: 1rem; line-height: 2; }
    :host-context([dir=rtl]) .who { font-family: var(--urdu); }
    @keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
    @media (max-width: 720px) {
      .b1 { inset-inline-start: -2%; top: 14%; }
      .b2 { inset-inline-end: -2%; bottom: 16%; }
      .b { max-width: 210px; }
    }
    @media (prefers-reduced-motion: reduce) { .b { animation: none; } }
  `],
})
export class JaliComponent implements AfterViewInit, OnDestroy {
  bubbles = input<JaliBubble[]>([]);
  caption = input('');
  label = input('A carved lattice screen with light coming through it');

  private zone = inject(NgZone);
  private browser = isPlatformBrowser(inject(PLATFORM_ID));
  private svg = viewChild.required<ElementRef<SVGSVGElement>>('svg');
  private glow = viewChild.required<ElementRef<SVGRadialGradientElement>>('glow');

  readonly outer = 'M0 560 L0 238 C0 132 92 70 200 6 C308 70 400 132 400 238 L400 560 Z';
  readonly inner = 'M30 532 L30 244 C30 152 110 100 200 44 C290 100 370 152 370 244 L370 532 Z';
  readonly star = 'M20.00 5.50L22.60 13.72L30.25 9.75L26.28 17.40L34.50 20.00L26.28 22.60L30.25 30.25L22.60 26.28L20.00 34.50L17.40 26.28L9.75 30.25L13.72 22.60L5.50 20.00L13.72 17.40L9.75 9.75L17.40 13.72Z';

  private setLight(x: number, y: number) {
    const g = this.glow().nativeElement;
    g.setAttribute('cx', x.toFixed(1));
    g.setAttribute('cy', y.toFixed(1));
  }
  private pointer = false;
  private raf = 0;
  private t0 = 0;

  ngAfterViewInit() {
    if (!this.browser) return;
    this.zone.runOutsideAngular(() => {
      const el = this.svg().nativeElement;
      el.addEventListener('pointermove', e => this.move(e));
      el.addEventListener('pointerleave', () => this.leave());
    });
    const still = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || typeof requestAnimationFrame === 'undefined') return;
    this.zone.runOutsideAngular(() => {
      const tick = (t: number) => {
        if (!this.t0) this.t0 = t;
        if (!this.pointer) {
          const s = (t - this.t0) / 1000;
          this.setLight(200 + Math.sin(s * 0.32) * 120, 250 + Math.cos(s * 0.23) * 120);
        }
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    });
  }

  ngOnDestroy() { if (this.browser && this.raf) cancelAnimationFrame(this.raf); }

  move(e: PointerEvent) {
    const r = this.svg().nativeElement.getBoundingClientRect();
    this.pointer = true;
    this.setLight(((e.clientX - r.left) / r.width) * 400, ((e.clientY - r.top) / r.height) * 560);
  }

  leave() { this.pointer = false; this.t0 = 0; }
}
