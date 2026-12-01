import { ProjectProcessPlateV2 } from '../project-process-plate-v2';
import type { Metadata } from 'next';
import Image from 'next/image';
import { V2Header } from '../v2/v2-header';
import type { ReactNode } from 'react';
import { ProjectNavV2 } from '../project-nav-v2';
import { ProjectIntroV2 } from '../project-intro-v2';
import './x-couture-v2.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'X couture RAKUTEN FASHION WEEK 2022',
  description:
    '約10人のCGインターンチームのPMとして、制作体制をゼロから構築し、二つのデジタルファッション制作を進行。',
};

const sizes: Record<string, [number, number]> = {
  '/assets/runway.webp': [2226, 1254],
  '/assets/blender.webp': [2260, 1222],
  '/assets/compositing.webp': [2258, 1244],
  '/assets/team-management.webp': [3346, 1966],
  '/assets/technical-report-detail.webp': [2140, 605],
  '/assets/knowledge.webp': [1200, 1230],
  '/assets/fashion-week-team.webp': [1986, 1478],
};

function Label({ children }: { n: string; children: ReactNode }) {
  return (
    <div className="section-label">
      <span>{children}</span>
    </div>
  );
}

function Photo({
  src,
  alt,
  priority = false,
  className = '',
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const [width, height] = sizes[src];
  return (
    <figure className={`x-v2-photo ${className}`}>
      <a href={src} target="_blank" rel="noreferrer" aria-label={`${alt}を拡大`}>
        <Image
          unoptimized
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
        />
      </a>

    </figure>
  );
}

export default function XCoutureV2() {
  return (
    <div className="x-v2-case">
      <a className="skip" href="#overview">本文へ移動</a>

      <V2Header reserveSpace />

      <main>
        <section className="hero wrap x-v2-hero" aria-labelledby="project-title">
          <figure className="x-v2-photo x-v2-hero-photo">
            <video autoPlay muted loop playsInline preload="auto" poster="/assets/runway-poster.webp" aria-label="赤い照明と映像のなかをモデルが歩くyoshiokuboのショー">
              <source src="/assets/runway.mp4" type="video/mp4" />
            </video>
          </figure>
          <ProjectIntroV2
            title={<h1 id="project-title">X <em>couture</em> RAKUTEN FASHION WEEK 2022</h1>}
            subtitle="デジタルとフィジカルを横断し、ファッションの新しい可能性をひらくプロジェクト"
            summary="購入者の写真に3Dドレスを合成する、デジタルファッションの制作プロジェクト。"
            role={['制作進行', 'PM', '3Dデザイン', 'ファッションテック']}
            period="2021.11–2022.02"
            tools={['Notion', 'Blender', 'Photoshop']}
            team="X couture・CGインターンチーム"
            links={[{ label: 'yoshiokubo 2022 A/W ショー映像', href: 'https://www.youtube.com/watch?v=PF7KoWcs-2U' }]}
            credits={[
              { label: 'プロジェクト', value: 'X couture' },
              { label: 'ファッション協業', value: 'yoshiokubo' },
              { label: 'チーム', value: 'CGインターンチーム・約10名' },
              { label: 'CGインターンチームPM', value: 'Aino Kishimoto' },
            ]}
          />
        </section>
        <section className="wrap section-grid x-v2-abstract" id="abstract">
          <Label n="01">ABSTRACT</Label>
          <div>
            <p className="body-copy">
              現実では着られない服がある。現実の自分では表現しきれない自分もいる。VTuberやバーチャルモデルといった、キャラクターとして活動する自己表現の文化を元に、購入者の写真に3Dドレスを合成するデジタルファッションを制作し販売する事業立ち上げに参画。約10名のCGインターンチームのPMとして、約3〜4カ月にわたり二つの実制作を進行し、自らもCG制作を行った。チームを複数のグループに分け、各グループにリーダーを配置し、会議や情報共有、課題のエスカレーション方法を整える体制を構築。yoshiokuboとの作品をRakuten Fashion Week TOKYO 2022 A/Wに向けて完成させた。
            </p>
          </div>
        </section>

        <section className="wrap section-grid x-v2-process" id="process">
          <Label n="02">PROCESS</Label>
          <div>
            <p className="body-copy">
              互いの疑問や困りごとを持ち寄り、それぞれの専門性を生かせる関係づくりを進めた。進捗や負荷に応じて分担を調整し、各自が判断しながら制作を進められる体制を築いた。
            </p>
            <div className="x-v2-process-frame">
              <ProjectProcessPlateV2 name="x-production" alt="Blenderでのドレス調整とPhotoshopでの人物合成をまとめた制作工程" />
              <div className="x-v2-process-pair">
              <ProjectProcessPlateV2 name="x-learning" alt="活動報告と技術ラボをまとめたチーム内の知識共有資料" />
              <Photo
                src="/assets/team-management.webp"
                alt="情報共有と作業ルール、メンバー編成、面談・技術レビューの予定をまとめたNotionの全体画面"
                className="x-v2-management project-process-media"
              />
              </div>
            </div>
          </div>
        </section>

        <section className="wrap x-v2-gallery" aria-label="結果">
          <figure className="x-v2-runway-film">
            <iframe
              src="https://www.youtube-nocookie.com/embed/PF7KoWcs-2U?autoplay=1&mute=1&loop=1&playlist=PF7KoWcs-2U&playsinline=1&controls=0&rel=0"
              title="yoshiokubo 2022 A/W Collection"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </figure>
          <Photo
            src="/assets/runway.webp"
            alt="赤い照明と映像のなかをモデルが歩くyoshiokuboのショー"
            className="x-v2-runway-photo"
          />
          <Photo
            src="/assets/fashion-week-team.webp"
            alt="Rakuten Fashion Week TOKYOでのチーム集合写真"
            className="x-v2-team-photo"
          />
        </section>

        <ProjectNavV2 current="/v2/x-couture" />
      </main>

    </div>
  );
}
