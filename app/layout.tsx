import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 icons: { icon: '/favicon.webp' },
 title: 'Aino Kishimoto — Portfolio',
 description: '岸本安維乃（Aino Kishimoto）のポートフォリオ。デジタルプロダクトやサービスのコンセプト立案から、UX/UI設計、プロトタイプ制作まで。人の知覚や感覚特性に働きかける体験設計と、デジタルとフィジカルのあいだを横断した制作を紹介します。',
 metadataBase: new URL('https://anninumai.github.io'),
 openGraph: {
  title: 'Aino Kishimoto — Portfolio',
  description: '岸本安維乃（Aino Kishimoto）のポートフォリオ。デジタルプロダクトやサービスのコンセプト立案から、UX/UI設計、プロトタイプ制作まで。人の知覚や感覚特性に働きかける体験設計と、デジタルとフィジカルのあいだを横断した制作を紹介します。',
  url: 'https://anninumai.github.io/v2/',
  siteName: 'Aino Kishimoto — Portfolio',
  type: 'website',
 },
 robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ja"><body>{children}</body></html>; }
