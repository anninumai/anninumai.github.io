export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/minnade-shiritai/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/minnade-shiritai/" /><p><a href="/minnade-shiritai/">annin | Aino Kishimoto</a></p></main>);
}
