export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/summer/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/summer/" /><p><a href="/summer/">annin | Aino Kishimoto</a></p></main>);
}
