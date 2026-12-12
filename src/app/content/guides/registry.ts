import { Bi } from '../../core/lang.service';
import { Guide } from './guide';
import { EN_ONLY } from '../../core/en-only';

/** The hub's groups (strategy: Feelings, Getting help, Family and life). */
export type Cluster = 'feelings' | 'help' | 'life';
/** The hub shows guides grouped once there are more than this many. */
export const GROUP_AFTER = 12;

/**
 * Every guide, in the order the /guides hub shows them. To publish one:
 * add src/app/content/guides/<slug>.ts (English and Urdu) and one line here,
 * with the hub group it belongs to.
 * Routes, the hub, the sitemap and llms.txt follow from this list, and each
 * guide's text is downloaded only on its own page.
 *
 * Free support, overthinking and stress were added 12 Dec 2026 from the
 * competitor gap analysis. All guides: peer-support level, no diagnosis or
 * treatment advice, always a route to real help.
 */
export const GUIDES: { slug: string; cluster: Cluster; load: () => Promise<Bi<Guide>> }[] = [
  { slug: 'exam-stress', cluster: 'feelings', load: () => import('./exam-stress').then(m => m.GUIDE) },
  { slug: 'telling-your-parents', cluster: 'life', load: () => import('./telling-your-parents').then(m => m.GUIDE) },
  { slug: 'mental-health-helplines-pakistan', cluster: 'help', load: () => import('./mental-health-helplines-pakistan').then(m => m.GUIDE) },
  { slug: 'free-mental-health-support-pakistan', cluster: 'help', load: () => import('./free-mental-health-support-pakistan').then(m => m.GUIDE) },
  { slug: 'how-to-stop-overthinking', cluster: 'feelings', load: () => import('./how-to-stop-overthinking').then(m => m.GUIDE) },
  { slug: 'stress-kam-karne-ka-tarika', cluster: 'feelings', load: () => import('./stress-kam-karne-ka-tarika').then(m => m.GUIDE) },
  { slug: 'feeling-lonely', cluster: 'feelings', load: () => import('./feeling-lonely').then(m => m.GUIDE) },
];

/** The guides that have a page in this language (English-only ones are left out of Urdu). */
export const guidesIn = (ur: boolean) => GUIDES.filter(g => !ur || !EN_ONLY.has(`/guides/${g.slug}`));
