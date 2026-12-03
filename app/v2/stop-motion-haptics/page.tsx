import { ProjectProcessPlateV2 } from '../../project-process-plate-v2';
import type { Metadata } from 'next';
import Image from 'next/image';
import { V2Header } from '../v2-header';
import { ProjectIntroV2 } from '../../project-intro-v2';
import { ProjectNavV2 } from '../../project-nav-v2';
import './stop-motion-haptics.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Stop Motion Haptics — 現実にはありえない変化を、指先でたどる触覚コンテンツ',
  description: 'ストップモーション映像と指先への触覚提示を組み合わせ、身近な物体の不可能な変形を触ってたどる体験。東京大学制作展2026に出展。',
};

const abstractParagraphs = [
  'ストップモーションは、実物の質感を残したまま、現実には起こらない動きをつくれる。その一コマに、その物ではありえない触感を重ねると、画面の中の出来事は物理的にありえないのに、触感だけは本当に指先へ伝わる「食い違い」が生まれる。この食い違いに出会うと、人は自分の指の動きと感覚の関係を確かめ直したくなる。この仮説を元に、普段は意識しない自分の身体/手元の感覚に目を向け直すコンテンツを制作。',
  '東京大学制作展2026に出展し、何度も操作する来場者、一度離れてから戻ってくる子どもたちの姿が見られた。触覚を中心に置いたコンテンツとして一般の方が楽しめる形式に成立させた。',
];

const processParagraphs = [
  'まずチームで、デバイスからどんな触覚を提示すると面白いかから構想した。実際にデバイスを試し、指の動かし方で感じ方がどう変わるかを確かめ、触覚の違いが分かりやすい動作と映像を考えた。動作と変形の大枠をチームで決め、私は3D造形とストップモーション撮影を担当した。世界観は「卓上の小さな不思議」。素材感と可愛らしい動きを生かし、天板はコンクリートに近いグレー、指を入れたまま操作できる配置にした。',
];

const photos = {
  hero: { width: 2000, height: 1333, alt: '指先に触覚デバイスを装着し、グレーの天板に収めた画面のペンを操作する様子' },
  'pen-touch': { width: 1600, height: 1067, alt: 'ペンの映像に触れる指と、指先に装着した触覚デバイスの接写' },
  'carrot-touch': { width: 1600, height: 1067, alt: '画面のにんじんを指で切る動作と触覚デバイス' },
  exhibition: { width: 1600, height: 1066, alt: '東京大学制作展2026で展示した装置全体と作品説明パネル' },
  visitor: { width: 1600, height: 1200, alt: '展示の画面をのぞき込み、触覚デバイスを指に装着してにんじんを操作する来場者' },
  'pen-before': { width: 1600, height: 900, alt: '変形前のまっすぐなペンと、画面を操作する指先' },
  'pen-after': { width: 1600, height: 900, alt: '変形後、四角い部分が連なってずれた形になった画面内のペン' },
};

function Photo({ name, priority = false }: { name: keyof typeof photos; priority?: boolean }) {
  const photo = photos[name];
  const src = `/assets/stop-motion-haptics/${name}.webp`;
  return (
    <figure className="haptics-photo">
      <a href={src} target="_blank" rel="noreferrer" aria-label={`${photo.alt}を拡大`}>
        <Image unoptimized src={src} alt={photo.alt} width={photo.width} height={photo.height}
          priority={priority} sizes="(max-width: 760px) 90vw, 780px" />
      </a>

    </figure>
  );
}

export default function StopMotionHaptics() {
  return (
    <div className="haptics-case">
      <a className="skip" href="#overview">本文へ移動</a>
      <V2Header reserveSpace />
      <main>
        <section className="hero wrap haptics-hero" aria-labelledby="project-title">
          <div className="haptics-hero-photo">
            <Photo name="hero" priority />
          </div>
          <ProjectIntroV2
            title={<h1 id="project-title">ストップモーションとピンアレイを組み合わせた触覚コンテンツ</h1>}
            subtitle="Stop Motion Haptics"
            summary={"ストップモーションと触覚を組み合わせ、身近なものに触れる遊びを通じて普段は\n意識しない身体感覚に目を向けるコンテンツを制作した。東京大学制作展2026出展。"}
            role={['企画／体験設計', 'インタラクションデザイン', 'ハプティクス／触覚', 'ストップモーション']}
            period="2026"
            tools={['コマ撮り', '3Dプリント']}
            team="4名共同制作"
            credits={[
              { label: 'ディレクション・ストップモーションアニメーション', value: '岸本安維乃' },
              { label: 'デバイス開発', value: <a href="https://x.com/Sugiduino" target="_blank" rel="noopener noreferrer">杉本隆平</a> },
              { label: '体験設計', value: <>岸本安維乃、小谷新太、<a href="https://x.com/Sugiduino" target="_blank" rel="noopener noreferrer">杉本隆平</a>、戸田圭吾</> },
            ]}
            links={[{ label: '東京大学制作展2026 公式サイト', href: 'https://www.iiiexhibition.com/i3e20' }]}
          />
        </section>
        <section className="wrap section-grid haptics-section" aria-label="アブストラクト">
          <h2 className="section-label english-heading">ABSTRACT</h2>
          <div className="haptics-copy">
            {abstractParagraphs.map((paragraph) => <p className="body-copy" key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
        <section className="wrap section-grid haptics-section haptics-process" aria-label="制作プロセス">
          <h2 className="section-label english-heading">PROCESS</h2>
          <div className="haptics-copy">
            {processParagraphs.map((paragraph) => <p className="body-copy" key={paragraph}>{paragraph}</p>)}
            <ProjectProcessPlateV2 name="haptics-testing" alt="ペンとにんじんの操作を比較した、指先の触覚と画面の動きの検証" />
            <figure className="haptics-video">
              <video autoPlay muted loop playsInline preload="metadata"
                width={1440} height={810}
                poster="/assets/stop-motion-haptics/pen-interaction-poster.webp"
                aria-label="指でペンを転がし、変形を確かめる操作の映像">
                <source src="/assets/stop-motion-haptics/pen-interaction.mp4" type="video/mp4" />
                <track kind="captions" src="/assets/stop-motion-haptics/pen-interaction.vtt"
                  srcLang="ja" label="映像の説明" />
                <a href="/assets/stop-motion-haptics/pen-interaction.mp4">操作の映像を開く</a>
              </video>
            </figure>
          </div>
        </section>
        <section className="wrap haptics-section haptics-gallery" aria-label="写真">
          <div className="haptics-media-pair haptics-comparison" role="group" aria-label="ペンの変形前後の比較">
            <Photo name="pen-before" />
            <Photo name="pen-after" />
          </div>
          <Photo name="exhibition" />
          <Photo name="visitor" />
        </section>
        <ProjectNavV2 current="/v2/stop-motion-haptics" />
      </main>
    </div>
  );
}
