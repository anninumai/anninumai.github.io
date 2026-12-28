export const dynamic = 'force-static';
export const metadata = { robots: { index: false, follow: true }, alternates: { canonical: 'https://anninumai.github.io/iii-exhibition-beginning/' } };
export default function RedirectPage() {
  return (<main><meta httpEquiv="refresh" content="0; url=/iii-exhibition-beginning/" /><p><a href="/iii-exhibition-beginning/">annin | Aino Kishimoto</a></p></main>);
}
