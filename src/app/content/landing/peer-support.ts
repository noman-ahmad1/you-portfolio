/**
 * Strategy landing page "What is peer support", the product pillar: every article's
 * "How YOU can help" links here. Live 12 Dec 2026. English text reviewed by Iffa Bint Imran;
 * the Urdu is a draft under native-speaker review, not yet clinically reviewed (so no byline in Urdu).
 * Linked from: /how-it-works ("Is this therapy?") and /guides/feeling-lonely.
 * On 21 Dec, when /talk-to-someone exists, link it from "How peer support works on YOU".
 * Every fact about how YOU works is taken from text already on the site
 * (features.ts, /listeners, privacy summary). No outside statistics, so no sources needed.
 */
import { Bi } from '../../core/lang.service';
import { Landing } from './landing';

const en: Landing = {
  slug: 'peer-support',
  metaTitle: 'What Is Peer Support in Mental Health? | YOU',
  description: 'Peer support means being heard by a trained, caring person rather than diagnosed. How it differs from therapy, and how to get it free in Pakistan.',
  crumb: 'Peer support',
  eyebrow: 'Peer support',
  title: 'What is peer support in mental health?',
  intro: 'Peer support means being listened to by a trained, caring person who isn’t there to diagnose or treat you, only to hear you out. It isn’t therapy, it’s often free, and for many people it’s the easiest first step when something feels too heavy to carry alone.',
  topNote: 'Peer support is not an emergency service. If you’re not safe right now, see [free mental health helplines in Pakistan](/guides/mental-health-helplines-pakistan).',
  sections: [
    {
      h: 'Peer support meaning, in plain words',
      p: [
        '“Peer” means someone on the same level as you, not an expert above you. A peer supporter listens without judging, helps you put things into words, and helps you think about what you’d like to do next.',
        'They don’t give a diagnosis, prescribe medicine or tell you what to do. Sometimes they have been through something similar themselves. They are always there to listen.',
      ],
    },
    {
      h: 'Peer support meaning in Urdu',
      p: ['In Urdu, peer support is often called saathiyon ka sahara (ساتھیوں کا سہارا): the support of people on your side. It is less about advice and more about being heard, or as many people put it, “koi sunne wala ho”.'],
    },
    {
      h: 'Peer support vs therapy',
      p: ['The two aren’t rivals: many people use peer support while they wait to see a professional, or alongside therapy. This is how they differ.'],
      table: {
        head: ['', 'Peer support', 'Therapy'],
        rows: [
          ['Who', 'A trained volunteer, often someone with similar experiences', 'A qualified psychologist, counsellor or psychiatrist'],
          ['What they do', 'Listen, help you feel less alone, and point you to more help if you need it', 'Assess what’s going on and treat it, with talking therapy or, from a psychiatrist, medicine'],
          ['Cost', 'Often free', 'Usually paid, though there are [free and low-cost options in Pakistan](/guides/free-mental-health-support-pakistan)'],
          ['Good for', 'Feeling low, stressed, lonely or overwhelmed, and wanting to be heard', 'Problems that last for weeks, get in the way of daily life, or keep coming back'],
        ],
      },
    },
    {
      h: 'What is a peer support group?',
      p: ['A peer support group brings together people going through something similar, such as exam pressure, family problems, loss or [feeling lonely](/guides/feeling-lonely), to share and listen to each other. Hearing “me too” from someone who gets it can make a heavy feeling lighter. Good groups have clear rules and someone who keeps them safe.'],
    },
    {
      h: 'What peer support can’t do',
      list: [
        'It isn’t therapy, and peer supporters aren’t doctors.',
        'It isn’t an emergency service. If someone is in danger, call Rescue 1122 or Police 15.',
        'It doesn’t replace treatment or medicine you already have. It can sit alongside it.',
      ],
    },
    {
      h: 'How peer support works on YOU',
      list: [
        'You choose a handle instead of your name. Nobody you talk to sees your name, number or email.',
        'Our first [volunteer listeners](/how-it-works#listeners) are in training. Once they start, you’ll tell the app what’s on your mind and the language you’d like, and be matched with one.',
        'Listeners are interviewed by a psychologist and trained before they start, and a supervisor reviews a new listener’s first three chats.',
        'Chats are by text and deleted 30 days after they end. Our safety team only steps in if someone may be in danger.',
        'Today you can join communities of people who feel the same, or talk to Dodo, an AI companion, at any hour.',
        'Your first three listener chats will be free.',
      ],
    },
    {
      h: 'Want to give peer support?',
      p: ['If you’re a good listener, you can [become a volunteer listener](/listeners). It takes a few hours a week, and you’re interviewed by a psychologist and trained in a small group first.'],
    },
  ],
  faq: [
    { q: 'What is peer support in mental health?', a: 'It’s support from a trained, caring person who listens to you as an equal, rather than a professional who diagnoses or treats you. It can be one to one or in a group, in person or by text.' },
    { q: 'Is peer support the same as counselling?', a: 'No. A counsellor or psychologist is trained to assess and treat mental health problems. A peer supporter listens and supports you. Many people use peer support while they wait for professional help, or alongside it.' },
    { q: 'Is peer support free in Pakistan?', a: 'Often, yes. On YOU you can join communities for free, and your first three chats with a volunteer listener will be free once our first group finishes training. If you need more than peer support, some helplines and clinics in Pakistan are also free or low-cost.' },
  ],
  published: '2026-12-12',
  reviewer: { name: 'Iffa Bint Imran', credential: 'Clinical Psychologist (MS Clinical Psychology)', url: 'https://www.linkedin.com/in/iffa-bint-imran-b1861737/', date: '2026-12-12' },
  cta: { title: 'Find people who get it', note: 'Download YOU, choose a name, and join a community or talk to Dodo at any hour. Our first volunteer listeners are in training. Free to start, in Urdu and English.' },
};

// Urdu draft live 12 Dec 2026 for native-speaker review on the site. No reviewer shown until
// Iffa Bint Imran has checked this Urdu text; then add `reviewer: en.reviewer`.
const ur: Landing = {
  slug: 'peer-support',
  metaTitle: 'ذہنی صحت میں پیئر سپورٹ کیا ہے؟ | YOU',
  description: 'پیئر سپورٹ یعنی کوئی تربیت یافتہ، ہمدرد شخص آپ کی بات سنے، تشخیص نہ کرے۔ یہ تھراپی سے کیسے مختلف ہے، اور پاکستان میں مفت کیسے ملتی ہے۔',
  crumb: 'پیئر سپورٹ',
  eyebrow: 'پیئر سپورٹ',
  title: 'ذہنی صحت میں پیئر سپورٹ کیا ہے؟',
  intro: 'پیئر سپورٹ کا مطلب ہے کہ کوئی تربیت یافتہ، ہمدرد شخص آپ کی بات سنے، جس کا کام تشخیص یا علاج نہیں، صرف آپ کو سننا ہے۔ یہ تھراپی نہیں، اکثر مفت ہوتی ہے، اور بہت سے لوگوں کے لیے یہ سب سے آسان پہلا قدم ہے جب کوئی بوجھ اکیلے اٹھانا مشکل لگے۔',
  topNote: 'پیئر سپورٹ ایمرجنسی سروس نہیں۔ اگر آپ ابھی محفوظ نہیں تو [پاکستان کی مفت ہیلپ لائنز](/guides/mental-health-helplines-pakistan) دیکھیں۔',
  sections: [
    {
      h: 'پیئر سپورٹ کا مطلب، آسان الفاظ میں',
      p: [
        '"پیئر" کا مطلب ہے آپ کے برابر کا کوئی، آپ سے اوپر کوئی ماہر نہیں۔ پیئر سپورٹر بغیر جج کیے سنتا ہے، آپ کی بات کو الفاظ دینے میں مدد کرتا ہے، اور یہ سوچنے میں ساتھ دیتا ہے کہ آپ آگے کیا کرنا چاہیں گے۔',
        'وہ نہ تشخیص کرتے ہیں، نہ دوا لکھتے ہیں، نہ یہ بتاتے ہیں کہ آپ کو کیا کرنا ہے۔ کبھی وہ خود بھی ایسے حالات سے گزر چکے ہوتے ہیں، مگر ہر حال میں وہ سننے کے لیے ہوتے ہیں۔',
      ],
    },
    {
      h: 'اردو میں پیئر سپورٹ کو کیا کہتے ہیں',
      p: ['اردو میں پیئر سپورٹ کو اکثر "ساتھیوں کا سہارا" کہا جاتا ہے: ان لوگوں کا سہارا جو آپ کے ساتھ کھڑے ہیں۔ اس میں مشورے سے زیادہ اہم یہ ہے کہ آپ کی بات سنی جائے، یا جیسا کہ بہت سے لوگ کہتے ہیں، "کوئی سننے والا ہو"۔'],
    },
    {
      h: 'پیئر سپورٹ اور تھراپی میں فرق',
      p: ['یہ دونوں ایک دوسرے کے مقابل نہیں: بہت سے لوگ کسی ماہر سے ملنے کا انتظار کرتے ہوئے، یا تھراپی کے ساتھ ساتھ، پیئر سپورٹ لیتے ہیں۔ ان میں فرق یہ ہے:'],
      table: {
        head: ['', 'پیئر سپورٹ', 'تھراپی'],
        rows: [
          ['کون', 'ایک تربیت یافتہ رضاکار، اکثر ملتے جلتے تجربات رکھنے والا', 'ایک مستند ماہرِ نفسیات، کاؤنسلر یا سائیکاٹرسٹ'],
          ['کیا کرتے ہیں', 'سنتے ہیں، اکیلے پن کا احساس کم کرتے ہیں، اور ضرورت ہو تو مزید مدد کی طرف رہنمائی کرتے ہیں', 'جانچتے ہیں کہ کیا ہو رہا ہے اور اس کا علاج کرتے ہیں، بات چیت کی تھراپی سے یا، سائیکاٹرسٹ کی صورت میں، دوا سے'],
          ['خرچ', 'اکثر مفت', 'عموماً فیس ہوتی ہے، لیکن [پاکستان میں مفت اور کم خرچ آپشنز](/guides/free-mental-health-support-pakistan) بھی موجود ہیں'],
          ['کس کے لیے بہتر', 'اداسی، اسٹریس، تنہائی یا بوجھ محسوس ہو اور بس کوئی سننے والا چاہیے', 'ایسے مسائل جو ہفتوں تک رہیں، روزمرہ زندگی میں رکاوٹ بنیں، یا بار بار لوٹ آئیں'],
        ],
      },
    },
    {
      h: 'پیئر سپورٹ گروپ کیا ہوتا ہے؟',
      p: ['پیئر سپورٹ گروپ میں ایسے لوگ اکٹھے ہوتے ہیں جو ملتے جلتے حالات سے گزر رہے ہوں، جیسے امتحان کا دباؤ، گھر کے مسائل، کسی اپنے کو کھو دینا یا [تنہائی](/guides/feeling-lonely)، تاکہ ایک دوسرے سے بات کریں اور ایک دوسرے کو سنیں۔ جب کوئی سمجھنے والا کہے "میرے ساتھ بھی ایسا ہوتا ہے" تو بھاری احساس ہلکا ہو جاتا ہے۔ اچھے گروپس کے واضح اصول ہوتے ہیں اور کوئی ہوتا ہے جو انہیں محفوظ رکھتا ہے۔'],
    },
    {
      h: 'پیئر سپورٹ کیا نہیں کر سکتی',
      list: [
        'یہ تھراپی نہیں، اور پیئر سپورٹر ڈاکٹر نہیں ہوتے۔',
        'یہ ایمرجنسی سروس نہیں۔ اگر کسی کو خطرہ ہو تو ریسکیو 1122 یا پولیس 15 پر کال کریں۔',
        'یہ آپ کے موجودہ علاج یا دوا کی جگہ نہیں لیتی۔ یہ اس کے ساتھ ساتھ چل سکتی ہے۔',
      ],
    },
    {
      h: 'YOU پر پیئر سپورٹ کیسے کام کرتی ہے',
      list: [
        'آپ اپنے نام کی بجائے ایک ہینڈل چنتے ہیں۔ جس سے بھی آپ بات کریں، وہ آپ کا نام، نمبر یا ای میل نہیں دیکھتا۔',
        'ہمارے پہلے [رضاکار سامعین](/how-it-works#listeners) کی تربیت جاری ہے۔ ان کے شروع ہونے پر آپ ایپ کو بتائیں گے کہ دل میں کیا ہے اور کس زبان میں بات کرنا چاہتے ہیں، اور آپ کو ایک سامع سے ملا دیا جائے گا۔',
        'سامعین کا انٹرویو ایک ماہرِ نفسیات لیتا ہے اور کام شروع کرنے سے پہلے ان کی تربیت ہوتی ہے، اور نئے سامع کی پہلی تین چیٹس ایک نگران دیکھتا ہے۔',
        'بات لکھ کر ہوتی ہے، اور چیٹ ختم ہونے کے 30 دن بعد مٹا دی جاتی ہے۔ ہماری سیفٹی ٹیم صرف تب شامل ہوتی ہے جب کسی کو خطرہ ہو۔',
        'آج بھی آپ ایسے لوگوں کی کمیونٹیز میں شامل ہو سکتے ہیں جو آپ جیسا محسوس کرتے ہیں، یا کسی بھی وقت ڈوڈو سے بات کر سکتے ہیں، جو ایک اے آئی ساتھی ہے۔',
        'سامع کے ساتھ پہلی تین چیٹس مفت ہوں گی۔',
      ],
    },
    {
      h: 'کیا آپ پیئر سپورٹ دینا چاہتے ہیں؟',
      p: ['اگر آپ اچھے سننے والے ہیں تو [رضاکار سامع بن سکتے ہیں](/listeners)۔ اس میں ہفتے کے چند گھنٹے لگتے ہیں، اور پہلے ایک ماہرِ نفسیات آپ کا انٹرویو لیتا ہے، پھر چھوٹے گروپ میں تربیت ہوتی ہے۔'],
    },
  ],
  faq: [
    { q: 'ذہنی صحت میں پیئر سپورٹ کیا ہے؟', a: 'یہ کسی تربیت یافتہ، ہمدرد شخص کا سہارا ہے جو آپ کو برابر سمجھ کر سنتا ہے، کسی ایسے ماہر کی طرح نہیں جو تشخیص یا علاج کرے۔ یہ کسی ایک شخص سے یا گروپ میں، مل کر یا لکھ کر، ہو سکتی ہے۔' },
    { q: 'کیا پیئر سپورٹ اور کاؤنسلنگ ایک ہی چیز ہیں؟', a: 'نہیں۔ کاؤنسلر یا ماہرِ نفسیات کو ذہنی صحت کے مسائل جانچنے اور ان کا علاج کرنے کی تربیت ہوتی ہے۔ پیئر سپورٹر آپ کو سنتا ہے اور سہارا دیتا ہے۔ بہت سے لوگ کسی ماہر کی مدد کا انتظار کرتے ہوئے، یا اس کے ساتھ ساتھ، پیئر سپورٹ لیتے ہیں۔' },
    { q: 'کیا پاکستان میں پیئر سپورٹ مفت ہے؟', a: 'اکثر ہاں۔ YOU پر کمیونٹیز میں شامل ہونا مفت ہے، اور ہمارے پہلے سامعین کی تربیت مکمل ہونے پر ان کے ساتھ پہلی تین چیٹس بھی مفت ہوں گی۔ اگر آپ کو پیئر سپورٹ سے زیادہ مدد چاہیے تو پاکستان میں کچھ ہیلپ لائنز اور کلینکس بھی مفت یا کم خرچ ہیں۔' },
  ],
  published: '2026-12-12',
  cta: { title: 'ایسے لوگوں سے ملیں جو سمجھتے ہیں', note: 'YOU ڈاؤن لوڈ کریں، ایک نام چنیں، اور کسی کمیونٹی میں شامل ہوں یا کسی بھی وقت ڈوڈو سے بات کریں۔ ہمارے پہلے رضاکار سامعین کی تربیت جاری ہے۔ شروع کرنا مفت ہے، اردو اور انگریزی میں۔' },
};

export const PEER_SUPPORT: Bi<Landing> = { en, ur };
