import type { Metadata } from 'next';
import Image from 'next/image';
import { V2Header } from '../v2-header';
import { AboutGesture } from './about-gesture';
import './about-v2.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'annin｜岸本安維乃 Aino Kishimoto — About',
  description: '岸本安維乃（annin / Aino Kishimoto）のプロフィール、経歴、展示・受賞歴。キャンパスベンチャーグランプリ大阪最優秀賞、電通テクノロジーとアイデアの学校銀賞、Rakuten Fashion Week TOKYO 2022 A/W発表、東京大学制作展2026出展。',
};

const experience = [
  { year: '2023–2026', title: 'UX/UI Research & Design', detail: 'STUDIO HOLIDAY', logo: '/assets/about/studio-holiday.webp', href: 'https://studioholiday.jp/' },
  { year: '2021–2022', title: 'UX/UI Design Internship', detail: 'SEESAW', logo: '/assets/about/seesaw.webp', href: 'https://seesaw-design.co.jp/' },
  { year: '2021', title: 'Communication Design Internship', detail: 'Landor Tokyo（WPP）', logo: '/assets/about/landor.webp', href: 'https://landor.com/ja/' },
];

const awardsExhibitions = [
  { year: '2026', title: 'Haptic Design School & Hackathon 2026 採択', detail: 'Loftwork × 慶應義塾大学大学院メディアデザイン研究科（KMD）' },
  { year: '2026', title: '東京大学制作展2026 出展', detail: 'Stop Motion Haptics', href: '/v2/stop-motion-haptics' },
  { year: '2026', title: '電通テクノロジーとアイデアの学校 銀賞', detail: '受賞企画「865 15」', href: 'https://www.career.dentsu.jp/intern/technology/2026/' },
  { year: '2026', title: 'んあむぃむぉにょ展「暮らしの思想」出展', detail: 'Knitted Display', href: '/v2/knitted-display' },
  { year: '2025', title: 'SHIBUYA QWS Challenge 第22期 採択', detail: 'Lens — Memory Maker', href: '/v2/lens' },
  { year: '2025', title: '電通グループ統合レポート2025 掲載', detail: '電通SDGs児童書 グランドデザイン', href: '/v2/minnade-shiritai' },
  { year: '2025', title: '玉川髙島屋S・C LED VISION CUBE 上映', detail: 'Ryusei Wave', href: '/v2/ryusei-wave' },
  { year: '2022', title: 'Rakuten Fashion Week TOKYO 2022 A/W 発表', detail: 'X couture', href: '/v2/x-couture' },
  { year: '2022', title: 'キャンパスベンチャーグランプリ大阪 最優秀賞', detail: 'Focus on', href: '/v2/focus-on' },
];

const events = [
  { year: '2026', title: 'Knitted VJ System', detail: 'audio-visual performance ｜ TOKYO NODE『攻殻機動隊展』', href: '/v2/knitted-vj-system' },
  { year: '2026', title: 'OCTOMORPH', detail: 'VJ ｜ 文化庁メディア芸術祭アフターイベント・渋谷サクラステージ 4F・404 Not Found', href: '/v2/octomorph' },
  { year: '2025', title: 'U Night', detail: 'VJ ｜ 渋谷・宮下パーク or' },
];

type Entry = { year: string; title: string; detail: string; href?: string; logo?: string };

function RecordList({ items }: { items: Entry[] }) {
  return <div className="about-v2-record-list">{items.map((item) => {
    const content = <>
      <span className="about-v2-record-year">{item.year}</span>
      {item.logo && <Image className="about-v2-record-logo" src={item.logo} alt="" width={48} height={48} unoptimized />}
      <span className="about-v2-record-description"><strong>{item.title}</strong><small>{item.detail}</small></span>
    </>;
    const external = item.href?.startsWith('http');
    return item.href
      ? <a key={`${item.year}-${item.title}`} href={external ? item.href : `${item.href}/`} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{content}</a>
      : <div key={`${item.year}-${item.title}`}>{content}</div>;
  })}</div>;
}

export default function AboutV2Page() {
  return <div className="about-v2-page">
    <a className="skip" href="#about-v2-main">本文へ移動</a>
    <V2Header />
    <main id="about-v2-main">
      <section className="about-v2-records wrap" aria-label="経歴と活動" tabIndex={0}>
        <AboutGesture />
        <div className="about-v2-record-grid">
          <div className="about-v2-profile-name">
            <p className="about-v2-profile-name-text">岸本安維乃 <span className="about-v2-profile-name-en">Aino Kishimoto</span></p>
            <p className="about-v2-profile-roles">UXリサーチ・インタラクションデザイン</p>
          </div>
          <section className="about-v2-experience">
            <h2>Experience</h2>
            <RecordList items={experience} />
          </section>
          <section>
            <h2>Awards / Exhibitions</h2>
            <RecordList items={awardsExhibitions} />
          </section>
          <section>
            <h2>Events</h2>
            <RecordList items={events} />
          </section>
          <section>
            <h2>Education</h2>
            <dl className="about-v2-education">
              <div>
                <dt><time dateTime="2019">2019</time><span>–</span><time dateTime="2022">2022</time></dt>
                <dd><strong>Billy Blue College of Design / Torrens University Australia</strong><small>Bachelor of Communication Design（中退）</small></dd>
              </div>
              <div>
                <dt><time dateTime="2015">2015</time><span>–</span><time dateTime="2018">2018</time></dt>
                <dd><strong>Chiba Prefectural Kohnodai High School</strong></dd>
              </div>
            </dl>
          </section>
        </div>
      </section>
    </main>
  </div>;
}
