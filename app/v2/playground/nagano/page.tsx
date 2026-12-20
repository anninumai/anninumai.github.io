import type { Metadata } from 'next';
import { V2Header } from '../../v2-header';
import '../playground.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: '自然、夢中。｜annin 岸本安維乃',
  description: '長野の古民家で、複数の親子が一緒に暮らす滞在をサポートした記録。 annin（岸本安維乃）のPlayground。',
  alternates: { canonical: 'https://anninumai.github.io/v2/playground/nagano/' },
  openGraph: {
    title: '自然、夢中。｜annin 岸本安維乃',
    description: '長野の古民家で、複数の親子が一緒に暮らす滞在をサポートした記録。 annin（岸本安維乃）のPlayground。',
    url: 'https://anninumai.github.io/v2/playground/nagano/',
    siteName: 'annin｜岸本安維乃 Aino Kishimoto',
    images: [{ url: '/assets/playground/nagano-field.webp', alt: '長野の野山を背に、野外で集まる親子たち' }],
    locale: 'ja_JP',
    type: 'article',
    authors: ['岸本安維乃'],
  },
};

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '自然、夢中。',
  description: '長野の古民家で、複数の親子が一緒に暮らす滞在をサポートした記録。 annin（岸本安維乃）のPlayground。',
  image: 'https://anninumai.github.io/assets/playground/nagano-field.webp',
  author: {
    '@type': 'Person',
    '@id': 'https://anninumai.github.io/v2/about/#person',
    name: '岸本安維乃',
    alternateName: ['annin', 'Aino Kishimoto'],
  },
  mainEntityOfPage: 'https://anninumai.github.io/v2/playground/nagano/',
  inLanguage: 'ja',
};

export default function PlaygroundNaganoPage() {
  return (
    <div className="playground-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <a className="skip" href="#playground-main">本文へ移動</a>
      <V2Header />
      <main id="playground-main" className="wrap playground-main playground-detail">
        <p className="playground-toindex"><a href="/v2/playground/">← Playground</a></p>

        <article className="playground-entry">
          <p className="playground-entry-meta">長野・古民家 — 友人の事業の試作運営サポート</p>
          <h1 className="playground-entry-title">自然、夢中。</h1>
          <figure className="playground-photo playground-photo-wide">
            <img src="/assets/playground/nagano-field.webp" alt="長野の野山を背に、野外で集まる親子たち" width={2048} height={1365} />
          </figure>
          <div className="playground-body">
            <p>友達が始めた事業の試作運営のサポートとして、長野の山あいの古民家へ滞在した。集まったのは、都会で子育てをする複数の親子。朝は外で火を起こすところから始まり、大きな鍋を囲んでみんなでごはんを作る。子どもたちは食べ終わるなり外へ飛び出していき、野山を走り回ってのびのびとしていた。森では丸太と木槌を手に、大人と一緒に遊具を組み立て、休憩にはりんごを丸ごと齧って笑う。</p>
          </div>
          <figure className="playground-photo playground-photo-wide">
            <img src="/assets/playground/nagano-kids.webp" alt="藁の山に向かって歩く3人の子どもたち" width={1108} height={800} loading="lazy" />
          </figure>
          <div className="playground-body">
            <p>不思議だったのは、親が「してあげる側」だという感覚が、その場では消えていたことだ。大人も夢中になって遊び、火のそばでは都会に住む親同士の悩みがぽつぽつと語られていた。色々な親子の形をそばで見ているうちに、子育ての大変さと親たちのたくましさを、ほんの少しだけ垣間見た気がした。数日が過ぎるころには、そこは初めて来たはずの場所なのに、休息の、帰れる場所になっていた。</p>
          </div>
          <figure className="playground-photo playground-photo-wide">
            <img src="/assets/playground/nagano-forest.webp" alt="杉林の中で木の遊具を組み立てる親子" width={2048} height={1365} loading="lazy" />
          </figure>
          <div className="playground-photo-pair">
            <figure className="playground-photo">
              <img src="/assets/playground/nagano-apple.webp" alt="古民家の中でりんごを丸ごと齧る子ども" width={2048} height={1365} loading="lazy" />
            </figure>
            <figure className="playground-photo">
              <img src="/assets/playground/nagano-meal.webp" alt="外で焼きたてのものを頬張る親子" width={2048} height={1365} loading="lazy" />
            </figure>
          </div>
        </article>

        <p className="playground-back"><a href="/v2/playground/">← Playground</a></p>
      </main>
    </div>
  );
}
