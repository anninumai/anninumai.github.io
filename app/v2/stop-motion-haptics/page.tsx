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
  'ストップモーションは、実物の質感を残したまま、現実には起こらない動きをつくれる。その一コマの動きに触覚を重ねたらどうなるか。ペンを転がす指先の感覚が、形の変化とともに、ありえない感覚へ切り替わる。操作を戻せば、映像も触覚も戻る。ありえない変形の途中を、自分の指で行き来して確かめる体験をつくった。',
  '東京大学制作展2026に出展。何度も操作する来場者、一度離れてから戻ってくる子どもたちの姿が見られた。',
  '実物らしい質感と予測できない動きが重なると、人は自分の動きと手応えの関係を確かめ直したくなる。普段は意識しない身体感覚に目を向ける入口として、触覚コンテンツを提案する。',
];

const processParagraphs = [
  'まず、チームで実際にデバイスを使い、指の動かし方によって、感じる触覚がどのくらい変わるかを確かめた。私も一緒に試しながら、感覚の違いが分かりやすい動作と、それに合う映像を考えた。',
  'そこから動作や変形の大枠をチームで決め、私は3D造形とストップモーションの撮影を担当した。制作中も実際に触って確かめながら、映像の動きと指先の感覚がつながるよう、一コマずつ調整した。',
  '世界観は「卓上の小さな不思議」。ペンやにんじんの素材感と可愛らしい動きを生かし、天板にはコンクリートに近いグレーを選択。デバイスに指を入れたまま無理なく画面を操作できるよう配置した。',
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
            title={<h1 id="project-title">Stop Motion <em>Haptics</em></h1>}
            subtitle="ありえない変形に、手触りを。"
            summary="身近なものに触れる遊びを通じて、普段は意識しない身体感覚に目を向けてもらうことを目指した。ストップモーションと触覚を組み合わせ、ペンを転がす感覚から、現実にはありえない変形の手触りへとつなげている。私は企画を担い、チームで触覚を試しながら動作や映像を考え、3D造形・撮影・展示準備まで担当した。"
            role={['企画／体験設計', 'インタラクションデザイン', 'ハプティクス／触覚', 'ストップモーション']}
            tools={['コマ撮り', '3Dプリント']}
            team="共同制作"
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
            <div className="haptics-media-pair haptics-comparison" role="group" aria-label="ペンの変形前後の比較">
              <Photo name="pen-before" />
              <Photo name="pen-after" />
            </div>
          </div>
        </section>
        <section className="wrap haptics-section haptics-gallery" aria-label="写真">
          <Photo name="exhibition" />
          <Photo name="visitor" />
        </section>
        <ProjectNavV2 current="/v2/stop-motion-haptics" />
      </main>
    </div>
  );
}
