export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/ryusei-wave/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/ryusei-wave/" /><p><a href="/ryusei-wave/">annin | Aino Kishimoto</a></p></main>);
}
