/**
 * Strategy landing page "What is peer support", the product pillar: every article's
 * "How You can help" links here. Live in English on 12 Dec 2026 (English text reviewed by
 * Iffa Bint Imran). Urdu: English-only for now (core/en-only.ts). A native speaker writes the
 * Urdu below, the reviewer checks it, then remove the path from EN_ONLY and add the Urdu
 * "What peer support is" link on /ur/how-it-works.
 * Linked from: /how-it-works ("Is this therapy?") and /guides/feeling-lonely.
 * On 21 Dec, when /talk-to-someone exists, link it from "How peer support works on You".
 * Every fact about how You works is taken from text already on the site
 * (features.ts, /listeners, privacy summary). No outside statistics, so no sources needed.
 */
import { Bi } from '../../core/lang.service';
import { Landing } from './landing';

const en: Landing = {
  slug: 'peer-support',
  metaTitle: 'What Is Peer Support in Mental Health? | You',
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
        'They don’t give a diagnosis, prescribe medicine or tell you what to do. Sometimes they have been through something similar themselves; always, they are there to listen.',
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
      h: 'How peer support works on You',
      list: [
        'You choose a handle instead of your name. Nobody you talk to sees your name, number or email.',
        'Tell the app what’s on your mind and the language you’d like, and you’re matched with a [volunteer listener](/how-it-works#listeners).',
        'Listeners are interviewed by a psychologist and trained before they start, and a supervisor reviews a new listener’s first three chats.',
        'Chats are by text and deleted 30 days after they end. Our safety team only steps in if someone may be in danger.',
        'You can also join communities of people who feel the same, or talk to Dodo, an AI companion, at any hour.',
        'Your first three listener chats are free.',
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
    { q: 'Is peer support free in Pakistan?', a: 'Often, yes. On You your first three chats with a volunteer listener are free, and you can join communities for free. If you need more than peer support, some helplines and clinics in Pakistan are also free or low-cost.' },
  ],
  published: '2026-12-12',
  reviewer: { name: 'Iffa Bint Imran', credential: 'Clinical Psychologist (MS Clinical Psychology)', url: 'https://www.linkedin.com/in/iffa-bint-imran-b1861737/', date: '2026-12-12' },
  cta: { title: 'Talk to a listener today', note: 'Download You, choose a name, and tell a trained volunteer what’s on your mind. Free to start, in Urdu and English.' },
};

// TODO-URDU: a native speaker writes the whole Urdu version (every text field, including the
// table), not a translation of the English. Until then the Urdu page is a marked copy of the
// English, and seo-check fails the build.
const ur: Landing = {
  ...en,
  eyebrow: 'TODO-URDU',
  title: 'TODO-URDU ' + en.title,
  metaTitle: 'TODO-URDU ' + en.metaTitle,
  description: 'TODO-URDU ' + en.description,
};

export const PEER_SUPPORT: Bi<Landing> = { en, ur };
