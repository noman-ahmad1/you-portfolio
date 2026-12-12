import { RenderMode, ServerRoute } from '@angular/ssr';

/** Every page is written out as real HTML at build time (no server needed),
 *  so search engines and WhatsApp/Facebook previews can read it. */
export const serverRoutes: ServerRoute[] = [
  { path: '**', renderMode: RenderMode.Prerender },
];
