import { PARTNERSHIPS_EMAIL } from '../../core/links';
import { Component, computed, inject, signal } from '@angular/core';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { RevealDirective } from '../../core/reveal.directive';
import { ContactFormComponent, FormCopy } from '../../shared/contact-form.component';

const PRICE = 200;

const en = {
  meta: { crumb: 'Universities & companies', title: 'Student & Employee Mental Health Support for Pakistan | YOU', description: 'Make YOU free for every student or employee, from PKR 200 a person a month. You get an anonymous overview, never anyone’s name, chats or journal.' },
  eyebrow: 'For universities & companies',
  title: 'Make it free for everyone at your university or company.',
  lede: 'Your students or staff get full YOU+ at no cost to them, with unlimited listener chats, Dodo and voice journaling. You get an anonymous picture of how your people are doing. Nobody ever finds out who used it.',
  ctaTalk: 'Talk to us',
  price: 'From PKR 200 a person a month',
  whyTitle: 'The people who need it most won’t walk into the counselling office.',
  why: [
    { t: 'They won’t be seen going in', d: 'On a campus or in an office, people notice who walks in. Nobody notices someone on their phone.' },
    { t: 'They need it at night', d: 'Hard moments rarely happen during office hours. Dodo and the help numbers are there at 3 am.' },
    { t: 'They talk in their own words', d: 'Roman Urdu, Urdu or English, the way they already text their friends.' },
  ],
  incTitle: 'What’s included',
  inc: [
    { t: 'YOU+ for everyone you invite', d: 'Every member gets the full app: unlimited listener chats matched first, unlimited Dodo, voice journaling, 90-day insights, guided sessions.' },
    { t: 'An anonymous wellbeing overview', d: 'Totals and trends: how many people are using YOU, how moods are moving across a term, which kinds of support are used most.' },
    { t: 'A listener programme on your campus', d: 'Your students can train as volunteer listeners through an on-campus session, then a psychologist’s interview and group training.' },
    { t: 'Safety that’s already built', d: '“Get help now” on every screen, an escalation path to our safety team, and helplines one tap away.' },
  ],
  seeTitle: 'What you’ll see, and what you never will',
  see: ['How many people joined and are active', 'Mood trends across your whole group, over time', 'Which kinds of support people use most', 'Totals only, in groups large enough that nobody can be picked out'],
  never: ['Anyone’s name, handle or email', 'What anyone said to a listener, Dodo or a community', 'Anyone’s journal or mood log', 'Whether a particular person ever opened the app'],
  seeLabel: 'You’ll see',
  neverLabel: 'You’ll never see',
  calcTitle: 'Work out the cost',
  calcPeople: 'People',
  calcMonth: 'A month',
  calcYear: 'A year',
  calcDay: 'Per person, per day',
  calcNote: 'Less than a cup of chai a day for each person. Final pricing depends on group size and length of agreement.',
  stepsTitle: 'How it starts',
  steps: [
    { t: 'A short call', d: 'Twenty minutes to understand your people, your existing support and what you want to change.' },
    { t: 'A pilot', d: 'Start with one department, batch or office. See the anonymous overview before deciding anything bigger.' },
    { t: 'Roll out', d: 'An invite for everyone, a listener session on campus if you want one, and a quarterly review with us.' },
  ],
  formTitle: 'Start a conversation',
  form: {
    subject: 'YOU for our organisation',
    submit: 'Send',
    note: 'This opens an email in your mail app. Or write to us directly:',
    sent: 'Your mail app should have opened. If not, write to',
    fields: [
      { name: 'name', label: 'Your name', type: 'text', required: true },
      { name: 'role', label: 'Your role', type: 'text' },
      { name: 'org', label: 'Organisation', type: 'text', required: true },
      { name: 'kind', label: 'Type', type: 'select', options: ['University', 'College or school', 'Company', 'Other'] },
      { name: 'size', label: 'Roughly how many people', type: 'number' },
      { name: 'email', label: 'Work email', type: 'email', required: true },
      { name: 'msg', label: 'Anything we should know', type: 'textarea' },
    ],
  } as FormCopy,
};

const ur: typeof en = {
  meta: { crumb: 'یونیورسٹیاں اور کمپنیاں', title: 'طلبہ اور ملازمین کے لیے ذہنی صحت کی سپورٹ | YOU', description: 'ہر طالب علم یا ملازم کے لیے YOU مفت کریں، فی فرد ماہانہ 200 روپے سے۔ آپ کو صرف گمنام جائزہ ملتا ہے، کبھی کسی کا نام، چیٹ یا ڈائری نہیں۔' },
  eyebrow: 'یونیورسٹیوں اور کمپنیوں کے لیے',
  title: 'اپنی یونیورسٹی یا کمپنی میں ہر کسی کے لیے اسے مفت کریں۔',
  lede: 'آپ کے طلبہ یا عملے کو مکمل ⁦YOU+⁩ ملتا ہے، جس میں لامحدود سامع چیٹس، ڈوڈو اور وائس ڈائری شامل ہیں۔ ان پر کوئی خرچ نہیں آتا۔ آپ کو اپنے لوگوں کی کیفیت کی گمنام تصویر ملتی ہے۔ کسی کو کبھی پتا نہیں چلتا کہ کس نے استعمال کیا۔',
  ctaTalk: 'ہم سے بات کریں',
  price: 'فی فرد ماہانہ 200 روپے سے',
  whyTitle: 'جنہیں سب سے زیادہ ضرورت ہے، وہ کاؤنسلنگ آفس میں نہیں جائیں گے۔',
  why: [
    { t: 'وہ اندر جاتے دیکھے جانا نہیں چاہتے', d: 'کیمپس یا دفتر میں نظر میں آ جانا ہی اصل قیمت ہے۔ فون کی اسکرین ایسی نہیں۔' },
    { t: 'انہیں رات کو ضرورت ہوتی ہے', d: 'مشکل لمحے کم ہی دفتری اوقات میں آتے ہیں۔ ڈوڈو اور مدد کے نمبر رات تین بجے بھی موجود ہیں۔' },
    { t: 'وہ اپنے الفاظ میں بات کرتے ہیں', d: 'رومن اردو، اردو یا انگریزی، جیسے وہ پہلے سے اپنے دوستوں کو لکھتے ہیں۔' },
  ],
  incTitle: 'اس میں کیا شامل ہے',
  inc: [
    { t: 'ہر مدعو شخص کے لیے ⁦YOU+⁩', d: 'ہر رکن کو مکمل ایپ ملتی ہے: ترجیحی میچنگ کے ساتھ لامحدود سامع چیٹس، لامحدود ڈوڈو، وائس ڈائری، 90 دن کے جائزے، گائیڈڈ سیشنز۔' },
    { t: 'کیفیت کا گمنام جائزہ', d: 'مجموعی اعداد اور رجحانات: کتنے لوگ YOU استعمال کر رہے ہیں، سمسٹر کے دوران موڈ کیسے بدل رہے ہیں، کس قسم کی مدد سب سے زیادہ لی جاتی ہے۔' },
    { t: 'آپ کے کیمپس پر سامع پروگرام', d: 'آپ کے طلبہ کیمپس سیشن، ماہرِ نفسیات کے انٹرویو اور گروپ تربیت کے ذریعے رضاکار سامع بن سکتے ہیں۔' },
    { t: 'پہلے سے موجود حفاظت', d: 'ہر اسکرین پر "ابھی مدد لیں"، ہماری سیفٹی ٹیم تک ہنگامی رسائی، اور ایک ٹیپ پر ہیلپ لائنز۔' },
  ],
  seeTitle: 'آپ کیا دیکھیں گے، اور کیا کبھی نہیں',
  see: ['کتنے لوگ شامل ہوئے اور فعال ہیں', 'پورے گروپ میں وقت کے ساتھ موڈ کے رجحانات', 'لوگ کس قسم کی مدد سب سے زیادہ لیتے ہیں', 'صرف مجموعی اعداد، اتنے بڑے گروپس میں کہ کسی کو الگ نہ پہچانا جا سکے'],
  never: ['کسی کا نام، ہینڈل یا ای میل', 'کسی نے سامع، ڈوڈو یا کمیونٹی سے کیا کہا', 'کسی کی ڈائری یا موڈ ریکارڈ', 'آیا کسی خاص شخص نے کبھی ایپ کھولی بھی'],
  seeLabel: 'آپ دیکھیں گے',
  neverLabel: 'آپ کبھی نہیں دیکھیں گے',
  calcTitle: 'لاگت کا اندازہ لگائیں',
  calcPeople: 'افراد',
  calcMonth: 'ماہانہ',
  calcYear: 'سالانہ',
  calcDay: 'فی فرد، روزانہ',
  calcNote: 'ہر فرد کے لیے روزانہ ایک کپ چائے سے بھی کم۔ حتمی قیمت گروپ کے سائز اور معاہدے کی مدت پر منحصر ہے۔',
  stepsTitle: 'آغاز کیسے ہوتا ہے',
  steps: [
    { t: 'ایک مختصر کال', d: 'بیس منٹ، آپ کے لوگوں، موجودہ سہولیات اور آپ کیا بدلنا چاہتے ہیں، یہ سمجھنے کے لیے۔' },
    { t: 'ایک آزمائشی مرحلہ', d: 'ایک شعبے، بیچ یا دفتر سے شروع کریں۔ کوئی بڑا فیصلہ کرنے سے پہلے گمنام جائزہ دیکھیں۔' },
    { t: 'سب کے لیے', d: 'ہر کسی کے لیے دعوت، چاہیں تو کیمپس پر سامع سیشن، اور ہمارے ساتھ سہ ماہی جائزہ۔' },
  ],
  formTitle: 'بات شروع کریں',
  form: {
    subject: 'YOU for our organisation',
    submit: 'بھیجیں',
    note: 'اس سے آپ کی میل ایپ میں ای میل کھلے گی۔ یا ہمیں براہِ راست لکھیں:',
    sent: 'آپ کی میل ایپ کھل جانی چاہیے تھی۔ اگر نہیں، تو لکھیں',
    fields: [
      { name: 'name', label: 'آپ کا نام', type: 'text', required: true },
      { name: 'role', label: 'آپ کا عہدہ', type: 'text' },
      { name: 'org', label: 'ادارہ', type: 'text', required: true },
      { name: 'kind', label: 'قسم', type: 'select', options: ['یونیورسٹی', 'کالج یا اسکول', 'کمپنی', 'دیگر'] },
      { name: 'size', label: 'تقریباً کتنے افراد', type: 'number' },
      { name: 'email', label: 'دفتری ای میل', type: 'email', required: true },
      { name: 'msg', label: 'کوئی اور بات جو ہمیں معلوم ہونی چاہیے', type: 'textarea' },
    ],
  },
};

@Component({
  selector: 'you-orgs',
  imports: [RevealDirective, ContactFormComponent],
  template: `
    @let c = t();
    <section class="page-hero">
      <div class="wrap">
        <p class="eyebrow">{{ c.eyebrow }}</p>
        <h1 class="h1" rv>{{ c.title }}</h1>
        <p class="lede" rv>{{ c.lede }}</p>
        <div class="row" rv><a class="btn" href="#talk">{{ c.ctaTalk }}</a><span class="chip"><span class="dot"></span>{{ c.price }}</span></div>
      </div>
    </section>

    <section class="section on-surface">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.whyTitle }}</h2></div>
        <div class="cols-3">
          @for (w of c.why; track w.t; let i = $index) {
            <div class="why" rv><span class="num k">{{ (i + 1).toString().padStart(2, '0') }}</span><h3 class="h3">{{ w.t }}</h3><p class="body">{{ w.d }}</p></div>
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <h2 class="h2 sticky" rv>{{ c.incTitle }}</h2>
        <ul class="ruled">
          @for (x of c.inc; track x.t) { <li rv><h3 class="h3">{{ x.t }}</h3><p class="lede">{{ x.d }}</p></li> }
        </ul>
      </div>
    </section>

    <section class="section on-paper">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.seeTitle }}</h2></div>
        <div class="cols-2">
          <div class="card tile" rv><p class="eyebrow no-rule walnut">{{ c.seeLabel }}</p><ul class="check">@for (x of c.see; track x) { <li>{{ x }}</li> }</ul></div>
          <div class="panel-booth tile" rv><p class="eyebrow no-rule">{{ c.neverLabel }}</p><ul class="check no">@for (x of c.never; track x) { <li>{{ x }}</li> }</ul></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap split calc">
        <div class="stack">
          <h2 class="h2" rv>{{ c.calcTitle }}</h2>
          <p class="body" rv>{{ c.calcNote }}</p>
        </div>
        <div class="card calc-card" rv>
          <label class="eyebrow no-rule" for="ppl">{{ c.calcPeople }}</label>
          <p class="calc-out ltr">{{ fmt(people()) }}</p>
          <input id="ppl" class="range" type="range" min="0" max="100" step="1" [value]="slider()" (input)="slide($event)" [style.--p]="slider() + '%'" [attr.aria-valuetext]="fmt(people())">
          <div class="scale latin"><span>50</span><span>20,000</span></div>
          <div class="rows">
            <div class="calc-row"><span>{{ c.calcMonth }}</span><b class="ltr">PKR {{ fmt(month()) }}</b></div>
            <div class="calc-row"><span>{{ c.calcYear }}</span><b class="ltr">PKR {{ fmt(month() * 12) }}</b></div>
            <div class="calc-row"><span>{{ c.calcDay }}</span><b class="ltr">PKR {{ perDay }}</b></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section on-surface">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.stepsTitle }}</h2></div>
        <ol class="cols-3 steps">
          @for (s of c.steps; track s.t; let i = $index) {
            <li rv><span class="num k">{{ i + 1 }}</span><h3 class="h3">{{ s.t }}</h3><p class="body">{{ s.d }}</p></li>
          }
        </ol>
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
    .row { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
    .why, .steps li { display: grid; gap: 12px; align-content: start; padding-top: 22px; border-top: 1px solid var(--line-2); }
    .steps { list-style: none; }
    .k { font-size: 1.8rem; line-height: 1; color: var(--walnut-text); }
    .ruled .lede { font-size: 1.08rem; }
    .calc-card { padding: clamp(24px, 3.4vw, 40px); display: grid; gap: 8px; }
    .scale { display: flex; justify-content: space-between; font-size: .78rem; color: var(--ink-3); }
    [dir=rtl] .scale { flex-direction: row-reverse; }
    .rows { margin-top: 12px; border-top: 1px solid var(--line); }
  `],
})
export class OrgsPage {
  to = PARTNERSHIPS_EMAIL;
  lang = inject(LangService);
  t = pageContent({ en, ur }, '/organisations');

  slider = signal(45);
  people = computed(() => {
    const raw = 50 * Math.pow(400, this.slider() / 100);
    const step = raw < 500 ? 10 : raw < 5000 ? 50 : 500;
    return Math.round(raw / step) * step;
  });
  month = computed(() => this.people() * PRICE);
  perDay = (PRICE / 30).toFixed(1);

  slide(e: Event) { this.slider.set(+(e.target as HTMLInputElement).value); }
  fmt(n: number) { return n.toLocaleString('en-PK'); }
}
