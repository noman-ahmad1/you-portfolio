import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { PageMeta } from '../../core/seo.service';
import { RevealDirective } from '../../core/reveal.directive';
import { FEATURES, FEATURE_LABELS } from '../../content/features';
import { PlayButtonComponent } from '../../shared/play-button.component';
import { FeatureIconComponent } from '../../shared/feature-icon.component';

const en = {
  meta: { crumb: 'How it works', title: 'How YOU Works: Anonymous Chat, Journal & Mood Tracker | YOU', description: 'Everything YOU does, step by step: listeners, Dodo, communities, journal, mood and calm tools. See what’s free, what’s in YOU+, and exactly who can see what.' },
  eyebrow: 'How it works',
  title: 'Everything YOU does, and exactly who sees what.',
  lede: 'No jargon and no small print. Here’s how to start, what each part of the app is for, what’s free, and what happens if things get serious.',
  startTitle: 'Your first ten minutes',
  start: [
    { t: 'Download and sign up', d: 'Free on Google Play. Sign up with email or Google. Your email is only for signing in, and nobody you talk to ever sees it.' },
    { t: 'Choose a handle and a language', d: 'Pick a name like @sada_insan, and use the app in Urdu or English. You can change both later.' },
    { t: 'Look around Home', d: 'Your mood, Dodo and communities are all one tap away, and “Get help now” is always in reach.' },
    { t: 'Reach out, or don’t', d: 'Message Dodo, read a circle, or simply log how you feel. There’s no wrong first step.' },
  ],
  tableTitle: 'What each part does, and who can see it',
  colFeature: 'Part of the app',
  tableNote: 'YOU+ starts with a free week. You see the price in Google Play before paying, and can cancel in two taps.',
  safeTitle: 'When things get serious',
  safeLede: 'YOU is not an emergency service, and it never pretends to be. But it is built so that nobody falls through the cracks.',
  safe: [
    { t: '“Get help now” on every screen', d: 'Umang, Rescue 1122, Police 15 and Rozan, one tap away, even before you sign in.' },
    { t: 'Listeners are never alone', d: 'Every listener chat has an Escalate button that reaches our safety team’s live feed. A supervisor is on call while listeners listen.' },
    { t: 'Dodo knows when to step back', d: 'If you mention hurting yourself, Dodo asks gently, shows you real people to call, and that message never counts against your limit.' },
    { t: 'Heavy posts are covered, not hidden', d: 'Sensitive community posts sit behind a gentle cover with “Get help now”, so nobody is silenced and nobody is caught off guard.' },
  ],
  madeTitle: 'Made for everywhere in Pakistan',
  made: [
    { t: 'Urdu and English', d: 'The whole app, in both. Listeners can be matched by language.' },
    { t: 'Light on data', d: 'Text first. No video, no heavy downloads to get started.' },
    { t: 'Anonymous by default', d: 'Handles, not names. Profiles show only what others can see.' },
    { t: 'Android', d: 'On Google Play now. iPhone isn’t available yet.' },
  ],
  faqTitle: 'Questions people ask',
  faq: [
    { q: 'Is YOU really free?', a: 'Yes. Mood, journal, communities and a daily allowance of Dodo are free, your first three listener chats will be too once listeners start, and anything to do with your safety is always free. YOU+ adds more, starting with a free week.' },
    { q: 'Is this therapy?', a: 'No. YOU offers peer support and self-help tools. Our listeners are trained volunteers, not counsellors, psychologists or doctors. If you need more than a listener, we’ll point you to people who can help.', link: { t: 'What peer support is →', p: '/peer-support' } },
    { q: 'Who are the listeners?', a: 'Our first group is in training now, so listener chats aren’t open yet. Listeners are students and young professionals who volunteer a few hours a week. Each one is interviewed by a psychologist, trained in a small group, and supported by a supervisor. A new listener’s first three chats are reviewed.', link: { t: 'How to become a listener →', p: '/listeners' } },
    { q: 'Who can read my chats with a listener?', a: 'Only you and your listener. If someone may be in danger, if you report your listener, or in a new listener’s first three chats, our safety team can read that chat to help. Chats are deleted 30 days after they end, or after three months if they were escalated.', link: { t: 'Read the privacy policy →', p: '/privacy' } },
    { q: 'Is my journal private?', a: 'Yes. Your journal entries, written and voice, can only be opened by you. Our team and listeners cannot read them.', link: { t: 'Read the privacy policy →', p: '/privacy' } },
    { q: 'Do I need to give my real name?', a: 'No. You choose a handle, and that’s all anyone you talk to will see.' },
    { q: 'What if I’m in danger right now?', a: 'Please call Umang on 0311 7786264 (24/7, free), Rescue 1122 or Police 15. YOU is not an emergency service.', link: { t: 'All helplines in Pakistan →', p: '/guides/mental-health-helplines-pakistan' } },
    { q: 'Is there an iPhone app?', a: 'Not yet. YOU is on Android through Google Play for now.' },
  ],
  finalTitle: 'Start with ten seconds: tell it how you feel.',
  cross: [
    { t: 'Become a volunteer listener', p: '/listeners' },
    { t: 'Make YOU free at your university or company', p: '/organisations' },
    { t: 'Read our guides', p: '/guides' },
  ],
};

const ur: typeof en = {
  meta: { crumb: 'یہ کیسے کام کرتی ہے', title: 'YOU کیسے کام کرتی ہے: گمنام چیٹ، ڈائری اور موڈ ٹریکر', description: 'YOU سب کچھ کیسے کرتی ہے، قدم بہ قدم: سامع، ڈوڈو، کمیونٹیز، ڈائری، موڈ اور سکون۔ کیا مفت ہے، ⁦YOU+⁩ میں کیا ہے، اور کون کیا دیکھ سکتا ہے۔' },
  eyebrow: 'یہ کیسے کام کرتی ہے',
  title: 'YOU جو کچھ کرتی ہے، اور کون کیا دیکھ سکتا ہے۔',
  lede: 'نہ مشکل الفاظ، نہ باریک شرائط۔ یہاں بتایا گیا ہے کہ شروع کیسے کریں، ایپ کا ہر حصہ کس لیے ہے، کیا مفت ہے، اور اگر حالات سنجیدہ ہو جائیں تو کیا ہوتا ہے۔',
  startTitle: 'آپ کے پہلے دس منٹ',
  start: [
    { t: 'ڈاؤن لوڈ کریں اور سائن اپ کریں', d: 'Google Play پر مفت۔ ای میل یا گوگل سے سائن اپ کریں۔ آپ کی ای میل صرف لاگ اِن کے لیے ہے، اور جن سے آپ بات کریں، وہ اسے کبھی نہیں دیکھتے۔' },
    { t: 'ہینڈل اور زبان چنیں', d: '⁦@sada_insan⁩ جیسا نام چنیں، اور ایپ اردو یا انگریزی میں استعمال کریں۔ دونوں بعد میں بدل سکتے ہیں۔' },
    { t: 'ہوم اسکرین دیکھیں', d: 'آپ کا موڈ، ڈوڈو اور کمیونٹیز سب ایک ٹیپ پر ہیں، اور "ابھی مدد لیں" ہمیشہ پہنچ میں ہے۔' },
    { t: 'بات کریں، یا نہ کریں', d: 'ڈوڈو کو لکھیں، کوئی حلقہ پڑھیں، یا بس اپنا موڈ درج کریں۔ کوئی پہلا قدم غلط نہیں۔' },
  ],
  tableTitle: 'ہر حصہ کیا کرتا ہے، اور کون دیکھ سکتا ہے',
  colFeature: 'ایپ کا حصہ',
  tableNote: 'YOU+ ایک مفت ہفتے سے شروع ہوتا ہے۔ ادائیگی سے پہلے قیمت Google Play میں نظر آتی ہے، اور دو ٹیپ میں منسوخ ہو جاتا ہے۔',
  safeTitle: 'جب حالات سنجیدہ ہوں',
  safeLede: 'YOU ایمرجنسی سروس نہیں، اور کبھی ایسا ظاہر نہیں کرتی۔ لیکن اسے اس طرح بنایا گیا ہے کہ کوئی نظر انداز نہ ہو۔',
  safe: [
    { t: 'ہر اسکرین پر "ابھی مدد لیں"', d: 'امنگ، ریسکیو 1122، پولیس 15 اور روزن، ایک ٹیپ پر، سائن اِن سے پہلے بھی۔' },
    { t: 'سامع کبھی اکیلے نہیں', d: 'ہر سامع چیٹ میں ایک بٹن ہے جو بات فوراً ہماری سیفٹی ٹیم تک پہنچاتا ہے۔ سامعین کے سنتے وقت ایک نگران ڈیوٹی پر ہوتا ہے۔' },
    { t: 'ڈوڈو جانتا ہے کب پیچھے ہٹنا ہے', d: 'اگر آپ خود کو نقصان پہنچانے کی بات کریں تو ڈوڈو نرمی سے پوچھتا ہے، حقیقی لوگوں کے نمبر دکھاتا ہے، اور وہ پیغام آپ کی حد میں شمار نہیں ہوتا۔' },
    { t: 'بھاری پوسٹس ڈھانپی جاتی ہیں، چھپائی نہیں', d: 'حساس پوسٹس ایک نرم پردے کے پیچھے "ابھی مدد لیں" کے ساتھ ہوتی ہیں، تاکہ نہ کسی کی آواز دبے اور نہ کوئی اچانک پریشان ہو۔' },
  ],
  madeTitle: 'پورے پاکستان کے لیے بنی',
  made: [
    { t: 'اردو اور انگریزی', d: 'پوری ایپ، دونوں زبانوں میں۔ سامعین سے زبان کے حساب سے میچنگ۔' },
    { t: 'کم ڈیٹا', d: 'زیادہ تر لکھ کر۔ شروع کرنے کے لیے نہ ویڈیو، نہ بھاری ڈاؤن لوڈ۔' },
    { t: 'پہلے سے گمنام', d: 'نام نہیں، ہینڈل۔ پروفائل پر صرف وہی جو دوسرے دیکھ سکتے ہیں۔' },
    { t: 'اینڈرائیڈ', d: 'ابھی Google Play پر۔ آئی فون پر فی الحال دستیاب نہیں۔' },
  ],
  faqTitle: 'لوگ کیا پوچھتے ہیں',
  faq: [
    { q: 'کیا YOU واقعی مفت ہے؟', a: 'جی ہاں۔ موڈ، ڈائری، کمیونٹیز، اور روزانہ ڈوڈو کی کچھ حد مفت ہے۔ سامع شروع ہونے پر پہلی تین سامع چیٹس بھی مفت ہوں گی، اور آپ کی حفاظت سے جڑی ہر چیز ہمیشہ مفت ہے۔ ⁦YOU+⁩ مزید سہولتیں دیتا ہے، ایک مفت ہفتے کے ساتھ۔' },
    { q: 'کیا یہ تھراپی ہے؟', a: 'نہیں۔ YOU ساتھیوں کا سہارا اور اپنی مدد آپ کے ٹولز فراہم کرتی ہے۔ ہمارے سامع تربیت یافتہ رضاکار ہیں، کاؤنسلر، ماہرِ نفسیات یا ڈاکٹر نہیں۔ اگر آپ کو سامع سے زیادہ کی ضرورت ہو تو ہم آپ کو ان لوگوں تک پہنچائیں گے جو مدد کر سکتے ہیں۔', link: { t: 'پیئر سپورٹ کیا ہے ←', p: '/peer-support' } },
    { q: 'سامع کون ہیں؟', a: 'ہمارے پہلے گروپ کی تربیت جاری ہے، اس لیے سامع چیٹس ابھی شروع نہیں ہوئیں۔ سامع وہ طلبہ اور نوجوان پیشہ ور ہیں جو ہفتے میں چند گھنٹے رضاکارانہ طور پر دیتے ہیں۔ ہر ایک کا انٹرویو ایک ماہرِ نفسیات لیتا ہے، چھوٹے گروپ میں تربیت ہوتی ہے، اور ایک نگران ساتھ ہوتا ہے۔ نئے سامع کی پہلی تین چیٹس کا جائزہ لیا جاتا ہے۔', link: { t: 'سامع کیسے بنیں ←', p: '/listeners' } },
    { q: 'سامع کے ساتھ میری چیٹس کون پڑھ سکتا ہے؟', a: 'صرف آپ اور آپ کا سامع۔ اگر کسی کو خطرہ ہو، آپ سامع کی شکایت کریں، یا نئے سامع کی پہلی تین چیٹس میں، ہماری سیفٹی ٹیم مدد کے لیے وہ چیٹ پڑھ سکتی ہے۔ چیٹس ختم ہونے کے 30 دن بعد مٹا دی جاتی ہیں، یا اگر ہنگامی طور پر آگے بھیجی گئی ہوں تو تین ماہ بعد۔', link: { t: 'پرائیویسی پالیسی پڑھیں ←', p: '/privacy' } },
    { q: 'کیا میری ڈائری نجی ہے؟', a: 'جی ہاں۔ آپ کی ڈائری، لکھی ہوئی ہو یا آواز میں، صرف آپ کھول سکتے ہیں۔ ہماری ٹیم اور سامع اسے نہیں پڑھ سکتے۔', link: { t: 'پرائیویسی پالیسی پڑھیں ←', p: '/privacy' } },
    { q: 'کیا مجھے اپنا اصل نام دینا ہوگا؟', a: 'نہیں۔ آپ ایک ہینڈل چنتے ہیں، اور جن سے آپ بات کریں وہ صرف وہی دیکھتے ہیں۔' },
    { q: 'اگر میں ابھی خطرے میں ہوں تو؟', a: 'براہِ کرم امنگ کو 0311 7786264 پر (24 گھنٹے، مفت)، ریسکیو 1122 یا پولیس 15 پر کال کریں۔ YOU ایمرجنسی سروس نہیں۔', link: { t: 'پاکستان کی تمام ہیلپ لائنز ←', p: '/guides/mental-health-helplines-pakistan' } },
    { q: 'کیا آئی فون ایپ ہے؟', a: 'ابھی نہیں۔ فی الحال YOU صرف اینڈرائیڈ پر Google Play کے ذریعے دستیاب ہے۔' },
  ],
  finalTitle: 'دس سیکنڈ سے شروع کریں: بتائیں آپ کیسا محسوس کر رہے ہیں۔',
  cross: [
    { t: 'رضاکار سامع بنیں', p: '/listeners' },
    { t: 'اپنی یونیورسٹی یا کمپنی میں YOU مفت کریں', p: '/organisations' },
    { t: 'ہماری رہنمائی پڑھیں', p: '/guides' },
  ],
};

function faqLd(faq: { q: string; a: string }[], lang: string) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang,
    mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
(en.meta as PageMeta).jsonLd = faqLd(en.faq, 'en');
(ur.meta as PageMeta).jsonLd = faqLd(ur.faq, 'ur');

@Component({
  selector: 'you-how',
  imports: [RouterLink, RevealDirective, PlayButtonComponent, FeatureIconComponent],
  template: `
    @let c = t(); @let fs = features(); @let fl = labels();
    <section class="page-hero">
      <div class="wrap">
        <p class="eyebrow">{{ c.eyebrow }}</p>
        <h1 class="h1" rv>{{ c.title }}</h1>
        <p class="lede" rv>{{ c.lede }}</p>
      </div>
    </section>

    <section class="section on-surface">
      <div class="wrap split">
        <h2 class="h2 sticky" rv>{{ c.startTitle }}</h2>
        <ol class="timeline" rv>
          @for (s of c.start; track s.t; let i = $index) {
            <li><span class="dot"></span><span class="when num">{{ (i + 1).toString().padStart(2, '0') }}</span><h3 class="h3">{{ s.t }}</h3><p class="body">{{ s.d }}</p></li>
          }
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.tableTitle }}</h2></div>
        <div class="feat-list">
          @for (f of fs; track f.key) {
            <article class="feat" rv [id]="f.key">
              <div class="fh"><you-ficon [key]="f.key" class="ic" /><div><h3 class="h3">{{ f.name }}</h3><p class="serif-i muted">{{ f.tag }}</p></div></div>
              <p class="body">{{ f.body }}</p>
              <dl class="fd">
                <div><dt><span class="badge-free">{{ fl.free }}</span></dt><dd>{{ f.free }}</dd></div>
                <div><dt><span class="badge-plus latin">{{ fl.plus }}</span></dt><dd>{{ f.plus }}</dd></div>
                <div class="sees"><dt class="eyebrow no-rule">{{ fl.sees }}</dt><dd>{{ f.sees }}</dd></div>
              </dl>
            </article>
          }
        </div>
        <p class="small note" rv>{{ c.tableNote }}</p>
      </div>
    </section>

    <section class="section on-booth">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.safeTitle }}</h2><p class="lede" rv>{{ c.safeLede }}</p></div>
        <div class="cols-2 safe">
          @for (s of c.safe; track s.t; let i = $index) {
            <div class="sf" rv><span class="num n">{{ (i + 1).toString().padStart(2, '0') }}</span><h3 class="h3">{{ s.t }}</h3><p class="body">{{ s.d }}</p></div>
          }
        </div>
      </div>
    </section>

    <section class="section on-paper">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.madeTitle }}</h2></div>
        <div class="made">
          @for (m of c.made; track m.t) { <div class="card tile" rv><h3 class="h4">{{ m.t }}</h3><p class="body">{{ m.d }}</p></div> }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <h2 class="h2 sticky" rv>{{ c.faqTitle }}</h2>
        <div class="faq" rv>
          @for (f of c.faq; track f.q) {
            <details><summary>{{ f.q }}<span class="pm" aria-hidden="true">+</span></summary><p class="ans">{{ f.a }}@if (f.link) { <a class="link" [routerLink]="lang.link(f.link.p)"> {{ f.link.t }}</a> }</p></details>
          }
        </div>
      </div>
    </section>

    <section class="section tight on-surface">
      <div class="wrap fin" rv>
        <h2 class="h2">{{ c.finalTitle }}</h2>
        <you-play />
      </div>
      <div class="wrap cross">
        @for (x of c.cross; track x.p) { <a class="arrow-link" [routerLink]="lang.link(x.p)">{{ x.t }} <span class="ar">→</span></a> }
      </div>
    </section>
  `,
  styles: [`
    .feat-list { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(16px, 2.4vw, 28px); }
    .feat { display: grid; gap: 16px; align-content: start; padding: clamp(24px, 3vw, 36px); background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
    .fh { display: flex; gap: 16px; align-items: center; }
    .ic { color: var(--mauve-text); flex: none; }
    .fd { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 0; }
    .fd > div { padding: 14px; border-radius: 14px; background: var(--paper); display: grid; gap: 8px; align-content: start; }
    .fd dd { margin: 0; font-size: .93rem; line-height: 1.45; color: var(--ink-2); }
    .fd .sees { grid-column: 1 / -1; background: transparent; border: 1px dashed var(--line-2); }
    .fd .sees dt { color: var(--walnut-text); }
    :host-context([dir=rtl]) .fd dd { line-height: 2; }
    .note { margin-top: 22px; }
    .safe { gap: 0 clamp(24px, 4vw, 64px); }
    .sf { display: grid; gap: 10px; padding: 28px 0; border-top: 1px solid var(--line-2); align-content: start; }
    .n { color: #D3A27C; }
    .made { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .feat { scroll-margin-top: 96px; }
    .cross { display: flex; flex-wrap: wrap; gap: 14px 32px; margin-top: 36px; }
    .fin { display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: center; }
    @media (max-width: 980px) { .feat-list, .made { grid-template-columns: 1fr; } .fin { grid-template-columns: 1fr; } }
    @media (max-width: 560px) { .fd { grid-template-columns: 1fr; } }
  `],
})
export class HowPage {
  lang = inject(LangService);
  t = pageContent({ en, ur }, '/how-it-works');
  features = computed(() => this.lang.pick(FEATURES));
  labels = computed(() => this.lang.pick(FEATURE_LABELS));
}
