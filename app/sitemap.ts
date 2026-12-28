import type { MetadataRoute } from 'next';
import { playgroundEntries } from './(site)/playground/entries';

export const dynamic = 'force-static';

const base = 'https://anninumai.github.io';

const routes = [
  '/',
  '/about/',
  '/projects/',
  '/playground/',
  ...playgroundEntries.map((entry) => `/playground/${entry.slug}/`),
  '/3d-characters/',
  '/focus-on/',
  '/iii-exhibition-beginning/',
  '/iii-exhibition-main/',
  '/knitted-display/',
  '/knitted-vj-system/',
  '/koho-tokyo/',
  '/lens/',
  '/minnade-shiritai/',
  '/octomorph/',
  '/persol/',
  '/rain-clock/',
  '/ryusei-wave/',
  '/sekisuihouse/',
  '/stop-motion-haptics/',
  '/summer/',
  '/x-couture/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${base}${route}` }));
}
