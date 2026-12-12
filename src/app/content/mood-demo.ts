/** Mood labels are the app's own (app_localizations_en/ur.dart). */
export type DemoView = 'pick' | 'logged' | 'listener' | 'dodo' | 'breathe' | 'journal';
export type Action = 'listener' | 'dodo' | 'breathe' | 'journal';
export interface Line { me: boolean; text: string; }

const en = {
  screen: 'Mood',
  heading: 'How are you, really?',
  hint: 'Tap the one that’s closest.',
  moods: ['Energized', 'Main character vibe', 'Over the moon', 'Chill mode', 'Holding steady', 'Restless', 'Running on 1%', 'Overstimulated', 'About to crash out'],
  logged: 'You logged',
  groups: {
    lighter: { title: 'Love that for you.', body: 'Good days are worth keeping. Want to save what made today feel like this?', actions: ['journal', 'dodo'] as Action[] },
    between: { title: 'Holding steady is enough.', body: 'A minute of slow breathing, or a few lines to empty your head?', actions: ['breathe', 'journal'] as Action[] },
    heavier: { title: 'Thank you for being honest about it.', body: 'That’s a lot to carry. You don’t have to sort it out alone.', actions: ['listener', 'dodo', 'breathe'] as Action[] },
  },
  actions: { listener: 'Talk to someone', dodo: 'Talk to Dodo', breathe: 'Breathe for a minute', journal: 'Write it down' } as Record<Action, string>,
  help: 'Not safe right now? Get help now',
  back: 'Back',
  again: 'Try another mood',
  me: '@khamosh_chand',
  listenerName: 'Listener · matched',
  dodoName: 'Dodo',
  typing: 'typing',
  exampleNote: 'Example conversation. Real chats are private.',
  listenerChat: [
    { me: true, text: 'Pata nahi kahan se shuru karun.' },
    { me: false, text: 'Koi jaldi nahi. Jahan se dil kare, wahin se. Main yahin hoon.' },
    { me: true, text: 'Ghar mein sab exams ka poochte hain aur mera dimagh band ho jata hai.' },
    { me: false, text: 'Itna pressure ho to dimagh ka thak jana samajh aata hai. Sab se zyada bhaari kya lag raha hai?' },
  ] as Line[],
  dodoHeavy: [
    { me: false, text: 'Raat kaafi ho gayi hai. Neend nahi aa rahi? Batao, kya chal raha hai.' },
    { me: true, text: 'Bas sab kuch zyada lag raha hai.' },
    { me: false, text: 'Samajh sakta hoon. Chalo ek ek cheez dekhte hain. Is waqt sab se pehle kya dimagh mein aa raha hai?' },
  ] as Line[],
  dodoLight: [
    { me: false, text: 'Wah! Aaj kya hua? Achhe din bhi yaad rakhne layak hote hain.' },
    { me: true, text: 'Result aa gaya. Pass ho gayi!' },
    { me: false, text: 'Mubarak ho! Itni mehnat ke baad ye pal tumhara hai. Isay journal mein likh lein?' },
  ] as Line[],
  breatheIn: 'Breathe in',
  breatheOut: 'And slowly out',
  breatheNote: 'Four in, six out. Follow the circle.',
  journalTitle: 'Tonight',
  journalHeavy: 'Aaj class mein sab ke saamne chup ho gayi. Kisi ko pata nahi chala ke andar kya chal raha tha. Shayad likhne se thoda halka ho.',
  journalLight: 'Aaj ammi ke saath chai pi aur bohat dino baad khul ke hansi. Ye din yaad rakhna hai.',
  journalLock: 'Only you can open this.',
  preview: 'A preview of the app. Nothing you tap here is saved or sent.',
};

const ur: typeof en = {
  screen: 'موڈ',
  heading: 'آپ سچ میں کیسے ہیں؟',
  hint: 'جو سب سے قریب ہو، وہ دبائیں۔',
  moods: ['توانائی سے بھرپور', 'مین کیریکٹر والی فیلنگ', 'بےحد خوش', 'سکون میں', 'سنبھلا ہوا', 'بےچین', 'بس ایک فیصد باقی', 'سب کچھ حد سے زیادہ', 'ٹوٹنے کے قریب'],
  logged: 'آپ نے درج کیا',
  groups: {
    lighter: { title: 'یہ سن کر اچھا لگا۔', body: 'اچھے دن سنبھال کر رکھنے کے لائق ہوتے ہیں۔ لکھ لیں کہ آج ایسا کیوں لگا؟', actions: ['journal', 'dodo'] },
    between: { title: 'سنبھلا رہنا بھی کافی ہے۔', body: 'ایک منٹ آہستہ سانس، یا دماغ ہلکا کرنے کے لیے چند سطریں؟', actions: ['breathe', 'journal'] },
    heavier: { title: 'ایمانداری سے بتانے کا شکریہ۔', body: 'یہ بہت بوجھ ہے۔ آپ کو اسے اکیلے نہیں سلجھانا۔', actions: ['listener', 'dodo', 'breathe'] },
  },
  actions: { listener: 'کسی سے بات کریں', dodo: 'ڈوڈو سے بات کریں', breathe: 'ایک منٹ سانس لیں', journal: 'لکھ دیں' },
  help: 'ابھی محفوظ نہیں؟ ابھی مدد لیں',
  back: 'واپس',
  again: 'کوئی اور موڈ آزمائیں',
  me: '@khamosh_chand',
  listenerName: 'سامع · ابھی ملے',
  dodoName: 'ڈوڈو',
  typing: 'لکھ رہے ہیں',
  exampleNote: 'یہ صرف مثال ہے۔ اصل چیٹس نجی ہوتی ہیں۔',
  listenerChat: [
    { me: true, text: 'پتا نہیں کہاں سے شروع کروں۔' },
    { me: false, text: 'کوئی جلدی نہیں۔ جہاں سے دل کرے، وہیں سے۔ میں یہیں ہوں۔' },
    { me: true, text: 'گھر میں سب امتحان کا پوچھتے ہیں اور میرا دماغ بند ہو جاتا ہے۔' },
    { me: false, text: 'اتنا دباؤ ہو تو دماغ کا تھک جانا سمجھ آتا ہے۔ سب سے زیادہ بھاری کیا لگ رہا ہے؟' },
  ],
  dodoHeavy: [
    { me: false, text: 'رات کافی ہو گئی ہے۔ نیند نہیں آ رہی؟ بتائیں، کیا چل رہا ہے۔' },
    { me: true, text: 'بس سب کچھ زیادہ لگ رہا ہے۔' },
    { me: false, text: 'سمجھ سکتا ہوں۔ چلیں ایک ایک چیز دیکھتے ہیں۔ اس وقت سب سے پہلے کیا ذہن میں آ رہا ہے؟' },
  ],
  dodoLight: [
    { me: false, text: 'واہ! آج کیا ہوا؟ اچھے دن بھی یاد رکھنے کے لائق ہوتے ہیں۔' },
    { me: true, text: 'رزلٹ آ گیا۔ پاس ہو گئی!' },
    { me: false, text: 'مبارک ہو! اتنی محنت کے بعد یہ لمحہ آپ کا ہے۔ اسے ڈائری میں لکھ لیں؟' },
  ],
  breatheIn: 'سانس اندر',
  breatheOut: 'اور آہستہ باہر',
  breatheNote: 'چار تک اندر، چھ تک باہر۔ دائرے کے ساتھ چلیں۔',
  journalTitle: 'آج رات',
  journalHeavy: 'آج کلاس میں سب کے سامنے چپ ہو گئی۔ کسی کو پتا نہیں چلا کہ اندر کیا چل رہا تھا۔ شاید لکھنے سے تھوڑا ہلکا ہو۔',
  journalLight: 'آج امی کے ساتھ چائے پی اور بہت دنوں بعد کھل کر ہنسی۔ یہ دن یاد رکھنا ہے۔',
  journalLock: 'اسے صرف آپ کھول سکتے ہیں۔',
  preview: 'ایپ کی ایک جھلک۔ یہاں جو بھی دبائیں، نہ محفوظ ہوتا ہے نہ کہیں جاتا ہے۔',
};

export const MOOD_DEMO = { en, ur };
