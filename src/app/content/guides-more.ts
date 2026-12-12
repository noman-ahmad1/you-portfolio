/**
 * Guides added 12 Dec 2026 from the competitor gap analysis: free support,
 * overthinking, and reducing stress (Roman Urdu search terms). Same rules as
 * guides.ts: peer-support level, no diagnosis or treatment advice, always a
 * route to real help. Helpline details from TherapyRoute (checked at source,
 * Aug 2026) and rozan.org. Have the clinical lead review before promoting.
 */
import type { Guide } from './guides';

const HELPLINES_SRC = { t: 'TherapyRoute: suicide hotlines and crisis lines in Pakistan (numbers checked at source, Aug 2026)', url: 'https://www.therapyroute.com/article/suicide-hotlines-and-crisis-lines-in-pakistan-by-therapyroute' };
const ROZAN_SRC = { t: 'Rozan Counseling Helpline: services and timings', url: 'https://rozan.org/counseling-services/' };
const NHS_BREATH = { t: 'NHS: breathing exercises for stress', url: 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/' };
const WHO_DWM = { t: 'World Health Organization: Doing What Matters in Times of Stress (available in Urdu)', url: 'https://www.who.int/publications/i/item/9789240003927' };

export const EN_MORE: Guide[] = [
  {
    slug: 'free-mental-health-support-pakistan',
    title: 'Free mental health support in Pakistan: where to get help without paying',
    metaTitle: 'Free Mental Health Support in Pakistan (2026) | You',
    description: 'Free counselling, helplines and peer support in Pakistan: who each one is for, when it’s open, and what to expect. Updated December 2026.',
    crumb: 'Free support',
    read: '5 min read',
    intro: 'You can get free mental health support in Pakistan from helplines run by NGOs and the government, from free peer-support apps like You, and at low cost from public hospitals and university counselling centres. Here is what each option offers, when it’s open, and who it suits.',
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
          'Peer support means talking to a trained, caring person who listens, rather than a doctor who diagnoses. On You you choose a handle instead of your name and text a volunteer listener. Listeners are interviewed by a psychologist and trained before they start. You can also talk to Dodo, an AI companion, at any hour, or join communities of people going through the same thing. It is free, in Urdu and English.',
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
          'Want to talk without anyone knowing it’s you: a volunteer listener on You.',
          'Low mood, panic or worry for weeks: a doctor, psychologist or public-hospital psychiatry OPD.',
        ],
      },
      {
        h: 'What free support can’t do',
        p: ['Helplines and peer support can listen, calm and point you to help. They can’t diagnose you or prescribe medicine. For that you need a doctor, and a public hospital is the lowest-cost place to start.'],
      },
    ],
    faq: [
      { q: 'Is there free therapy in Pakistan?', a: 'Full therapy is rarely free, but free counselling is available by phone from helplines such as Taskeen and Rozan, and public hospitals offer psychiatric care at low cost. For someone to talk to before you’re ready for therapy, or between sessions, peer-support apps like You are free.' },
      { q: 'Can I talk to someone anonymously for free?', a: 'Yes. On You you use a handle instead of your name and can text a volunteer listener for free. Helplines don’t require your name either.' },
      { q: 'What number do I call in a mental health emergency in Pakistan?', a: 'If someone is in immediate danger, call Rescue 1122 or Police 15. For crisis support, call a helpline such as Umang (0311 7786264) or Taskeen (0316 827 5336, Monday to Saturday, 11 am to 11 pm).' },
    ],
    sources: [HELPLINES_SRC, ROZAN_SRC],
    next: [
      { t: 'Free mental health helplines in Pakistan', p: '/guides/mental-health-helplines-pakistan' },
      { t: 'How You works', p: '/how-it-works' },
    ],
  },
  {
    slug: 'how-to-stop-overthinking',
    title: 'How to stop overthinking: 8 things that actually help',
    metaTitle: 'How to Stop Overthinking: 8 Things That Help | You',
    description: 'Overthinking at night, replaying conversations, worrying what people will say? Eight practical ways to quieten your mind, and when to talk to someone.',
    crumb: 'Overthinking',
    read: '5 min read',
    intro: 'Overthinking means going over the same thoughts again and again without reaching a decision or feeling better: replaying a conversation, imagining the worst, or worrying what people will think. Almost everyone does it sometimes. In Urdu it’s usually called zyada sochna. These steps help you step out of the loop.',
    sections: [
      {
        h: 'Signs you’re overthinking',
        list: [
          'You replay conversations and wish you’d said something different.',
          'You lie awake running through everything that could go wrong.',
          'You ask friends the same question again and again for reassurance.',
          '“Log kya kahenge” decides more than you do.',
          'Small decisions take hours, or never get made.',
        ],
      },
      {
        h: 'Why it happens',
        p: ['Overthinking feels like solving a problem, but it usually keeps the worry going instead. Stress, tiredness and uncertainty make it worse, which is why it spikes around exams, rishtas, job hunts and family conflict.'],
      },
      {
        h: 'Eight things that help',
        list: [
          'Write it down. Put every thought on paper for 10 minutes, then close the notebook.',
          'Ask: can I do something about this today? If yes, take the smallest step. If not, note it and set it aside for now.',
          'Give worry a time slot: 15 minutes each evening. If a worry comes outside that time, tell yourself “later”.',
          'Name the thought: “I’m having the thought that everyone is judging me.” It puts a little distance between you and it.',
          'Move. A 10-minute walk breaks the loop better than lying still.',
          'Breathe slowly: in through your nose for a count of 5, out for 5, for a few minutes.',
          'Stop checking. Re-reading messages and refreshing profiles feeds the loop.',
          'Say it out loud to someone. A thought that circles in your head often shrinks once you tell another person.',
        ],
      },
      {
        h: 'Overthinking at night',
        list: [
          'Keep a notebook by your bed and write the thought down instead of following it.',
          'Put your phone away 30 minutes before sleep.',
          'If you’re still awake after 20 minutes, get up and do something calm in dim light, then try again.',
        ],
      },
      {
        h: 'Faith and overthinking',
        p: ['Many people find prayer, dua and dhikr calming, and they can sit alongside the steps above. Turning to faith and talking to someone are not opposites.'],
      },
      {
        h: 'When it’s more than overthinking',
        p: ['If worry or low mood lasts for weeks, you have panic attacks, you can’t eat, sleep or study, or you have thoughts of hurting yourself, please talk to a doctor or psychologist, or call a helpline today. Umang’s free helpline is 0311 7786264.'],
      },
      {
        h: 'How You can help',
        p: ['On You you can tell a volunteer listener what’s going round in your head without giving your name, write in a private journal only you can open, or talk to Dodo at 2 am. It’s free.'],
      },
    ],
    faq: [
      { q: 'Is overthinking a mental illness?', a: 'Overthinking on its own isn’t a diagnosis; it’s a thinking habit almost everyone has. When it comes with constant worry, panic or low mood for weeks and gets in the way of daily life, it can be part of anxiety or depression, and it’s worth talking to a doctor or psychologist.' },
      { q: 'How do I stop overthinking at night?', a: 'Write the thought down instead of following it, put your phone away 30 minutes before bed, and breathe slowly in for 5 and out for 5. If you’re awake after 20 minutes, get up and do something calm, then try again.' },
      { q: 'What is overthinking called in Urdu?', a: 'Overthinking is usually called “zyada sochna” (زیادہ سوچنا). Many people also just say “overthinking” when speaking Urdu.' },
    ],
    sources: [NHS_BREATH, WHO_DWM],
    next: [
      { t: 'Stress kam karne ka tarika: 7 simple ways', p: '/guides/stress-kam-karne-ka-tarika' },
      { t: 'Free mental health support in Pakistan', p: '/guides/free-mental-health-support-pakistan' },
    ],
  },
  {
    slug: 'stress-kam-karne-ka-tarika',
    title: 'Stress kam karne ka tarika: 7 simple ways to reduce stress',
    metaTitle: 'Stress Kam Karne Ka Tarika: 7 Simple Ways | You',
    description: 'Stress kaise kam kare? Seven simple, free ways to reduce stress at home, school or work in Pakistan, and when to talk to someone.',
    crumb: 'Reducing stress',
    read: '4 min read',
    intro: 'Stress is your body’s response to pressure: exams, money, family expectations, work. A little helps you act; too much for too long wears you down. These seven ways to reduce stress (stress kam karne ke tareeqe) are free and you can start today.',
    sections: [
      {
        h: 'Signs of stress (stress ki nishaniyan)',
        list: [
          'Headaches, a tight chest or an upset stomach.',
          'Trouble sleeping, or sleeping far more than usual.',
          'Getting angry quickly, or crying more easily.',
          'Finding it hard to concentrate or decide.',
          'Eating much more or much less.',
        ],
      },
      {
        h: '7 ways to reduce stress (stress kam karne ke 7 tareeqe)',
        list: [
          'Breathe slowly: in through your nose for a count of 5, out for 5, for five minutes.',
          'Walk for 10 to 20 minutes a day. Even a walk on the roof or round the block helps.',
          'Sleep at the same time each night and keep your phone out of reach.',
          'Break big jobs into small pieces and do just the first one.',
          'Write your worries down so they aren’t only in your head.',
          'Cut back on news and scrolling, especially before bed.',
          'Talk to someone you trust: a friend, a sibling, or a listener.',
        ],
      },
      {
        h: 'Stress from family pressure',
        p: ['In Pakistan a lot of stress comes from home: marks, rishtas, money, what relatives will say. Pick a calm moment, say how the pressure feels without blaming, and ask for one specific thing. If home is not safe, call a helpline.'],
      },
      {
        h: 'A free WHO guide in Urdu',
        p: ['The World Health Organization’s illustrated guide Doing What Matters in Times of Stress teaches simple stress skills that take a few minutes a day, and it is available in Urdu.'],
      },
      {
        h: 'When to get help (kab madad lein)',
        p: ['If stress lasts for weeks, you can’t sleep or function, you feel hopeless, or you have thoughts of hurting yourself, talk to a doctor or call a helpline today. Umang’s free helpline is 0311 7786264. Don’t take stress or sleeping tablets without a doctor’s advice.'],
      },
      {
        h: 'How You can help',
        p: ['On You you can vent to a volunteer listener without giving your name, try a one-minute breathing exercise, or track your mood to see what sets the stress off. It’s free.'],
      },
    ],
    faq: [
      { q: 'Stress kaise kam kare?', a: 'Start with slow breathing (in for 5, out for 5), a short daily walk, regular sleep, and writing your worries down. Break big tasks into small steps and talk to someone you trust. If stress lasts for weeks or stops you functioning, see a doctor.' },
      { q: 'Is stress the same as anxiety?', a: 'Not exactly. Stress is a response to a pressure you can name, like exams or bills, and usually eases when the pressure passes. Anxiety is worry or fear that continues without a clear cause, or after the pressure ends. If either lasts for weeks and affects daily life, talk to a doctor.' },
      { q: 'Should I take medicine for stress?', a: 'Don’t take stress or sleeping tablets without a doctor’s advice. A doctor can tell you whether medicine is needed. The steps on this page are safe to start on your own.' },
    ],
    sources: [NHS_BREATH, WHO_DWM],
    next: [
      { t: 'How to stop overthinking', p: '/guides/how-to-stop-overthinking' },
      { t: 'Exam stress: what actually helps', p: '/guides/exam-stress' },
    ],
  },
];

export const UR_MORE: Guide[] = [
  {
    slug: 'free-mental-health-support-pakistan',
    title: 'پاکستان میں ذہنی صحت کی مفت مدد: پیسے دیے بغیر کہاں سے مدد لیں',
    metaTitle: 'پاکستان میں ذہنی صحت کی مفت مدد (2026) | You',
    description: 'پاکستان میں مفت کاؤنسلنگ، ہیلپ لائنز اور ساتھیوں کا سہارا: ہر ایک کس کے لیے ہے، کب کھلی ہے، اور کیا توقع رکھیں۔ دسمبر 2026 میں اپ ڈیٹ۔',
    crumb: 'مفت مدد',
    read: '5 منٹ',
    intro: 'پاکستان میں ذہنی صحت کی مفت مدد این جی اوز اور حکومت کی ہیلپ لائنز سے، You جیسی مفت ایپس سے، اور کم خرچ پر سرکاری ہسپتالوں اور یونیورسٹی کاؤنسلنگ سینٹرز سے مل سکتی ہے۔ یہاں بتایا گیا ہے کہ ہر ایک کیا پیش کرتا ہے، کب کھلا ہے، اور کس کے لیے بہتر ہے۔',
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
          'ساتھیوں کے سہارے کا مطلب ہے کسی تربیت یافتہ، ہمدرد انسان سے بات کرنا جو سنتا ہے، نہ کہ کسی ڈاکٹر سے جو تشخیص کرتا ہے۔ You پر آپ اپنا نام نہیں بلکہ ایک ہینڈل چنتے ہیں اور کسی رضاکار سامع سے لکھ کر بات کرتے ہیں۔ سامعین کا انٹرویو ماہرِ نفسیات لیتے ہیں اور شروع کرنے سے پہلے ان کی تربیت ہوتی ہے۔ آپ کسی بھی وقت AI ساتھی ڈوڈو سے بات کر سکتے ہیں، یا اپنے جیسے لوگوں کی کمیونٹیز میں شامل ہو سکتے ہیں۔ یہ مفت ہے، اردو اور انگریزی میں۔',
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
          'ایسے بات کرنی ہو کہ کسی کو پتا نہ چلے: You پر رضاکار سامع۔',
          'ہفتوں سے اداسی، گھبراہٹ یا فکر: ڈاکٹر، ماہرِ نفسیات یا سرکاری ہسپتال کی نفسیات او پی ڈی۔',
        ],
      },
      {
        h: 'مفت مدد کیا نہیں کر سکتی',
        p: ['ہیلپ لائنز اور ساتھیوں کا سہارا سن سکتے ہیں، تسلی دے سکتے ہیں اور مدد کا راستہ دکھا سکتے ہیں۔ وہ تشخیص نہیں کر سکتے اور دوا نہیں لکھ سکتے۔ اس کے لیے ڈاکٹر چاہیے، اور سرکاری ہسپتال سب سے کم خرچ آغاز ہے۔'],
      },
    ],
    faq: [
      { q: 'کیا پاکستان میں مفت تھراپی ملتی ہے؟', a: 'پوری تھراپی کم ہی مفت ملتی ہے، مگر تسکین اور روزن جیسی ہیلپ لائنز فون پر مفت کاؤنسلنگ دیتی ہیں، اور سرکاری ہسپتال کم خرچ پر نفسیاتی علاج کرتے ہیں۔ تھراپی سے پہلے یا ملاقاتوں کے بیچ بات کرنے کے لیے You جیسی ایپس مفت ہیں۔' },
      { q: 'کیا میں نام بتائے بغیر مفت کسی سے بات کر سکتا ہوں؟', a: 'جی ہاں۔ You پر آپ نام کی جگہ ہینڈل استعمال کرتے ہیں اور مفت کسی رضاکار سامع سے لکھ کر بات کر سکتے ہیں۔ ہیلپ لائنز بھی نام نہیں مانگتیں۔' },
      { q: 'پاکستان میں ذہنی صحت کی ایمرجنسی میں کس نمبر پر کال کریں؟', a: 'اگر کوئی فوری خطرے میں ہو تو ریسکیو 1122 یا پولیس 15 پر کال کریں۔ بحران میں سہارے کے لیے امنگ (0311 7786264) یا تسکین (0316 827 5336، پیر تا ہفتہ، صبح 11 سے رات 11 بجے) پر کال کریں۔' },
    ],
    sources: [HELPLINES_SRC, ROZAN_SRC],
    next: [
      { t: 'پاکستان میں ذہنی صحت کی مفت ہیلپ لائنز', p: '/guides/mental-health-helplines-pakistan' },
      { t: 'You کیسے کام کرتی ہے', p: '/how-it-works' },
    ],
  },
  {
    slug: 'how-to-stop-overthinking',
    title: 'زیادہ سوچنا (اوور تھنکنگ) کیسے روکیں: 8 چیزیں جو واقعی مدد کرتی ہیں',
    metaTitle: 'اوور تھنکنگ کیسے روکیں: 8 کارآمد طریقے | You',
    description: 'رات کو سوچیں، باتیں دہرانا، لوگ کیا کہیں گے کی فکر؟ ذہن کو پرسکون کرنے کے 8 عملی طریقے، اور کب کسی سے بات کرنی چاہیے۔',
    crumb: 'اوور تھنکنگ',
    read: '5 منٹ',
    intro: 'اوور تھنکنگ یا زیادہ سوچنا یعنی ایک ہی بات کو بار بار سوچتے رہنا، بغیر کسی فیصلے یا سکون کے: کسی گفتگو کو دہرانا، سب سے برا سوچنا، یا یہ فکر کہ لوگ کیا سوچیں گے۔ تقریباً ہر کوئی کبھی نہ کبھی ایسا کرتا ہے۔ یہ قدم آپ کو اس چکر سے نکلنے میں مدد دیتے ہیں۔',
    sections: [
      {
        h: 'اوور تھنکنگ کی نشانیاں',
        list: [
          'آپ باتیں دہراتے ہیں اور سوچتے ہیں کہ کچھ اور کہنا چاہیے تھا۔',
          'رات کو جاگ کر سوچتے رہتے ہیں کہ کیا کیا غلط ہو سکتا ہے۔',
          'تسلی کے لیے دوستوں سے ایک ہی سوال بار بار پوچھتے ہیں۔',
          '"لوگ کیا کہیں گے" آپ سے زیادہ فیصلے کرتا ہے۔',
          'چھوٹے فیصلوں میں گھنٹے لگتے ہیں، یا ہوتے ہی نہیں۔',
        ],
      },
      {
        h: 'ایسا کیوں ہوتا ہے',
        p: ['زیادہ سوچنا مسئلہ حل کرنے جیسا لگتا ہے، مگر عموماً یہ فکر کو اور بڑھاتا ہے۔ دباؤ، تھکن اور غیر یقینی اسے بدتر کرتے ہیں، اسی لیے یہ امتحانوں، رشتوں، نوکری کی تلاش اور گھر کے جھگڑوں میں بڑھ جاتا ہے۔'],
      },
      {
        h: 'آٹھ چیزیں جو مدد کرتی ہیں',
        list: [
          'لکھ لیں۔ 10 منٹ تک ہر سوچ کاغذ پر لکھیں، پھر کاپی بند کر دیں۔',
          'خود سے پوچھیں: کیا میں آج اس بارے میں کچھ کر سکتا ہوں؟ اگر ہاں تو سب سے چھوٹا قدم اٹھائیں۔ اگر نہیں تو لکھ کر فی الحال ایک طرف رکھ دیں۔',
          'فکر کا وقت مقرر کریں: ہر شام 15 منٹ۔ اس کے علاوہ کوئی فکر آئے تو خود سے کہیں "بعد میں"۔',
          'سوچ کو نام دیں: "مجھے یہ سوچ آ رہی ہے کہ سب مجھے پرکھ رہے ہیں۔" اس سے آپ اور سوچ میں تھوڑا فاصلہ آتا ہے۔',
          'حرکت کریں۔ 10 منٹ کی واک لیٹے رہنے سے بہتر یہ چکر توڑتی ہے۔',
          'آہستہ سانس لیں: ناک سے 5 گنتی تک اندر، 5 تک باہر، چند منٹ۔',
          'بار بار چیک کرنا چھوڑیں۔ میسجز دوبارہ پڑھنا اور پروفائل ریفریش کرنا اس چکر کو بڑھاتا ہے۔',
          'کسی سے کہہ دیں۔ جو سوچ ذہن میں گھومتی رہتی ہے، کسی اور کو بتانے پر اکثر چھوٹی ہو جاتی ہے۔',
        ],
      },
      {
        h: 'رات کو زیادہ سوچنا',
        list: [
          'بستر کے پاس کاپی رکھیں اور سوچ کے پیچھے جانے کی بجائے اسے لکھ دیں۔',
          'سونے سے 30 منٹ پہلے فون دور رکھ دیں۔',
          'اگر 20 منٹ بعد بھی نیند نہ آئے تو اٹھ کر مدھم روشنی میں کوئی پرسکون کام کریں، پھر دوبارہ کوشش کریں۔',
        ],
      },
      {
        h: 'ایمان اور زیادہ سوچنا',
        p: ['بہت سے لوگوں کو نماز، دعا اور ذکر سے سکون ملتا ہے، اور یہ اوپر دیے گئے قدموں کے ساتھ ساتھ چل سکتے ہیں۔ ایمان کی طرف رجوع اور کسی سے بات کرنا ایک دوسرے کے مخالف نہیں۔'],
      },
      {
        h: 'جب بات زیادہ سوچنے سے آگے بڑھ جائے',
        p: ['اگر فکر یا اداسی ہفتوں سے ہے، گھبراہٹ کے دورے پڑتے ہیں، کھانا، نیند یا پڑھائی نہیں ہو پا رہی، یا خود کو نقصان پہنچانے کے خیال آتے ہیں، تو آج ہی کسی ڈاکٹر یا ماہرِ نفسیات سے بات کریں یا ہیلپ لائن پر کال کریں۔ امنگ کی مفت ہیلپ لائن: 0311 7786264۔'],
      },
      {
        h: 'You کیسے مدد کر سکتی ہے',
        p: ['You پر آپ نام بتائے بغیر کسی رضاکار سامع کو بتا سکتے ہیں کہ ذہن میں کیا چل رہا ہے، ایسی ڈائری میں لکھ سکتے ہیں جو صرف آپ کھول سکتے ہیں، یا رات 2 بجے ڈوڈو سے بات کر سکتے ہیں۔ یہ مفت ہے۔'],
      },
    ],
    faq: [
      { q: 'کیا زیادہ سوچنا کوئی ذہنی بیماری ہے؟', a: 'صرف زیادہ سوچنا کوئی تشخیص نہیں؛ یہ سوچنے کی ایک عادت ہے جو تقریباً ہر کسی میں ہوتی ہے۔ اگر اس کے ساتھ ہفتوں تک مسلسل فکر، گھبراہٹ یا اداسی ہو اور روزمرہ زندگی متاثر ہو، تو یہ اینگزائٹی یا ڈپریشن کا حصہ ہو سکتا ہے، اور ڈاکٹر یا ماہرِ نفسیات سے بات کرنا بہتر ہے۔' },
      { q: 'رات کو زیادہ سوچنا کیسے روکیں؟', a: 'سوچ کے پیچھے جانے کی بجائے اسے لکھ دیں، سونے سے 30 منٹ پہلے فون دور رکھیں، اور آہستہ سانس لیں: 5 تک اندر، 5 تک باہر۔ اگر 20 منٹ بعد بھی جاگ رہے ہوں تو اٹھ کر کوئی پرسکون کام کریں، پھر دوبارہ کوشش کریں۔' },
      { q: 'اوور تھنکنگ کو اردو میں کیا کہتے ہیں؟', a: 'اوور تھنکنگ کو عموماً "زیادہ سوچنا" کہا جاتا ہے۔ بہت سے لوگ اردو بولتے ہوئے بھی "اوور تھنکنگ" ہی کہتے ہیں۔' },
    ],
    sources: [NHS_BREATH, WHO_DWM],
    next: [
      { t: 'اسٹریس کم کرنے کے 7 آسان طریقے', p: '/guides/stress-kam-karne-ka-tarika' },
      { t: 'پاکستان میں ذہنی صحت کی مفت مدد', p: '/guides/free-mental-health-support-pakistan' },
    ],
  },
  {
    slug: 'stress-kam-karne-ka-tarika',
    title: 'اسٹریس کم کرنے کا طریقہ: ذہنی دباؤ کم کرنے کے 7 آسان طریقے',
    metaTitle: 'اسٹریس کم کرنے کا طریقہ: 7 آسان طریقے | You',
    description: 'اسٹریس کیسے کم کریں؟ گھر، اسکول یا کام پر ذہنی دباؤ کم کرنے کے 7 آسان اور مفت طریقے، اور کب کسی سے بات کرنی چاہیے۔',
    crumb: 'اسٹریس کم کرنا',
    read: '4 منٹ',
    intro: 'اسٹریس یا ذہنی دباؤ دباؤ پر جسم کا ردِعمل ہے: امتحان، پیسہ، گھر والوں کی توقعات، کام۔ تھوڑا دباؤ کام کرنے میں مدد دیتا ہے؛ بہت زیادہ اور بہت دیر تک ہو تو تھکا دیتا ہے۔ یہ سات طریقے مفت ہیں اور آج سے شروع ہو سکتے ہیں۔',
    sections: [
      {
        h: 'اسٹریس کی نشانیاں',
        list: [
          'سر درد، سینے میں جکڑن یا پیٹ خراب۔',
          'نیند نہ آنا، یا معمول سے بہت زیادہ سونا۔',
          'جلدی غصہ آنا، یا آسانی سے رو پڑنا۔',
          'توجہ دینے یا فیصلہ کرنے میں مشکل۔',
          'بہت زیادہ یا بہت کم کھانا۔',
        ],
      },
      {
        h: 'اسٹریس کم کرنے کے 7 طریقے',
        list: [
          'آہستہ سانس لیں: ناک سے 5 گنتی تک اندر، 5 تک باہر، پانچ منٹ۔',
          'روزانہ 10 سے 20 منٹ چلیں۔ چھت پر یا گلی کا ایک چکر بھی مدد کرتا ہے۔',
          'ہر رات ایک ہی وقت سوئیں اور فون پہنچ سے دور رکھیں۔',
          'بڑے کام کو چھوٹے حصوں میں بانٹیں اور صرف پہلا حصہ کریں۔',
          'اپنی فکریں لکھ لیں تاکہ وہ صرف ذہن میں نہ رہیں۔',
          'خبریں اور اسکرولنگ کم کریں، خاص طور پر سونے سے پہلے۔',
          'کسی بھروسے والے سے بات کریں: دوست، بہن بھائی، یا کوئی سامع۔',
        ],
      },
      {
        h: 'گھر والوں کے دباؤ سے اسٹریس',
        p: ['پاکستان میں بہت سا دباؤ گھر سے آتا ہے: نمبر، رشتے، پیسہ، رشتہ دار کیا کہیں گے۔ کوئی پرسکون لمحہ چنیں، الزام دیے بغیر بتائیں کہ دباؤ کیسا لگتا ہے، اور ایک واضح چیز مانگیں۔ اگر گھر محفوظ نہیں تو ہیلپ لائن پر کال کریں۔'],
      },
      {
        h: 'عالمی ادارہ صحت کی مفت گائیڈ اردو میں',
        p: ['عالمی ادارہ صحت (WHO) کی تصویری گائیڈ Doing What Matters in Times of Stress روزانہ چند منٹ میں دباؤ سنبھالنے کے آسان طریقے سکھاتی ہے، اور یہ اردو میں بھی دستیاب ہے۔'],
      },
      {
        h: 'کب مدد لیں',
        p: ['اگر دباؤ ہفتوں سے ہے، نیند یا روزمرہ کام نہیں ہو پا رہے، ناامیدی محسوس ہوتی ہے، یا خود کو نقصان پہنچانے کے خیال آتے ہیں، تو آج ہی ڈاکٹر سے بات کریں یا ہیلپ لائن پر کال کریں۔ امنگ کی مفت ہیلپ لائن: 0311 7786264۔ ڈاکٹر کے مشورے کے بغیر اسٹریس یا نیند کی گولیاں نہ لیں۔'],
      },
      {
        h: 'You کیسے مدد کر سکتی ہے',
        p: ['You پر آپ نام بتائے بغیر کسی رضاکار سامع سے دل کی بات کر سکتے ہیں، ایک منٹ کی سانس کی مشق کر سکتے ہیں، یا اپنا موڈ ٹریک کر کے دیکھ سکتے ہیں کہ دباؤ کس چیز سے بڑھتا ہے۔ یہ مفت ہے۔'],
      },
    ],
    faq: [
      { q: 'اسٹریس کیسے کم کریں؟', a: 'آہستہ سانس (5 تک اندر، 5 تک باہر)، روزانہ تھوڑی واک، باقاعدہ نیند اور فکریں لکھنے سے شروع کریں۔ بڑے کام چھوٹے قدموں میں بانٹیں اور کسی بھروسے والے سے بات کریں۔ اگر دباؤ ہفتوں رہے یا روزمرہ کام رک جائیں تو ڈاکٹر سے ملیں۔' },
      { q: 'کیا اسٹریس اور اینگزائٹی ایک ہی چیز ہیں؟', a: 'بالکل نہیں۔ اسٹریس کسی واضح دباؤ کا ردِعمل ہے، جیسے امتحان یا بل، اور دباؤ ختم ہونے پر عموماً کم ہو جاتا ہے۔ اینگزائٹی وہ فکر یا خوف ہے جو بغیر واضح وجہ کے یا دباؤ ختم ہونے کے بعد بھی رہتا ہے۔ اگر کوئی بھی ہفتوں رہے اور روزمرہ زندگی متاثر کرے تو ڈاکٹر سے بات کریں۔' },
      { q: 'کیا اسٹریس کے لیے دوا لینی چاہیے؟', a: 'ڈاکٹر کے مشورے کے بغیر اسٹریس یا نیند کی گولیاں نہ لیں۔ ڈاکٹر بتا سکتا ہے کہ دوا کی ضرورت ہے یا نہیں۔ اس صفحے کے قدم خود شروع کرنا محفوظ ہے۔' },
    ],
    sources: [NHS_BREATH, WHO_DWM],
    next: [
      { t: 'زیادہ سوچنا کیسے روکیں', p: '/guides/how-to-stop-overthinking' },
      { t: 'امتحان کا دباؤ: کیا واقعی مدد کرتا ہے', p: '/guides/exam-stress' },
    ],
  },
];
