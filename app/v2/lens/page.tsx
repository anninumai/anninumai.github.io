export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/lens/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/lens/" /><p><a href="/lens/">annin | Aino Kishimoto</a></p></main>);
}
