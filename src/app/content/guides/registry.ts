import { Bi } from '../../core/lang.service';
import { Guide } from './guide';

/**
 * Every guide, in the order the /guides hub shows them. To publish one:
 * add src/app/content/guides/<slug>.ts (English and Urdu) and one line here.
 * Routes, the hub, the sitemap and llms.txt follow from this list, and each
 * guide's text is downloaded only on its own page.
 *
 * Free support, overthinking and stress were added 12 Dec 2026 from the
 * competitor gap analysis. All guides: peer-support level, no diagnosis or
 * treatment advice, always a route to real help.
 */
export const GUIDES: { slug: string; load: () => Promise<Bi<Guide>> }[] = [
  { slug: 'exam-stress', load: () => import('./exam-stress').then(m => m.GUIDE) },
  { slug: 'telling-your-parents', load: () => import('./telling-your-parents').then(m => m.GUIDE) },
  { slug: 'mental-health-helplines-pakistan', load: () => import('./mental-health-helplines-pakistan').then(m => m.GUIDE) },
  { slug: 'free-mental-health-support-pakistan', load: () => import('./free-mental-health-support-pakistan').then(m => m.GUIDE) },
  { slug: 'how-to-stop-overthinking', load: () => import('./how-to-stop-overthinking').then(m => m.GUIDE) },
  { slug: 'stress-kam-karne-ka-tarika', load: () => import('./stress-kam-karne-ka-tarika').then(m => m.GUIDE) },
];
