/** Content building blocks shared by guides and landing pages.
 *  Any text marked "rich" may contain links: [descriptive text](/path). */

export interface Section {
  h: string;
  p?: string[];        // rich
  list?: string[];     // rich
  quote?: string;      // rich
  /** A comparison table, e.g. on /mental-health-apps-pakistan. Cells are rich. */
  table?: { head: string[]; rows: string[][] };
}

/** Shown on the page and turned into FAQPage structured data. */
export interface Faq { q: string; a: string /* rich */; }

export interface Source { t: string; url: string; }

/** The clinician who signed off this page. Only with their written permission. */
export interface Reviewer {
  name: string;
  credential: string;  // e.g. "Clinical Psychologist, MS Clinical Psychology"
  url?: string;        // a public profile, if they want one linked
  date: string;        // ISO date of the review
}
