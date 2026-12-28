export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/knitted-vj-system/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/knitted-vj-system/" /><p><a href="/knitted-vj-system/">annin | Aino Kishimoto</a></p></main>);
}
