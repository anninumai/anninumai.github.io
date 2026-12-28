export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/focus-on/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/focus-on/" /><p><a href="/focus-on/">annin | Aino Kishimoto</a></p></main>);
}
