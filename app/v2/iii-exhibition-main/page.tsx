import type { Metadata } from 'next';
import { ExperimentCaseV2 } from '../../experiment-case-v2';
import './iii-exhibition-main.css';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: '東京大学制作展 main — Webデザイン',
  description: '東京大学制作展 mainのWebサイトにおける、ファーストビューとトーン＆マナーのデザイン。',
};

export default function ExhibitionMain() {
  return <ExperimentCaseV2
    className="iii-main-case"
    current="/v2/iii-exhibition-main"
    title={<h1 id="project-title">東京大学制作展のWebサイト、ファーストビューとトーン＆マナー</h1>}
    titleLabel="東京大学制作展 main — Webデザイン"
    subtitle="東京大学制作展 main"
    summary={"東京大学制作展 mainのWebサイトで、ファーストビューとサイト全体のトーン＆マナーを担当した。\n展示との最初の接点となる画面と、Web上での見え方の方向性をデザインした。"}
    role={['アートディレクション', 'モーションデザイン', 'VIデザイン']}
    period="2026"
    tools={[]}
    team="東京大学制作展"
    links={[{ label: 'main 公式サイト', href: 'https://iiiexhibition.com/2026/main' }]}
    hero={{
      src: '/assets/iii-exhibition-main/hero-poster.webp',
      alt: '緑の筆のビジュアルに、東京大学制作展のタイトルと開催情報を重ねたWebのファーストビュー',
      videoSrc: '/assets/iii-exhibition-main/hero-motion.mp4',
    }}
    sections={[
      {
        paragraphs: [],
        gallery: <div className="iii-main-video-gallery" aria-hidden="true">
          <video autoPlay muted loop playsInline preload="metadata">
            <source src="/assets/iii-exhibition-main/site-walkthrough.mp4" type="video/mp4" />
          </video>
          <video autoPlay muted loop playsInline preload="metadata">
            <source src="/assets/iii-exhibition-main/visual-motion.mp4" type="video/mp4" />
          </video>
        </div>,
      },
    ]}
  />;
}
