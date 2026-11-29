import type { Metadata } from 'next';
import './v2-home.css';
import { PortfolioArchive } from './portfolio-archive';
import { V2Header } from './v2-header';
import { projects } from './projects-data';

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

export default function PortfolioV2Home() {
  return (
    <div className="work-index v2-index" id="top">
      <a className="skip" href="#works">作品一覧へ移動</a>
      <V2Header />

      <PortfolioArchive projects={projects} />
    </div>
  );
}
