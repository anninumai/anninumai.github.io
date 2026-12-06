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
    'issue-access': { width: 2048, height: 1152 },
    'app-usage': { width: 1024, height: 576 },
    'interface-mechanisms': { width: 5476, height: 3100 },
    'exhibition-1': { width: 2000, height: 1333 },
    'exhibition-2': { width: 2000, height: 1333 },
    'exhibition-3': { width: 2000, height: 1333 },
    'exhibition-4': { width: 2000, height: 1333 },
    'exhibition-5': { width: 2000, height: 1333 },
    'exhibition-6': { width: 2000, height: 1333 },
    'exhibition-7': { width: 2000, height: 1333 },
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
            title={<h1 id="project-title">存在しない人生の記憶をデザインしてくれるサービス</h1>}
            subtitle="Lens — Memory Maker"
            summary={"存在しない人生の情景を、本人の記憶として成立させるサービスプロトタイプ。\nShibuya QWS Challenge第22期に採択され、2種のプロトタイプを制作・検証した。"}
            role={['サービスデザイン', 'UX・UIデザイン', '感性デザイン', 'AI', '記憶']}
            period="2025.02–04"
            tools={['Figma', 'Claude Code', 'Generative Image', 'Prototype']}
            team="Project Lens"
            credits={[
              { label: 'プロジェクト', value: 'Project Lens' },
              { label: 'ディレクション・リサーチ・コンセプト・体験設計', value: 'Aino Kishimoto' },
              { label: 'システム実装・生成AIチューニング・アーキテクチャ設計', value: 'Shuhey Koyama' },
              { label: '採択プログラム', value: 'QWSチャレンジ第22期' },
            ]}
          />
        </section>

        <section className="wrap section-grid lens-v2-abstract" id="abstract">
          <Label n="01">ABSTRACT</Label>
          <div>
            <p className="body-copy">
              生成AIによって、存在しない情景を写真のように作れるようになった。この仕組みで作った情景を、情報ではなく「記憶」として届けたら、まだ選んでいない人生を自分のこととして感じられるのではないか。本プロジェクトでは、存在しない人生の情景を本人の記憶として成立させるサービスプロトタイプを制作した。生成した情景を、写真と日記による記憶の形で届ける方法をとり、QWSチャレンジ第22期に採択され、2つのプロトタイプを制作、約10人に体験してもらった。画像だけでは自分の記憶として受け取りにくいという反応が得られた一方で、自分であり自分でないというずれが、現在の自分から距離を取り、別の可能性を客観視する入口になる可能性が見えた。体験設計については、東京大学の畑田教授からもフィードバックを受けた。
            </p>
          </div>
        </section>

        <section className="wrap section-grid lens-v2-issue" id="issue">
          <Label n="02">ISSUE</Label>
          <div>
            <LensImage
              id="issue-access"
              alt="心の傷や身体の制約によって、体験そのものが届かない人がいるという課題を示す資料"
            />
            <p className="lens-v2-reference-links">
              <a className="lens-v2-source-link" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4169235/" target="_blank" rel="noopener noreferrer">Kawakami, N., et al. &amp; The World Mental Health Survey Japan. ↗</a>
              <a className="lens-v2-source-link" href="https://www.fukushi.metro.tokyo.lg.jp/kiban/chosa_tokei/zenbun/heisei25/25gaiyo" target="_blank" rel="noopener noreferrer">東京都福祉保健局「平成25年度 東京都福祉保健基礎調査『障害者の生活実態』」↗</a>
            </p>
          </div>
        </section>

        <section className="wrap section-grid lens-v2-mechanism" id="mechanism">
          <Label n="03">INTERFACE / HOW THE MEMORY IS FORMED</Label>
          <div>
            <p className="body-copy lens-v2-section-intro">
              生成された情景の記憶としての実在感を高め、自分自身の経験として知覚させるために、インターフェースには二つの仕組みを用いた。
            </p>

            <LensImage
              id="interface-mechanisms"
              alt="記憶を成立させる二つの仕組み。写真アルバムのメンタルモデルと、描かれていない物語の補完"
            />

            <LensImage
              id="app-usage"
              alt="Lensのアプリ利用イメージ。ホーム画面と写真詳細画面"
            />

          </div>

          <aside className="lens-v2-inspiration">
            <span className="eyebrow">INSPIRATION</span>
            <p className="body-copy">
              『カイバ』に描かれる、記憶をデータとして保存し、売買できる世界観に着想を得た。作中では、記憶は円錐形のデータチップに保存され、頭部に差し込むことで、その人の記憶として働く。Lensでは、外部から与えられた情景が自分の記憶として働くという仕組みを、まだ選んでいない人生の記憶を生成し、受け取る体験へ置き換えた。
              <a href="https://www.bunka.go.jp/j-mediaarts-festival/award/single/kaiba/index.html" target="_blank" rel="noopener noreferrer">『カイバ』作品情報 ↗</a>
            </p>
          </aside>
        </section>

        <section className="wrap section-grid lens-v2-references" id="references">
          <Label n="05">REFERENCES</Label>
          <div>
            <p className="body-copy">
              「あった気がする」という感覚については、先行研究がある。Wadeら（2002）は、被験者本人の子ども時代の写真を合成して、実際にはなかった気球体験の写真を見せたところ、参加者の半数がその体験を自分の記憶として語り出した。MIT Media Labの研究「Synthetic Human Memories」（CHI 2025、Best Paper）では、AIで編集した画像を見せると誤った記憶が対照群の約1.7倍に増えることが示され、本人のトラウマに結びついた記憶を少しずつ書き換える、治療への応用も議論されている。
            </p>
            <p className="lens-v2-reference-links">
              <a className="lens-v2-source-link" href="https://onlineacademiccommunity.uvic.ca/lindsaylab/wp-content/uploads/sites/4861/2020/07/WadeGarryReadLindsay2002.pdf" target="_blank" rel="noopener noreferrer">Wade, K. A., Garry, M., Read, J. D., &amp; Lindsay, D. S. (2002). A picture is worth a thousand lies: Using false photographs to create false childhood memories. Psychonomic Bulletin &amp; Review. ↗</a>
              <a className="lens-v2-source-link" href="https://www-prod.media.mit.edu/publications/synthetic-human-memories/" target="_blank" rel="noopener noreferrer">Pataranutaporn, P., Archiwaranguprok, C., Chan, S. W. T., Loftus, E., &amp; Maes, P. (2025). Synthetic Human Memories. CHI 2025 / MIT Media Lab. ↗</a>
            </p>
          </div>
        </section>

        <section className="wrap section-grid lens-v2-gallery" id="gallery">
          <div className="section-label" aria-hidden="true" />
          <div>
            <LensImage
              id="exhibition-3"
              alt="Lensの展示パネルと、プロトタイプを操作する来場者"
            />
            <LensImage
              id="exhibition-1"
              alt="Lensのアプリを操作する来場者の手元"
            />
            <LensImage
              id="exhibition-7"
              alt="来場者の感想が書かれた付箋"
            />
            <LensImage
              id="exhibition-4"
              alt="付箋の貼られたLensの展示パネル"
            />
            <LensImage
              id="exhibition-6"
              alt="糸を張って自分のタイプを表す参加型のボード"
            />
            <LensImage
              id="exhibition-2"
              alt="展示パネルを読む来場者"
            />
            <LensImage
              id="exhibition-5"
              alt="ブースでプロトタイプを体験する来場者"
            />
          </div>
        </section>

        <ProjectNavV2 current="/v2/lens" />
      </main>

    </div>
  );
}
