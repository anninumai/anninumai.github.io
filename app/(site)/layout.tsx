import type { ReactNode } from 'react';
import { V2RouteReset } from './v2-route-reset';
import { LoginButton } from '../login-gate';
import './v2-scale.css';
import './project-media.css';
import './project-hero.css';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://anninumai.github.io/#website',
      url: 'https://anninumai.github.io/',
      name: 'annin｜岸本安維乃 Aino Kishimoto',
      inLanguage: 'ja',
    },
    {
      '@type': 'Person',
      '@id': 'https://anninumai.github.io/about/#person',
      name: '岸本安維乃',
      alternateName: ['annin', 'Aino Kishimoto'],
      jobTitle: 'プランナー／インタラクションデザイナー',
      url: 'https://anninumai.github.io/',
      sameAs: ['https://x.com/suisuisoyoyo17'],
      description:
        '岸本安維乃（annin / Aino Kishimoto）は、知覚や感覚を起点にしたメディア表現、インタラクションを探求しているプランナー/デザイナー。大手企業や公共のwebサービスから出版までビジュアル・編集も手がける。キャンパスベンチャーグランプリ大阪最優秀賞、電通テクノロジーとアイデアの学校銀賞。Rakuten Fashion Week TOKYO 2022 A/Wでは初のバーチャルドレスを用いたコレクションとして出展コラボし、その後も東京大学制作展やTOKYO NODE『攻殻機動隊展』など展示、パフォーマンスを行っている。',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Billy Blue College of Design, Torrens University Australia',
      },
      knowsAbout: [
        '知覚や感覚特性を扱ったメディア、インタラクション',
        '触覚／ハプティクス',
        'クロスモーダル',
        '視覚認知',
        '多感覚知覚',
        '触知覚',
        'インタラクションデザイン',
        'UXプランニング',
        'メディア表現',
        'ストップモーション',
        'オーディオビジュアル',
        '編み物・テキスタイル',
      ],
      award: ['Campus Venture Grand Prix Osaka 最優秀賞（Focus on）', '電通テクノロジーとアイデアの学校 銀賞'],
      workExample: [
        { '@type': 'CreativeWork', name: 'PERSOL AI Interview', url: 'https://anninumai.github.io/persol' },
        { '@type': 'CreativeWork', name: '感覚過敏・発達学生向けアプリ Focus on', url: 'https://anninumai.github.io/focus-on', award: 'Campus Venture Grand Prix Osaka 最優秀賞' },
        { '@type': 'CreativeWork', name: 'Lens (Memory Maker)', url: 'https://anninumai.github.io/lens', award: 'Shibuya QWS Challenge 第22期 採択' },
        { '@type': 'CreativeWork', name: 'Stop Motion Haptics', url: 'https://anninumai.github.io/stop-motion-haptics', award: '東京大学制作展2026 出展' },
        { '@type': 'CreativeWork', name: 'TOKYO NODE 攻殻機動隊展 scratch＆build Knitted VJ System', url: 'https://anninumai.github.io/knitted-vj-system', award: '『攻殻機動隊展』（TOKYO NODE）上演' },
        { '@type': 'CreativeWork', name: 'X couture RAKUTEN FASHION WEEK 2022', url: 'https://anninumai.github.io/x-couture', award: 'Rakuten Fashion Week TOKYO 2022 A/W 発表' },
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
      <LoginButton />
    </div>
  );
}
