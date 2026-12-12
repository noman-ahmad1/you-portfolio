import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { LangService } from '../core/lang.service';
import { ThemeService } from '../core/theme.service';
import { PLAY_URL } from '../core/links';
import { COMMON } from '../content/common';
import { LogoComponent } from './logo.component';

@Component({
  selector: 'you-header',
  imports: [RouterLink, RouterLinkActive, LogoComponent],
  template: `
    @let n = t().nav;
    <a class="skip" href="#main">{{ t().skip }}</a>
    <header class="hdr" [class.scrolled]="scrolled()" [class.open]="open()">
      <div class="wrap bar">
        <a class="home" [routerLink]="lang.link('/')" aria-label="You — home"><you-logo /></a>

        <nav class="links" aria-label="Main">
          <a [routerLink]="lang.link('/how-it-works')" routerLinkActive="on">{{ n.how }}</a>
          <a [routerLink]="lang.link('/guides')" routerLinkActive="on">{{ n.guides }}</a>
          <a [routerLink]="lang.link('/story')" routerLinkActive="on">{{ n.story }}</a>
          <a [routerLink]="lang.link('/listeners')" routerLinkActive="on">{{ n.listeners }}</a>
          <div class="drop" [class.show]="drop()" (mouseenter)="drop.set(true)" (mouseleave)="drop.set(false)">
            <button type="button" class="drop-btn" [attr.aria-expanded]="drop()" (click)="drop.set(!drop())">
              {{ n.work }}
              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            </button>
            <div class="panel" role="menu">
              <a role="menuitem" [routerLink]="lang.link('/organisations')" (click)="drop.set(false)"><b>{{ n.orgs }}</b><span>{{ n.orgsNote }}</span></a>
              <a role="menuitem" [routerLink]="lang.link('/fund')" (click)="drop.set(false)"><b>{{ n.fund }}</b><span>{{ n.fundNote }}</span></a>
              <a role="menuitem" [routerLink]="lang.link('/investors')" (click)="drop.set(false)"><b>{{ n.investors }}</b><span>{{ n.investorsNote }}</span></a>
            </div>
          </div>
        </nav>

        <div class="end">
          <button type="button" class="theme" (click)="theme.toggle()" [attr.aria-label]="theme.theme() === 'dark' ? n.light : n.dark" [attr.title]="theme.theme() === 'dark' ? n.light : n.dark">
            @if (theme.theme() === 'dark') {
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>
            } @else {
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>
            }
          </button>
          <a class="lang" [routerLink]="lang.otherUrl()" [attr.aria-label]="n.langLabel" [attr.lang]="lang.isUr() ? 'en' : 'ur'">{{ n.lang }}</a>
          <a class="btn sm get" [href]="play" target="_blank" rel="noopener">{{ n.getApp }}</a>
          <button type="button" class="burger" (click)="open.set(!open())" [attr.aria-expanded]="open()" [attr.aria-label]="open() ? n.close : n.menu">
            <span></span><span></span>
          </button>
        </div>
      </div>

      <div class="sheet" [attr.aria-hidden]="!open()" [attr.inert]="open() ? null : ''">
        <div class="wrap">
          <a [routerLink]="lang.link('/how-it-works')">{{ n.how }}</a>
          <a [routerLink]="lang.link('/guides')">{{ n.guides }}</a>
          <a [routerLink]="lang.link('/story')">{{ n.story }}</a>
          <a [routerLink]="lang.link('/listeners')">{{ n.listeners }}</a>
          <p class="eyebrow">{{ n.work }}</p>
          <a [routerLink]="lang.link('/organisations')">{{ n.orgs }}</a>
          <a [routerLink]="lang.link('/fund')">{{ n.fund }}</a>
          <a [routerLink]="lang.link('/investors')">{{ n.investors }}</a>
          <div class="sheet-end">
            <a class="btn" [href]="play" target="_blank" rel="noopener">{{ n.getApp }}</a>
            <a class="btn ghost" [routerLink]="lang.otherUrl()">{{ n.lang }}</a>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .hdr { position: sticky; top: 0; z-index: 50; transition: background .3s, box-shadow .3s, backdrop-filter .3s; }
    .hdr.scrolled { background: color-mix(in srgb, var(--ground) 92%, transparent); box-shadow: 0 1px 0 var(--line); }
    @supports (backdrop-filter: blur(1px)) { .hdr.scrolled { backdrop-filter: saturate(1.2) blur(12px); background: color-mix(in srgb, var(--ground) 80%, transparent); } }
    .bar { display: flex; align-items: center; gap: 28px; height: 76px; }
    .home { text-decoration: none; color: var(--ink); }
    .links { display: flex; align-items: center; gap: 4px; margin-inline-start: 12px; }
    .links > a, .drop-btn { position: relative; padding: 10px 14px; border-radius: 999px; text-decoration: none; font-size: .96rem; font-weight: 550; color: var(--ink-2); background: none; border: 0; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: color .2s, background .2s; }
    .links > a:hover, .drop-btn:hover, .links > a.on { color: var(--ink); background: color-mix(in srgb, var(--surface) 60%, transparent); }
    .drop { position: relative; }
    .drop .panel { position: absolute; top: calc(100% + 6px); inset-inline-start: -8px; width: 320px; padding: 8px; border-radius: 20px; background: var(--surface); border: 1px solid var(--line);
      box-shadow: 0 24px 60px -28px rgba(34,39,42,.45); opacity: 0; transform: translateY(-6px); pointer-events: none; transition: opacity .2s, transform .25s var(--ease); }
    .drop::after { content: ""; position: absolute; inset-inline: 0; top: 100%; height: 10px; }
    .drop.show .panel { opacity: 1; transform: none; pointer-events: auto; }
    .panel a { display: grid; gap: 2px; padding: 12px 14px; border-radius: 14px; text-decoration: none; }
    .panel a:hover { background: var(--sage-soft); }
    .panel b { font-weight: 650; color: var(--ink); }
    .panel span { font-size: .86rem; color: var(--ink-3); }
    .end { margin-inline-start: auto; display: flex; align-items: center; gap: 10px; }
    .theme { width: 42px; height: 42px; border-radius: 50%; border: 1px solid var(--line-2); background: transparent; color: var(--ink); display: grid; place-items: center; cursor: pointer; transition: background .2s, transform .3s var(--ease); }
    .theme:hover { background: color-mix(in srgb, var(--surface) 60%, transparent); }
    .theme:active { transform: rotate(-20deg); }
    .lang { text-decoration: none; padding: 8px 14px; border-radius: 999px; border: 1px solid var(--line-2); font-size: .95rem; line-height: 1.5; }
    .lang[lang=ur] { font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif; font-size: .95rem; } /* system font: English pages don't download Nastaliq just for this label */
    .lang[lang=en] { font-family: var(--sans); }
    .burger { display: none; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--line-2); background: var(--surface); cursor: pointer; position: relative; }
    .burger span { position: absolute; inset-inline-start: 13px; width: 18px; height: 1.6px; background: var(--ink); border-radius: 2px; transition: transform .3s var(--ease), top .3s var(--ease); }
    .burger span:first-child { top: 17px; } .burger span:last-child { top: 25px; }
    .open .burger span:first-child { top: 21px; transform: rotate(45deg); }
    .open .burger span:last-child { top: 21px; transform: rotate(-45deg); }
    .sheet { display: none; }
    :host-context([dir=rtl]) .links > a, :host-context([dir=rtl]) .drop-btn { font-size: .92rem; padding-block: 4px 8px; }
    :host-context([dir=rtl]) .get { padding-top: 4px; }

    @media (max-width: 1060px) {
      .links { display: none; }
      .burger { display: block; }
      .get { display: none; }
      .sheet { display: block; position: fixed; inset: 76px 0 0; background: var(--ground); overflow: auto; opacity: 0; pointer-events: none; transform: translateY(-8px); transition: opacity .25s, transform .3s var(--ease); }
      .open .sheet { opacity: 1; pointer-events: auto; transform: none; }
      .open { background: var(--ground); }
      .sheet .wrap { display: grid; gap: 4px; padding-block: 24px 48px; }
      .sheet a:not(.btn) { font-family: var(--serif); font-size: 1.45rem; font-weight: 600; letter-spacing: -.02em; text-decoration: none; padding: 8px 0; border-bottom: 1px solid var(--line); }
      :host-context([dir=rtl]) .sheet a:not(.btn) { font-family: var(--urdu); font-size: 1.4rem; line-height: 2.1; }
      .sheet .eyebrow { margin-top: 24px; }
      .sheet-end { display: flex; gap: 10px; margin-top: 28px; flex-wrap: wrap; }
    }
  `],
})
export class HeaderComponent {
  lang = inject(LangService);
  theme = inject(ThemeService);
  private router = inject(Router);
  t = computed(() => this.lang.pick(COMMON));
  play = PLAY_URL;
  scrolled = signal(false);
  open = signal(false);
  drop = signal(false);

  constructor() {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => { this.open.set(false); this.drop.set(false); });
  }

  @HostListener('window:scroll')
  onScroll() { this.scrolled.set(window.scrollY > 8); }

  @HostListener('document:keydown.escape')
  onEsc() { this.open.set(false); this.drop.set(false); }
}
