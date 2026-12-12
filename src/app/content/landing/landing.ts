import { Bi } from '../../core/lang.service';
import { Faq, Reviewer, Section, Source } from '../types';

/** A landing page at the site root (/peer-support, /talk-to-someone, …):
 *  "what is this and how do I get it", ending in a next step into the app.
 *  Text in intro, topNote, sections and FAQ answers may contain links: [text](/path). */
export interface Landing {
  slug: string;
  metaTitle: string;      // <title>, under 60 chars
  description: string;    // meta description, under 160 chars
  crumb: string;
  eyebrow: string;
  title: string;          // H1
  intro: string;          // answers the search in the first two sentences
  topNote?: string;
  sections: Section[];
  faq?: Faq[];
  sources?: Source[];
  published: string;      // ISO date
  updated?: string;       // ISO date of the last content change
  reviewer?: Reviewer;
  cta: { title: string; note?: string };
}

/** Every landing page. Each one's text lives in its own file next to this one
 *  and is downloaded only on that page:
 *  { slug: 'peer-support', load: () => import('./peer-support').then(m => m.PEER_SUPPORT) } */
export const LANDINGS: { slug: string; load: () => Promise<Bi<Landing>> }[] = [
  { slug: 'peer-support', load: () => import('./peer-support').then(m => m.PEER_SUPPORT) },
];
