export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/x-couture/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/x-couture/" /><p><a href="/x-couture/">annin | Aino Kishimoto</a></p></main>);
}
