/** The six ways into the app. Limits match the app's Free vs YOU+ table;
 *  "who sees" matches the privacy wording on the live site (30 Nov 2026). */
export type FeatureKey = 'listeners' | 'dodo' | 'communities' | 'journal' | 'mood' | 'calm';

export interface Feature {
  key: FeatureKey;
  name: string;
  tag: string;
  when: string;
  body: string;
  free: string;
  plus: string;
  sees: string;
}

const en: Feature[] = [
  {
    key: 'listeners', name: 'Listeners', tag: 'A real person, one to one.',
    when: 'When you want a human to hear you.',
    body: 'Our first listeners are in training, so this isn’t open yet. When it is, you’ll tell the app what’s on your mind, the language you’d like and who you’d feel comfortable with, and be matched with a volunteer who has been interviewed by a psychologist and trained to listen without judging. Chats are by text, so nobody hears your voice.',
    free: '3 chats', plus: 'As many as you need, matched first',
    sees: 'You and your listener. Our safety team only if someone may be in danger, if you report the listener, or in a new listener’s first three chats, which a supervisor reviews. Deleted 30 days after the chat ends.',
  },
  {
    key: 'dodo', name: 'Dodo', tag: 'Awake at 3 am.',
    when: 'When everyone else is asleep.',
    body: 'An AI companion that listens, asks gentle questions and helps you untangle a thought. Dodo isn’t a doctor. If you mention hurting yourself, it asks you gently and points you to a real person straight away, and that message never counts against your limit.',
    free: '10 messages a day, never capped in a crisis', plus: 'Unlimited',
    sees: 'Your Dodo history stays on your phone, encrypted. Replies come from Google’s Gemini on a paid plan that isn’t used to train models.',
  },
  {
    key: 'communities', name: 'Communities', tag: 'People who get it.',
    when: 'When you want to know you’re not the only one.',
    body: 'Circles for exams, family, loneliness, work, relationships and more. Post under your handle, reply, or simply tap “Felt this”. Sensitive posts are covered, not deleted, so nobody’s pain is hidden and nobody is caught off guard.',
    free: '5 threads and 30 replies a month', plus: 'Unlimited, with mentions',
    sees: 'Members of that circle see your post under your handle, never your name, number or email.',
  },
  {
    key: 'journal', name: 'Journal', tag: 'Write it. Or say it.',
    when: 'When it isn’t ready to be said to anyone.',
    body: 'Private pages for the things you can’t say out loud yet. Type, or record a voice note in whichever language you think in. Link an entry to your mood and look back later at what was really going on.',
    free: 'Text, last 7 days', plus: 'Voice notes and your full history',
    sees: 'Only you. Not our team, not listeners, not anyone you talk to.',
  },
  {
    key: 'mood', name: 'Mood', tag: 'Notice the pattern.',
    when: 'When you can’t tell why some days feel heavier.',
    body: 'A ten-second check-in, nine moods from “Main character vibe” to “About to crash out”. Over the weeks, YOU shows what your heavier days have in common, and what seems to help.',
    free: 'This week’s insights', plus: '30 and 90 days, and a PDF to share with a professional',
    sees: 'Only you. If heavier days keep piling up, the app gently suggests talking to someone. Free users get this too.',
  },
  {
    key: 'calm', name: 'Calm', tag: 'Breathe. Sleep. Slow down.',
    when: 'When your head won’t go quiet.',
    body: 'Guided breathing that moves at your pace, nature sounds and a sleep timer for the nights that go on too long.',
    free: 'Breathing, nature sounds, sleep timer', plus: 'Guided sessions, sleep stories, focus mixes',
    sees: 'Nothing to share. It’s just you and the sound.',
  },
];

const ur: Feature[] = [
  {
    key: 'listeners', name: 'سامع', tag: 'ایک حقیقی انسان، آمنے سامنے۔',
    when: 'جب آپ چاہیں کہ کوئی انسان آپ کی بات سنے۔',
    body: 'ہمارے پہلے سامعین کی تربیت جاری ہے، اس لیے یہ سہولت ابھی شروع نہیں ہوئی۔ شروع ہونے پر آپ ایپ کو بتائیں گے کہ دل میں کیا ہے، کس زبان میں بات کرنا چاہتے ہیں اور کس سے بات کرنا آپ کو آرام دہ لگے گا، اور آپ کو ایک رضاکار سامع سے ملایا جائے گا جس کا انٹرویو ایک ماہرِ نفسیات نے لیا ہے اور جسے بغیر جج کیے سننے کی تربیت دی گئی ہے۔ بات لکھ کر ہوتی ہے، اس لیے کوئی آپ کی آواز نہیں سنتا۔',
    free: '3 چیٹس', plus: 'جتنی ضرورت ہو، اور پہلے میچنگ',
    sees: 'صرف آپ اور آپ کا سامع۔ ہماری سیفٹی ٹیم صرف تب، جب کسی کو خطرہ ہو، آپ سامع کی شکایت کریں، یا نئے سامع کی پہلی تین چیٹس میں جنہیں ایک نگران دیکھتا ہے۔ چیٹ ختم ہونے کے 30 دن بعد مٹا دی جاتی ہے۔',
  },
  {
    key: 'dodo', name: 'ڈوڈو', tag: 'رات تین بجے بھی جاگتا ہے۔',
    when: 'جب باقی سب سو رہے ہوں۔',
    body: 'ایک AI ساتھی جو سنتا ہے، نرمی سے سوال پوچھتا ہے اور الجھی ہوئی سوچ کو سلجھانے میں مدد کرتا ہے۔ ڈوڈو ڈاکٹر نہیں۔ اگر آپ خود کو نقصان پہنچانے کی بات کریں تو وہ نرمی سے پوچھتا ہے اور فوراً کسی حقیقی انسان کی طرف رہنمائی کرتا ہے، اور وہ پیغام آپ کی حد میں شمار نہیں ہوتا۔',
    free: 'دن میں 10 پیغامات، مشکل وقت میں کوئی حد نہیں', plus: 'لامحدود',
    sees: 'ڈوڈو سے آپ کی بات چیت آپ کے فون پر ہی، خفیہ (encrypted) رہتی ہے۔ جوابات گوگل کے Gemini کے پیڈ پلان سے آتے ہیں، جو ماڈلز کی تربیت کے لیے استعمال نہیں ہوتا۔',
  },
  {
    key: 'communities', name: 'کمیونٹیز', tag: 'وہ لوگ جو سمجھتے ہیں۔',
    when: 'جب یہ جاننا ہو کہ آپ اکیلے نہیں۔',
    body: 'امتحانات، گھر والوں، تنہائی، کام، رشتوں اور بہت کچھ کے حلقے۔ اپنے ہینڈل سے پوسٹ کریں، جواب دیں، یا بس "Felt this" دبائیں۔ حساس پوسٹس مٹائی نہیں جاتیں، ڈھانپ دی جاتی ہیں، تاکہ کسی کا درد چھپے نہیں اور کوئی اچانک پریشان نہ ہو۔',
    free: 'مہینے میں 5 تھریڈز اور 30 جوابات', plus: 'لامحدود، مینشنز کے ساتھ',
    sees: 'اس حلقے کے لوگ آپ کی پوسٹ آپ کے ہینڈل سے دیکھتے ہیں۔ آپ کا نام، نمبر یا ای میل کبھی نہیں دیکھتے۔',
  },
  {
    key: 'journal', name: 'ڈائری', tag: 'لکھ دیں، یا بول دیں۔',
    when: 'جب بات ابھی کسی سے کہنے کے لیے تیار نہ ہو۔',
    body: 'وہ باتیں جو ابھی زبان پر نہیں آتیں، ان کے لیے نجی صفحے۔ لکھیں، یا جس زبان میں سوچتے ہیں اسی میں وائس نوٹ ریکارڈ کریں۔ ہر صفحے کو اپنے موڈ سے جوڑیں اور بعد میں دیکھیں کہ اصل میں کیا چل رہا تھا۔',
    free: 'تحریر، پچھلے 7 دن', plus: 'وائس نوٹس اور پوری تاریخ',
    sees: 'صرف آپ۔ نہ ہماری ٹیم، نہ سامع، نہ کوئی اور۔',
  },
  {
    key: 'mood', name: 'موڈ', tag: 'پیٹرن کو پہچانیں۔',
    when: 'جب سمجھ نہ آئے کہ کچھ دن بھاری کیوں لگتے ہیں۔',
    body: 'دس سیکنڈ کا چیک اِن، "مین کیریکٹر والی فیلنگ" سے "ٹوٹنے کے قریب" تک نو موڈز۔ ہفتوں کے ساتھ YOU دکھاتی ہے کہ آپ کے بھاری دنوں میں کیا بات مشترک ہے، اور کیا چیز مدد کرتی لگتی ہے۔',
    free: 'اس ہفتے کی جھلک', plus: '30 اور 90 دن، اور کسی ماہر کو دکھانے کے لیے PDF',
    sees: 'صرف آپ۔ اگر بھاری دن بڑھتے جائیں تو ایپ نرمی سے کسی سے بات کرنے کا مشورہ دیتی ہے، مفت صارفین کو بھی۔',
  },
  {
    key: 'calm', name: 'سکون', tag: 'سانس لیں۔ سوئیں۔ ٹھہریں۔',
    when: 'جب دماغ خاموش نہ ہو۔',
    body: 'سانس کی مشق جو آپ کی رفتار سے چلتی ہے، قدرتی آوازیں، اور ان راتوں کے لیے سلیپ ٹائمر جو ختم ہونے کا نام نہیں لیتیں۔',
    free: 'سانس کی مشق، قدرتی آوازیں، سلیپ ٹائمر', plus: 'گائیڈڈ سیشنز، نیند کی کہانیاں، فوکس مکس',
    sees: 'شیئر کرنے کو کچھ نہیں۔ بس آپ اور آواز۔',
  },
];

export const FEATURES = { en, ur };

export const FEATURE_LABELS = {
  en: { free: 'Free', plus: 'YOU+', sees: 'Who can see it', when: 'Use it', more: 'Full details and limits' },
  ur: { free: 'مفت', plus: 'YOU+', sees: 'کون دیکھ سکتا ہے', when: 'کب', more: 'پوری تفصیل اور حدود' },
};
