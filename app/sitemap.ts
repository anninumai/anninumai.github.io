import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const base = 'https://anninumai.github.io';

const routes = [
  '/v2/',
  '/v2/about/',
  '/v2/projects/',
  '/v2/playground/',
  '/v2/playground/nagano/',
  '/v2/playground/yatsugatake/',
  '/v2/playground/shioiri/',
  '/v2/playground/mizu/',
  '/v2/3d-characters/',
  '/v2/focus-on/',
  '/v2/iii-exhibition-beginning/',
  '/v2/iii-exhibition-main/',
  '/v2/knitted-display/',
  '/v2/knitted-vj-system/',
  '/v2/koho-tokyo/',
  '/v2/lens/',
  '/v2/minnade-shiritai/',
  '/v2/octomorph/',
  '/v2/persol/',
  '/v2/rain-clock/',
  '/v2/ryusei-wave/',
  '/v2/sekisuihouse/',
  '/v2/stop-motion-haptics/',
  '/v2/summer/',
  '/v2/x-couture/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${base}${route}` }));
}
