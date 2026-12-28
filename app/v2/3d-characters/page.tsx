export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/3d-characters/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/3d-characters/" /><p><a href="/3d-characters/">annin | Aino Kishimoto</a></p></main>);
}
