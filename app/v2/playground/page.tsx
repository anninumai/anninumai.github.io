export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/playground/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/playground/" /><p><a href="/playground/">annin | Aino Kishimoto</a></p></main>);
}
