import type { Metadata } from 'next';
import Image from 'next/image';
import { ProjectIntroV2 } from '../../project-intro-v2';
import { ProjectNavV2 } from '../../project-nav-v2';
import { V2Header } from '../v2-header';
import './octomorph.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: '文化庁メディア芸術祭 アフターイベント VJパフォーマンス',
  description: 'メディア芸術祭アフターイベント「OCTOMORPH」で制作・演奏した、二人で同時にVJできるオーバーレイシステム。',
};

const base = '/assets/octomorph/';

export default function OctomorphV2() {
  return (
    <div className="experiment-v2-case octomorph-v2-case">
      <a className="skip" href="#overview">本文へ移動</a>
      <V2Header reserveSpace />

      <main>
        <section className="hero wrap octomorph-v2-hero" aria-labelledby="project-title">
          <figure className="octomorph-v2-hero-media">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={`${base}live-poster.webp`}
              aria-label="OCTOMORPHの会場で二人が行ったライブVJ"
            >
              <source src={`${base}live-at-venue.mp4`} type="video/mp4" />
              <track kind="captions" src={`${base}live-at-venue.vtt`} srcLang="ja" label="映像の説明" />
              お使いのブラウザでは動画を再生できません。
            </video>
          </figure>

          <ProjectIntroV2
            title={<h1 id="project-title">二人のVJの映像を重ねて操作する、ライブパフォーマンス</h1>}
            subtitle="OCTOMORPH｜文化庁メディア芸術祭アフターイベント"
            summary={"文化庁メディア芸術祭のアフターイベントでライブVJを担当。二人のVJの映像を\n重ねて同時に操作できるシステムを設計・制作し、本番の映像制作と操作を行った。"}
            role={['ビジュアルデザイン', 'モーションデザイン', 'ライブパフォーマンス']}
            period="2026"
            tools={['TouchDesigner']}
            team="チームたこくり"
          />
        </section>

        <section className="wrap section-grid octomorph-v2-section" id="system">
          <div className="section-label"><span>SYSTEM</span></div>
          <div>
            <p className="body-copy">
              VJの映像は、通常は一人で操作する。二人の映像を重ね、同時に操作し合う仕組みがあれば、即興の掛け合いのようなライブ表現が生まれるのではないか。本プロジェクトでは、二人のVJの映像を重ねて同時に操作できるシステムを設計・制作し、文化庁メディア芸術祭のアフターイベントでライブVJを担当した。TouchDesignerで、背景、図形、タコのモチーフ、グリッチ、文字などをレイヤーごとに操作できるように構成し、ライブ中に重なり方を変えられる仕組みとした。本番の映像制作と操作も行った。
            </p>
            <figure className="octomorph-v2-output">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={`${base}vj-poster.webp`}
                aria-label="制作したOCTOMORPHのVJ映像"
              >
                <source src={`${base}vj-output.mp4`} type="video/mp4" />
                <track kind="captions" src={`${base}vj-output.vtt`} srcLang="ja" label="映像の説明" />
                お使いのブラウザでは動画を再生できません。
              </video>
            </figure>
            <figure className="octomorph-v2-interface project-process-media">
              <a href={`${base}system-interface.webp`} target="_blank" rel="noreferrer" aria-label="TouchDesignerの操作画面を拡大">
                <Image
                  unoptimized
                  src={`${base}system-interface.webp`}
                  alt="背景、図形、タコ、グリッチ、文字をレイヤーごとに操作するTouchDesignerの画面"
                  width={1600}
                  height={1072}
                  loading="lazy"
                />
              </a>
            </figure>
          </div>
        </section>

        <ProjectNavV2 current="/v2/octomorph" />
      </main>
    </div>
  );
}
