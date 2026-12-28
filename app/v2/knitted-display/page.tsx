export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/knitted-display/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/knitted-display/" /><p><a href="/knitted-display/">annin | Aino Kishimoto</a></p></main>);
}
