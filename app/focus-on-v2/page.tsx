import { ProjectProcessPlateV2 } from '../project-process-plate-v2';
import type { Metadata } from 'next';
import Image from 'next/image';
import { V2Header } from '../v2/v2-header';
import type { ReactNode } from 'react';
import { ProjectNavV2 } from '../project-nav-v2';
import { ProjectIntroV2 } from '../project-intro-v2';
import './focus-v2.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Focus on — 名前がない感情を伝え、受け止めてもらう体験',
  description:
    '疲れにまだ名前がなくても、伝え、受け止めてもらえる。Focus onのUX/UI・キャラクター体験設計。',
};

const base = '/assets/focus-on/';

function Label({ children }: { n: string; children: ReactNode }) {
  return (
    <div className="section-label">
      <span>{children}</span>
    </div>
  );
}

function ProjectImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={`focus-v2-figure ${className}`}>
      <a href={`${base}${src}`} target="_blank" rel="noreferrer" aria-label={`${alt}を拡大`}>
        <Image
          src={`${base}${src}`}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
        />
      </a>

    </figure>
  );
}

export default function FocusOnV2() {
  return (
    <div className="focus-v2-case">
      <a className="skip" href="#overview">
        本文へ移動
      </a>

      <V2Header reserveSpace />

      <main>
        <section className="hero wrap focus-v2-hero" aria-labelledby="project-title">
          <ProjectImage
            src="hero-onomatopoeia.webp"
            alt="Focus onのキャラクターと、疲れの記録・振り返り・共有画面"
            width={1676}
            height={939}
            priority
            className="focus-v2-hero-image"
          />
          <ProjectIntroV2
            title={<h1 id="project-title">Focus <em>on</em></h1>}
            subtitle="名前がない感情でも、伝え、受け止めてもらえる感覚共有アプリ"
            summary="言葉にしにくい疲れを記録し、信頼できる相手へ共有するアプリのUX/UIとキャラクター体験を設計した。既存ユーザーへのヒアリングと論文調査から、曖昧な身体感覚と説明の間をつなぐオノマトペや、投稿を受け止めるキャラクター「Focusくん」を提案した。"
            role={['サービスデザイン', 'UXリサーチ', 'UX・UIデザイン', 'インクルーシブデザイン', '新規事業']}
            period="2022.06–12"
            tools={['Figma', 'Illustrator', 'Prototype']}
            team="Focus on チーム"
            links={[{ label: '受賞情報', href: 'https://cvg.nikkan.co.jp/cvg_osaka_backnumber' }]}
            credits={[
              { label: '企画・事業', value: 'Focus on チーム' },
              { label: 'UX/UI・キャラクター体験', value: 'Aino Kishimoto' },
              { label: '実装', value: 'Focus on 開発チーム' },
            ]}
          />
        </section>

        <section className="wrap section-grid focus-v2-abstract" id="abstract" aria-label="ABSTRACT">
          <Label n="00">ABSTRACT</Label>
          <div>
            <p className="body-copy">
              言葉にしにくい疲れを記録し、信頼できる相手へ共有するアプリのUX/UIとキャラクター体験を設計した。曖昧な身体感覚と説明の間をつなぐ「中間言語」としてオノマトペを使い、投稿を受け止めるキャラクター「Focusくん」を提案。
            </p>
            <p className="body-copy">
              2022年12月、「発達障害児者支援アプリFocus on」の事業プランとして、チームで第24回キャンパスベンチャーグランプリ大阪の最優秀賞を受賞した。
            </p>
          </div>
        </section>

        <section className="wrap section-grid focus-v2-problem" id="problem" aria-label="PROBLEM">
          <Label n="01">PROBLEM</Label>
          <div>
            <p className="body-copy">
              疲れていることに気づけない、言葉にできない、伝えても理解されない。鈍麻や過敏さなど、本人の内側にある感覚は、周囲からは見えにくい。その感覚を共有する手段が十分にないことで、本人と周囲の間にすれ違いが生まれている。
            </p>
            <ProjectProcessPlateV2 name="focus-context" alt="教育支援の統計と、本人・周囲の認識のズレを整理した背景資料" />
          </div>
        </section>

        <section className="wrap section-grid focus-v2-insight" id="insight">
          <Label n="02">INSIGHT / INPUT</Label>
          <div>
            <p className="focus-v2-kicker">A LANGUAGE BEFORE EXPLANATION</p>
            <h2>オノマトペを、身体感覚と説明をつなぐ「中間言語」に。</h2>
            <p className="body-copy">
              疲れていても、自分の状態を「疲れ」「悲しみ」「怒り」といった決まった感情名へ当てはめられるとは限らない。一方、文章で詳しく説明することも、疲れているときには負担になる。
            </p>
            <p className="body-copy">
              そこで、「ずーん」「もやもや」「むかむか」のようなオノマトペを、曖昧な身体感覚と、他者へ説明する言葉の間にある「中間言語」として活用した。正確な言葉を探す前でも、そのときの感覚に近い表現を選ぶことから、記録と共有を始められる設計である。
            </p>
            <div className="focus-v2-input-showcase">
              <ProjectImage
                src="onomatopoeia.webp"
                alt="その時の気持ちに近いオノマトペを選択する画面"
                width={2225}
                height={2400}
              />
            </div>
          </div>
        </section>

        <section className="focus-v2-character" id="character">
          <div className="wrap section-grid">
            <Label n="03">CHARACTER</Label>
            <div>
              <p className="focus-v2-kicker">A FLEXIBLE, UNHURRIED COMPANION</p>
              <h2>何者にでもなれる、自由気ままなFocusくん。</h2>
              <p className="body-copy">
                Focusくんは、決まった姿や役割に縛られず、さまざまな存在へ変化できるキャラクターとして考案した。着想のひとつは、メタモンの「何者にでもなれる可変性」と、ゴンベの「自由気ままでマイペースな佇まい」である。
              </p>
              <p className="body-copy">
                ユーザーを管理したり、回復へ急かしたりするのではなく、自分のペースで旅をしながら、ときどき投稿に反応する。ユーザーが自分の感情や状態を重ねられる余白と、健康管理サービスの緊張感を和らげる親しみやすさの両立を目指した。
              </p>
              <ProjectProcessPlateV2 name="focus-character" alt="Focusくんのキャラクター設定、変形と振る舞い、共有後の反応をまとめた検討資料" />
            </div>
          </div>
        </section>

        <section className="wrap section-grid focus-v2-experience" id="experience">
          <Label n="04">EXPERIENCE</Label>
          <div>
            <p className="body-copy">
              Focus onのUX/UI設計を一貫して担当した。調査から、疲れに気づくことや言語化することだけでなく、誰かに伝えること、共有後の反応を待つことにも負担があると整理し、入力、振り返り、共有相手の選択、投稿、共有後の反応までを一続きの体験として設計した。その体験を具体化するため、カスタマージャーニー、サイトマップ、画面遷移、情報設計、UIデザイン、プロトタイプを制作した。また、調査結果をもとに代表と機能の優先順位を検討し、「伝えられた・受け止めてもらえた」という実感につながる体験を優先度Aとして、短い記録・投稿・共有を支える機能群を実装へ接続した。
            </p>
            <ProjectProcessPlateV2 name="focus-research" alt="調査、カスタマージャーニー、機能の優先順位と画面構成を一つにまとめた体験設計資料" />
          </div>
        </section>

        <ProjectNavV2 current="/v2/focus-on" />
      </main>

    </div>
  );
}
