/**
 * Guides: plain-language articles that answer what people search for.
 * Peer-support level only: no diagnosis, no treatment advice, and every guide
 * points to real help. Helpline numbers match the app's "Get help now" list
 * (help_view.dart). Have the clinical lead review before promoting widely.
 */
import { EN_MORE, UR_MORE } from './guides-more';
import { Faq, Reviewer, Section, Source } from './types';

/** Text in intro, topNote, sections and FAQ answers may contain links: [descriptive text](/path). */
export type GuideSection = Section;
export interface Guide {
  slug: string;
  title: string;          // H1 and headline
  metaTitle: string;      // <title>, under 60 chars
  description: string;    // meta description, under 160 chars
  crumb: string;
  read: string;           // "4 min read"
  intro: string;
  /** Shown right under the intro, e.g. a link to the helplines guide (strategy: "crisis route first"). */
  topNote?: string;
  sections: GuideSection[];
  faq?: Faq[];            // shown on the page and as FAQPage schema
  sources?: Source[];
  published?: string;     // ISO date first published; defaults to GUIDE_DATE
  updated?: string;       // ISO date of the last content change; defaults to the published date
  reviewer?: Reviewer;    // shown as "Reviewed by …" and as reviewedBy schema
  next: { t: string; p: string }[];
}

export const GUIDE_DATE = '2026-12-12';

const en: Guide[] = [
  {
    slug: 'exam-stress',
    title: 'Exam stress: what actually helps when boards are close',
    metaTitle: 'Exam Stress in Pakistan: What Helps Before Boards | You',
    description: 'Boards, MDCAT or finals coming up and you can’t sleep or focus? Practical things that help with exam stress, and when it’s time to talk to someone.',
    crumb: 'Exam stress',
    read: '4 min read',
    intro: 'Board exams, entry tests like MDCAT and ECAT, semester finals: in Pakistan, a lot can feel like it rides on a few papers. Feeling anxious before exams is very common. It doesn’t mean something is wrong with you, and there are small things that genuinely help.',
    sections: [
      {
        h: 'Signs the stress is getting heavy',
        list: [
          'You lie awake going over everything you haven’t studied.',
          'You read the same page again and again and nothing goes in.',
          'Headaches, a tight chest or an upset stomach before studying.',
          'Snapping at family, or avoiding everyone.',
          'Feeling that nothing you do will ever be enough.',
        ],
      },
      {
        h: 'Things that help, starting today',
        list: [
          'Study in blocks of 25 to 30 minutes, then take a 5-minute break away from your phone.',
          'Protect your sleep. Sleep is when the brain stores what you learned, so an all-nighter usually costs more than it gives.',
          'When your chest feels tight, breathe in for 4 and out for 6, for one minute.',
          'Eat something proper and drink water, even on long study days.',
          'Mute the group chats where everyone compares how much they’ve done.',
          'Write the worry down. Getting it out of your head and onto a page makes it smaller.',
        ],
      },
      {
        h: 'Talking to your family about the pressure',
        p: [
          'Pick a calm moment, not right after a bad result. Be specific about what you’re doing and what you need, for example: “I’m studying six hours a day. What would help is fewer questions about marks until the exams are over.”',
          'Many parents push because they are worried about your future. Saying how the pressure feels, without blaming, often lands better than an argument.',
        ],
      },
      {
        h: 'When it’s more than exam stress',
        p: [
          'If you’re having panic attacks, can’t eat or sleep for weeks, feel hopeless, or have thoughts of hurting yourself, please talk to someone today. You don’t have to wait until after the exams. Umang’s free helpline (0311 7786264) is open 24 hours.',
        ],
      },
      {
        h: 'How You can help',
        p: [
          'On You you can text a volunteer listener without giving your name, talk to Dodo at 2 am when everyone is asleep, join the exams circle, or do a one-minute breathing exercise. It’s free.',
        ],
      },
    ],
    next: [
      { t: 'How to tell your parents you’re not okay', p: '/guides/telling-your-parents' },
      { t: 'How You works', p: '/how-it-works' },
    ],
  },
  {
    slug: 'telling-your-parents',
    title: 'How to tell your parents you’re not okay',
    metaTitle: 'How to Tell Your Parents You’re Not Okay | You',
    description: 'Log kya kahenge, “just focus on your studies”. Why it’s hard to tell your parents you’re struggling, what to say, and what to do if it doesn’t go well.',
    crumb: 'Telling your parents',
    read: '4 min read',
    intro: 'In many Pakistani homes, saying “I’m not okay” is harder than any exam. You might worry you’ll be called weak, that it will become a family discussion, or that you’ll just hear “parhai pe dhyan do”. Here is a way to make that conversation a little easier.',
    sections: [
      {
        h: 'Before you talk',
        list: [
          'Write down what you want them to know, in two or three lines.',
          'Decide what you’re asking for: just to be heard, a lighter load, or help to see a doctor or psychologist.',
          'Choose who to tell first: the parent most likely to listen, an older sibling, or a khala or chacha you trust.',
        ],
      },
      {
        h: 'Words you can use',
        p: ['You don’t need perfect words. Something simple and honest is enough:'],
        quote: '“Ammi, mujhe aap se ek zaroori baat karni hai. Main kuch time se theek feel nahi kar raha. Mujhe bas chahiye ke aap sunein.”',
      },
      {
        h: 'If it doesn’t go well',
        p: [
          'Parents sometimes react with worry, denial or even anger the first time. That first reaction often softens after a few days. You can try again, bring a written note, or ask another trusted adult to be there.',
          'You can also talk to a teacher or your school or university counsellor. And if you just need someone to hear you in the meantime, a volunteer listener on You is there, anonymously.',
        ],
      },
      {
        h: 'If you’re not safe at home',
        p: [
          'If someone at home is hurting you, or you feel in danger, call Police 15. Rozan (0800 22444) offers free, confidential counselling, Monday to Friday from 9:30 am to 5 pm.',
        ],
      },
    ],
    next: [
      { t: 'Free mental health helplines in Pakistan', p: '/guides/mental-health-helplines-pakistan' },
      { t: 'Talk to a volunteer listener', p: '/how-it-works' },
    ],
  },
  {
    slug: 'mental-health-helplines-pakistan',
    title: 'Free mental health helplines in Pakistan',
    metaTitle: 'Free Mental Health Helplines in Pakistan (2026) | You',
    description: 'Free helplines in Pakistan for when you need to talk or you’re not safe: Umang, Taskeen, Rozan, 1166, Rescue 1122 and Police 15. What to say when you call.',
    crumb: 'Helplines',
    read: '3 min read',
    intro: 'If you’re thinking about harming yourself, or someone else is in danger, call one of these numbers now. You don’t need to know exactly what to say, and you can call for a friend too.',
    sections: [
      {
        h: 'Numbers to call',
        list: [
          'Umang: 0311 7786264. Mental health helpline, 24 hours, free.',
          'Rescue 1122: ambulance, if someone is hurt or in danger.',
          'Police 15: if you or someone else is not safe.',
          'Taskeen: 0316 827 5336. Free counselling, Monday to Saturday, 11 am to 11 pm.',
          'Rozan: 0800 22444 (toll-free) or 0304 111 1741. Counselling, Monday to Friday, 9:30 am to 5 pm.',
          'Sehat Tahaffuz 1166: the government’s free health helpline, including the Humraaz mental health service.',
        ],
        p: ['Hours can change. If a line doesn’t connect, try the next one, or call 1122.'],
      },
      {
        h: 'What to say when you call',
        p: ['Start with something short. For example: “I’m not feeling safe and I need to talk to someone,” or “My friend said something worrying and I don’t know what to do.” The person on the line will guide the conversation from there.'],
      },
      {
        h: 'If you’re worried about a friend',
        list: [
          'Ask them directly how they are, and listen without arguing or lecturing.',
          'Don’t promise to keep it secret if their life may be at risk.',
          'Help them call a helpline, or call 1122 together if they’re in danger now.',
        ],
      },
      {
        h: 'When it isn’t an emergency',
        p: ['Sometimes you’re not in danger but you still need to talk. On You you can text a volunteer listener without giving your name, or talk to Dodo, our AI companion, at any hour. You is peer support, not an emergency service, and the helplines above are always one tap away in the app.'],
      },
    ],
    faq: [
      { q: 'Is there a 24-hour mental health helpline in Pakistan?', a: 'Umang (0311 7786264) is listed as a free 24-hour mental health helpline. Taskeen (0316 827 5336) answers Monday to Saturday, 11 am to 11 pm, and Rozan (0800 22444) Monday to Friday, 9:30 am to 5 pm. In an emergency at any hour, call Rescue 1122 or Police 15.' },
      { q: 'Are mental health helplines in Pakistan free?', a: 'Umang, Taskeen, Rozan’s toll-free 0800 22444 line and the government’s 1166 helpline are free to use. Rozan’s mobile number 0304 111 1741 is charged at normal call rates.' },
      { q: 'What should I say when I call a helpline?', a: 'Start with something short, such as “I’m not feeling safe and I need to talk to someone.” You don’t need to give your full name, and the person on the line will guide the conversation.' },
    ],
    sources: [
      { t: 'TherapyRoute: suicide hotlines and crisis lines in Pakistan (numbers checked at source, Aug 2026)', url: 'https://www.therapyroute.com/article/suicide-hotlines-and-crisis-lines-in-pakistan-by-therapyroute' },
      { t: 'Rozan Counseling Helpline: services and timings', url: 'https://rozan.org/counseling-services/' },
    ],
    next: [
      { t: 'Free mental health support in Pakistan', p: '/guides/free-mental-health-support-pakistan' },
      { t: 'How to tell your parents you’re not okay', p: '/guides/telling-your-parents' },
    ],
  },
];

const ur: Guide[] = [
  {
    slug: 'exam-stress',
    title: 'امتحان کا دباؤ: بورڈز قریب ہوں تو کیا واقعی مدد کرتا ہے',
    metaTitle: 'امتحان کا دباؤ: بورڈز سے پہلے کیا مدد کرتا ہے | You',
    description: 'بورڈز، MDCAT یا فائنلز قریب ہیں اور نیند یا توجہ نہیں؟ امتحان کے دباؤ میں کیا چیزیں مدد کرتی ہیں، اور کب کسی سے بات کرنی چاہیے۔',
    crumb: 'امتحان کا دباؤ',
    read: '4 منٹ',
    intro: 'بورڈ کے امتحانات، MDCAT اور ECAT جیسے انٹری ٹیسٹ، سمسٹر فائنلز: پاکستان میں لگتا ہے کہ بہت کچھ چند پرچوں پر منحصر ہے۔ امتحان سے پہلے گھبراہٹ بہت عام ہے۔ اس کا مطلب یہ نہیں کہ آپ میں کوئی خرابی ہے، اور کچھ چھوٹی چیزیں واقعی مدد کرتی ہیں۔',
    sections: [
      {
        h: 'جب دباؤ بھاری ہونے لگے تو نشانیاں',
        list: [
          'رات کو جاگتے ہوئے وہ سب سوچتے رہنا جو ابھی نہیں پڑھا۔',
          'ایک ہی صفحہ بار بار پڑھنا اور کچھ یاد نہ ہونا۔',
          'پڑھنے سے پہلے سر درد، سینے میں جکڑن یا پیٹ خراب۔',
          'گھر والوں پر غصہ، یا سب سے کترانا۔',
          'یہ لگنا کہ جو بھی کریں، کبھی کافی نہیں ہوگا۔',
        ],
      },
      {
        h: 'آج سے کیا مدد کرتا ہے',
        list: [
          '25 سے 30 منٹ کے حصوں میں پڑھیں، پھر 5 منٹ کا وقفہ، فون سے دور۔',
          'نیند پوری کریں۔ نیند میں ہی دماغ پڑھی ہوئی چیزیں محفوظ کرتا ہے، اس لیے ساری رات جاگنا عموماً فائدے سے زیادہ نقصان دیتا ہے۔',
          'جب سینہ جکڑا لگے تو 4 گنتی تک سانس اندر اور 6 تک باہر، ایک منٹ کے لیے۔',
          'لمبے دنوں میں بھی ٹھیک سے کھائیں اور پانی پیئیں۔',
          'وہ گروپ چیٹس خاموش کر دیں جہاں سب ایک دوسرے سے مقابلہ کرتے ہیں۔',
          'فکر کو لکھ دیں۔ دماغ سے نکل کر کاغذ پر آ جائے تو چھوٹی لگتی ہے۔',
        ],
      },
      {
        h: 'گھر والوں سے دباؤ کے بارے میں بات',
        p: [
          'کوئی پُرسکون وقت چنیں، برے رزلٹ کے فوراً بعد نہیں۔ صاف بتائیں کہ آپ کیا کر رہے ہیں اور کیا چاہیے، مثلاً: "میں روز چھ گھنٹے پڑھ رہا ہوں۔ امتحان ختم ہونے تک نمبروں کے بارے میں کم سوال ہوں تو مدد ملے گی۔"',
          'بہت سے والدین اس لیے زور دیتے ہیں کہ انہیں آپ کے مستقبل کی فکر ہوتی ہے۔ الزام کے بغیر یہ بتانا کہ دباؤ کیسا لگتا ہے، اکثر بحث سے بہتر اثر کرتا ہے۔',
        ],
      },
      {
        h: 'جب بات امتحان کے دباؤ سے بڑھ جائے',
        p: [
          'اگر گھبراہٹ کے دورے پڑ رہے ہیں، ہفتوں سے کھانا یا نیند نہیں، ناامیدی ہے، یا خود کو نقصان پہنچانے کے خیال آتے ہیں، تو براہِ کرم آج ہی کسی سے بات کریں۔ امتحان ختم ہونے کا انتظار نہ کریں۔ امنگ کی مفت ہیلپ لائن (0311 7786264) 24 گھنٹے کھلی ہے۔',
        ],
      },
      {
        h: 'You کیسے مدد کر سکتی ہے',
        p: [
          'You پر آپ اپنا نام بتائے بغیر کسی رضاکار سامع سے لکھ کر بات کر سکتے ہیں، رات 2 بجے جب سب سو رہے ہوں ڈوڈو سے بات کر سکتے ہیں، امتحانات کے حلقے میں شامل ہو سکتے ہیں، یا ایک منٹ کی سانس کی مشق کر سکتے ہیں۔ یہ مفت ہے۔',
        ],
      },
    ],
    next: [
      { t: 'والدین کو کیسے بتائیں کہ آپ ٹھیک نہیں', p: '/guides/telling-your-parents' },
      { t: 'You کیسے کام کرتی ہے', p: '/how-it-works' },
    ],
  },
  {
    slug: 'telling-your-parents',
    title: 'والدین کو کیسے بتائیں کہ آپ ٹھیک نہیں',
    metaTitle: 'والدین کو کیسے بتائیں کہ آپ ٹھیک نہیں | You',
    description: 'لوگ کیا کہیں گے، "بس پڑھائی پر دھیان دو"۔ والدین کو اپنی مشکل بتانا کیوں مشکل ہے، کیا کہیں، اور اگر بات ٹھیک نہ جائے تو کیا کریں۔',
    crumb: 'والدین کو بتانا',
    read: '4 منٹ',
    intro: 'بہت سے پاکستانی گھروں میں "میں ٹھیک نہیں ہوں" کہنا کسی بھی امتحان سے مشکل ہے۔ ڈر ہوتا ہے کہ کمزور کہا جائے گا، بات پورے خاندان میں پھیل جائے گی، یا بس یہی سننے کو ملے گا کہ "پڑھائی پہ دھیان دو"۔ یہ بات چیت تھوڑی آسان بنانے کا ایک طریقہ یہ ہے۔',
    sections: [
      {
        h: 'بات کرنے سے پہلے',
        list: [
          'جو آپ انہیں بتانا چاہتے ہیں، دو تین سطروں میں لکھ لیں۔',
          'طے کریں کہ آپ کیا چاہتے ہیں: بس سنا جانا، کام کا بوجھ کم ہونا، یا ڈاکٹر یا ماہرِ نفسیات سے ملنے میں مدد۔',
          'پہلے کسے بتائیں: جو والدین زیادہ سنتے ہوں، بڑا بھائی یا بہن، یا کوئی بھروسے والی خالہ یا چچا۔',
        ],
      },
      {
        h: 'آپ یہ الفاظ استعمال کر سکتے ہیں',
        p: ['آپ کو بہترین الفاظ کی ضرورت نہیں۔ سادہ اور سچی بات کافی ہے:'],
        quote: '"امی، مجھے آپ سے ایک ضروری بات کرنی ہے۔ میں کچھ عرصے سے ٹھیک محسوس نہیں کر رہا۔ مجھے بس چاہیے کہ آپ سنیں۔"',
      },
      {
        h: 'اگر بات ٹھیک نہ جائے',
        p: [
          'پہلی بار والدین کبھی فکر، انکار یا غصے سے بھی ردِعمل دیتے ہیں۔ یہ پہلا ردِعمل اکثر چند دنوں میں نرم ہو جاتا ہے۔ آپ دوبارہ کوشش کر سکتے ہیں، لکھا ہوا نوٹ دے سکتے ہیں، یا کسی اور بھروسے والے بڑے کو ساتھ بٹھا سکتے ہیں۔',
          'آپ کسی استاد یا اپنے اسکول یا یونیورسٹی کے کاؤنسلر سے بھی بات کر سکتے ہیں۔ اور اگر اس دوران بس کسی کے سننے کی ضرورت ہو تو You پر رضاکار سامع گمنام طور پر موجود ہیں۔',
        ],
      },
      {
        h: 'اگر آپ گھر میں محفوظ نہیں',
        p: [
          'اگر گھر میں کوئی آپ کو نقصان پہنچا رہا ہے، یا آپ خطرہ محسوس کرتے ہیں، تو پولیس 15 پر کال کریں۔ روزن (0800 22444) پیر سے جمعہ صبح 9:30 سے شام 5 بجے تک مفت اور رازدارانہ کاؤنسلنگ دیتا ہے۔',
        ],
      },
    ],
    next: [
      { t: 'پاکستان میں ذہنی صحت کی مفت ہیلپ لائنز', p: '/guides/mental-health-helplines-pakistan' },
      { t: 'رضاکار سامع سے بات کریں', p: '/how-it-works' },
    ],
  },
  {
    slug: 'mental-health-helplines-pakistan',
    title: 'پاکستان میں ذہنی صحت کی مفت ہیلپ لائنز',
    metaTitle: 'پاکستان میں ذہنی صحت کی مفت ہیلپ لائنز | You',
    description: 'پاکستان میں مفت ہیلپ لائنز، جب بات کرنی ہو یا آپ محفوظ نہ ہوں: امنگ، تسکین، روزن، 1166، ریسکیو 1122 اور پولیس 15۔ اور کال پر کیا کہیں۔',
    crumb: 'ہیلپ لائنز',
    read: '3 منٹ',
    intro: 'اگر آپ خود کو نقصان پہنچانے کا سوچ رہے ہیں، یا کوئی اور خطرے میں ہے، تو ابھی ان میں سے کسی نمبر پر کال کریں۔ آپ کو یہ جاننے کی ضرورت نہیں کہ ٹھیک کیا کہنا ہے، اور آپ کسی دوست کے لیے بھی کال کر سکتے ہیں۔',
    sections: [
      {
        h: 'کال کرنے کے نمبر',
        list: [
          'امنگ: 0311 7786264۔ ذہنی صحت ہیلپ لائن، 24 گھنٹے، مفت۔',
          'ریسکیو 1122: ایمبولینس، اگر کوئی زخمی یا خطرے میں ہو۔',
          'پولیس 15: اگر آپ یا کوئی اور محفوظ نہ ہو۔',
          'تسکین: 0316 827 5336۔ مفت کاؤنسلنگ، پیر تا ہفتہ، صبح 11 سے رات 11 بجے۔',
          'روزن: 0800 22444 (ٹول فری) یا 0304 111 1741۔ کاؤنسلنگ، پیر تا جمعہ، صبح 9:30 سے شام 5 بجے۔',
          'صحت تحفظ 1166: حکومت کی مفت ہیلتھ ہیلپ لائن، جس میں ذہنی صحت کی سروس ہمراز شامل ہے۔',
        ],
        p: ['اوقات بدل سکتے ہیں۔ اگر کوئی لائن نہ ملے تو اگلا نمبر آزمائیں، یا 1122 پر کال کریں۔'],
      },
      {
        h: 'کال پر کیا کہیں',
        p: ['کچھ مختصر سے شروع کریں۔ مثلاً: "میں محفوظ محسوس نہیں کر رہا اور مجھے کسی سے بات کرنی ہے"، یا "میرے دوست نے کچھ پریشان کن بات کہی ہے اور مجھے سمجھ نہیں آ رہا کیا کروں۔" لائن پر موجود شخص وہاں سے بات آگے بڑھائے گا۔'],
      },
      {
        h: 'اگر آپ کو کسی دوست کی فکر ہے',
        list: [
          'سیدھا پوچھیں کہ وہ کیسے ہیں، اور بحث یا نصیحت کے بغیر سنیں۔',
          'اگر ان کی جان کو خطرہ ہو سکتا ہے تو راز رکھنے کا وعدہ نہ کریں۔',
          'ہیلپ لائن پر کال کرنے میں ان کی مدد کریں، یا اگر وہ ابھی خطرے میں ہیں تو مل کر 1122 پر کال کریں۔',
        ],
      },
      {
        h: 'جب ایمرجنسی نہ ہو',
        p: ['کبھی آپ خطرے میں نہیں ہوتے مگر پھر بھی بات کرنی ہوتی ہے۔ You پر آپ نام بتائے بغیر کسی رضاکار سامع سے لکھ کر بات کر سکتے ہیں، یا کسی بھی وقت ہمارے AI ساتھی ڈوڈو سے۔ You ساتھیوں کا سہارا ہے، ایمرجنسی سروس نہیں، اور اوپر دی گئی ہیلپ لائنز ایپ میں ہمیشہ ایک ٹیپ پر ہیں۔'],
      },
    ],
    faq: [
      { q: 'کیا پاکستان میں 24 گھنٹے کی ذہنی صحت ہیلپ لائن ہے؟', a: 'امنگ (0311 7786264) کو 24 گھنٹے کی مفت ذہنی صحت ہیلپ لائن بتایا جاتا ہے۔ تسکین (0316 827 5336) پیر تا ہفتہ صبح 11 سے رات 11 بجے، اور روزن (0800 22444) پیر تا جمعہ صبح 9:30 سے شام 5 بجے جواب دیتی ہے۔ کسی بھی وقت ایمرجنسی میں ریسکیو 1122 یا پولیس 15 پر کال کریں۔' },
      { q: 'کیا پاکستان میں ذہنی صحت کی ہیلپ لائنز مفت ہیں؟', a: 'امنگ، تسکین، روزن کی ٹول فری لائن 0800 22444 اور حکومت کی 1166 ہیلپ لائن مفت ہیں۔ روزن کے موبائل نمبر 0304 111 1741 پر عام کال کے چارجز لگتے ہیں۔' },
      { q: 'ہیلپ لائن پر کال کر کے کیا کہوں؟', a: 'کچھ مختصر سے شروع کریں، جیسے "میں محفوظ محسوس نہیں کر رہا اور مجھے کسی سے بات کرنی ہے۔" پورا نام بتانا ضروری نہیں، اور لائن پر موجود شخص بات آگے بڑھائے گا۔' },
    ],
    sources: [
      { t: 'TherapyRoute: suicide hotlines and crisis lines in Pakistan (numbers checked at source, Aug 2026)', url: 'https://www.therapyroute.com/article/suicide-hotlines-and-crisis-lines-in-pakistan-by-therapyroute' },
      { t: 'Rozan Counseling Helpline: services and timings', url: 'https://rozan.org/counseling-services/' },
    ],
    next: [
      { t: 'پاکستان میں ذہنی صحت کی مفت مدد', p: '/guides/free-mental-health-support-pakistan' },
      { t: 'والدین کو کیسے بتائیں کہ آپ ٹھیک نہیں', p: '/guides/telling-your-parents' },
    ],
  },
];

export const GUIDES = { en: [...en, ...EN_MORE], ur: [...ur, ...UR_MORE] };

export const GUIDES_INDEX = {
  en: {
    meta: { crumb: 'Guides', title: 'Mental Health Guides for Young People in Pakistan | You', description: 'Short, practical guides in English and Urdu: overthinking, stress, exam pressure, telling your parents, and free mental health support in Pakistan.' },
    eyebrow: 'Guides',
    title: 'Short guides for the things that are hard to talk about.',
    lede: 'Practical, plain-language help, written for Pakistan. These aren’t medical advice. If you’re not safe right now, the helplines are at the bottom of every page.',
    readGuide: 'Read the guide',
    more: 'More guides',
    updated: 'Updated',
    faq: 'Common questions',
    sources: 'Sources',
    reviewedBy: 'Reviewed by',
  },
  ur: {
    meta: { crumb: 'رہنمائی', title: 'پاکستان کے نوجوانوں کے لیے ذہنی صحت کی رہنمائی | You', description: 'اردو اور انگریزی میں مختصر رہنمائی: زیادہ سوچنا، اسٹریس، امتحان کا دباؤ، والدین کو بتانا، اور پاکستان میں ذہنی صحت کی مفت مدد۔' },
    eyebrow: 'رہنمائی',
    title: 'ان باتوں کے لیے مختصر رہنمائی جن پر بات کرنا مشکل ہے۔',
    lede: 'پاکستان کے لیے لکھی گئی، سادہ اور کام کی رہنمائی۔ یہ طبی مشورہ نہیں۔ اگر آپ ابھی محفوظ نہیں تو ہر صفحے کے نیچے ہیلپ لائنز موجود ہیں۔',
    readGuide: 'رہنمائی پڑھیں',
    more: 'مزید رہنمائی',
    updated: 'اپ ڈیٹ',
    faq: 'عام سوالات',
    sources: 'حوالے',
    reviewedBy: 'نظرِ ثانی:',
  },
};
