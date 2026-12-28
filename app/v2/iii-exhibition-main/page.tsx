export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/iii-exhibition-main/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/iii-exhibition-main/" /><p><a href="/iii-exhibition-main/">annin | Aino Kishimoto</a></p></main>);
}
