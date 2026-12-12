/**
 * Strategy article 1, live 12 Dec 2026. English text reviewed by Iffa Bint Imran; the Urdu
 * is a draft under native-speaker review, not yet clinically reviewed (so no byline in Urdu).
 * Linked from: the home note "Hostel ka pehla semester…" and /peer-support.
 * Later, when those pages exist: link [talk to someone](/talk-to-someone) in "How You can help"
 * (21 Dec) and [low self-esteem](/guides/low-self-esteem) in "Small steps" (15 Feb).
 * Facts checked 12 Dec 2026: WHO news release 30 Jun 2025 (1 in 6; 17–21% of 13–29-year-olds);
 * NHS Every Mind Matters "Dealing with loneliness" (tips; risk of anxiety, low mood, depression).
 */
import { Bi } from '../../core/lang.service';
import { Guide } from './guide';

const WHO_LONELINESS = { t: 'World Health Organization: Social connection linked to improved health and reduced risk of early death (30 June 2025)', url: 'https://www.who.int/news/item/30-06-2025-social-connection-linked-to-improved-heath-and-reduced-risk-of-early-death' };
const NHS_LONELINESS = { t: 'NHS Every Mind Matters: Dealing with loneliness', url: 'https://www.nhs.uk/every-mind-matters/lifes-challenges/loneliness/' };

const en: Guide = {
  slug: 'feeling-lonely',
  title: 'Feeling lonely: what helps when no one seems to get it',
  metaTitle: 'Feeling Lonely? What Helps When No One Gets It | You',
  description: 'Feeling lonely at home, in a hostel or even in a marriage? Why loneliness happens, small steps that help, and how to find someone to talk to.',
  crumb: 'Feeling lonely',
  read: '5 min read',
  published: '2026-12-12',
  reviewer: { name: 'Iffa Bint Imran', credential: 'Clinical Psychologist (MS Clinical Psychology)', url: 'https://www.linkedin.com/in/iffa-bint-imran-b1861737/', date: '2026-12-12' },
  intro: 'Feeling lonely means feeling cut off or not understood, even when there are people around you. It’s common, it isn’t your fault, and it usually starts to ease with small steps, beginning with telling one person how you feel. In Urdu it’s often called tanhai or akelapan.',
  topNote: 'If you’re not safe right now, see [free mental health helplines in Pakistan](/guides/mental-health-helplines-pakistan), or call Rescue 1122.',
  sections: [
    {
      h: 'You’re not the only one',
      p: ['The World Health Organization estimates that 1 in 6 people worldwide is affected by loneliness. Young people feel it most: between 17 and 21% of people aged 13 to 29 say they feel lonely, and the rates are highest among teenagers.'],
    },
    {
      h: 'Why you can feel lonely around people',
      p: ['Loneliness is about feeling understood, not about how many people are nearby. It often comes with:'],
      list: [
        'A new city, hostel or job, far from the people who know you.',
        'A family that loves you, but where some things can’t be said: “log kya kahenge”.',
        'Friends drifting away into exams, jobs or marriages.',
        'Scrolling through everyone else’s life and feeling left out.',
        'Carrying something you haven’t told anyone.',
      ],
    },
    {
      h: 'Feeling lonely in a marriage or relationship',
      p: [
        'You can share a home and a family with someone and still feel alone. It often happens when conversations shrink to chores, money or children, when you feel you can’t say what’s really on your mind, or after a big change such as moving in with in-laws or a new baby.',
        'Try naming one feeling, calmly and at a good moment: “I’ve been feeling far from you lately, and I miss us talking.” If talking makes things worse, or you feel afraid of your partner, this isn’t something to fix on your own. Please talk to someone you trust, or call one of the helplines at the top of this page.',
      ],
    },
    {
      h: 'Small steps that help (tanhai kam karne ke tareeqe)',
      list: [
        'Message one person today. Not a big conversation: “Thinking of you, how’s your week?” is enough.',
        'Tell someone you trust how you’ve been feeling. Loneliness often shrinks once one person knows.',
        'Join something regular: a class, a sports group, a study circle or a volunteer group. Seeing the same faces every week is how friendships start.',
        'Do things you enjoy, even on your own: a walk, cooking, a hobby. It stops loneliness filling all your time.',
        'Check on someone else who might be lonely: a classmate, a neighbour, a relative. It helps you both.',
        'Notice the scroll. If social media leaves you feeling more left out, put your phone away for an hour each evening.',
        'If lonely thoughts go round in circles at night, try [these steps to stop overthinking](/guides/how-to-stop-overthinking).',
      ],
    },
    {
      h: 'When to get help',
      p: ['Loneliness on its own isn’t an illness. But if it is severe or lasts a long time, it can raise the risk of stress, anxiety, low mood and depression. If you’ve felt low or empty for weeks, can’t sleep, eat or study, or have thoughts of hurting yourself, please talk to a doctor or psychologist. This guide to [free mental health support in Pakistan](/guides/free-mental-health-support-pakistan) lists helplines, peer support and low-cost care.'],
    },
    {
      h: 'How You can help',
      p: ['Sometimes the hardest part is having no one to say it to. On You you can text a volunteer listener under a name you choose, join the loneliness circle in communities to talk with people who feel the same, or talk to Dodo at 2 am. It’s [peer support](/peer-support): someone who listens, not a therapist. Your first three listener chats are free.'],
    },
  ],
  faq: [
    { q: 'Why do I feel lonely even around people?', a: 'Loneliness is about feeling understood, not about how many people are nearby. You can feel lonely at home or among friends if you can’t share what’s really going on. Telling one trusted person how you feel is often the first thing that helps.' },
    { q: 'What is loneliness called in Urdu?', a: 'Loneliness is usually called tanhai (تنہائی) or akelapan (اکیلا پن). Feeling lonely is often said as “akela mehsoos karna”.' },
    { q: 'Is feeling lonely a mental illness?', a: 'No. Loneliness is a feeling almost everyone has at times. But if it is severe or goes on for a long time, it can raise the risk of anxiety, low mood and depression, so it’s worth talking to someone, and to a doctor if you’ve felt low for weeks.' },
  ],
  sources: [WHO_LONELINESS, NHS_LONELINESS],
  next: [
    { t: 'How to tell your parents you’re not okay', p: '/guides/telling-your-parents' },
    { t: 'Stress kam karne ka tarika: 7 simple ways', p: '/guides/stress-kam-karne-ka-tarika' },
  ],
};

// Urdu draft live 12 Dec 2026 for native-speaker review on the site. No reviewer shown until
// Iffa Bint Imran has checked this Urdu text; then add `reviewer: en.reviewer`.
const ur: Guide = {
  slug: 'feeling-lonely',
  title: 'تنہائی: جب لگے کہ کوئی نہیں سمجھتا تو کیا مدد کرتا ہے',
  metaTitle: 'تنہائی محسوس ہوتی ہے؟ جب کوئی نہ سمجھے تو کیا کریں | You',
  description: 'گھر میں، ہاسٹل میں یا شادی کے بعد بھی اکیلا پن؟ تنہائی کیوں ہوتی ہے، کون سے چھوٹے قدم مدد کرتے ہیں، اور بات کرنے کے لیے کسی کو کیسے ڈھونڈیں۔',
  crumb: 'تنہائی',
  read: '5 منٹ',
  published: '2026-12-12',
  intro: 'تنہائی کا مطلب ہے خود کو کٹا ہوا یا ناسمجھا ہوا محسوس کرنا، چاہے آس پاس لوگ موجود ہوں۔ یہ عام ہے، اس میں آپ کا کوئی قصور نہیں، اور یہ عموماً چھوٹے قدموں سے کم ہونے لگتی ہے، جن میں پہلا قدم ہے کسی ایک شخص کو بتانا کہ آپ کیسا محسوس کر رہے ہیں۔ اسے اکیلا پن بھی کہا جاتا ہے۔',
  topNote: 'اگر آپ ابھی محفوظ نہیں تو [پاکستان کی مفت ہیلپ لائنز](/guides/mental-health-helplines-pakistan) دیکھیں، یا ریسکیو 1122 پر کال کریں۔',
  sections: [
    {
      h: 'آپ اکیلے نہیں',
      p: ['عالمی ادارۂ صحت کے اندازے کے مطابق دنیا میں ہر 6 میں سے 1 شخص تنہائی سے متاثر ہے۔ نوجوان اسے سب سے زیادہ محسوس کرتے ہیں: 13 سے 29 سال کے 17 سے 21 فیصد لوگ کہتے ہیں کہ وہ تنہا محسوس کرتے ہیں، اور یہ شرح نوعمروں میں سب سے زیادہ ہے۔'],
    },
    {
      h: 'لوگوں کے درمیان بھی تنہائی کیوں محسوس ہوتی ہے',
      p: ['تنہائی کا تعلق اس بات سے ہے کہ کوئی آپ کو سمجھتا ہے یا نہیں، اس سے نہیں کہ آس پاس کتنے لوگ ہیں۔ یہ اکثر ان حالات میں آتی ہے:'],
      list: [
        'نیا شہر، ہاسٹل یا نوکری، ان لوگوں سے دور جو آپ کو جانتے ہیں۔',
        'ایسا گھر جہاں سب آپ سے پیار کرتے ہیں، مگر کچھ باتیں کہی نہیں جا سکتیں: "لوگ کیا کہیں گے"۔',
        'دوستوں کا امتحانوں، نوکریوں یا شادیوں میں مصروف ہو کر دور ہو جانا۔',
        'سب کی زندگیاں اسکرول کرتے ہوئے خود کو پیچھے رہ جانے والا محسوس کرنا۔',
        'دل میں کوئی ایسی بات رکھنا جو آپ نے کسی کو نہیں بتائی۔',
      ],
    },
    {
      h: 'شادی یا رشتے میں تنہائی',
      p: [
        'آپ کسی کے ساتھ ایک گھر اور خاندان بانٹ کر بھی اکیلا محسوس کر سکتے ہیں۔ ایسا اکثر تب ہوتا ہے جب بات چیت صرف گھر کے کاموں، پیسوں یا بچوں تک رہ جائے، جب لگے کہ دل کی بات نہیں کہہ سکتے، یا کسی بڑی تبدیلی کے بعد، جیسے سسرال میں رہنے لگنا یا بچے کی پیدائش۔',
        'کسی اچھے وقت پر، سکون سے، ایک احساس کا نام لے کر بات کریں: "کچھ عرصے سے مجھے لگ رہا ہے کہ ہم دور ہو گئے ہیں، اور مجھے ہماری باتیں یاد آتی ہیں۔" اگر بات کرنے سے حالات بگڑیں، یا آپ کو اپنے شریکِ حیات سے ڈر لگتا ہو، تو یہ اکیلے سنبھالنے والی بات نہیں۔ کسی بھروسے والے شخص سے بات کریں، یا اس صفحے کے اوپر دی گئی کسی ہیلپ لائن پر کال کریں۔',
      ],
    },
    {
      h: 'تنہائی کم کرنے کے چھوٹے قدم',
      list: [
        'آج کسی ایک شخص کو میسج کریں۔ لمبی بات ضروری نہیں: "تمہاری یاد آئی، ہفتہ کیسا جا رہا ہے؟" کافی ہے۔',
        'کسی بھروسے والے شخص کو بتائیں کہ آپ کیسا محسوس کر رہے ہیں۔ جب ایک شخص بھی جان لے تو تنہائی اکثر کم ہو جاتی ہے۔',
        'کسی باقاعدہ سرگرمی میں شامل ہوں: کوئی کلاس، کھیل، اسٹڈی سرکل یا رضاکار گروپ۔ ہر ہفتے وہی چہرے دیکھنے سے ہی دوستیاں شروع ہوتی ہیں۔',
        'وہ کام کریں جو آپ کو اچھے لگتے ہیں، چاہے اکیلے ہی: واک، کھانا پکانا، کوئی شوق۔ اس سے تنہائی آپ کا سارا وقت نہیں گھیرتی۔',
        'کسی اور کا حال پوچھیں جو شاید تنہا ہو: کوئی کلاس فیلو، پڑوسی یا رشتہ دار۔ اس سے دونوں کو فائدہ ہوتا ہے۔',
        'اسکرولنگ پر نظر رکھیں۔ اگر سوشل میڈیا کے بعد آپ خود کو اور زیادہ اکیلا محسوس کرتے ہیں تو ہر شام ایک گھنٹے کے لیے فون دور رکھ دیں۔',
        'اگر رات کو تنہائی کی سوچیں ذہن میں گھومتی رہیں تو [زیادہ سوچنا روکنے کے یہ طریقے](/guides/how-to-stop-overthinking) آزمائیں۔',
      ],
    },
    {
      h: 'مدد کب لیں',
      p: ['صرف تنہائی کوئی بیماری نہیں۔ لیکن اگر یہ شدید ہو یا لمبے عرصے تک رہے تو اس سے اسٹریس، اینگزائٹی، اداسی اور ڈپریشن کا خطرہ بڑھ سکتا ہے۔ اگر آپ ہفتوں سے اداس یا خالی خالی محسوس کر رہے ہیں، نیند، کھانا یا پڑھائی نہیں ہو پا رہی، یا خود کو نقصان پہنچانے کے خیال آتے ہیں، تو کسی ڈاکٹر یا ماہرِ نفسیات سے بات کریں۔ [پاکستان میں ذہنی صحت کی مفت مدد](/guides/free-mental-health-support-pakistan) کی اس رہنمائی میں ہیلپ لائنز، ساتھیوں کے سہارے اور کم خرچ علاج کی تفصیل ہے۔'],
    },
    {
      h: 'You کیسے مدد کر سکتی ہے',
      p: ['کبھی کبھی سب سے مشکل بات یہ ہوتی ہے کہ کہنے کے لیے کوئی نہیں ہوتا۔ You پر آپ اپنے چنے ہوئے نام سے کسی رضاکار سامع کو لکھ سکتے ہیں، کمیونٹیز میں تنہائی کے حلقے میں شامل ہو کر ان لوگوں سے بات کر سکتے ہیں جو ایسا ہی محسوس کرتے ہیں، یا رات 2 بجے ڈوڈو سے بات کر سکتے ہیں۔ یہ [ساتھیوں کا سہارا (پیئر سپورٹ)](/peer-support) ہے: کوئی جو سنتا ہے، تھراپسٹ نہیں۔ سامع کے ساتھ پہلی تین چیٹس مفت ہیں۔'],
    },
  ],
  faq: [
    { q: 'لوگوں کے درمیان بھی تنہا کیوں محسوس ہوتا ہے؟', a: 'تنہائی کا تعلق اس بات سے ہے کہ کوئی آپ کو سمجھتا ہے یا نہیں، اس سے نہیں کہ آس پاس کتنے لوگ ہیں۔ اگر آپ اصل بات کسی سے نہ کہہ سکیں تو گھر میں یا دوستوں کے بیچ بھی تنہا محسوس کر سکتے ہیں۔ کسی ایک بھروسے والے شخص کو اپنا حال بتانا اکثر پہلی چیز ہوتی ہے جو مدد کرتی ہے۔' },
    { q: 'تنہائی کو انگریزی میں کیا کہتے ہیں؟', a: 'تنہائی یا اکیلے پن کو انگریزی میں ⁦loneliness⁩ کہتے ہیں، اور تنہا محسوس کرنے کو ⁦feeling lonely⁩۔ بہت سے لوگ اردو بولتے ہوئے بھی "لونلی" ہی کہتے ہیں۔' },
    { q: 'کیا تنہائی کوئی ذہنی بیماری ہے؟', a: 'نہیں۔ تنہائی ایک احساس ہے جو تقریباً ہر کسی کو کبھی نہ کبھی ہوتا ہے۔ لیکن اگر یہ شدید ہو یا لمبے عرصے تک رہے تو اینگزائٹی، اداسی اور ڈپریشن کا خطرہ بڑھا سکتی ہے، اس لیے کسی سے بات کرنا اچھا ہے، اور اگر آپ ہفتوں سے اداس ہیں تو ڈاکٹر سے بھی۔' },
  ],
  sources: [WHO_LONELINESS, NHS_LONELINESS],
  next: [
    { t: 'والدین کو کیسے بتائیں کہ آپ ٹھیک نہیں', p: '/guides/telling-your-parents' },
    { t: 'اسٹریس کم کرنے کے 7 آسان طریقے', p: '/guides/stress-kam-karne-ka-tarika' },
  ],
};

export const GUIDE: Bi<Guide> = { en, ur };
