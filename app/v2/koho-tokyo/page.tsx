export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/koho-tokyo/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/koho-tokyo/" /><p><a href="/koho-tokyo/">annin | Aino Kishimoto</a></p></main>);
}
