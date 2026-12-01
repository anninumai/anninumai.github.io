import type { Metadata } from 'next';
import Image from 'next/image';
import { ExperimentCaseV2 } from '../../experiment-case-v2';
import './ryusei-wave-v2.css';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: '東急 玉川髙島屋S・C LED VISION CUBE インスタレーション',
  description: '点の集まりと曖昧な動きによって、見る人の知覚が像を補完する映像作品。',
};

export default function RyuseiWaveV2() {
  return <ExperimentCaseV2
    className="ryusei-wave-v2"
    current="/v2/ryusei-wave"
    title={<h1 id="project-title">東急 玉川髙島屋S・C LED VISION CUBE インスタレーション</h1>}
    titleLabel="東急 玉川髙島屋S・C LED VISION CUBE インスタレーション"
    subtitle="星にも、魚の群れにも見える波。"
    summary={"点の集まりが、空の星にも海を泳ぐ魚の群れにも見える映像を制作。\n玉川髙島屋S・Cの3連LEDキューブにて展示上映。"}
    role={['企画／体験設計', 'インタラクションデザイン', 'モーションデザイン', '空間インスタレーション', '自然']}
    period="2025.08"
    tools={['p5.js', 'ChatGPT', 'Visual Studio Code']}
    team="個人制作"
    hero={{
      src: '/assets/ryusei-wave/exhibition-original.webp',
      alt: '夜の玉川髙島屋S・Cに設置された3連LEDキューブの映像展示',
    }}
    sections={[
      {
        label: '着眼点・表現',
        paragraphs: [
          '点の集まりは、見方によって星空にも魚の群れにも見える。人の知覚が、曖昧な像を補完して意味を見出す仕組みを使った映像を制作した。点の配置と動きに曖昧さを残し、見る人の経験や注意によって像が変化する状態をつくった。',
          '2025年8月、玉川髙島屋S・Cの3連LEDキューブで展示上映。異なる面と距離から見ても一つの運動として感じられるよう、複数画面へ映像を展開した。',
        ],
        gallery: (
          <div className="ryusei-v2-gallery" aria-label="昼・夜・近景の展示写真">
            {[
              { className: 'ryusei-v2-day', alt: '昼の3連LEDキューブの全景' },
              { className: 'ryusei-v2-night', alt: '夜のLEDキューブと周囲の街並み' },
              { className: 'ryusei-v2-detail', alt: '下から見上げたキューブの映像' },
            ].map((photo) => (
              <figure key={photo.className}>
                <a
                  className={`ryusei-v2-crop ${photo.className}`}
                  href="/assets/ryusei-wave/work.webp"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${photo.alt}を拡大`}
                >
                  <Image unoptimized src="/assets/ryusei-wave/work.webp" alt={photo.alt} width={2048} height={2976} loading="lazy" />
                </a>
              </figure>
            ))}
          </div>
        ),
      },
    ]}
  />;
}
