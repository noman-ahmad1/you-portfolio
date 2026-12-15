import { Bi } from '../../core/lang.service';
import { Guide } from './guide';
import { HELPLINES_SRC, ROZAN_SRC } from './sources';

export const GUIDE: Bi<Guide> = {
  en: {
    slug: 'free-mental-health-support-pakistan',
    title: 'Free mental health support in Pakistan: where to get help without paying',
    metaTitle: 'Free Mental Health Support in Pakistan (2026) | YOU',
    description: 'Free counselling, helplines and peer support in Pakistan: who each one is for, when it’s open, and what to expect. Updated December 2026.',
    crumb: 'Free support',
    read: '5 min read',
    intro: 'You can get free mental health support in Pakistan from helplines run by NGOs and the government, from free peer-support apps like YOU, and at low cost from public hospitals and university counselling centres. Here is what each option offers, when it’s open, and who it suits.',
    sections: [
      {
        h: 'If you’re not safe right now',
        p: ['Call Rescue 1122 if someone is hurt or in danger, or Police 15 if you or someone else is not safe. You can also call one of the helplines below. You don’t need to know what to say.'],
      },
      {
        h: 'Free helplines you can call',
        list: [
          'Umang: 0311 7786264. Mental health helpline, listed as 24 hours and free.',
          'Taskeen: 0316 827 5336. Free, Monday to Saturday, 11 am to 11 pm.',
          'Rozan Counseling Helpline: 0800 22444 (toll-free) or 0304 111 1741. Monday to Friday, 9:30 am to 5 pm. Counselling for young people, women and children.',
          'Sehat Tahaffuz 1166: the government’s free health helpline, which includes the Humraaz mental health service.',
          'Sindh Mental Health Authority: 021 111 117 642 (Karachi) or 022 111 117 642 (Hyderabad), for people in Sindh.',
        ],
        p: ['Hours can change. If one line doesn’t connect, try the next.'],
      },
      {
        h: 'Free peer support: someone to talk to, by text',
        p: [
          'Peer support means talking to a trained, caring person who listens, rather than a doctor who diagnoses. On YOU you choose a handle instead of your name and text a volunteer listener. Listeners are interviewed by a psychologist and trained before they start. You can also talk to Dodo, an AI companion, at any hour, or join communities of people going through the same thing. It is free, in Urdu and English.',
          'Peer support is not therapy or an emergency service. It is a good first step if you’re not ready to see a professional, or need someone between appointments.',
        ],
      },
      {
        h: 'Low-cost professional care',
        list: [
          'Public hospitals with a psychiatry department see patients at low cost. Ask at the OPD.',
          'Most universities have a counselling centre that is free for enrolled students.',
          'Some employers offer free, confidential counselling through an employee assistance programme. Ask HR.',
        ],
      },
      {
        h: 'Which option fits you',
        list: [
          'In danger right now: Rescue 1122 or Police 15.',
          'Want to talk to a counsellor by phone: Taskeen or Rozan.',
          'Want to talk without anyone knowing it’s you: a volunteer listener on YOU.',
          'Low mood, panic or worry for weeks: a doctor, psychologist or public-hospital psychiatry OPD.',
        ],
      },
      {
        h: 'What free support can’t do',
        p: ['Helplines and peer support can listen, calm and point you to help. They can’t diagnose you or prescribe medicine. For that you need a doctor, and a public hospital is the lowest-cost place to start.'],
      },
    ],
    faq: [
      { q: 'Is there free therapy in Pakistan?', a: 'Full therapy is rarely free, but free counselling is available by phone from helplines such as Taskeen and Rozan, and public hospitals offer psychiatric care at low cost. For someone to talk to before you’re ready for therapy, or between sessions, peer-support apps like YOU are free.' },
      { q: 'Can I talk to someone anonymously for free?', a: 'Yes. On YOU you use a handle instead of your name and can text a volunteer listener for free. Helplines don’t require your name either.' },
      { q: 'What number do I call in a mental health emergency in Pakistan?', a: 'If someone is in immediate danger, call Rescue 1122 or Police 15. For crisis support, call a helpline such as Umang (0311 7786264) or Taskeen (0316 827 5336, Monday to Saturday, 11 am to 11 pm).' },
    ],
    sources: [HELPLINES_SRC, ROZAN_SRC],
    next: [
      { t: 'Free mental health helplines in Pakistan', p: '/guides/mental-health-helplines-pakistan' },
      { t: 'How YOU works', p: '/how-it-works' },
    ],
  },
  ur: {
    slug: 'free-mental-health-support-pakistan',
    title: 'پاکستان میں ذہنی صحت کی مفت مدد: پیسے دیے بغیر کہاں سے مدد لیں',
    metaTitle: 'پاکستان میں ذہنی صحت کی مفت مدد (2026) | YOU',
    description: 'پاکستان میں مفت کاؤنسلنگ، ہیلپ لائنز اور ساتھیوں کا سہارا: ہر ایک کس کے لیے ہے، کب کھلی ہے، اور کیا توقع رکھیں۔ دسمبر 2026 میں اپ ڈیٹ۔',
    crumb: 'مفت مدد',
    read: '5 منٹ',
    intro: 'پاکستان میں ذہنی صحت کی مفت مدد این جی اوز اور حکومت کی ہیلپ لائنز سے، YOU جیسی مفت ایپس سے، اور کم خرچ پر سرکاری ہسپتالوں اور یونیورسٹی کاؤنسلنگ سینٹرز سے مل سکتی ہے۔ یہاں بتایا گیا ہے کہ ہر ایک کیا پیش کرتا ہے، کب کھلا ہے، اور کس کے لیے بہتر ہے۔',
    sections: [
      {
        h: 'اگر آپ ابھی محفوظ نہیں',
        p: ['اگر کوئی زخمی یا خطرے میں ہو تو ریسکیو 1122 پر، اور اگر آپ یا کوئی اور محفوظ نہ ہو تو پولیس 15 پر کال کریں۔ آپ نیچے دی گئی کسی ہیلپ لائن پر بھی کال کر سکتے ہیں۔ آپ کو یہ جاننے کی ضرورت نہیں کہ کیا کہنا ہے۔'],
      },
      {
        h: 'مفت ہیلپ لائنز',
        list: [
          'امنگ: 0311 7786264۔ ذہنی صحت ہیلپ لائن، 24 گھنٹے اور مفت بتائی جاتی ہے۔',
          'تسکین: 0316 827 5336۔ مفت، پیر تا ہفتہ، صبح 11 سے رات 11 بجے۔',
          'روزن کاؤنسلنگ ہیلپ لائن: 0800 22444 (ٹول فری) یا 0304 111 1741۔ پیر تا جمعہ، صبح 9:30 سے شام 5 بجے۔ نوجوانوں، خواتین اور بچوں کے لیے کاؤنسلنگ۔',
          'صحت تحفظ 1166: حکومت کی مفت ہیلتھ ہیلپ لائن، جس میں ذہنی صحت کی سروس ہمراز شامل ہے۔',
          'سندھ مینٹل ہیلتھ اتھارٹی: 021 111 117 642 (کراچی) یا 022 111 117 642 (حیدرآباد)، سندھ کے لوگوں کے لیے۔',
        ],
        p: ['اوقات بدل سکتے ہیں۔ اگر ایک لائن نہ ملے تو اگلی آزمائیں۔'],
      },
      {
        h: 'ساتھیوں کا مفت سہارا: لکھ کر کسی سے بات',
        p: [
          'ساتھیوں کے سہارے کا مطلب ہے کسی تربیت یافتہ، ہمدرد انسان سے بات کرنا جو سنتا ہے، نہ کہ کسی ڈاکٹر سے جو تشخیص کرتا ہے۔ YOU پر آپ اپنا نام نہیں بلکہ ایک ہینڈل چنتے ہیں اور کسی رضاکار سامع سے لکھ کر بات کرتے ہیں۔ سامعین کا انٹرویو ماہرِ نفسیات لیتے ہیں اور شروع کرنے سے پہلے ان کی تربیت ہوتی ہے۔ آپ کسی بھی وقت AI ساتھی ڈوڈو سے بات کر سکتے ہیں، یا اپنے جیسے لوگوں کی کمیونٹیز میں شامل ہو سکتے ہیں۔ یہ مفت ہے، اردو اور انگریزی میں۔',
          'ساتھیوں کا سہارا تھراپی یا ایمرجنسی سروس نہیں۔ اگر آپ ابھی کسی ماہر کے پاس جانے کے لیے تیار نہیں، یا ملاقاتوں کے بیچ کسی سے بات کرنی ہو، تو یہ اچھا پہلا قدم ہے۔',
        ],
      },
      {
        h: 'کم خرچ پیشہ ورانہ علاج',
        list: [
          'جن سرکاری ہسپتالوں میں نفسیات کا شعبہ ہے وہ کم خرچ پر مریض دیکھتے ہیں۔ او پی ڈی میں پوچھیں۔',
          'زیادہ تر یونیورسٹیوں میں کاؤنسلنگ سینٹر ہوتا ہے جو داخل طلبہ کے لیے مفت ہے۔',
          'کچھ ادارے ملازمین کو مفت اور رازدارانہ کاؤنسلنگ دیتے ہیں۔ ایچ آر سے پوچھیں۔',
        ],
      },
      {
        h: 'آپ کے لیے کون سا راستہ',
        list: [
          'ابھی خطرے میں: ریسکیو 1122 یا پولیس 15۔',
          'فون پر کاؤنسلر سے بات: تسکین یا روزن۔',
          'ایسے بات کرنی ہو کہ کسی کو پتا نہ چلے: YOU پر رضاکار سامع۔',
          'ہفتوں سے اداسی، گھبراہٹ یا فکر: ڈاکٹر، ماہرِ نفسیات یا سرکاری ہسپتال کی نفسیات او پی ڈی۔',
        ],
      },
      {
        h: 'مفت مدد کیا نہیں کر سکتی',
        p: ['ہیلپ لائنز اور ساتھیوں کا سہارا سن سکتے ہیں، تسلی دے سکتے ہیں اور مدد کا راستہ دکھا سکتے ہیں۔ وہ تشخیص نہیں کر سکتے اور دوا نہیں لکھ سکتے۔ اس کے لیے ڈاکٹر چاہیے، اور سرکاری ہسپتال سب سے کم خرچ آغاز ہے۔'],
      },
    ],
    faq: [
      { q: 'کیا پاکستان میں مفت تھراپی ملتی ہے؟', a: 'پوری تھراپی کم ہی مفت ملتی ہے، مگر تسکین اور روزن جیسی ہیلپ لائنز فون پر مفت کاؤنسلنگ دیتی ہیں، اور سرکاری ہسپتال کم خرچ پر نفسیاتی علاج کرتے ہیں۔ تھراپی سے پہلے یا ملاقاتوں کے بیچ بات کرنے کے لیے YOU جیسی ایپس مفت ہیں۔' },
      { q: 'کیا میں نام بتائے بغیر مفت کسی سے بات کر سکتا ہوں؟', a: 'جی ہاں۔ YOU پر آپ نام کی جگہ ہینڈل استعمال کرتے ہیں اور مفت کسی رضاکار سامع سے لکھ کر بات کر سکتے ہیں۔ ہیلپ لائنز بھی نام نہیں مانگتیں۔' },
      { q: 'پاکستان میں ذہنی صحت کی ایمرجنسی میں کس نمبر پر کال کریں؟', a: 'اگر کوئی فوری خطرے میں ہو تو ریسکیو 1122 یا پولیس 15 پر کال کریں۔ بحران میں سہارے کے لیے امنگ (0311 7786264) یا تسکین (0316 827 5336، پیر تا ہفتہ، صبح 11 سے رات 11 بجے) پر کال کریں۔' },
    ],
    sources: [HELPLINES_SRC, ROZAN_SRC],
    next: [
      { t: 'پاکستان میں ذہنی صحت کی مفت ہیلپ لائنز', p: '/guides/mental-health-helplines-pakistan' },
      { t: 'YOU کیسے کام کرتی ہے', p: '/how-it-works' },
    ],
  },
};
