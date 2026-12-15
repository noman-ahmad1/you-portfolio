import { Component, inject } from '@angular/core';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { RevealDirective } from '../../core/reveal.directive';
import { PlayButtonComponent } from '../../shared/play-button.component';

const en = {
  meta: { crumb: 'Become a listener', title: 'Become a Volunteer Listener in Pakistan | YOU', description: 'Give a few hours a week to listen, by text, to someone who has no one else to tell. Interviewed by a psychologist, trained in small groups.' },
  eyebrow: 'Become a listener',
  title: 'Some people just need to be heard. You could be the one who hears them.',
  lede: 'Listeners are volunteers, mostly students and young professionals, who give a few hours a week to text with someone who has no one else to tell. You don’t give advice or try to fix things. You listen, calmly and kindly.',
  cta: 'Apply in the app',
  ctaNote: 'Open YOU and tap “Become a listener”.',
  isTitle: 'What a listener is',
  is: [
    'Someone who stays calm, lets people finish and doesn’t judge.',
    'Comfortable writing in Urdu, English or a regional language.',
    'Online when it suits you, and you can switch yourself off any time.',
    'Anonymous too: people see your listener handle, not your name.',
  ],
  notTitle: 'What a listener is not',
  not: [
    'A counsellor, a therapist or a doctor, and never called one.',
    'Someone who handles an emergency alone. One tap escalates to our safety team.',
    'On call around the clock. You choose your hours.',
  ],
  pathEyebrow: 'The path',
  pathTitle: 'From application to your first chat',
  path: [
    { t: 'Apply in the app', d: 'Tell us a little about yourself, your languages and why you’d like to listen.' },
    { t: 'Attend a session', d: 'An introduction to listening and to how YOU keeps people safe, on campus or online.' },
    { t: 'Talk with a psychologist', d: 'A short one-to-one conversation, so we can understand how you listen.' },
    { t: 'Train with your batch', d: 'Small-group training over a few sessions, with others starting at the same time.' },
    { t: 'Start listening', d: 'Once approved, you go online when you choose. A supervisor reviews your first three chats with you.' },
  ],
  pathNote: 'Not this time? You can apply again after three months. Many good listeners do.',
  getTitle: 'What you get',
  get: [
    { t: 'Training', d: 'In active listening and in recognising when someone needs more than a listener.' },
    { t: 'Support while you listen', d: 'A supervisor on call, a short debrief after every chat and a monthly group session.' },
    { t: 'One login, two sides', d: 'Keep your own space in the app and switch to your listener side whenever you go online.' },
    { t: 'A record of your listening', d: 'Your hours and chats, for you to keep.' },
  ],
  close: 'Ready? Download YOU and tap “Become a listener”.',
};

const ur: typeof en = {
  meta: { crumb: 'سامع بنیں', title: 'رضاکار سامع بنیں: پاکستان میں ذہنی صحت کے لیے رضاکاری | YOU', description: 'ہفتے میں چند گھنٹے دیں اور لکھ کر اس کی بات سنیں جس کے پاس بتانے کو کوئی اور نہیں۔ ماہرِ نفسیات کا انٹرویو، چھوٹے گروپ میں تربیت، اور سنتے وقت ساتھ۔' },
  eyebrow: 'سامع بنیں',
  title: 'کچھ لوگوں کو بس سنے جانے کی ضرورت ہوتی ہے۔ سننے والے آپ ہو سکتے ہیں۔',
  lede: 'سامع رضاکار ہیں، زیادہ تر طلبہ اور نوجوان پیشہ ور، جو ہفتے میں چند گھنٹے ایسے شخص سے لکھ کر بات کرنے میں دیتے ہیں جس کے پاس بتانے کو کوئی اور نہیں۔ آپ کو نصیحت نہیں کرنی اور نہ مسئلہ حل کرنا ہے۔ بس سکون اور نرمی سے سننا ہے۔',
  cta: 'ایپ میں درخواست دیں',
  ctaNote: 'YOU کھولیں اور "سامع بنیں" دبائیں۔',
  isTitle: 'سامع کون ہوتا ہے',
  is: [
    'جو پُرسکون رہے، بات پوری ہونے دے اور جج نہ کرے۔',
    'جو اردو، انگریزی یا کسی علاقائی زبان میں آرام سے لکھ سکے۔',
    'جب سہولت ہو تب آن لائن، اور جب چاہیں خود کو آف کر دیں۔',
    'خود بھی گمنام: لوگ آپ کا سامع ہینڈل دیکھتے ہیں، نام نہیں۔',
  ],
  notTitle: 'سامع کیا نہیں ہوتا',
  not: [
    'کاؤنسلر، تھراپسٹ یا ڈاکٹر، اور اسے کبھی یہ نہیں کہا جاتا۔',
    'جو ایمرجنسی اکیلے سنبھالے۔ ایک ٹیپ سے بات ہماری سیفٹی ٹیم تک پہنچ جاتی ہے۔',
    'چوبیس گھنٹے ڈیوٹی پر۔ اوقات آپ خود چنتے ہیں۔',
  ],
  pathEyebrow: 'راستہ',
  pathTitle: 'درخواست سے پہلی چیٹ تک',
  path: [
    { t: 'ایپ میں درخواست دیں', d: 'اپنے بارے میں، اپنی زبانوں کے بارے میں اور یہ کہ آپ کیوں سننا چاہتے ہیں، تھوڑا سا بتائیں۔' },
    { t: 'ایک سیشن میں شرکت کریں', d: 'سننے کا تعارف، اور یہ کہ YOU لوگوں کو کیسے محفوظ رکھتی ہے، کیمپس پر یا آن لائن۔' },
    { t: 'ماہرِ نفسیات سے بات کریں', d: 'ایک مختصر ون ٹو ون گفتگو، تاکہ ہم سمجھ سکیں کہ آپ کیسے سنتے ہیں۔' },
    { t: 'اپنے بیچ کے ساتھ تربیت', d: 'چند سیشنز پر مشتمل چھوٹے گروپ کی تربیت، ان لوگوں کے ساتھ جو آپ کے ساتھ شروع کر رہے ہیں۔' },
    { t: 'سننا شروع کریں', d: 'منظوری کے بعد، جب چاہیں آن لائن ہوں۔ آپ کی پہلی تین چیٹس ایک نگران آپ کے ساتھ دیکھتا ہے۔' },
  ],
  pathNote: 'اس بار نہیں ہوا؟ آپ تین مہینے بعد دوبارہ درخواست دے سکتے ہیں۔ بہت سے اچھے سامع ایسا کرتے ہیں۔',
  getTitle: 'آپ کو کیا ملتا ہے',
  get: [
    { t: 'تربیت', d: 'توجہ سے سننے کی، اور یہ پہچاننے کی کہ کب کسی کو سامع سے زیادہ کی ضرورت ہے۔' },
    { t: 'سنتے وقت ساتھ', d: 'ڈیوٹی پر موجود نگران، ہر چیٹ کے بعد مختصر بات چیت، اور ماہانہ گروپ سیشن۔' },
    { t: 'ایک لاگ اِن، دو رخ', d: 'ایپ میں اپنی جگہ رکھیں اور آن لائن ہوتے وقت اپنے سامع والے رخ پر چلے جائیں۔' },
    { t: 'آپ کے سننے کا ریکارڈ', d: 'آپ کے گھنٹے اور چیٹس، آپ کے پاس رکھنے کے لیے۔' },
  ],
  close: 'تیار ہیں؟ YOU ڈاؤن لوڈ کریں اور "سامع بنیں" دبائیں۔',
};

@Component({
  selector: 'you-listeners',
  imports: [RevealDirective, PlayButtonComponent],
  template: `
    @let c = t();
    <section class="page-hero">
      <div class="wrap">
        <p class="eyebrow">{{ c.eyebrow }}</p>
        <h1 class="h1" rv>{{ c.title }}</h1>
        <p class="lede" rv>{{ c.lede }}</p>
        <div class="row" rv><you-play /><span class="small">{{ c.ctaNote }}</span></div>
      </div>
    </section>

    <section class="section on-surface">
      <div class="wrap cols-2">
        <div class="card tile" rv>
          <h2 class="h3">{{ c.isTitle }}</h2>
          <ul class="check">@for (x of c.is; track x) { <li>{{ x }}</li> }</ul>
        </div>
        <div class="card tile" rv>
          <h2 class="h3">{{ c.notTitle }}</h2>
          <ul class="check no">@for (x of c.not; track x) { <li>{{ x }}</li> }</ul>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <div class="stack sticky">
          <p class="eyebrow" rv>{{ c.pathEyebrow }}</p>
          <h2 class="h2" rv>{{ c.pathTitle }}</h2>
          <p class="body" rv>{{ c.pathNote }}</p>
        </div>
        <ol class="timeline" rv>
          @for (s of c.path; track s.t; let i = $index) {
            <li><span class="dot"></span><span class="when num">{{ (i + 1).toString().padStart(2, '0') }}</span><h3 class="h3">{{ s.t }}</h3><p class="body">{{ s.d }}</p></li>
          }
        </ol>
      </div>
    </section>

    <section class="section on-paper">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.getTitle }}</h2></div>
        <div class="cols-2 gets">
          @for (g of c.get; track g.t; let i = $index) {
            <div class="get" rv><span class="num k">{{ i + 1 }}</span><h3 class="h3">{{ g.t }}</h3><p class="body">{{ g.d }}</p></div>
          }
        </div>
      </div>
    </section>

    <section class="section tight on-booth">
      <div class="wrap end" rv>
        <p class="h2">{{ c.close }}</p>
        <you-play tone="light" />
      </div>
    </section>
  `,
  styles: [`
    .row { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
    .tile .h3 { margin-bottom: 8px; }
    .gets { gap: 0 clamp(24px, 4vw, 64px); }
    .get { display: grid; grid-template-columns: 48px 1fr; column-gap: 12px; row-gap: 6px; padding: 26px 0; border-top: 1px solid var(--line); }
    .get .k { grid-row: span 2; font-size: 1.3rem; color: var(--walnut-text); line-height: 1.2; }
    .end { display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: center; }
    @media (max-width: 800px) { .end { grid-template-columns: 1fr; } }
  `],
})
export class ListenersPage {
  lang = inject(LangService);
  t = pageContent({ en, ur }, '/listeners');
}
