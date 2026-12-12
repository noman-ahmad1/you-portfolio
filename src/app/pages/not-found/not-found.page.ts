import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { PageMeta } from '../../core/seo.service';

const en = {
  meta: { title: 'Page not found — You', description: 'This page doesn’t exist. Find your way back to You.', noindex: true } as PageMeta,
  eyebrow: '404',
  title: 'This page doesn’t exist.',
  lede: 'The link may be old, or there may be a typo. Everything on You is one tap from here:',
  links: [
    { t: 'Home', p: '/' },
    { t: 'How it works', p: '/how-it-works' },
    { t: 'Guides', p: '/guides' },
    { t: 'Become a listener', p: '/listeners' },
  ],
  help: 'If you need help right now, the helplines are at the bottom of this page.',
};
const ur: typeof en = {
  meta: { title: 'صفحہ نہیں ملا — You', description: 'یہ صفحہ موجود نہیں۔ You پر واپس جائیں۔', noindex: true },
  eyebrow: '404',
  title: 'یہ صفحہ موجود نہیں۔',
  lede: 'لنک پرانا ہو سکتا ہے، یا ٹائپ میں غلطی۔ You پر سب کچھ یہاں سے ایک ٹیپ پر ہے:',
  links: [
    { t: 'ہوم', p: '/' },
    { t: 'یہ کیسے کام کرتی ہے', p: '/how-it-works' },
    { t: 'رہنمائی', p: '/guides' },
    { t: 'سامع بنیں', p: '/listeners' },
  ],
  help: 'اگر آپ کو ابھی مدد چاہیے تو ہیلپ لائنز اس صفحے کے نیچے ہیں۔',
};

@Component({
  selector: 'you-not-found',
  imports: [RouterLink],
  template: `
    @let c = t();
    <section class="page-hero nf">
      <div class="wrap">
        <p class="eyebrow">{{ c.eyebrow }}</p>
        <h1 class="h1">{{ c.title }}</h1>
        <p class="lede">{{ c.lede }}</p>
        <nav class="row" aria-label="Main pages">
          @for (l of c.links; track l.p; let first = $first) {
            <a class="btn" [class.ghost]="!first" [routerLink]="lang.link(l.p)">{{ l.t }}</a>
          }
        </nav>
        <p class="small">{{ c.help }}</p>
      </div>
    </section>
  `,
  styles: [`.nf { min-height: 62vh; } .row { display: flex; flex-wrap: wrap; gap: 10px; }`],
})
export class NotFoundPage {
  lang = inject(LangService);
  t = pageContent({ en, ur }, '/404');
}
