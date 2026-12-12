import { Faq, Reviewer } from '../content/types';
import { plainRich } from './rich-text';
import { SITE } from './seo.service';

/** schema.org pieces shared by guides and landing pages. */

export function faqPage(faq: Faq[], lang: string) {
  return {
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plainRich(f.a) } })),
  };
}

/** reviewedBy + lastReviewed, for a WebPage node. */
export function reviewed(r: Reviewer) {
  return {
    reviewedBy: { '@type': 'Person', name: r.name, jobTitle: r.credential, ...(r.url ? { url: r.url } : {}) },
    lastReviewed: r.date,
  };
}

export const ORG = { '@id': `${SITE}/#org` };
export const WEBSITE = { '@id': `${SITE}/#website` };
