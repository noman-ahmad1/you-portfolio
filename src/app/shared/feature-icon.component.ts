import { Component, input } from '@angular/core';
import { FeatureKey } from '../content/features';

/** One stroke style for every drawing, like the app's emblems. */
@Component({
  selector: 'you-ficon',
  template: `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      @switch (key()) {
        @case ('listeners') {
          <path d="M8 16c0-3.3 2.7-6 6-6h20c3.3 0 6 2.7 6 6v10c0 3.3-2.7 6-6 6H20l-7 6v-6.3A6 6 0 0 1 8 26Z"/>
          <path d="M44 22h6c3.3 0 6 2.7 6 6v10c0 3.3-2.7 6-6 6v6l-7-6H32c-3.3 0-6-2.7-6-6v-2"/>
          <path d="M16 21h16M16 26h9" opacity=".6"/>
        }
        @case ('dodo') {
          <path d="M18 46c-4-4-6-9-6-14 0-10 8-18 18-18 6 0 10 3 12 7l9 3-8 4c0 9-6 18-17 18"/>
          <path d="M26 49v7M34 48v8M22 56h16"/>
          <circle cx="36" cy="22" r="1.6" fill="currentColor" stroke="none"/>
          <path d="M14 34c6 2 12 1 16-4" opacity=".6"/>
        }
        @case ('communities') {
          <circle cx="32" cy="32" r="20" opacity=".35"/>
          <circle cx="32" cy="12" r="4"/><circle cx="51" cy="26" r="4"/><circle cx="44" cy="48" r="4"/>
          <circle cx="20" cy="48" r="4"/><circle cx="13" cy="26" r="4"/>
          <circle cx="32" cy="32" r="3" fill="currentColor" stroke="none"/>
        }
        @case ('journal') {
          <path d="M32 16c-6-4-14-5-22-4v36c8-1 16 0 22 4 6-4 14-5 22-4V12c-8-1-16 0-22 4Z"/>
          <path d="M32 16v36"/>
          <path d="M16 22c4-.5 8 0 11 1.5M16 29c4-.5 8 0 11 1.5M37 23.5c3-1.5 7-2 11-1.5" opacity=".6"/>
        }
        @case ('mood') {
          <circle cx="32" cy="32" r="20"/>
          <path d="M32 12a20 20 0 0 1 0 40" opacity=".35"/>
          <path d="M24 37c2.5 3 5 4.5 8 4.5s5.5-1.5 8-4.5"/>
          <path d="M25 27h.01M39 27h.01" stroke-width="3"/>
        }
        @case ('calm') {
          <path d="M8 26c6-5 10-5 16 0s10 5 16 0 10-5 16 0"/>
          <path d="M8 36c6-5 10-5 16 0s10 5 16 0 10-5 16 0" opacity=".6"/>
          <path d="M8 46c6-5 10-5 16 0s10 5 16 0 10-5 16 0" opacity=".3"/>
          <circle cx="46" cy="13" r="4"/>
        }
      }
    </svg>
  `,
  styles: [`:host { display: inline-block; width: 56px; height: 56px; } svg { width: 100%; height: 100%; }`],
})
export class FeatureIconComponent { key = input.required<FeatureKey>(); }
