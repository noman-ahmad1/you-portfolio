import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { EN_ONLY } from './en-only';

export type Lang = 'en' | 'ur';
export type Bi<T> = { en: T; ur: T };

/** Language comes from the URL: /ur/... is Urdu, everything else English.
 *  That way a shared WhatsApp link opens in the language it was sent in. */
@Injectable({ providedIn: 'root' })
export class LangService {
  private router = inject(Router);
  private doc = inject(DOCUMENT);

  readonly lang = signal<Lang>(LangService.fromUrl(this.doc.location?.pathname ?? '/'));
  readonly isUr = computed(() => this.lang() === 'ur');

  constructor() {
    this.apply(this.lang());
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => this.apply(LangService.fromUrl(e.urlAfterRedirects)));
  }

  static fromUrl(url: string): Lang {
    return /^\/ur(\/|$|\?|#)/.test(url) ? 'ur' : 'en';
  }

  private apply(l: Lang) {
    this.lang.set(l);
    const html = this.doc.documentElement;
    html.lang = l;
    html.dir = l === 'ur' ? 'rtl' : 'ltr';
  }

  /** A site path in the current language, e.g. link('/story') → '/ur/story'. */
  link(path: string): string {
    const p = path === '/' ? '' : path;
    return this.lang() === 'ur' ? `/ur${p}` : (p || '/');
  }

  pick<T>(c: Bi<T>): T {
    return c[this.lang()];
  }

  /** The same page in the other language (the Urdu home page for an English-only page). */
  otherUrl(): string {
    const [path, hash] = this.router.url.split('#');
    const clean = path.split('?')[0];
    if (!this.isUr() && EN_ONLY.has(clean)) return '/ur';
    const out = this.isUr() ? (clean.replace(/^\/ur/, '') || '/') : `/ur${clean === '/' ? '' : clean}`;
    return hash ? `${out}#${hash}` : out;
  }
}
