import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang.service';
import { parseRich } from '../core/rich-text';

/** Fills its host element with content text, turning [text](/path) into links:
 *  <p class="lede" [youRich]="p"></p>. Adds no wrapper element. */
@Component({
  selector: '[youRich]',
  imports: [RouterLink],
  template: `@for (s of parts(); track $index) {@if (s.href) {<a class="link" [href]="s.href" target="_blank" rel="noopener">{{ s.text }}</a>} @else if (s.path) {<a class="link" [routerLink]="lang.link(s.path)" [fragment]="s.fragment">{{ s.text }}</a>} @else {<ng-container>{{ s.text }}</ng-container>}}`,
})
export class RichTextComponent {
  youRich = input.required<string>();
  lang = inject(LangService);
  parts = computed(() => parseRich(this.youRich()));
}
