import type { ReactNode } from 'react';
import { V2RouteReset } from './v2-route-reset';
import './v2-scale.css';
import './project-media.css';
import './project-hero.css';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://anninumai.github.io/v2/#website',
      url: 'https://anninumai.github.io/v2/',
      name: 'Aino Kishimoto — Portfolio',
      inLanguage: 'ja',
    },
    {
      '@type': 'Person',
      '@id': 'https://anninumai.github.io/v2/about/#person',
      name: 'Aino Kishimoto',
      alternateName: '岸本安維乃',
      url: 'https://anninumai.github.io/v2/',
      description:
        'Billy Blue College of Design（Torrens University Australia）でCommunication Designを学び、デジタルプロダクトやサービスのコンセプト立案から、UX/UI設計、プロトタイプ制作まで一貫して取り組んでいます。人の知覚や感覚特性に働きかける体験設計に関心があり、多感覚知覚、触知覚などの研究領域を参照しながら、インタラクションデザインの開発・制作を行っています。媒体を問わず、デジタルとフィジカルのあいだを横断した制作活動を行っています。',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Billy Blue College of Design, Torrens University Australia',
      },
      knowsAbout: ['体験設計', 'インタラクションデザイン', 'UX/UI設計', '多感覚知覚', '触知覚'],
      award: ['Campus Venture Grand Prix Osaka 最優秀賞（Focus on）'],
      workExample: [
        { '@type': 'CreativeWork', name: 'PERSOL AI Interview', url: 'https://anninumai.github.io/v2/persol' },
        { '@type': 'CreativeWork', name: '感覚過敏・発達学生向けアプリ Focus on', url: 'https://anninumai.github.io/v2/focus-on', award: 'Campus Venture Grand Prix Osaka 最優秀賞' },
        { '@type': 'CreativeWork', name: 'Lens (Memory Maker)', url: 'https://anninumai.github.io/v2/lens', award: 'Shibuya QWS Challenge 第22期 採択' },
        { '@type': 'CreativeWork', name: 'Stop Motion Haptics', url: 'https://anninumai.github.io/v2/stop-motion-haptics', award: '東京大学制作展2026 出展' },
        { '@type': 'CreativeWork', name: 'TOKYO NODE 攻殻機動隊展 scratch＆build Knitted VJ System', url: 'https://anninumai.github.io/v2/knitted-vj-system', award: '『攻殻機動隊展』（TOKYO NODE）上演' },
        { '@type': 'CreativeWork', name: 'X couture RAKUTEN FASHION WEEK 2022', url: 'https://anninumai.github.io/v2/x-couture', award: 'Rakuten Fashion Week TOKYO 2022 A/W 発表' },
      ],
    },
  ],
};

export default function V2Layout({ children }: { children: ReactNode }) {
  return (
    <div className="v2-site">
      <link rel="preload" href="/fonts/zen-kaku-gothic-new/about-bold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <V2RouteReset />
      {children}
    </div>
  );
}
