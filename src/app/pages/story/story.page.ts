import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';
import { RevealDirective } from '../../core/reveal.directive';

const en = {
  meta: { crumb: 'Our story', title: 'Why We Built YOU: Anonymous Support for Pakistan', description: 'Why YOU exists: in Pakistan the hardest part of asking for help is being seen. So we built help that doesn’t need you to be.' },
  eyebrow: 'Our story',
  title: 'We built YOU for the message people type, and then delete.',
  lede: 'The one that starts “I don’t know who to tell…” and never gets sent, because the only people to send it to would recognise you.',
  chapters: [
    {
      n: '01', h: 'Three words',
      p: [
        'In Pakistan, the hardest part of asking for help is usually being seen, more than the fee or the distance. If you walk into a clinic, call a helpline or tell a parent, someone knows. And three words, log kya kahenge, stop people long before money does.',
        'Meanwhile, the people carrying the most already spend their nights on their phones: students before boards, graduates without jobs, daughters facing a rishta they didn’t choose. They text, they don’t call.',
      ],
    },
    {
      n: '02', h: 'So we started with privacy, not features',
      p: [
        'Before deciding what YOU would do, we decided what it would never ask for: your real name, your face, or your voice, unless you choose to record it for yourself. You talk under a handle, by text, from the phone already in your pocket.',
        'Then we built the doors: a volunteer listener for when you need a person, Dodo for 3 am, circles of people who understand, a private journal and a mood check-in that notices patterns you can’t.',
      ],
    },
    {
      n: '03', h: 'Peer support, not therapy',
      p: [
        'YOU sits before the clinic, not instead of it. Most heavy feelings don’t need a diagnosis. They need to be heard early, before they get worse. For anything serious, YOU points people to professionals and helplines rather than trying to handle it alone.',
        'That line is held everywhere: our listeners are never called counsellors, Dodo never diagnoses, and the help numbers are one tap away on every screen.',
      ],
    },
    {
      n: '04', h: 'Built in Lahore',
      p: [
        'YOU was designed and built in Lahore by founder Noman Ahmad. That includes the app, the safety tools behind it and the panel our team uses to respond when someone is at risk. It is self-funded and early, and we’d rather say so than pretend otherwise.',
      ],
    },
  ],
  mission: 'Make it easier to say “I’m not okay” in Pakistan, and make sure someone is listening when you do.',
  timelineTitle: 'Where we are',
  timeline: [
    { when: '2025-26', t: 'Built from scratch', d: 'App, backend, safety and moderation tools, and an admin panel with a live escalation feed.' },
    { when: '2026', t: 'Live on Google Play', d: 'Dodo, communities, journal, mood and calm tools, in English and Urdu.' },
    { when: 'December 2026', t: 'Version 1.2', d: 'A calmer design, linked listener accounts, stronger privacy and an easier way to become a listener.' },
    { when: 'Next', t: 'Our first trained listener cohort', d: 'In training now. A small, supervised group, watched closely before we widen. Then campuses.', open: true },
  ],
  teamTitle: 'Who’s building YOU',
  teamIntro: 'Right now YOU is one founder in Lahore, and our first volunteer listeners are in training. More people will appear here as they join.',
  team: [
    {
      name: 'Noman Ahmad', role: 'Founder', photo: 'assets/noman_480.webp',
      bio: 'Designed and built YOU end to end: the app, the safety tools and the panel we use when someone is at risk. Before YOU, he spent more than three years as a full-stack developer.',
      links: [
        { label: 'Portfolio', href: 'https://nomanahmadcodes.web.app/' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/noman-ahmad-827a64195/' },
      ],
    },
  ],
  neverTitle: 'What we will never do',
  never: [
    'Show your real name to anyone you talk to.',
    'Put crisis help behind a payment, a limit or a menu.',
    'Sell your data, or show you ads.',
    'Call a volunteer a counsellor, a therapist or a doctor.',
    'Tell an organisation which of its people used YOU.',
  ],
  next: { t: 'Be part of the next chapter', listen: 'Become a listener', orgs: 'Bring YOU to your campus', fund: 'Fund access' },
};

const ur: typeof en = {
  meta: { crumb: 'ہماری کہانی', title: 'ہماری کہانی: ہم نے YOU کیوں بنائی', description: 'YOU کیوں بنی: پاکستان میں مدد مانگنے کا سب سے مشکل حصہ پہچانا جانا ہے۔ اس لیے ہم نے ایسی مدد بنائی جس کے لیے پہچان ضروری نہیں۔' },
  eyebrow: 'ہماری کہانی',
  title: 'ہم نے YOU اس پیغام کے لیے بنائی جو لوگ لکھتے ہیں، اور پھر مٹا دیتے ہیں۔',
  lede: 'وہ پیغام جو "سمجھ نہیں آتا کس کو بتاؤں…" سے شروع ہوتا ہے اور کبھی بھیجا نہیں جاتا، کیونکہ جنہیں بھیجا جا سکتا ہے، وہ سب آپ کو پہچانتے ہیں۔',
  chapters: [
    {
      n: '01', h: 'چار لفظ',
      p: [
        'پاکستان میں مدد مانگنے کا سب سے مشکل حصہ عموماً فیس یا فاصلے سے زیادہ پہچانا جانا ہوتا ہے۔ کلینک جائیں، ہیلپ لائن پر فون کریں یا والدین کو بتائیں، کسی نہ کسی کو پتا چل جاتا ہے۔ اور چار لفظ، لوگ کیا کہیں گے، پیسوں سے بہت پہلے لوگوں کو روک دیتے ہیں۔',
        'دوسری طرف، جو سب سے زیادہ بوجھ اٹھائے ہوئے ہیں، وہ اپنی راتیں پہلے ہی فون پر گزارتے ہیں: بورڈز سے پہلے طلبہ، نوکری کے بغیر گریجویٹ، ایسے رشتے کا سامنا کرتی بیٹیاں جو انہوں نے نہیں چنا۔ وہ لکھتے ہیں، فون نہیں کرتے۔',
      ],
    },
    {
      n: '02', h: 'اس لیے ہم نے فیچرز سے نہیں، پرائیویسی سے شروعات کی',
      p: [
        'یہ طے کرنے سے پہلے کہ YOU کیا کرے گی، ہم نے طے کیا کہ وہ کبھی کیا نہیں مانگے گی۔ نہ آپ کا اصل نام، نہ آپ کا چہرہ، نہ آپ کی آواز، جب تک آپ خود اپنے لیے ریکارڈ نہ کرنا چاہیں۔ آپ ایک ہینڈل سے، لکھ کر، اسی فون سے بات کرتے ہیں جو پہلے سے آپ کی جیب میں ہے۔',
        'پھر ہم نے دروازے بنائے: جب کسی انسان کی ضرورت ہو تو رضاکار سامع، رات تین بجے کے لیے ڈوڈو، سمجھنے والے لوگوں کے حلقے، ایک نجی ڈائری اور موڈ چیک اِن جو وہ پیٹرن دیکھ لیتا ہے جو آپ نہیں دیکھ پاتے۔',
      ],
    },
    {
      n: '03', h: 'ساتھیوں کا سہارا، تھراپی نہیں',
      p: [
        'YOU کلینک سے پہلے آتی ہے، اس کی جگہ نہیں لیتی۔ زیادہ تر بوجھ کو تشخیص کی ضرورت نہیں ہوتی۔ ضرورت یہ ہوتی ہے کہ اسے جلد سنا جائے، اس سے پہلے کہ وہ اور بڑھ جائے۔ کسی بھی سنجیدہ بات کے لیے YOU لوگوں کو ماہرین اور ہیلپ لائنز کی طرف بھیجتی ہے، خود سنبھالنے کی کوشش نہیں کرتی۔',
        'یہ حد ہر جگہ قائم ہے: ہمارے سامعین کو کبھی کاؤنسلر نہیں کہا جاتا، ڈوڈو کبھی تشخیص نہیں کرتا، اور مدد کے نمبر ہر اسکرین پر ایک ٹیپ کے فاصلے پر ہیں۔',
      ],
    },
    {
      n: '04', h: 'لاہور میں بنی',
      p: [
        'YOU کو لاہور میں بانی نعمان احمد نے ڈیزائن اور تیار کیا۔ اس میں ایپ، اس کے پیچھے حفاظتی نظام اور وہ پینل شامل ہے جس سے ہماری ٹیم خطرے میں موجود کسی شخص کی مدد کو پہنچتی ہے۔ یہ اپنے وسائل سے بنی ہے اور ابھی ابتدائی مرحلے میں ہے، اور ہم یہ صاف بتانا بہتر سمجھتے ہیں۔',
      ],
    },
  ],
  mission: 'پاکستان میں یہ کہنا آسان بنانا کہ "میں ٹھیک نہیں ہوں"، اور یہ یقینی بنانا کہ جب آپ کہیں تو کوئی سن رہا ہو۔',
  timelineTitle: 'ہم کہاں ہیں',
  timeline: [
    { when: '2025-26', t: 'شروع سے تیار کی گئی', d: 'ایپ، بیک اینڈ، حفاظتی اور ماڈریشن ٹولز، اور فوری ہنگامی اطلاعات والا ایڈمن پینل۔' },
    { when: '2026', t: 'Google Play پر دستیاب', d: 'ڈوڈو، کمیونٹیز، ڈائری، موڈ اور سکون کے ٹولز، انگریزی اور اردو میں۔' },
    { when: 'دسمبر 2026', t: 'ورژن 1.2', d: 'زیادہ پُرسکون ڈیزائن، جُڑے ہوئے سامع اکاؤنٹس، بہتر پرائیویسی اور سامع بننے کا آسان طریقہ۔' },
    { when: 'آگے', t: 'تربیت یافتہ سامعین کا پہلا گروپ', d: 'تربیت جاری ہے۔ ایک چھوٹا، نگرانی میں کام کرنے والا گروپ، جسے وسعت دینے سے پہلے قریب سے دیکھا جائے گا۔ پھر کیمپس۔', open: true },
  ],
  teamTitle: 'YOU کون بنا رہا ہے',
  teamIntro: 'ابھی YOU کے پیچھے لاہور میں ایک بانی ہے، اور ہمارے پہلے رضاکار سامعین کی تربیت جاری ہے۔ جو بھی ساتھ جڑے گا، اس کا نام یہاں آئے گا۔',
  team: [
    {
      name: 'نعمان احمد', role: 'بانی', photo: 'assets/noman_480.webp',
      bio: 'YOU کو شروع سے آخر تک خود ڈیزائن اور تیار کیا: ایپ، حفاظتی نظام اور وہ پینل جس سے ہم خطرے میں موجود کسی شخص کی مدد کو پہنچتے ہیں۔ YOU سے پہلے تین سال سے زیادہ فل اسٹیک ڈیولپر کے طور پر کام کیا۔',
      links: [
        { label: 'پورٹ فولیو', href: 'https://nomanahmadcodes.web.app/' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/noman-ahmad-827a64195/' },
      ],
    },
  ],
  neverTitle: 'ہم کبھی یہ نہیں کریں گے',
  never: [
    'آپ کا اصل نام کسی کو دکھانا جس سے آپ بات کریں۔',
    'ہنگامی مدد کو ادائیگی، حد یا مینو کے پیچھے رکھنا۔',
    'آپ کا ڈیٹا بیچنا، یا آپ کو اشتہار دکھانا۔',
    'کسی رضاکار کو کاؤنسلر، تھراپسٹ یا ڈاکٹر کہنا۔',
    'کسی ادارے کو بتانا کہ اس کے کن لوگوں نے YOU استعمال کی۔',
  ],
  next: { t: 'اگلے باب کا حصہ بنیں', listen: 'سامع بنیں', orgs: 'اپنے کیمپس میں YOU لائیں', fund: 'رسائی کے لیے تعاون کریں' },
};

@Component({
  selector: 'you-story',
  imports: [RouterLink, RevealDirective],
  template: `
    @let c = t();
    <section class="page-hero">
      <div class="wrap">
        <p class="eyebrow">{{ c.eyebrow }}</p>
        <h1 class="h1" rv>{{ c.title }}</h1>
        <p class="lede" rv>{{ c.lede }}</p>
      </div>
    </section>

    <section class="section on-surface">
      <div class="wrap chapters">
        @for (ch of c.chapters; track ch.n) {
          <article class="split ch" rv>
            <header class="sticky"><span class="num chn">{{ ch.n }}</span><h2 class="h3">{{ ch.h }}</h2></header>
            <div class="stack lg">@for (p of ch.p; track $index) { <p class="lede">{{ p }}</p> }</div>
          </article>
        }
      </div>
    </section>

    <section class="section tight on-booth mission">
      <div class="jali-band"></div>
      <div class="wrap"><p class="quote-big" rv>{{ c.mission }}</p></div>
    </section>

    <section class="section">
      <div class="wrap split">
        <div class="stack">
          <h2 class="h2" rv>{{ c.timelineTitle }}</h2>
        </div>
        <ol class="timeline" rv>
          @for (s of c.timeline; track s.t) {
            <li><span class="dot" [class.open]="s.open"></span><span class="when">{{ s.when }}</span><h3 class="h3">{{ s.t }}</h3><p class="body">{{ s.d }}</p></li>
          }
        </ol>
      </div>
    </section>

    <section class="section on-surface">
      <div class="wrap split">
        <div class="stack">
          <h2 class="h2" rv>{{ c.teamTitle }}</h2>
          <p class="body" rv>{{ c.teamIntro }}</p>
        </div>
        <ul class="team" rv>
          @for (m of c.team; track m.name) {
            <li class="member">
              <img [src]="m.photo" [alt]="m.name" width="240" height="240" loading="lazy" decoding="async">
              <div class="who">
                <h3 class="h3">{{ m.name }}</h3>
                <p class="role">{{ m.role }}</p>
                <p class="body">{{ m.bio }}</p>
                <p class="mlinks">
                  @for (l of m.links; track l.href) { <a class="link" [href]="l.href" target="_blank" rel="noopener">{{ l.label }}</a> }
                </p>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section on-paper">
      <div class="wrap split">
        <h2 class="h2" rv>{{ c.neverTitle }}</h2>
        <ul class="ruled never" rv>
          @for (n of c.never; track n) { <li><p class="h3">{{ n }}</p></li> }
        </ul>
      </div>
    </section>

    <section class="section tight">
      <div class="wrap nx" rv>
        <h2 class="h2">{{ c.next.t }}</h2>
        <div class="nx-links">
          <a class="btn" [routerLink]="lang.link('/listeners')">{{ c.next.listen }}</a>
          <a class="btn ghost" [routerLink]="lang.link('/organisations')">{{ c.next.orgs }}</a>
          <a class="btn ghost" [routerLink]="lang.link('/fund')">{{ c.next.fund }}</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .chapters { display: grid; gap: clamp(56px, 8vw, 120px); }
    .ch header { display: grid; gap: 10px; align-content: start; }
    .chn { font-size: .9rem; color: var(--walnut-text); }
    .ch .lede { color: var(--ink-2); }
    .mission { padding-top: 0; }
    .mission .wrap { padding-top: clamp(56px, 7vw, 96px); max-width: 1000px; }
    .never li p { color: var(--ink); position: relative; padding-inline-start: 36px; }
    .never li p::before { content: ""; position: absolute; inset-inline-start: 0; top: .6em; width: 18px; height: 1.5px; background: var(--mauve-text); }
    .team { list-style: none; margin: 0; padding: 0; display: grid; gap: 20px; }
    .member { display: grid; grid-template-columns: 132px 1fr; gap: 24px; align-items: start; padding: 24px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--paper); }
    .member img { width: 132px; height: 132px; border-radius: 50%; object-fit: cover; display: block; }
    .who { display: grid; gap: 6px; }
    .role { color: var(--mauve-text); font-weight: 600; font-size: .95rem; margin-bottom: 6px; }
    .mlinks { display: flex; flex-wrap: wrap; gap: 18px; margin-top: 8px; }
    @media (max-width: 560px) { .member { grid-template-columns: 1fr; } .member img { width: 104px; height: 104px; } }
    .nx { display: grid; gap: 28px; }
    .nx-links { display: flex; gap: 12px; flex-wrap: wrap; }
  `],
})
export class StoryPage {
  lang = inject(LangService);
  t = pageContent({ en, ur }, '/story');
}
