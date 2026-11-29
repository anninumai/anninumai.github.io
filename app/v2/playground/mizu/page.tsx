import type { Metadata } from 'next';
import { V2Header } from '../../v2-header';
import '../playground.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: '-°C — Playground',
  description: '家の前でホースの水飛沫を撮った、22秒の動画。',
};

export default function PlaygroundMizuPage() {
  return (
    <div className="playground-page">
      <a className="skip" href="#playground-main">本文へ移動</a>
      <V2Header />
      <main id="playground-main" className="wrap playground-main playground-detail">
        <p className="playground-toindex"><a href="/v2/playground/">← Playground</a></p>

        <article className="playground-entry">
          <p className="playground-entry-meta">家の前 — ホースの水を撮った動画</p>
          <h1 className="playground-entry-title">-°C</h1>
          <figure className="playground-photo playground-photo-wide playground-photo-half">
            <video src="/assets/playground/mizu.mp4" poster="/assets/playground/mizu-poster.webp" autoPlay muted loop playsInline controls width={828} height={510} />
          </figure>
          <div className="playground-body">
            <p>とても暑かった。溶けそうで、涼しくなるものってなんだ、水〜！</p>
          </div>
          <div className="playground-body">
            <p>家の前。ホース。水。</p>
            <p>ホースの口をつまむと、水は星みたいに散らばって、<br />太陽に反射して、いきいき煌めいていた。</p>
          </div>
          <div className="playground-body">
            <p>水の向こうで緑と青空がにじむ。</p>
            <p>分からなくてもいい。綺麗だ、涼しい。</p>
            <p>知ることは、感じることの半分も重要ではない。</p>
          </div>
        </article>

        <p className="playground-back"><a href="/v2/playground/">← Playground</a></p>
      </main>
    </div>
  );
}
