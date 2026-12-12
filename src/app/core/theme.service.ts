import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

/** Light or dark. Starts from the visitor's own setting (or the phone's),
 *  and remembers a choice made with the switch. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private doc = inject(DOCUMENT);
  private mq = typeof matchMedia !== 'undefined' ? matchMedia('(prefers-color-scheme: dark)') : null;
  readonly theme = signal<Theme>(this.initial());

  constructor() {
    // Follow the phone while the visitor hasn't chosen.
    this.mq?.addEventListener?.('change', e => {
      if (!this.saved()) this.theme.set(e.matches ? 'dark' : 'light');
    });
  }

  toggle() {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.doc.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('you-theme', next); } catch { /* private mode */ }
    this.doc.querySelectorAll('meta[name="theme-color"]').forEach(m =>
      m.setAttribute('content', next === 'dark' ? '#172024' : '#DFE6E8'));
  }

  private saved(): Theme | null {
    try {
      const t = localStorage.getItem('you-theme');
      return t === 'light' || t === 'dark' ? t : null;
    } catch { return null; }
  }

  private initial(): Theme {
    const attr = this.doc.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    return this.mq?.matches ? 'dark' : 'light';
  }
}
