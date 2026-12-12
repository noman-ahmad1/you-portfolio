import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home.page';
import { guidesIn } from './content/guides/registry';
import { LANDINGS } from './content/landing/landing';
import { EN_ONLY } from './core/en-only';

/** Every page exists twice, /story in English and /ur/story in Urdu, except the few in EN_ONLY. */
const pages = (ur: boolean): Routes => [
  { path: '', component: HomePage },
  { path: 'how-it-works', loadComponent: () => import('./pages/how/how.page').then(m => m.HowPage) },
  { path: 'story', loadComponent: () => import('./pages/story/story.page').then(m => m.StoryPage) },
  { path: 'listeners', loadComponent: () => import('./pages/listeners/listeners.page').then(m => m.ListenersPage) },
  { path: 'organisations', loadComponent: () => import('./pages/orgs/orgs.page').then(m => m.OrgsPage) },
  { path: 'fund', loadComponent: () => import('./pages/fund/fund.page').then(m => m.FundPage) },
  { path: 'investors', loadComponent: () => import('./pages/investors/investors.page').then(m => m.InvestorsPage) },
  { path: 'privacy', loadComponent: () => import('./pages/privacy/privacy.page').then(m => m.PrivacyPage) },
  // Guides: each one's text is fetched (and pre-rendered) only for its own page; the hub fetches them all.
  { path: 'guides', resolve: { guides: () => Promise.all(guidesIn(ur).map(g => g.load())) }, loadComponent: () => import('./pages/guides/guides.page').then(m => m.GuidesPage) },
  ...guidesIn(ur).map(g => ({ path: `guides/${g.slug}`, resolve: { guide: g.load }, loadComponent: () => import('./pages/guides/guide.page').then(m => m.GuidePage) })),
  // Landing pages at the root; each one's text is fetched (and pre-rendered) only for its own page.
  ...LANDINGS.filter(l => !ur || !EN_ONLY.has(`/${l.slug}`)).map(l => ({ path: l.slug, resolve: { content: l.load }, loadComponent: () => import('./pages/landing/landing.page').then(m => m.LandingPage) })),
  // Pre-rendered as 404.html; Firebase serves it with a real 404 status.
  { path: '404', loadComponent: () => import('./pages/not-found/not-found.page').then(m => m.NotFoundPage) },
  // Old addresses from the previous site.
  { path: 'journey', redirectTo: 'story' },
  { path: 'partner', redirectTo: 'organisations' },
  { path: 'volunteers', redirectTo: 'listeners' },
  { path: 'universities', redirectTo: 'organisations' },
];

const notFound = { path: '**', loadComponent: () => import('./pages/not-found/not-found.page').then(m => m.NotFoundPage) };

export const routes: Routes = [
  { path: 'ur', children: [...pages(true), notFound] },
  { path: '', children: pages(false) },
  notFound,
];
