import { ProjectProcessPlateV2 } from '../../project-process-plate-v2';
import type { Metadata } from 'next';
import Image from 'next/image';
import { ExperimentCaseV2 } from '../../experiment-case-v2';
import './sekisuihouse.css';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: '積水ハウス メインビジュアル＆アニメーション',
  description: '積水ハウスとAddrecによるイノベーション施設のキービジュアル提案。異なる色や形が有機的に重なり合う3Dビジュアル。',
};


export default function SekisuiHouseV2() {
  return <ExperimentCaseV2
    className="sekisui-v2-case"
    current="/v2/sekisuihouse"
    title={<h1 id="project-title">積水ハウス メインビジュアル＆アニメーション</h1>}
    titleLabel="積水ハウス メインビジュアル＆アニメーション"
    subtitle="イノベーション施設 キービジュアル提案"
    summary={"「暮らしと住まい」をテーマとしたイノベーション施設のキービジュアル\n提案において、コンセプトを3Dビジュアルとアニメーションで制作した。"}
    role={['ビジュアルデザイン', 'モーションデザイン', '住まい・暮らし']}
    period="2024.12"
    tools={['Blender']}
    team="STUDIO HOLIDAY"
    credits={[
      { label: 'Art Direction', value: 'Mayu Ishikawa' },
      { label: 'Concept / 3D / Animation Design', value: 'Aino Kishimoto' },
    ]}
    hero={{
      src: '/assets/sekisuihouse/hero.webp',
      alt: '異なる色と有機的な形が奥行きのある空間に重なる3Dキービジュアル',
    }}
    sections={[
      {
        label: 'CONCEPT',
        paragraphs: ['「暮らしと住まい」をテーマとしたイノベーション施設の開設にあたり、施設のコンセプトを象徴するキービジュアルが求められた。本プロジェクトでは、そのコンセプトを3Dビジュアルとアニメーションで制作。異なる個性がつながり、知恵が広がっていく様子を、異なる色や形が有機的に重なり合う表現として提案した。立体的な配置と空間の奥行きを用い、個々のつながりが広がっていく様子を視覚化した。'],
        gallery: (
          <>
            <ProjectProcessPlateV2 name="sekisui-studies" alt="パーツの形、立体構成、視点、動きとWeb展開をまとめたキービジュアルの検討案" />
            <div className="sekisui-v2-final-media" aria-label="3Dビジュアルとアニメーション案">
              <div className="sekisui-v2-media-pair">
                <a href="/assets/sekisuihouse/artwork.webp" target="_blank" rel="noreferrer" aria-label="パーツが球状に集まるアートワークを拡大">
                  <Image unoptimized src="/assets/sekisuihouse/artwork.webp" alt="色と形の異なるパーツが球状に集まるアートワーク" width={1600} height={1578} loading="lazy" />
                </a>
                <video autoPlay muted loop playsInline preload="metadata" poster="/assets/sekisuihouse/composition.webp" aria-label="立体パーツが動きながら重なり合うアニメーション案">
                  <source src="/assets/sekisuihouse/animation.mp4" type="video/mp4" />
                  <track kind="captions" src="/assets/sekisuihouse/animation.vtt" srcLang="ja" label="日本語" />
                  お使いのブラウザでは動画を再生できません。
                </video>
              </div>
              <a className="sekisui-v2-composition" href="/assets/sekisuihouse/composition.webp" target="_blank" rel="noreferrer" aria-label="多彩な立体パーツを重ねたビジュアルを拡大">
                <Image unoptimized src="/assets/sekisuihouse/composition.webp" alt="多彩な色と形の立体パーツが画面いっぱいに重なる3Dビジュアル" width={1282} height={904} loading="lazy" />
              </a>
              <a href="/assets/sekisuihouse/hero.webp" target="_blank" rel="noreferrer" aria-label="キービジュアルを拡大">
                <Image unoptimized src="/assets/sekisuihouse/hero.webp" alt="異なる色と有機的な形が奥行きのある空間に重なる3Dキービジュアル" width={1600} height={900} loading="lazy" />
              </a>
            </div>
          </>
        ),
      },
    ]}
  />;
}
