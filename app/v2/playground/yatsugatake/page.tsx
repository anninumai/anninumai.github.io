import type { Metadata } from 'next';
import { V2Header } from '../../v2-header';
import '../playground.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: '山頂に立つと、なぜ声が出なくなるのか｜annin 岸本安維乃',
  description: '会社の先輩に誘われて登った、八ヶ岳での初めての登山の記録。 annin（岸本安維乃）のPlayground。',
  alternates: { canonical: 'https://anninumai.github.io/v2/playground/yatsugatake/' },
  openGraph: {
    title: '山頂に立つと、なぜ声が出なくなるのか｜annin 岸本安維乃',
    description: '会社の先輩に誘われて登った、八ヶ岳での初めての登山の記録。 annin（岸本安維乃）のPlayground。',
    url: 'https://anninumai.github.io/v2/playground/yatsugatake/',
    siteName: 'annin｜岸本安維乃 Aino Kishimoto',
    images: [{ url: '/assets/playground/yatsugatake-summit.webp', alt: '八ヶ岳の稜線と、遠くに重なる山並み' }],
    locale: 'ja_JP',
    type: 'article',
    authors: ['岸本安維乃'],
  },
};

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '山頂に立つと、なぜ声が出なくなるのか',
  description: '会社の先輩に誘われて登った、八ヶ岳での初めての登山の記録。 annin（岸本安維乃）のPlayground。',
  image: 'https://anninumai.github.io/assets/playground/yatsugatake-summit.webp',
  author: {
    '@type': 'Person',
    '@id': 'https://anninumai.github.io/v2/about/#person',
    name: '岸本安維乃',
    alternateName: ['annin', 'Aino Kishimoto'],
  },
  mainEntityOfPage: 'https://anninumai.github.io/v2/playground/yatsugatake/',
  inLanguage: 'ja',
};

export default function PlaygroundYatsugatakePage() {
  return (
    <div className="playground-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <a className="skip" href="#playground-main">本文へ移動</a>
      <V2Header />
      <main id="playground-main" className="wrap playground-main playground-detail">
        <p className="playground-toindex"><a href="/v2/playground/">← Playground</a></p>

        <article className="playground-entry">
          <p className="playground-entry-meta">八ヶ岳 — 会社の先輩と、日本で初めての登山</p>
          <h1 className="playground-entry-title">山頂に立つと、なぜ声が出なくなるのか</h1>
          <figure className="playground-photo playground-photo-wide">
            <img src="/assets/playground/yatsugatake-summit.webp" alt="八ヶ岳の稜線と、遠くに重なる山並み" width={1108} height={738} />
          </figure>
          <div className="playground-body">
            <p>会社の先輩に誘われて、八ヶ岳に登った。山が大好きで、写真を撮る先輩だ。私にとって、日本で初めての登山だった。</p>
            <p>登っている間は、一歩ずつ自分の足で進むしかない。でも、こんなところまで自分の足で来られるんだ、という実感が少しずつ湧いてきた。途中では、氷河期から生き残ってきた高山植物に出会い、天然の温泉に触れた。</p>
          </div>
          <div className="playground-photo-pair">
            <figure className="playground-photo">
              <img src="/assets/playground/yatsugatake-bark.webp" alt="手に取った白樺の樹皮" width={1200} height={2134} loading="lazy" />
            </figure>
            <figure className="playground-photo">
              <img src="/assets/playground/yatsugatake-tree.webp" alt="苔むした森で、曲がって伸びる木" width={1200} height={1600} loading="lazy" />
            </figure>
          </div>
          <div className="playground-body">
            <p>山頂に立つと、北アルプス、御嶽山、諏訪湖、南アルプスまでが一望できた。ああ、この山脈の分だけ、美しさがあるんだ。目頭が熱くなって、声にならない叫びに、喉の奥が熱くなった。</p>
          </div>
          <div className="playground-photo-pair">
            <figure className="playground-photo">
              <img src="/assets/playground/yatsugatake-stream.webp" alt="苔のあいだを流れる、乳青色の温泉の流れ" width={1200} height={2132} loading="lazy" />
            </figure>
            <figure className="playground-photo">
              <img src="/assets/playground/yatsugatake-cairn.webp" alt="山頂に積まれた石と、遠くの山並み" width={1108} height={1477} loading="lazy" />
            </figure>
          </div>
        </article>

        <p className="playground-back"><a href="/v2/playground/">← Playground</a></p>
      </main>
    </div>
  );
}
