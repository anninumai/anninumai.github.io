export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/octomorph/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/octomorph/" /><p><a href="/octomorph/">annin | Aino Kishimoto</a></p></main>);
}
