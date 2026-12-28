export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/rain-clock/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/rain-clock/" /><p><a href="/rain-clock/">annin | Aino Kishimoto</a></p></main>);
}
