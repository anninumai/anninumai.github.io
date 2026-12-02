import { ProjectProcessPlateV2 } from '../project-process-plate-v2';
import type { Metadata } from 'next';
import Image from 'next/image';
import { V2Header } from '../v2/v2-header';
import type { ReactNode } from 'react';
import { ProjectNavV2 } from '../project-nav-v2';
import { ProjectIntroV2 } from '../project-intro-v2';
import { UprightImage } from './upright-photo';
import './knitted-v2.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'TOKYO NODE 攻殻機動隊展 scratch＆build Knitted VJ System',
  description:
    '触覚・運動感覚・素材経験・感覚間の連想を、音と映像が応答するライブシステムへ展開した作品。',
};

const base = '/assets/knitted/';

const sizes: Record<string, [number, number]> = {
  'material.webp': [2000, 1333],
  'skin.webp': [844, 562],
  'interface.webp': [2000, 1333],
  'hands.webp': [1333, 889],
  'live-red.webp': [2000, 1333],
  'live-blue.webp': [2000, 1333],
  'live-detail.webp': [2000, 1333],
  'system.webp': [2000, 1333],
  'touchdesigner.webp': [2000, 1187],
  'exhibition.webp': [1500, 2000],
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
    <figure className={`knitted-v2-photo ${className}`}>
      <a href={`${base}${name}`} target="_blank" rel="noreferrer" aria-label={`${alt}を拡大`}>
        <Image
          unoptimized
          src={`${base}${name}`}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
        />
      </a>
    </figure>
  );
}

export default function KnittedVJSystemV2() {
  return (
    <div className="knitted-v2-case">
      <a className="skip" href="#overview">
        本文へ移動
      </a>

      <V2Header reserveSpace />

      <main>
        <section className="hero wrap knitted-v2-hero" aria-labelledby="project-title">
          <figure className="knitted-v2-hero-photo">
            <UprightImage
              src={`${base}live-original.webp`}
              alt="白いニットをまとい、糸を張った装置を操作する演者と生成映像"
              width={6000}
              height={4000}
            />
          </figure>
          <ProjectIntroV2
            title={<h1 id="project-title">TOKYO NODE 攻殻機動隊展 scratch＆build Knitted <em>VJ System</em></h1>}
            subtitle="身体知を計算機表現へ編み直す、探索的ライブパフォーマンス"
            summary={"編む行為から表現を生み出すライブパフォーマンスを制作し、\n『攻殻機動隊展』（TOKYO NODE）にて上演した。"}
            role={['インタラクションデザイン', '企画／体験設計', 'モーションデザイン', '編み物', 'ライブパフォーマンス']}
            period="2026.03.22・制作期間1週間"
            tools={['TouchDesigner', 'Sensor System']}
            team="4名共同制作"
            credits={[
              { label: '映像生成・VJ', value: 'Aino Kishimoto' },
              { label: '機材・入力システム', value: 'Shuhey Koyama' },
              { label: '衣装', value: 'TackT' },
              { label: 'DJ', value: 'jungjieyun' },
            ]}
          />
        </section>

        <section className="wrap section-grid knitted-v2-abstract" id="abstract">
          <Label n="01">ABSTRACT</Label>
          <div>
            <p className="body-copy">
              編む行為には、糸の張力や抵抗を感じ取り、手の力や動きを調整する身体知が蓄積されている。ただ、その身体知を計算機への入力として扱う仕組みは、まだほとんどない。本プロジェクトでは、糸のテンションを計測して映像へ反映するライブパフォーマンスを制作した。反応を見た演者の動きが再び変化する、感覚と身体の動きの循環を設計。コンセプト、インタラクション、映像生成の実装と本番のVJを担当し、専門家へ自ら協力を依頼して4名のチームを1週間で編成、『攻殻機動隊展』（TOKYO NODE）にて上演した。
            </p>
          </div>
        </section>

        <section className="wrap section-grid knitted-v2-process" id="process">
          <Label n="02">PROCESS</Label>
          <div>
            <p className="body-copy">
              糸の張力が一定の閾値を超えたときに映像を生成する仕組みを実装した。入力を閾値で判定して映像の生成へつなげることで、演者が糸の動きから反応を捉えやすいインタラクションを実現した。
            </p>
            <ProjectProcessPlateV2 name="knitted-system" alt="TouchDesignerの制作画面と、糸・センサーを取り付けた操作機材をまとめたシステムの制作記録" />
          </div>
        </section>

        <section className="knitted-v2-context" id="photos" aria-label="写真">
          <div className="knitted-v2-context-layout knitted-v2-photo-stack">
            <figure className="knitted-v2-performance-video">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={`${base}video-poster.webp`}
                aria-label="Knitted VJ Systemのライブパフォーマンス映像"
              >
                <source src={`${base}live.mp4`} type="video/mp4" />
                <track
                  kind="captions"
                  src={`${base}live-description.vtt`}
                  srcLang="ja"
                  label="映像の説明"
                />
                お使いのブラウザでは動画を再生できません。
              </video>
            </figure>
            <Photo
              name="hands.webp"
              alt="糸の張力を感じながら編む演者の手"
            />
            <Photo
              name="interface.webp"
              alt="衣装、演者の手、糸、センサーがつながる装置"
            />
            <Photo
              name="live-red.webp"
              alt="赤と黄のピクセル映像を背に、ノートPCと編み装置を操作する上演の様子"
            />
            <Photo
              name="live-blue.webp"
              alt="青のピクセル映像の前で上演する様子"
            />
            <Photo
              name="live-detail.webp"
              alt="糸とセンサー、配線が絡む装置のクローズアップ"
            />
          </div>
        </section>

        <ProjectNavV2 current="/v2/knitted-vj-system" />
      </main>

    </div>
  );
}
