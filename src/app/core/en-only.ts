/**
 * Pages that are live in English only, because their Urdu text isn't written yet.
 * They get no /ur route, no Urdu alternate (page head and sitemap), no card on /ur/guides,
 * and the language switch on them goes to the Urdu home page.
 * To publish the Urdu version: replace the page's TODO-URDU copy, then remove its path here.
 */
export const EN_ONLY = new Set<string>(['/peer-support', '/guides/feeling-lonely']);
