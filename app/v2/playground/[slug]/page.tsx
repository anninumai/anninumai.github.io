import { playgroundEntries } from '../../../(site)/playground/entries';
export const dynamic = 'force-static';
export function generateStaticParams() { return playgroundEntries.map((entry) => ({ slug: entry.slug })); }
export const metadata = { robots: { index: false, follow: true } };
export default async function RedirectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const target = '/playground/' + slug + '/';
  return (<main><meta httpEquiv="refresh" content={'0; url=' + target} /><p><a href={target}>annin | Aino Kishimoto</a></p></main>);
}
