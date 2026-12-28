import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 icons: { icon: '/favicon.webp' },
 title: 'annin｜岸本安維乃 Aino Kishimoto — プランナー／インタラクションデザイナー',
 description: '岸本安維乃（annin / Aino Kishimoto）は、知覚や感覚を起点にしたメディア表現、インタラクションを探求しているプランナー/デザイナー。大手企業や公共のwebサービスから出版までビジュアル・編集も手がける。キャンパスベンチャーグランプリ大阪最優秀賞、電通テクノロジーとアイデアの学校銀賞。Rakuten Fashion Week TOKYO 2022 A/Wでは初のバーチャルドレスを用いたコレクションとして出展コラボし、その後も東京大学制作展やTOKYO NODE『攻殻機動隊展』など展示、パフォーマンスを行っている。',
 metadataBase: new URL('https://anninumai.github.io'),
 openGraph: {
  title: 'annin｜岸本安維乃 Aino Kishimoto — プランナー／インタラクションデザイナー',
  description: '岸本安維乃（annin / Aino Kishimoto）は、知覚や感覚を起点にしたメディア表現、インタラクションを探求しているプランナー/デザイナー。大手企業や公共のwebサービスから出版までビジュアル・編集も手がける。キャンパスベンチャーグランプリ大阪最優秀賞、電通テクノロジーとアイデアの学校銀賞。Rakuten Fashion Week TOKYO 2022 A/Wでは初のバーチャルドレスを用いたコレクションとして出展コラボし、その後も東京大学制作展やTOKYO NODE『攻殻機動隊展』など展示、パフォーマンスを行っている。',
  url: 'https://anninumai.github.io/',
  siteName: 'annin｜岸本安維乃 Aino Kishimoto',
  type: 'website',
 },
 robots: { index: true, follow: true },
 verification: { google: 'elQisez61JmjwIwBYiKvqaIeKK9KL6imByF1_ln29Ac' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ja"><body>{children}</body></html>; }
