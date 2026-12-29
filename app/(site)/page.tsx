import type { Metadata } from 'next';
import './v2-home.css';
import { PortfolioArchive } from './portfolio-archive';
import { V2Header } from './v2-header';
import { projects } from './projects-data';

export const dynamic = 'force-static';

const shareTitle = 'annin｜岸本安維乃 Aino Kishimoto — プランナー／インタラクションデザイナー';
const shareDescription = '岸本安維乃（annin / Aino Kishimoto）は、知覚や感覚を起点にしたメディア表現、インタラクションを探求しているプランナー/デザイナー。大手企業や公共のwebサービスから出版までビジュアル・編集も手がける。キャンパスベンチャーグランプリ大阪最優秀賞、電通テクノロジーとアイデアの学校銀賞。Rakuten Fashion Week TOKYO 2022 A/Wでは初のバーチャルドレスを用いたコレクションとして出展コラボし、その後も東京大学制作展やTOKYO NODE『攻殻機動隊展』など展示、パフォーマンスを行っている。';
// Not the PERSOL thumb: that work is password-gated, so its image should
// not be embedded in the public TOP page metadata.
const shareImage = 'https://anninumai.github.io/assets/v2-thumbs/focus-on.webp';

export const metadata: Metadata = {
  metadataBase: new URL('https://anninumai.github.io'),
  title: shareTitle,
  description: shareDescription,
  openGraph: {
    type: 'website',
    url: 'https://anninumai.github.io/',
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

export default function PortfolioV2Home() {
  return (
    <div className="work-index v2-index" id="top">
      <a className="skip" href="#works">作品一覧へ移動</a>
      <V2Header />

      <PortfolioArchive projects={projects} />
    </div>
  );
}
