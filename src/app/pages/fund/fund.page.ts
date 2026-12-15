import { PARTNERSHIPS_EMAIL } from '../../core/links';
import { Component, computed, inject, signal } from '@angular/core';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { RevealDirective } from '../../core/reveal.directive';
import { ContactFormComponent, FormCopy } from '../../shared/contact-form.component';

const PER_YEAR = 2400; // PKR 200 a month × 12

const en = {
  meta: { crumb: 'NGOs & funders', title: 'Fund Mental Health Access in Rural Pakistan | YOU', description: 'Sponsor free access to anonymous support for young people in smaller cities and villages, fund listener training, and bring YOU into more languages.' },
  eyebrow: 'For NGOs & funders',
  title: 'Help someone in a town with no psychologist find someone to talk to.',
  lede: '61% of Pakistanis live outside the cities, where mental health care is hardest to reach and being seen asking for it costs the most. Your support makes YOU free for them, trains the listeners they’ll talk to, and brings the app into the languages they think in.',
  cta: 'Talk to us',
  waysTitle: 'Three ways to fund',
  ways: [
    { k: 'PKR 2,400', unit: 'a person, a year', t: 'Sponsor access', d: 'Full YOU+, with unlimited listener chats, Dodo and voice journaling, for young people in the districts, universities or communities you choose. You can name the area, but we never name the person.' },
    { k: 'A cohort', unit: 'of listeners', t: 'Train listeners', d: 'Fund a batch of volunteer listeners end to end: the introductory session, a psychologist’s one-to-one interview, group training and a supervisor while they listen.' },
    { k: 'A language', unit: 'or a region', t: 'Reach and language', d: 'Help us match people with listeners in Punjabi, Sindhi, Pashto, Saraiki and more, and bring YOU to the communities you already work with.' },
  ],
  calcTitle: 'See what your support covers',
  calcAmount: 'Your contribution',
  calcPeople: 'young people with a full year of YOU+',
  calcOr: 'or',
  calcMonths: 'months of access, spread however you choose',
  calcNote: 'Based on PKR 200 a person a month. Crisis help is always free for everyone, sponsored or not.',
  accTitle: 'What you’ll get back',
  acc: [
    'A quarterly report in totals: how many people your funding reached, which support they used, how moods moved over time.',
    'How many were pointed to crisis help or a professional, but never who.',
    'A clear account of where every rupee went.',
    'Your name on our supporters page, if you’d like it there.',
  ],
  honest: 'Please note: YOU is early and is being registered as a company in Pakistan. We’ll share registration and banking documents with you before any transfer, and agree reporting in writing.',
  formTitle: 'Start a conversation',
  form: {
    subject: 'Funding YOU',
    submit: 'Send',
    note: 'This opens an email in your mail app. Or write to us directly:',
    sent: 'Your mail app should have opened. If not, write to',
    fields: [
      { name: 'name', label: 'Your name', type: 'text', required: true },
      { name: 'org', label: 'Organisation', type: 'text', required: true },
      { name: 'interest', label: 'Interested in', type: 'select', options: ['Sponsoring access', 'Training listeners', 'Reach and languages', 'Not sure yet'] },
      { name: 'region', label: 'Region or community', type: 'text', placeholder: 'e.g. South Punjab, Thar, a university' },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'msg', label: 'Message', type: 'textarea' },
    ],
  } as FormCopy,
};

const ur: typeof en = {
  meta: { crumb: 'این جی اوز اور عطیہ دہندگان', title: 'دیہی پاکستان میں ذہنی صحت تک رسائی | YOU', description: 'چھوٹے شہروں اور دیہات کے نوجوانوں کے لیے گمنام سہارے تک مفت رسائی اسپانسر کریں، سامعین کی تربیت کریں، اور YOU کو مزید زبانوں تک لائیں۔' },
  eyebrow: 'این جی اوز اور عطیہ دہندگان کے لیے',
  title: 'جس قصبے میں کوئی ماہرِ نفسیات نہیں، وہاں کسی کو بات کرنے والا ڈھونڈنے میں مدد کریں۔',
  lede: '61٪ پاکستانی شہروں سے باہر رہتے ہیں، جہاں ذہنی صحت کی سہولت تک پہنچنا سب سے مشکل ہے اور مدد مانگتے دیکھے جانے کی قیمت سب سے زیادہ۔ آپ کا تعاون ان کے لیے YOU مفت کرتا ہے، ان سامعین کو تیار کرتا ہے جن سے وہ بات کریں گے، اور ایپ کو ان کی اپنی زبانوں تک لاتا ہے۔',
  cta: 'ہم سے بات کریں',
  waysTitle: 'تعاون کے تین طریقے',
  ways: [
    { k: '2,400 روپے', unit: 'فی فرد، سالانہ', t: 'رسائی اسپانسر کریں', d: 'مکمل ⁦YOU+⁩، جس میں لامحدود سامع چیٹس، ڈوڈو اور وائس ڈائری شامل ہیں، آپ کے چنے ہوئے اضلاع، یونیورسٹیوں یا کمیونٹیز کے نوجوانوں کے لیے۔ آپ علاقے کا نام لے سکتے ہیں، مگر ہم کبھی فرد کا نام نہیں لیتے۔' },
    { k: 'ایک گروپ', unit: 'سامعین کا', t: 'سامعین کی تربیت', d: 'رضاکار سامعین کے ایک بیچ کا پورا خرچ: تعارفی سیشن، ماہرِ نفسیات کا انٹرویو، گروپ تربیت اور سنتے وقت نگران۔' },
    { k: 'ایک زبان', unit: 'یا ایک خطہ', t: 'رسائی اور زبان', d: 'پنجابی، سندھی، پشتو، سرائیکی اور دیگر زبانوں میں سامعین سے میچنگ میں مدد کریں، اور YOU کو ان کمیونٹیز تک لائیں جن کے ساتھ آپ پہلے سے کام کرتے ہیں۔' },
  ],
  calcTitle: 'دیکھیں آپ کا تعاون کتنا کام کرتا ہے',
  calcAmount: 'آپ کا تعاون',
  calcPeople: 'نوجوانوں کے لیے پورے سال کا ⁦YOU+⁩',
  calcOr: 'یا',
  calcMonths: 'مہینوں کی رسائی، جیسے آپ چاہیں تقسیم کریں',
  calcNote: 'فی فرد ماہانہ 200 روپے کی بنیاد پر۔ ہنگامی مدد ہر کسی کے لیے ہمیشہ مفت ہے، اسپانسر ہو یا نہ ہو۔',
  accTitle: 'آپ کو بدلے میں کیا ملے گا',
  acc: [
    'مجموعی اعداد میں سہ ماہی رپورٹ: آپ کے تعاون سے کتنے لوگوں تک پہنچا گیا، انہوں نے کون سی مدد لی، وقت کے ساتھ موڈ کیسے بدلے۔',
    'کتنے لوگوں کو ہنگامی مدد یا کسی ماہر کی طرف بھیجا گیا، مگر کبھی یہ نہیں کہ کون۔',
    'ہر روپیہ کہاں گیا، اس کا واضح حساب۔',
    'اگر آپ چاہیں تو ہمارے معاونین کے صفحے پر آپ کا نام۔',
  ],
  honest: 'نوٹ: YOU ابھی ابتدائی مرحلے میں ہے اور پاکستان میں بطور کمپنی رجسٹر ہو رہی ہے۔ کسی بھی رقم کی منتقلی سے پہلے ہم رجسٹریشن اور بینکنگ کے کاغذات آپ کے ساتھ شیئر کریں گے، اور رپورٹنگ تحریری طور پر طے کریں گے۔',
  formTitle: 'بات شروع کریں',
  form: {
    subject: 'Funding YOU',
    submit: 'بھیجیں',
    note: 'اس سے آپ کی میل ایپ میں ای میل کھلے گی۔ یا ہمیں براہِ راست لکھیں:',
    sent: 'آپ کی میل ایپ کھل جانی چاہیے تھی۔ اگر نہیں، تو لکھیں',
    fields: [
      { name: 'name', label: 'آپ کا نام', type: 'text', required: true },
      { name: 'org', label: 'ادارہ', type: 'text', required: true },
      { name: 'interest', label: 'دلچسپی', type: 'select', options: ['رسائی اسپانسر کرنا', 'سامعین کی تربیت', 'رسائی اور زبانیں', 'ابھی طے نہیں'] },
      { name: 'region', label: 'علاقہ یا کمیونٹی', type: 'text', placeholder: 'مثلاً جنوبی پنجاب، تھر، کوئی یونیورسٹی' },
      { name: 'email', label: 'ای میل', type: 'email', required: true },
      { name: 'msg', label: 'پیغام', type: 'textarea' },
    ],
  },
};

@Component({
  selector: 'you-fund',
  imports: [RevealDirective, ContactFormComponent],
  template: `
    @let c = t();
    <section class="page-hero">
      <div class="wrap">
        <p class="eyebrow">{{ c.eyebrow }}</p>
        <h1 class="h1" rv>{{ c.title }}</h1>
        <p class="lede" rv>{{ c.lede }}</p>
        <a class="btn" href="#talk" rv>{{ c.cta }}</a>
      </div>
    </section>

    <section class="section on-surface">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.waysTitle }}</h2></div>
        <div class="cols-3">
          @for (w of c.ways; track w.t; let i = $index) {
            <article class="card tile way" rv>
              <p class="k">{{ w.k }}</p><p class="small">{{ w.unit }}</p>
              <h3 class="h3">{{ w.t }}</h3><p class="body">{{ w.d }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap split rev">
        <div class="panel-booth calc-card" rv>
          <label class="eyebrow no-rule" for="amt">{{ c.calcAmount }}</label>
          <p class="calc-out ltr">PKR {{ fmt(amount()) }}</p>
          <input id="amt" class="range" type="range" min="0" max="100" step="1" [value]="slider()" (input)="slide($event)" [style.--p]="slider() + '%'" [attr.aria-valuetext]="'PKR ' + fmt(amount())">
          <div class="out">
            <p><b class="num">{{ fmt(people()) }}</b> {{ c.calcPeople }}</p>
            <p class="small">{{ c.calcOr }}</p>
            <p><b class="num">{{ fmt(months()) }}</b> {{ c.calcMonths }}</p>
          </div>
        </div>
        <div class="stack">
          <h2 class="h2" rv>{{ c.calcTitle }}</h2>
          <p class="body" rv>{{ c.calcNote }}</p>
        </div>
      </div>
    </section>

    <section class="section on-paper">
      <div class="wrap split">
        <h2 class="h2" rv>{{ c.accTitle }}</h2>
        <div class="stack lg">
          <ul class="check big" rv>@for (x of c.acc; track x) { <li>{{ x }}</li> }</ul>
          <p class="honest" rv>{{ c.honest }}</p>
        </div>
      </div>
    </section>

    <section class="section" id="talk">
      <div class="wrap split">
        <h2 class="h2" rv>{{ c.formTitle }}</h2>
        <div rv><you-contact-form [copy]="c.form" [to]="to" /></div>
      </div>
    </section>
  `,
  styles: [`
    .way .k { font-family: var(--serif); font-weight: 650; font-size: 1.7rem; letter-spacing: -.02em; line-height: 1; color: var(--walnut-text); }
    :host-context([dir=rtl]) .way .k { font-family: var(--urdu); font-size: 1.6rem; line-height: 1.8; }
    .way .small { margin-top: -6px; margin-bottom: 8px; }
    .calc-card { display: grid; gap: 10px; }
    .out { display: grid; gap: 6px; margin-top: 18px; padding-top: 18px; border-top: 1px solid var(--line); }
    .out b { font-size: 1.5rem; color: #D3A27C; }
    .check.big li { font-size: 1.08rem; }
    .honest { padding: 18px 20px; border-radius: 16px; border: 1px dashed var(--line-2); color: var(--ink-2); font-size: .95rem; }
  `],
})
export class FundPage {
  to = PARTNERSHIPS_EMAIL;
  lang = inject(LangService);
  t = pageContent({ en, ur }, '/fund');

  slider = signal(40);
  amount = computed(() => {
    const raw = 50000 * Math.pow(200, this.slider() / 100); // 50k → 10m
    const step = raw < 200000 ? 5000 : raw < 2000000 ? 25000 : 100000;
    return Math.round(raw / step) * step;
  });
  people = computed(() => Math.floor(this.amount() / PER_YEAR));
  months = computed(() => Math.floor(this.amount() / 200));

  slide(e: Event) { this.slider.set(+(e.target as HTMLInputElement).value); }
  fmt(n: number) { return n.toLocaleString('en-PK'); }
}
