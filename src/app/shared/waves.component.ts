import { Component } from '@angular/core';

/** The app's wave background, redrawn at low contrast. */
@Component({
  selector: 'you-waves',
  host: { class: 'hero-waves', 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 1440 520" preserveAspectRatio="none" width="100%" height="100%">
      <path d="M0 300 C240 220 420 380 720 300 S1200 200 1440 280 L1440 520 L0 520 Z" style="fill: var(--wave-hi)" opacity=".7"/>
      <path d="M0 400 C300 340 520 470 820 410 S1260 330 1440 390 L1440 520 L0 520 Z" style="fill: var(--wave-lo)" opacity=".6"/>
    </svg>
  `,
  styles: [`:host { display: block; } svg { display: block; width: 100%; height: 100%; }`],
})
export class WavesComponent {}
