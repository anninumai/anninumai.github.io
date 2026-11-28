import type { Metadata } from 'next';
import Image from 'next/image';
import { V2Header } from '../v2/v2-header';
import { ProjectNavV2 } from '../project-nav-v2';
import { ProjectIntroV2 } from '../project-intro-v2';
import '../lens/lens.css';
import './lens-v2.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Lens — Memory Maker — 記憶提供サービス',
  description:
    '存在しない人生の記憶をデザインしてくれるサービス、Memory Maker。',
};

function Label({ children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{children}</span>
    </div>
  );
}

function LensImage({
  id,
  alt,
  eager = false,
}: {
  id: string;
  alt: string;
  eager?: boolean;
}) {
  const dimensions: Record<string, { width: number; height: number }> = {
    '1': { width: 2048, height: 576 },
    '2': { width: 7680, height: 4320 },
    '4': { width: 2048, height: 1152 },
  };
  const { width, height } = dimensions[id];

  return (
    <figure className={`lens-v2-image${id === '4' ? ' project-process-media' : ''}`}>
      <a
        href={`/assets/lens/${id}.webp`}
        target="_blank"
        rel="noreferrer"
        aria-label={`${alt}を拡大`}
      >
        <Image
          src={`/assets/lens/${id}.webp`}
          alt={alt}
          width={width}
          height={height}
          priority={eager}
        />
      </a>

    </figure>
  );
}

export default function LensV2() {
  return (
    <div className="lens-v2-case">
      <a className="skip" href="#overview">
        本文へ移動
      </a>

      <V2Header reserveSpace />

      <main>
        <section className="hero wrap lens-v2-hero" aria-labelledby="project-title">
          <LensImage
            id="2"
            alt="Lensの提案資料。生成された情景と、その体験に近づく行動を表示する画面"
            eager
          />
          <ProjectIntroV2
            title={<h1 id="project-title">Lens — <strong>Memory Maker</strong></h1>}
            subtitle="存在しない人生の記憶をデザインしてくれるサービス"
            summary="存在しない人生の情景を、写真と日記によって本人の記憶として成立させるサービスプロトタイプ。生成された情景だけでなく、届くまでの時間、選ぶ操作、アルバムへの蓄積まで、記憶が自分のものとして受け取られる前後の体験を設計した。"
            role={['サービスデザイン', 'UX・UIデザイン', '感性デザイン', '記憶']}
            periodLabel="採択プログラム"
            period="QWSチャレンジ第22期"
            tools={['Figma', 'Claude Code', 'Generative Image', 'Prototype']}
            team="Project Lens"
            credits={[
              { label: 'プロジェクト', value: 'Project Lens' },
              { label: 'リサーチ・コンセプト・体験設計', value: 'Aino Kishimoto' },
              { label: '採択プログラム', value: 'QWSチャレンジ第22期' },
            ]}
          />
        </section>

        <section className="wrap section-grid lens-v2-abstract" id="abstract">
          <Label n="01">ABSTRACT</Label>
          <div>
            <p className="body-copy">
              存在しない人生の記憶を、本人の記憶として成立させるサービスをつくった。生成した情景を情報として説明するのではなく、写真と日記による「記憶」として届けることで、まだ選んでいない人生を実感を伴って感じられるのではないかと考えた。
            </p>
            <p className="body-copy">
              QWSチャレンジ第22期に採択され、2つのプロトタイプを制作、約10人に体験してもらった。画像だけでは自分の記憶として受け取りにくいという反応が得られ、記憶の形成そのものは検証できていない。一方で、自分であり自分でないというずれが、現在の自分から距離を取り、別の可能性を客観視する入口になる可能性が見えた。
            </p>
          </div>
        </section>

        <section className="wrap section-grid lens-v2-mechanism" id="mechanism">
          <Label n="02">INTERFACE</Label>
          <div>
            <p className="lens-v2-kicker">HOW THE MEMORY IS FORMED</p>
            <p className="body-copy lens-v2-section-intro">
              生成された情景の記憶としての実在感を高め、自分自身の経験として知覚させるために、インターフェースには二つの仕組みを用いた。
            </p>

            <ol className="lens-v2-principles">
              <li>
                <span>01</span>
                <h3>写真アルバムのメンタルモデル</h3>
                <p>
                  写真アルバムの経験した出来事を記憶として残すメンタルモデルによって、提示された情景をすでに起きた「自分の記録」として受け取らせる。
                </p>
              </li>
              <li>
                <span>02</span>
                <h3>描かれていない物語の補完</h3>
                <p>
                  断片的な写真と日記から、描かれていない前後の出来事を本人に想像させる。
                </p>
              </li>
            </ol>

            <p className="lens-v2-statement">
              本人が余白を補完することで、自分だけの記憶として情景を立ち上げる設計である。
            </p>

            <LensImage
              id="1"
              alt="Lensの写真日記、アルバム、行動提案のUI"
            />

            <aside className="lens-v2-inspiration">
              <span className="eyebrow">INSPIRATION</span>
              <p>
                『カイバ』に描かれる、記憶をデータとして保存し、売買できる世界観に着想を得た。作中では、記憶は円錐形のデータチップに保存され、頭部に差し込むことで、その人の記憶として働く。Lensでは、外部から与えられた情景が自分の記憶として働くという仕組みを、まだ選んでいない人生の記憶を生成し、受け取る体験へ置き換えた。
              </p>
              <a href="https://www.bunka.go.jp/j-mediaarts-festival/award/single/kaiba/index.html" target="_blank" rel="noopener noreferrer">『カイバ』作品情報 ↗</a>
            </aside>
          </div>
        </section>

        <section className="wrap section-grid lens-v2-outcome" id="outcome">
          <Label n="03">PROTOTYPE</Label>
          <div>
            <LensImage
              id="4"
              alt="QWSチャレンジ期間に行った二つのプロトタイプとフィードバックの記録"
            />
          </div>
        </section>

        <ProjectNavV2 current="/v2/lens" />
      </main>

    </div>
  );
}
