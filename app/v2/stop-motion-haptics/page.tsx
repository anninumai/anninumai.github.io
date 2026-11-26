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

const sections = [
  {
    id: 'approach', label: 'CONCEPT / APPROACH',
    paragraphs: [
      '実物の質感を残したまま、現実には起こらない動きをつくれるストップモーション。その一コマずつの動きに触覚を重ねれば、「時間の手触り」のような体験をつくれるのではないかと考えました。',
      '身近なペンを転がす感覚から始まり、形が変わるにつれて指先の刺激の位置も変化します。操作を戻せば、映像と触覚も戻る。ありえない変形の途中を、自分の指で行き来して確かめられる構成にしました。',
    ],
  },
  {
    id: 'process', label: 'DESIGN / PROCESS',
    paragraphs: [
      'まず、チームで実際にデバイスを使い、指の動かし方によって、感じる触覚がどのくらい変わるかを確かめました。私も一緒に試しながら、感覚の違いが分かりやすい動作と、それに合う映像を考えました。',
      'そこから動作や変形の大枠をチームで決め、私は3D造形とストップモーションの撮影を担当しました。制作中も実際に触って確かめながら、映像の動きと指先の感覚がつながるよう、一コマずつ調整しました。',
      '世界観は「卓上の小さな不思議」。ペンやにんじんの素材感と可愛らしい動きを生かし、天板にはコンクリートに近いグレーを選択。デバイスに指を入れたまま無理なく画面を操作できるよう配置しました。',
    ],
  },
  {
    id: 'role', label: 'MY ROLE',
    paragraphs: [
      'ファーストオーサーとして、企画・構想と仮説づくりを担当しました。チームで触覚を試す段階から関わり、どんな動作や映像なら感覚の違いが伝わるかを一緒に考えました。',
      '変形する立体の3Dデータ作成・3Dプリント、撮影準備、ストップモーションの撮影と動きの調整、展示準備まで担当しました。触覚デバイスの開発と、制作の段取り・メンバー間の調整は杉本さんが中心となって進めました。',
    ],
  },
  {
    id: 'exhibition', label: 'EXHIBITION / OBSERVATION',
    paragraphs: [
      '東京大学制作展2026に出展。何度も操作する来場者や、一度離れてから戻って遊ぶ子どもたちの姿が見られました。身近な動作を入口に、繰り返し触って楽しめる作品を届けられたことに手応えを感じました。',
    ],
  },
  {
    id: 'discussion', label: 'DISCUSSION / NEXT',
    paragraphs: [
      '実物らしい質感と予測できない動きが重なることで、自分の動きと手応えの関係を確かめ直したくなるのではないか。展示での反復操作から生まれた仮説です。微細な揺れやコマ間の引っかかりが、重さや抵抗感、操作への意識にどう関わるかは、今後確かめたい問いです。',
      '遊びや表現を通じて、普段は意識しない身体感覚や素材との関係に目を向ける。人の感性をデジタル上で捉え、広げる制作へとつなげていきます。',
    ],
  },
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

function Photo({ name, caption, priority = false }: { name: keyof typeof photos; caption?: string; priority?: boolean }) {
  const photo = photos[name];
  const src = `/assets/stop-motion-haptics/${name}.webp`;
  return (
    <figure className="haptics-photo">
      <a href={src} target="_blank" rel="noreferrer" aria-label={`${photo.alt}を拡大`}>
        <Image unoptimized src={src} alt={photo.alt} width={photo.width} height={photo.height}
          priority={priority} sizes="(max-width: 760px) 90vw, 780px" />
      </a>
      {caption && <figcaption>{caption}</figcaption>}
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
            summary="身近なものに触れる遊びを通じて、普段は意識しない身体感覚に目を向けてもらうことを目指しました。ストップモーションと触覚を組み合わせ、ペンを転がす感覚から、現実にはありえない変形の手触りへとつなげています。私は企画を担い、チームで触覚を試しながら動作や映像を考え、3D造形・撮影・展示準備まで担当しました。"
            role={['企画・コンセプト', '触覚の探索・体験設計', 'ストップモーション', '3Dモデリング']}
            tools={['コマ撮り', '3Dプリント']}
            team="共同制作"
          />
        </section>
        {sections.map((section) => (
          <section className="wrap section-grid haptics-section" id={section.id} key={section.id} aria-labelledby={`${section.id}-heading`}>
            <h2 className="section-label english-heading" id={`${section.id}-heading`}>{section.label}</h2>
            <div className="haptics-copy">
              {section.paragraphs.map((paragraph) => <p className="body-copy" key={paragraph}>{paragraph}</p>)}
              {section.id === 'approach' && (
                <>
                <figure className="haptics-video">
                  <video controls muted loop playsInline preload="metadata"
                    width={1440} height={810}
                    poster="/assets/stop-motion-haptics/pen-interaction-poster.webp"
                    aria-label="指でペンを転がし、変形を確かめる操作の映像"
                    aria-describedby="pen-video-caption">
                    <source src="/assets/stop-motion-haptics/pen-interaction.mp4" type="video/mp4" />
                    <track kind="captions" src="/assets/stop-motion-haptics/pen-interaction.vtt"
                      srcLang="ja" label="映像の説明" />
                    <a href="/assets/stop-motion-haptics/pen-interaction.mp4">操作の映像を開く</a>
                  </video>
                  <figcaption id="pen-video-caption">指で転がすと、ペンの形が変わる。動かしながら変化を確かめる操作の様子。</figcaption>
                </figure>
                <div className="haptics-media-pair haptics-comparison" role="group" aria-label="ペンの変形前後の比較">
                  <Photo name="pen-before" caption="変形前：まっすぐなペンを転がす。" />
                  <Photo name="pen-after" caption="変形後：形の変化に合わせ、刺激の位置も変わる。" />
                </div>
                </>
              )}
              {section.id === 'process' && (
                <div className="haptics-media-pair">
                  <Photo name="pen-touch" caption="指先にデバイスを装着したまま、画面を操作。" />
                  <Photo name="carrot-touch" caption="にんじんを切る動作を、映像と触覚で体験。" />
                </div>
              )}
              {section.id === 'exhibition' && (
                <>
                <div className="haptics-exhibition-photos">
                  <Photo name="exhibition" caption="東京大学制作展2026での展示。" />
                  <Photo name="visitor" caption="画面をのぞき込み、指先で操作する来場者。" />
                </div>
                <div className="haptics-exhibition">
                  <dl>
                    <div><dt>会期</dt><dd>2026年11月12日（木）〜11月16日（月）</dd></div>
                    <div><dt>会場</dt><dd>東京大学 本郷キャンパス 工学部2号館</dd></div>
                    <div><dt>主催</dt><dd>東京大学大学院情報学環・学際情報学府</dd></div>
                  </dl>
                  <a href="https://www.iiiexhibition.com/i3e20" target="_blank" rel="noreferrer">東京大学制作展2026 公式サイト ↗</a>
                </div>
                </>
              )}
            </div>
          </section>
        ))}
        <ProjectNavV2 current="/v2/stop-motion-haptics" />
      </main>
    </div>
  );
}
