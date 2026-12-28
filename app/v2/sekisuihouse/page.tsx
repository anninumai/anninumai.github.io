export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/sekisuihouse/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/sekisuihouse/" /><p><a href="/sekisuihouse/">annin | Aino Kishimoto</a></p></main>);
}
