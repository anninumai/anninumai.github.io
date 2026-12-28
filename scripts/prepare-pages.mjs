import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';

const outputDir = new URL('../dist/client/', import.meta.url);

async function prepareRoutes(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isDirectory()) {
      await prepareRoutes(new URL(`./${entry.name}/`, directory));
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    if (entry.name === 'index.html' || entry.name === '404.html') continue;

    const routeName = entry.name.slice(0, -'.html'.length);
    const routeDir = new URL(`./${routeName}/`, directory);
    await mkdir(routeDir, { recursive: true });
    await copyFile(new URL(entry.name, directory), new URL('index.html', routeDir));
  }
}

// vinextは app/sitemap.ts から sitemap.xml を生成しないため、ここで作る。
// Playground記事は entries.ts の slug から自動で入る。
async function writeSitemap() {
  const entriesSource = await readFile(
    new URL('../app/(site)/playground/entries.ts', import.meta.url),
    'utf8',
  );
  const playgroundRoutes = [...entriesSource.matchAll(/slug: '([^']+)'/g)].map(
    (match) => `/playground/${match[1]}/`,
  );
  const routes = [
    '/',
    '/about/',
    '/projects/',
    '/playground/',
    ...playgroundRoutes,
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
  const urls = routes
    .map((route) => `  <url><loc>https://anninumai.github.io${route}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await writeFile(new URL('./sitemap.xml', outputDir), xml);
}

await prepareRoutes(outputDir);
await writeSitemap();
console.log('Prepared extensionless route directories for GitHub Pages.');
