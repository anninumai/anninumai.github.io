import type { Metadata } from 'next';
import { ExperimentCaseV2 } from '../../experiment-case-v2';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: 'webアート 雨粒時計',
  description: '雨粒が雲から地上へ届くまでの距離を時間として表したWebプロトタイプ。',
};

export default function RainClockV2() {
  return <ExperimentCaseV2
    current="/v2/rain-clock"
    title={<h1 id="project-title">webアート 雨粒時計</h1>}
    titleLabel="webアート 雨粒時計"
    subtitle="空を身近に感じられる、雨の時計"
    summary={"雨粒が身体に触れたとき、遠くにある空が急に近く感じられた経験から、雨粒が\n雲から地上へ届くまでの距離を『時間』として表すWebプロトタイプを制作した。"}
    role={['インタラクションデザイン', '企画／体験設計', '感性デザイン', '時間', '自然']}
    period="2022.06"
    tools={['STUDIO']}
    team="個人制作"
    hero={{
      src: '/assets/rain-clock/hero-leaf.webp',
      alt: '葉の上の水滴に白い円と水平線を重ねた雨粒時計のビジュアル',
    }}
    sections={[
      {
        label: '着眼点・体験',
        paragraphs: ['雨粒が身体に触れたとき、遠くにある空が急に近く感じられた。この感覚を手がかりに、雨粒が雲から地上へ届くまでの距離を「時間」として表すWebプロトタイプを制作した。雨粒が落ちる時間を眺めることで、普段は意識しない空との距離を、身体に関係するスケールとして捉え直す体験を目指した。'],
        figure: {
          src: '/assets/rain-clock/02.webp',
          alt: '条件の説明を開いた雨粒時計の画面',
        },
      },
    ]}
  />;
}
