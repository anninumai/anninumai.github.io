export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/persol/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/persol/" /><p><a href="/persol/">annin | Aino Kishimoto</a></p></main>);
}
