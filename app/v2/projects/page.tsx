export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/projects/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/projects/" /><p><a href="/projects/">annin | Aino Kishimoto</a></p></main>);
}
