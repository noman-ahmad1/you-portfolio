/**
 * Guides: plain-language articles that answer what people search for.
 * Peer-support level only: no diagnosis, no treatment advice, and every guide
 * points to real help. Helpline numbers match the app's "Get help now" list
 * (help_view.dart). Have the clinical lead review before promoting widely.
 */
import { Faq, Reviewer, Section, Source } from '../types';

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
