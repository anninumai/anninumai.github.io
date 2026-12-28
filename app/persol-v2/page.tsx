import type { Metadata } from 'next';
import Image from 'next/image';
import { V2Header } from '../(site)/v2-header';
import type { ReactNode } from 'react';
import { ProjectNavV2 } from '../project-nav-v2';
import { PersolIntro } from './persol-intro';
import { PersolHeroMosaic } from './persol-hero-mosaic';
import plateSizes from './persol-plate-sizes.json';
import './persol-v2.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'PERSOL AI Interview — 等身大のAIバディと一緒に進める、対話型面接サービス',
  description:
    'AIキャラクターと対話する面接サービスにおいて、候補者が安心して選考を進められるUX/UIとキャラクター体験を設計。',
};

const base = '/assets/persol/';

const sizes: Record<string, number[]> = {
  ...plateSizes,
  'interviewer-hypotheses.webp': [1918, 1008],
  'journey-map.webp': [2410, 1800],
};

function Label({ children }: { n: string; children: ReactNode }) {
  return (
    <div className="section-label">
      <span>{children}</span>
    </div>
  );
}

function Photo({
  name,
  alt,
  priority = false,
  className = '',
}: {
  name: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const [width, height] = sizes[name];
  return (
    <figure className={`persol-v2-photo${name.startsWith('plates/') ? ' persol-v2-plate' : ''} ${className}`}>
      <a href={`${base}${name}`} target="_blank" rel="noreferrer" aria-label={`${alt}を拡大`}>
        <picture>
          <Image
          unoptimized
          src={`${base}${name}`}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          />
        </picture>
      </a>
    </figure>
  );
}

export default function PersolV2() {
  return (
    <div className="persol-v2-case">
      <a className="skip" href="#overview">本文へ移動</a>

      <V2Header reserveSpace />

      <main>
        <section className="hero wrap persol-v2-hero" aria-labelledby="project-title">
          <PersolHeroMosaic />
          <PersolIntro />
        </section>

        <section className="wrap section-grid persol-v2-abstract" id="abstract">
          <Label n="00">ABSTRACT</Label>
          <div>
            <p className="body-copy">
              面接という場面には、適度な緊張感や企業らしさと、候補者が自分らしく臨めることの双方が求められる。AIが面接を行うサービスが広がりはじめるなかで、その双方を支えるインタラクション設計は、まだ確立されていない。本プロジェクトでは、パーソルと連携し、AIがキャリアバディとして寄り添う対話型面接サービスを開発した。2024年5月から2026年3月まで面接画面のデザインリードを務め、リサーチ、仮説設計、キャラクターのインタラクション設計、UIとアクセシビリティの設計、提案とレビューの主導を担った。人とAIの関係性やキャラクターへの愛着・安心感に関する学術研究と先行事例を調査し、仮説とアイデアの提案、議論、フィードバックによる練り直しのサイクルを繰り返して、画面とキャラクターのインタラクションへ落とし込んだ。
            </p>
            <Photo
              name="journey-map.webp"
              alt="オンボーディングから内定までのカスタマージャーニーに、感情の変化と対応する画面を並べた感情マップ"
            />
          </div>
        </section>

        <section className="wrap section-grid persol-v2-character" id="character">
          <Label n="01">CHARACTER INTERACTION</Label>
          <div>
            <p className="body-copy">
              特に注力したのは、利用者とAIの関係性だった。人とAIの関係や、キャラクターへの愛着・安心感に関する学術研究、先行事例を調査した。調査をもとに複数の仮説やアイデアを提案し、チームで議論して、フィードバックを受けて練り直す。このサイクルを繰り返しながら、画面やキャラクターとのインタラクションへ落とし込んだ。
            </p>
            <Photo
              name="plates/character-exploration.webp"
              alt="AIキャラクターの方向性と、振る舞いをUIへ展開した検討をまとめた図版"
            />
          </div>
        </section>

        <section className="persol-v2-accessibility" id="accessibility">
          <div className="wrap section-grid">
            <Label n="02">UI / ACCESSIBILITY</Label>
            <div>
              <p className="body-copy">
                利用者が途中で離脱せず、迷わず面接を進められるよう、入力項目の整理やマイクの配置など、アクセシビリティ設計にも取り組んだ。現在地、マイク・カメラの状態、待ち時間、正常・エラー通知を整理し、「いま何が起きているか」「次に何をすればよいか」が伝わるUIを目指した。
              </p>
              <p className="body-copy">
                各状態に対して複数のUI案を制作し、違いと判断理由を資料化。レビューで提案・説明し、フィードバックを受けて修正するサイクルを重ねながら、チームでデザインを具体化した。
              </p>
              <div className="persol-v2-plate-grid">
                <div className="persol-v2-plate-row persol-v2-plate-row-1">
                <Photo
                  name="plates/progress-comparison.webp"
                  alt="面接の現在地と完了状態について、選定案と複数の比較案をまとめた図版"
                />
                <Photo
                  name="plates/connection-flow.webp"
                  alt="接続開始、マイク確認、発話、カメラ確認の4画面を同じ大きさで並べた図版"
                />
                </div>
                <div className="persol-v2-plate-row persol-v2-plate-row-2">
                <Photo
                  name="plates/waiting-feedback.webp"
                  alt="待機中の表示案と、正常・エラー時の通知をまとめた図版"
                />
                <Photo
                  name="plates/brand-direction.webp"
                  alt="配色の比較・判断理由と、カラー・書体・ロゴ・キャラクターのルールをまとめた図版"
                />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap section-grid persol-v2-additional" id="additional-proposals">
          <Label n="03">FUTURE VISION / AVATAR RESEARCH</Label>
          <div>
            <p className="body-copy">
              将来の体験設計として、AIが自律的な代理人として発展した場合を想定し、タレント・ディスカバリー・ネットワークやAIエージェントによる転職フェアのコンセプトを構想。
            </p>
            <p className="body-copy">
              別のAI面接サービスでは、AIアバターの外見と振る舞いを論文や事例から調査し、印象の比較整理、キャラクターデザインの方向性提案、提案資料の作成を担当した。
            </p>
            <p className="body-copy">
              こうした検討は、現在の<a href="https://openai.com/index/introducing-dots/" target="_blank" rel="noopener noreferrer">OpenAIのdots</a>や<a href="https://x.ai/bot" target="_blank" rel="noopener noreferrer">xAIのGrok Bot</a>に見られる、文脈を理解し、自律的に動くAIの方向性とも重なると考えている。人がAIとどんな距離感で関わり、何を任せられるのか。目の前の使いやすさだけでなく、その先の関係性まで視野に入れた取り組みとなった。
            </p>
            <div className="persol-v2-future-pair">
              <Photo
                name="plates/future-concepts.webp"
                alt="自律型タレント・ディスカバリー・ネットワークとAIエージェントによる転職フェアの2つの構想"
              />
              <Photo
                name="interviewer-hypotheses.webp"
                alt="人間型、ロボット型、抽象型のAI面接官を比較した仮説資料"
              />
            </div>
          </div>
        </section>

        <section className="persol-v2-showcase" id="concept-film" aria-label="コンセプトムービー">
          <figure className="persol-v2-film">
            {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- The supplied source has no caption track. */}
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={`${base}hero-together.webp`}
              aria-label="WITTOのコンセプトムービー"
            >
              <source src={`${base}character-interaction.mp4`} type="video/mp4" />
              お使いのブラウザーでは動画を再生できません。
            </video>
          </figure>
        </section>

        <ProjectNavV2 current="/persol" />
      </main>

    </div>
  );
}
