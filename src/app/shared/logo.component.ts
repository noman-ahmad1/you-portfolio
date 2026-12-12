import { Component, input } from '@angular/core';

/** The app's own mark (logo_round.png) beside a "You" wordmark. */
@Component({
  selector: 'you-logo',
  template: `
    <span class="logo" [class.inverse]="inverse()">
      <img src="assets/logo_96.webp" alt="" width="34" height="34" decoding="async">
      <span class="word">You</span>
    </span>
  `,
  styles: [`
    .logo { display: inline-flex; align-items: center; gap: 10px; }
    img { width: 34px; height: 34px; border-radius: 50%; }
    .word { font-family: var(--serif); font-weight: 700; font-size: 1.4rem; letter-spacing: -.035em; line-height: 1; padding-bottom: 2px; }
  `],
})
export class LogoComponent { inverse = input(false); }
