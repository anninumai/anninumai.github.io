export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/about/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/about/" /><p><a href="/about/">annin | Aino Kishimoto</a></p></main>);
}
