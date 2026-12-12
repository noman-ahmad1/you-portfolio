import { computed, effect, inject } from '@angular/core';
import { Bi, LangService } from './lang.service';
import { PageMeta, SeoService } from './seo.service';

/** Picks a page's copy for the current language and keeps its title,
 *  description and links in step. Call from a field initialiser.
 *  `path` is the English path, e.g. '/story'. */
export function pageContent<T extends { meta: PageMeta }>(c: Bi<T>, path: string) {
  const lang = inject(LangService);
  const seo = inject(SeoService);
  const t = computed(() => lang.pick(c));
  effect(() => seo.set(t().meta, path, lang.lang()));
  return t;
}
