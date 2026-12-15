import { INVESTORS_EMAIL } from '../../core/links';
import { Component, inject } from '@angular/core';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { RevealDirective } from '../../core/reveal.directive';
import { ContactFormComponent, FormCopy } from '../../shared/contact-form.component';

const en = {
  meta: { crumb: 'Investors', title: 'Invest in YOU | Pakistan Mental Health Startup', description: 'YOU is building the front door to mental health care in Pakistan: anonymous, text-first support for a country with a median age of 20.6. Raising pre-seed.' },
  eyebrow: 'For investors',
  title: 'The front door to mental health care in Pakistan.',
  lede: 'Pakistan’s treatment gap isn’t only a shortage of professionals. The help that exists comes in a form young people won’t use. YOU is anonymous, text-first support that catches everyday need early and sends serious cases to clinical professionals.',
  cta: 'Request the deck',
  thesisTitle: 'The thesis',
  thesis: [
    { h: 'The problem', p: 'A country of 260 million with roughly 0.19 psychiatrists per 100,000 people. More than 90% of people with common mental health problems never get treatment.' },
    { h: 'The insight', p: 'Cost and distance matter, but stigma stops people first: log kya kahenge. A generation that texts rather than calls will use help that doesn’t require being seen.' },
    { h: 'The product', p: 'Vetted volunteer listeners, an AI companion with a crisis protocol, moderated communities, a private journal and mood insights. It’s anonymous by default, in Urdu and English.' },
    { h: 'The boundary', p: 'Peer support, not therapy. That keeps the model scalable and keeps us on the right side of Pakistan’s allied health regulation, while referring onward when it matters.' },
  ],
  marketTitle: 'Why now',
  market: [
    { n: '149M', l: 'internet users in Pakistan at the end of 2026, 57% of the population.', src: 'DataReportal, Digital 2027', url: 'https://datareportal.com/reports/digital-2027-pakistan' },
    { n: '20.6', l: 'median age. Half the country is younger.', src: 'DataReportal, Digital 2026', url: 'https://datareportal.com/reports/digital-2026-pakistan' },
    { n: '0.19', l: 'psychiatrists per 100,000 people.', src: 'Frontiers in Health Services, 2025', url: 'https://doi.org/10.3389/frhs.2024.1471528' },
  ],
  modelTitle: 'How it makes money',
  model: [
    { k: 'Free core', d: 'Mood, journal, communities, a daily allowance of Dodo and three listener chats. Crisis help is never paywalled. This is how we build trust and reach.' },
    { k: 'YOU+', d: 'A consumer subscription through Google Play, priced for Pakistan, with a free first week: unlimited listeners and Dodo, voice journaling, longer insights.' },
    { k: 'Institutions', d: 'Universities and employers make YOU+ free for their people, from PKR 200 a person a month, with an aggregate-only wellbeing overview.' },
    { k: 'Funded access', d: 'NGOs and donors sponsor access for communities outside the cities, and fund listener training.' },
  ],
  builtTitle: 'What’s already built',
  built: [
    'Android app live on Google Play, version 1.2, in English and Urdu',
    'Listener matching, linked user and listener accounts, and a full volunteer onboarding pipeline',
    'End-to-end encryption for listener chats and journals, with deliberate escalation to a safety team',
    'Dodo, an AI companion with a crisis protocol that is never rate-limited in a crisis',
    'Admin panel with a live escalation feed, moderation and broadcast tools',
    'Subscriptions with server-side entitlement',
  ],
  whereTitle: 'Where we are now',
  where: 'Early. A solo founder in Lahore, pre-revenue, with a small group of early users. The company is being registered. Next: a clinical lead, the first supervised cohort of trained listeners, and campus pilots.',
  roundTitle: 'The round',
  round: 'We’re raising a pre-seed round to:',
  uses: ['Bring on a clinical lead and train and supervise the first listener cohorts', 'Run campus and community pilots, and grow reach among young people', 'Strengthen safety, privacy and the product'],
  formTitle: 'Request the deck',
  form: {
    subject: 'YOU: pre-seed deck request',
    submit: 'Request the deck',
    note: 'This opens an email in your mail app. Or write to us directly:',
    sent: 'Your mail app should have opened. If not, write to',
    fields: [
      { name: 'name', label: 'Your name', type: 'text', required: true },
      { name: 'firm', label: 'Fund or firm', type: 'text' },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'link', label: 'LinkedIn or website', type: 'text' },
      { name: 'msg', label: 'What would you like to know?', type: 'textarea' },
    ],
  } as FormCopy,
};

const ur: typeof en = {
  meta: { crumb: 'سرمایہ کار', title: 'YOU میں سرمایہ کاری | پاکستان کا ذہنی صحت اسٹارٹ اپ', description: 'YOU پاکستان میں ذہنی صحت کی دیکھ بھال کا پہلا دروازہ بنا رہی ہے: گمنام، تحریری سہارا ایسے ملک کے لیے جس کی اوسط عمر 20.6 سال ہے۔ پری سیڈ راؤنڈ جاری۔' },
  eyebrow: 'سرمایہ کاروں کے لیے',
  title: 'پاکستان میں ذہنی صحت کی دیکھ بھال کا پہلا دروازہ۔',
  lede: 'پاکستان میں علاج کا خلا صرف ماہرین کی کمی نہیں۔ جو مدد موجود ہے وہ ایسی شکل میں ہے جو نوجوان استعمال نہیں کرتے۔ YOU گمنام، تحریری سہارا ہے جو روزمرہ کی ضرورت کو جلد پکڑتی ہے اور سنجیدہ معاملات کو خود سنبھالنے کے بجائے طبی ماہرین تک پہنچاتی ہے۔',
  cta: 'ڈیک منگوائیں',
  thesisTitle: 'بنیادی خیال',
  thesis: [
    { h: 'مسئلہ', p: '26 کروڑ کا ملک جہاں ہر ایک لاکھ افراد کے لیے تقریباً 0.19 سائیکاٹرسٹ ہیں۔ عام ذہنی مسائل والے 90٪ سے زیادہ لوگوں کو کبھی علاج نہیں ملتا۔' },
    { h: 'سمجھ', p: 'خرچ اور فاصلہ اہم ہیں، مگر سب سے پہلے بدنامی کا ڈر روکتا ہے: لوگ کیا کہیں گے۔ جو نسل فون کرنے کے بجائے لکھتی ہے، وہ ایسی مدد استعمال کرے گی جس میں پہچانے جانے کی ضرورت نہ ہو۔' },
    { h: 'پروڈکٹ', p: 'جانچے پرکھے رضاکار سامع، ہنگامی پروٹوکول والا AI ساتھی، نگرانی میں چلنے والی کمیونٹیز، نجی ڈائری اور موڈ کے جائزے۔ سب کچھ پہلے سے گمنام، اردو اور انگریزی میں۔' },
    { h: 'حد', p: 'ساتھیوں کا سہارا، تھراپی نہیں۔ اس سے ماڈل بڑے پیمانے پر چل سکتا ہے اور پاکستان کے الائیڈ ہیلتھ قوانین کے دائرے میں رہتا ہے، جبکہ ضرورت پڑنے پر آگے بھیجا جاتا ہے۔' },
  ],
  marketTitle: 'ابھی کیوں',
  market: [
    { n: '149M', l: '2026 کے آخر تک پاکستان میں انٹرنیٹ صارفین، آبادی کا 57٪۔', src: 'DataReportal, Digital 2027', url: 'https://datareportal.com/reports/digital-2027-pakistan' },
    { n: '20.6', l: 'سال اوسط عمر۔ آدھا ملک اس سے کم عمر ہے۔', src: 'DataReportal, Digital 2026', url: 'https://datareportal.com/reports/digital-2026-pakistan' },
    { n: '0.19', l: 'سائیکاٹرسٹ فی ایک لاکھ افراد۔', src: 'Frontiers in Health Services, 2025', url: 'https://doi.org/10.3389/frhs.2024.1471528' },
  ],
  modelTitle: 'آمدنی کیسے ہوتی ہے',
  model: [
    { k: 'مفت بنیادی سہولیات', d: 'موڈ، ڈائری، کمیونٹیز، روزانہ ڈوڈو کی کچھ حد اور تین سامع چیٹس۔ ہنگامی مدد کبھی پیسوں کے پیچھے نہیں۔ یہیں سے اعتماد اور رسائی بنتی ہے۔' },
    { k: 'YOU+', d: 'Google Play کے ذریعے صارف سبسکرپشن، پاکستان کے حساب سے قیمت، پہلا ہفتہ مفت: لامحدود سامع اور ڈوڈو، وائس ڈائری، طویل جائزے۔' },
    { k: 'ادارے', d: 'یونیورسٹیاں اور آجر اپنے لوگوں کے لیے ⁦YOU+⁩ مفت کرتے ہیں، فی فرد ماہانہ 200 روپے سے، صرف مجموعی جائزے کے ساتھ۔' },
    { k: 'اسپانسر شدہ رسائی', d: 'این جی اوز اور عطیہ دہندگان شہروں سے باہر کی کمیونٹیز کے لیے رسائی اور سامعین کی تربیت کا خرچ اٹھاتے ہیں۔' },
  ],
  builtTitle: 'جو پہلے سے تیار ہے',
  built: [
    'Google Play پر اینڈرائیڈ ایپ، ورژن 1.2، انگریزی اور اردو میں',
    'سامع میچنگ، جُڑے ہوئے صارف اور سامع اکاؤنٹس، اور رضاکاروں کی شمولیت کا مکمل نظام',
    'سامع چیٹس اور ڈائری کے لیے اینڈ ٹو اینڈ انکرپشن، اور ضرورت پر سیفٹی ٹیم تک دانستہ رسائی',
    'ڈوڈو، ہنگامی پروٹوکول والا AI ساتھی جس پر مشکل وقت میں کوئی حد نہیں',
    'فوری ہنگامی اطلاعات، ماڈریشن اور براڈکاسٹ ٹولز والا ایڈمن پینل',
    'سرور پر تصدیق شدہ سبسکرپشنز',
  ],
  whereTitle: 'ہم اس وقت کہاں ہیں',
  where: 'ابتدائی مرحلہ۔ لاہور میں ایک بانی، ابھی آمدنی نہیں، ابتدائی صارفین کا ایک چھوٹا گروپ۔ کمپنی رجسٹر ہو رہی ہے۔ اگلا قدم: ایک کلینیکل لیڈ، تربیت یافتہ سامعین کا پہلا نگرانی شدہ گروپ، اور کیمپس پر آزمائشی منصوبے۔',
  roundTitle: 'راؤنڈ',
  round: 'ہم پری سیڈ راؤنڈ اکٹھا کر رہے ہیں تاکہ:',
  uses: ['ایک کلینیکل لیڈ شامل کریں اور سامعین کے پہلے گروپس کی تربیت اور نگرانی کریں', 'کیمپس اور کمیونٹی میں آزمائشی منصوبے چلائیں اور نوجوانوں تک رسائی بڑھائیں', 'حفاظت، پرائیویسی اور پروڈکٹ کو مزید مضبوط کریں'],
  formTitle: 'ڈیک منگوائیں',
  form: {
    subject: 'YOU: pre-seed deck request',
    submit: 'ڈیک منگوائیں',
    note: 'اس سے آپ کی میل ایپ میں ای میل کھلے گی۔ یا ہمیں براہِ راست لکھیں:',
    sent: 'آپ کی میل ایپ کھل جانی چاہیے تھی۔ اگر نہیں، تو لکھیں',
    fields: [
      { name: 'name', label: 'آپ کا نام', type: 'text', required: true },
      { name: 'firm', label: 'فنڈ یا ادارہ', type: 'text' },
      { name: 'email', label: 'ای میل', type: 'email', required: true },
      { name: 'link', label: 'LinkedIn یا ویب سائٹ', type: 'text' },
      { name: 'msg', label: 'آپ کیا جاننا چاہیں گے؟', type: 'textarea' },
    ],
  },
};

@Component({
  selector: 'you-investors',
  imports: [RevealDirective, ContactFormComponent],
  template: `
    @let c = t();
    <section class="page-hero">
      <div class="wrap">
        <p class="eyebrow">{{ c.eyebrow }}</p>
        <h1 class="h1" rv>{{ c.title }}</h1>
        <p class="lede" rv>{{ c.lede }}</p>
        <a class="btn" href="#deck" rv>{{ c.cta }}</a>
      </div>
    </section>

    <section class="section on-surface">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.thesisTitle }}</h2></div>
        <div class="cols-2 thesis">
          @for (x of c.thesis; track x.h; let i = $index) {
            <div class="th" rv><span class="num n">{{ (i + 1).toString().padStart(2, '0') }}</span><h3 class="h3">{{ x.h }}</h3><p class="body">{{ x.p }}</p></div>
          }
        </div>
      </div>
    </section>

    <section class="section on-booth">
      <div class="wrap">
        <div class="sec-head"><h2 class="h2" rv>{{ c.marketTitle }}</h2></div>
        <div class="cols-3">
          @for (m of c.market; track m.n) {
            <figure class="mk" rv><p class="big num ltr">{{ m.n }}</p><figcaption>{{ m.l }}</figcaption><a class="src latin" [href]="m.url" target="_blank" rel="noopener">{{ m.src }} ↗</a></figure>
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <h2 class="h2 sticky" rv>{{ c.modelTitle }}</h2>
        <ul class="ruled">
          @for (m of c.model; track m.k) { <li rv><h3 class="h3">{{ m.k }}</h3><p class="body">{{ m.d }}</p></li> }
        </ul>
      </div>
    </section>

    <section class="section on-paper">
      <div class="wrap cols-2">
        <div class="card tile" rv>
          <h2 class="h3">{{ c.builtTitle }}</h2>
          <ul class="check">@for (b of c.built; track b) { <li>{{ b }}</li> }</ul>
        </div>
        <div class="stack lg">
          <div class="card tile" rv><h2 class="h3">{{ c.whereTitle }}</h2><p class="body">{{ c.where }}</p></div>
          <div class="panel-booth tile" rv>
            <h2 class="h3">{{ c.roundTitle }}</h2>
            <p>{{ c.round }}</p>
            <ul class="check">@for (u of c.uses; track u) { <li>{{ u }}</li> }</ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="deck">
      <div class="wrap split">
        <h2 class="h2" rv>{{ c.formTitle }}</h2>
        <div rv><you-contact-form [copy]="c.form" [to]="to" /></div>
      </div>
    </section>
  `,
  styles: [`
    .thesis { gap: 0 clamp(24px, 4vw, 64px); }
    .th { display: grid; gap: 10px; padding: 28px 0; border-top: 1px solid var(--line-2); align-content: start; }
    .n { color: var(--walnut-text); }
    .mk { margin: 0; display: grid; gap: 12px; padding-top: 22px; border-top: 1px solid var(--line-2); align-content: start; }
    .big { font-size: clamp(2.8rem, 5vw, 4.4rem); line-height: .95; letter-spacing: -.045em; }
    .mk figcaption { color: var(--ink-2); }
    .src { font-size: .78rem; color: var(--ink-3); text-decoration: none; border-bottom: 1px solid var(--line-2); width: fit-content; }
    .panel-booth p { color: var(--ink-2); }
  `],
})
export class InvestorsPage {
  to = INVESTORS_EMAIL;
  lang = inject(LangService);
  t = pageContent({ en, ur }, '/investors');
}
