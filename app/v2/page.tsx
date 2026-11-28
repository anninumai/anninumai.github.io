import type { Metadata } from 'next';
import '../home.css';
import './v2-home.css';
import { KnitBackground } from './knit-background';
import { KnitCursorShadow } from './knit-cursor-shadow';
import { PortfolioArchive } from './portfolio-archive';
import { V2Header } from './v2-header';

export const dynamic = 'force-static';

const shareTitle = 'anninのポートフォリオ';
const shareDescription = 'anninのポートフォリオ。UX/UI、インタラクション、映像などの作品を紹介します。';
const shareImage = 'https://anninumai.github.io/assets/v2-thumbs/persol.webp';

export const metadata: Metadata = {
  metadataBase: new URL('https://anninumai.github.io'),
  title: shareTitle,
  description: shareDescription,
  openGraph: {
    type: 'website',
    url: 'https://anninumai.github.io/v2/',
    siteName: 'annin',
    title: shareTitle,
    description: shareDescription,
    images: [{ url: shareImage, width: 1600, height: 900, alt: shareTitle }],
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description: shareDescription,
    images: [shareImage],
  },
};

const projects = [
  { title: '東京大学制作展 Beginning — Key Visual', image: '/assets/v2-thumbs/iii-exhibition-beginning.webp', href: '/v2/iii-exhibition-beginning' },
  { title: '東京大学制作展 main — Web Design', image: '/assets/v2-thumbs/iii-exhibition-main.webp', href: '/v2/iii-exhibition-main' },
  { title: 'Stop Motion Haptics 東京大学制作展2026 出展', image: '/assets/v2-thumbs/stop-motion-haptics.webp', href: '/v2/stop-motion-haptics' },
  { title: 'PERSOL AI Interview', image: '/assets/v2-thumbs/persol.webp', href: '/v2/persol' },
  { title: '積水ハウス — Key Visual', image: '/assets/v2-thumbs/sekisuihouse.webp', href: '/v2/sekisuihouse' },
  { title: 'Knitted VJ System TOKYO NODE 出展', image: '/assets/v2-thumbs/knitted-vj.webp', href: '/v2/knitted-vj-system' },
  { title: 'X couture RAKUTEN FASHION 出展', image: '/assets/v2-thumbs/x-couture.webp', href: '/v2/x-couture' },
  { title: '広報東京都 表紙企画', image: '/assets/v2-thumbs/koho-tokyo.webp', href: '/v2/koho-tokyo' },
  { title: 'Focus on', image: '/assets/v2-thumbs/focus-on.webp', href: '/v2/focus-on' },
  { title: 'Lens — Memory Maker', image: '/assets/v2-thumbs/lens.webp', href: '/v2/lens' },
  { title: 'Ryusei Wave 玉川髙島屋S・C', image: '/assets/v2-thumbs/ryusei-wave.webp', href: '/v2/ryusei-wave' },
  { title: 'OCTOMORPH', image: '/assets/v2-thumbs/octomorph.webp', href: '/v2/octomorph' },
  { title: '3D Characters', image: '/assets/v2-thumbs/3d-characters.webp', href: '/v2/3d-characters' },
  { title: 'Knitted Display', image: '/assets/v2-thumbs/knitted-display.webp', href: '/v2/knitted-display' },
  { title: '雨粒時計', image: '/assets/v2-thumbs/rain-clock.webp', href: '/v2/rain-clock' },
  { title: '夏の存在証明', image: '/assets/v2-thumbs/summer.webp', href: '/v2/summer' },
];

export default function PortfolioV2Home() {
  return (
    <div className="work-index v2-index" id="top">
      <KnitBackground />
      <KnitCursorShadow />
      <a className="skip" href="#works">作品一覧へ移動</a>
      <V2Header />

      <PortfolioArchive projects={projects} />
    </div>
  );
}
