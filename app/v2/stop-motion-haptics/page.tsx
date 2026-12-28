export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/stop-motion-haptics/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/stop-motion-haptics/" /><p><a href="/stop-motion-haptics/">annin | Aino Kishimoto</a></p></main>);
}
