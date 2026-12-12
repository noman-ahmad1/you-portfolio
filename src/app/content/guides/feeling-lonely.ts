/**
 * DRAFT, not published: not listed in registry.ts, so it is not built or deployed.
 * Strategy article 1 (week of 14 Dec 2026). Before adding it to registry.ts:
 *  1. Clinical review of the final English and Urdu text; fill in `reviewer` (with written permission).
 *  2. Urdu written by a native speaker (replace every TODO-URDU; the build fails while any remain).
 *  3. At least 2 pages must link here on publish day (seo-check): /peer-support does in its draft;
 *     the second is the home note "Hostel ka pehla semester…" (needs approval) or another guide.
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
  published: '2026-12-14',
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

// TODO-URDU: a native speaker writes the whole Urdu version (title, metaTitle, description,
// crumb, read, intro, topNote, sections, faq, next labels), not a translation of the English.
// Until then the Urdu page is a marked copy of the English, and seo-check fails the build.
const ur: Guide = {
  ...en,
  title: 'TODO-URDU ' + en.title,
  metaTitle: 'TODO-URDU ' + en.metaTitle,
  description: 'TODO-URDU ' + en.description,
};

export const GUIDE: Bi<Guide> = { en, ur };
