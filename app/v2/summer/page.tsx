import type { Metadata } from 'next';
import Image from 'next/image';
import { ExperimentCaseV2 } from '../../experiment-case-v2';
import './summer.css';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: 'サウンドインスタレーション 夏の存在証明',
  description: '夏を想起させる音を選び、重ね、組み合わせることで、自分の夏をつくる体験。',
};

export default function SummerV2() {
  return <ExperimentCaseV2
    className="summer-v2-case"
    current="/v2/summer"
    title={<h1 id="project-title">サウンドインスタレーション 夏の存在証明</h1>}
    titleLabel="サウンドインスタレーション 夏の存在証明"
    subtitle="自分だけの夏の音を、いつでも、どこでも。"
    summary={"「夏の存在証明」は、夏を想起させる音を選び、重ね、組み合わせて聴くことで、\n過ぎた夏を、どこにいても今この場に立ち上げられるWeb体験である。"}
    role={['企画／体験設計', '感性デザイン', '自然', '記憶']}
    period="2025.08"
    tools={['Figma', 'Claude Code']}
    team="2名共同制作"
    credits={[
      { label: 'アイデア・UX/UIデザイン', value: 'Aino Kishimoto' },
      { label: '実装', value: 'Shuhey Koyama' },
    ]}
    hero={{
      src: '/assets/summer/interaction.webp',
      alt: '青空と雲を背景に音の操作画面を表示したタブレット',
    }}
    sections={[
      {
        label: '着眼点・体験',
        paragraphs: ['夏は、強い光や熱、湿度、音が身体にまとわりつき、空気そのものが確かな存在感を持ちはじめる季節だ。その感覚は、音から呼び起こすこともできる。本プロジェクトでは、夏を想起させる音を選び、重ね、組み合わせて聴くことで、過ぎた夏をどこにいても今この場に立ち上げられるWeb体験を制作した。'],
        gallery: <div className="summer-v2-gallery" aria-label="夏の存在証明の展示写真">
          <Image unoptimized src="/assets/summer/exhibition.webp" alt="夏の存在証明を展示したタブレットと作品紹介" width={1920} height={1747} loading="lazy" />
          <Image unoptimized src="/assets/summer/visitors.webp" alt="展示会場で夏の存在証明を体験する来場者" width={1920} height={1464} loading="lazy" />
        </div>,
      },
    ]}
  />;
}
