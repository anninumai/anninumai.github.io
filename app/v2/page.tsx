import type { Metadata } from 'next';
import './v2-home.css';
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

// Subtitles, summaries and fact rows mirror each detail page's hero intro.
// TOP shows only the title, subtitle and role tags, bottom-anchored; on the
// detail page the summary and remaining fact rows grow in and push them up.
// Card images are the detail hero files themselves, so the visual does not
// change across the cut.
const projects = [
  { title: 'Stop Motion Haptics', subtitle: 'ありえない変形に、手触りを。', summary: 'ストップモーションと触覚を組み合わせ、身近なものに触れる遊びを通じて普段は\n意識しない身体感覚に目を向けるコンテンツを制作した。東京大学制作展2026出展。', categories: ['企画／体験設計', 'インタラクションデザイン', 'ハプティクス／触覚', 'ストップモーション'], themedCategories: ['ハプティクス／触覚', 'ストップモーション'], tools: ['コマ撮り', '3Dプリント'], team: '共同制作', links: ['東京大学制作展2026 公式サイト'], heroImages: ['/assets/stop-motion-haptics/hero.webp'], image: '/assets/stop-motion-haptics/hero.webp', href: '/v2/stop-motion-haptics' },
  { title: '東京大学制作展2026 Beginning「たゆたう」', subtitle: 'キービジュアル制作', summary: '東京大学制作展2026 Beginning「たゆたう」のキービジュアルを制作した。\n赤と緑、2つのビジュアルをデザインした。', categories: ['VIデザイン'], themedCategories: [], period: '2026', team: '東京大学制作展', links: ['Beginning 公式サイト'], heroImages: ['/assets/iii-exhibition-beginning/exhibition-daylight.webp'], image: '/assets/iii-exhibition-beginning/exhibition-daylight.webp', href: '/v2/iii-exhibition-beginning' },
  { title: '東京大学制作展 main', subtitle: 'Webサイトのファーストビュー・トーン＆マナー', summary: '東京大学制作展 mainのWebサイトで、ファーストビューとサイト全体のトーン＆マナーを担当した。\n展示との最初の接点となる画面と、Web上での見え方の方向性をデザインした。', summaryWide: true, categories: ['アートディレクション', 'モーションデザイン', 'VIデザイン'], themedCategories: [], period: '2026', team: '東京大学制作展', links: ['main 公式サイト'], heroImages: ['/assets/iii-exhibition-main/hero-poster.webp'], image: '/assets/iii-exhibition-main/hero-poster.webp', href: '/v2/iii-exhibition-main' },
  { title: 'PERSOL AI Interview', subtitle: '等身大のAIバディと一緒に進める、対話型面接サービス', summary: 'パーソルと連携し、AIがキャリアバディとして仕事を探す人に寄り添う\nサービスを開発。面接画面のデザインリードを務めた。', categories: ['サービスデザイン', 'UX・UIデザイン', 'UXリサーチ', 'HRテック', 'AI', '新規事業'], themedCategories: ['HRテック', 'AI', '新規事業'], periodLabel: '関与期間', period: '2024.05–2026.03', tools: ['Figma', 'Miro'], team: 'PERSOL CAREER・STUDIO HOLIDAY ほか', heroImages: ['/assets/persol/hero-ui/job-list.webp', '/assets/persol/hero-ui/mobile-question-hq.webp', '/assets/persol/hero-ui/connection-check-hq.webp', '/assets/persol/hero-ui/mobile-dialogue-hq.webp', '/assets/persol/hero-ui/mobile-character-hq.webp', '/assets/persol/hero-ui/interview-overview-hq.webp', '/assets/persol/hero-ui/mobile-result-hq.webp', '/assets/persol/hero-ui/conversation-hq.webp'], image: '/assets/v2-thumbs/persol.webp', href: '/v2/persol' },
  { title: '積水ハウス', subtitle: 'イノベーション施設 キービジュアル提案', summary: '「暮らしと住まい」をテーマとしたイノベーション施設のキービジュアル\n提案において、コンセプトを3Dビジュアルとアニメーションで制作した。', categories: ['ビジュアルデザイン', 'モーションデザイン', '住まい・暮らし'], themedCategories: ['住まい・暮らし'], period: '2024.12', tools: ['Blender'], team: 'STUDIO HOLIDAY', heroImages: ['/assets/sekisuihouse/hero.webp'], image: '/assets/sekisuihouse/hero.webp', href: '/v2/sekisuihouse' },
  { title: 'Knitted VJ System', subtitle: '身体知を計算機表現へ編み直す、探索的ライブパフォーマンス', summary: '編む行為から表現を生み出すライブパフォーマンスを制作し、\n『攻殻機動隊展』（TOKYO NODE）にて上演した。', categories: ['インタラクションデザイン', '企画／体験設計', 'モーションデザイン', '編み物', 'ライブパフォーマンス'], themedCategories: ['編み物', 'ライブパフォーマンス'], period: '2026.03.22・制作期間1週間', tools: ['TouchDesigner', 'Sensor System'], team: '4名共同制作', upright: [6000, 4000], heroImages: ['/assets/knitted/live-original.webp'], image: '/assets/knitted/live-original.webp', href: '/v2/knitted-vj-system' },
  { title: 'X couture', subtitle: 'デジタルとフィジカルを横断し、ファッションの新しい可能性をひらくプロジェクト', summary: '購入者の写真に3Dドレスを合成する、デジタルファッションの制作プロジェクト。', categories: ['制作進行', 'PM', '3Dデザイン', 'ファッションテック'], themedCategories: ['ファッションテック'], period: '2021.11–2022.02', tools: ['Notion', 'Blender', 'Photoshop'], team: 'X couture・CGインターンチーム', links: ['yoshiokubo 2022 A/W ショー映像'], video: '/assets/runway.mp4', heroImages: ['/assets/runway-poster.webp'], image: '/assets/runway-poster.webp', href: '/v2/x-couture' },
  { title: '広報東京都', subtitle: '', summary: '「広報東京都」2023年9月号の表紙を\n企画・デザインした。', categories: ['ビジュアルデザイン', 'コンセプトデザイン', 'エディトリアル'], themedCategories: ['エディトリアル'], period: '2023.06–08', tools: ['Figma', 'Illustrator', 'Photoshop'], team: 'STUDIO HOLIDAY', links: ['広報東京都 2023年9月号の映像'], heroImages: ['/assets/koho-tokyo/cover.webp'], image: '/assets/koho-tokyo/cover.webp', href: '/v2/koho-tokyo' },
  { title: 'Focus on', subtitle: '名前がない感情でも、伝え、受け止めてもらえる感覚共有アプリ', summary: 'オノマトペとキャラクターを介し、言葉にしにくい疲れを信頼できる相手へ共有する\nアプリのUX/UI、キャラデザインを担当。Campus Venture Grand Prix Osakaで最優秀賞を受賞。', summaryWide: true, categories: ['サービスデザイン', 'UXリサーチ', 'UX・UIデザイン', 'インクルーシブデザイン', '新規事業'], themedCategories: ['インクルーシブデザイン', '新規事業'], period: '2022.06–12', tools: ['Figma', 'Illustrator', 'Prototype'], team: 'Focus on チーム', links: ['受賞情報'], heroImages: ['/assets/focus-on/hero-onomatopoeia.webp'], image: '/assets/focus-on/hero-onomatopoeia.webp', href: '/v2/focus-on' },
  { title: 'Lens — Memory Maker', subtitle: '存在しない人生の記憶をデザインしてくれるサービス', summary: '存在しない人生の情景を、本人の記憶として成立させるサービスプロトタイプ。\nShibuya QWS Challenge第22期に採択され、2種のプロトタイプを制作・検証した。', categories: ['サービスデザイン', 'UX・UIデザイン', '感性デザイン', '記憶'], themedCategories: ['感性デザイン', '記憶'], periodLabel: '採択プログラム', period: 'QWSチャレンジ第22期', tools: ['Figma', 'Claude Code', 'Generative Image', 'Prototype'], team: 'Project Lens', heroImages: ['/assets/lens/2.webp'], image: '/assets/lens/2.webp', href: '/v2/lens' },
  { title: 'Ryusei Wave', subtitle: '星にも、魚の群れにも見える波。', summary: '点の集まりが、空の星にも海を泳ぐ魚の群れにも見える映像を制作。\n玉川髙島屋S・Cの3連LEDキューブにて展示上映。', categories: ['企画／体験設計', 'インタラクションデザイン', 'モーションデザイン', '空間インスタレーション'], themedCategories: ['空間インスタレーション'], period: '2025.08', tools: ['p5.js', 'ChatGPT', 'Visual Studio Code'], team: '個人制作', heroImages: ['/assets/ryusei-wave/exhibition-original.webp'], image: '/assets/ryusei-wave/exhibition-original.webp', href: '/v2/ryusei-wave' },
  { title: 'OCTOMORPH', subtitle: 'メディア芸術祭アフターイベント｜渋谷サクラステージ 4F・404 Not Found', summary: '文化庁メディア芸術祭のアフターイベントでライブVJを担当。二人のVJの映像を\n重ねて同時に操作できるシステムを設計・制作し、本番の映像制作と操作を行った。', categories: ['ビジュアルデザイン', 'モーションデザイン', 'ライブパフォーマンス'], themedCategories: ['ライブパフォーマンス'], tools: ['TouchDesigner'], team: 'チームたこくり', video: '/assets/octomorph/live-at-venue.mp4', heroImages: ['/assets/octomorph/live-poster.webp'], image: '/assets/octomorph/live-poster.webp', href: '/v2/octomorph' },
  { title: '3D Characters', subtitle: '3Dキャラクターと造形の自主制作', categories: ['ビジュアルデザイン', '3Dモデリング', 'キャラクター'], themedCategories: ['3Dモデリング', 'キャラクター'], tools: ['Blender'], team: '個人制作', heroImages: ['/assets/3d-characters/ghosts.webp'], image: '/assets/3d-characters/ghosts.webp', href: '/v2/3d-characters' },
  { title: 'Knitted Display', subtitle: '情報の手触りを感じられる、柔らかなディスプレイ', summary: '編み目を画素として扱うsoft displayのプロトタイプ。暮らしのなかの柔らかな素材そのものが\n変化し、情報や気配を伝えるインターフェースとして提案した。暮らしの思想にて展示。', summaryWide: true, categories: ['マテリアルデザイン', 'インタラクションデザイン', '企画／体験設計', '編み物'], themedCategories: ['編み物'], period: '2026.07.25–08.01', tools: ['Knitting', 'Material Prototype'], team: '4名共同制作', heroImages: ['/assets/nnamuimonyo/exhibition-poster-full.webp'], image: '/assets/nnamuimonyo/exhibition-poster-full.webp', href: '/v2/knitted-display' },
  { title: '雨粒時計', subtitle: '空を身近に感じられる、雨の時計', summary: '雨粒が身体に触れたとき、遠くにある空が急に近く感じられた経験から、雨粒が\n雲から地上へ届くまでの距離を『時間』として表すWebプロトタイプを制作した。', categories: ['インタラクションデザイン', '企画／体験設計', '感性デザイン', '時間'], themedCategories: ['感性デザイン', '時間'], period: '2022.06', tools: ['STUDIO'], team: '個人制作', heroImages: ['/assets/rain-clock/hero-leaf.webp'], image: '/assets/rain-clock/hero-leaf.webp', href: '/v2/rain-clock' },
  { title: '夏の存在証明', subtitle: '自分だけの夏の音を、いつでも、どこでも。', summary: '「夏の存在証明」は、夏を想起させる音を選び、重ね、組み合わせて聴くことで、\n過ぎた夏を、どこにいても今この場に立ち上げられるWeb体験である。', categories: ['企画／体験設計', '感性デザイン', '自然'], themedCategories: ['感性デザイン', '自然'], period: '2025.08', tools: ['Figma', 'Claude Code'], team: '2名共同制作', heroImages: ['/assets/summer/interaction.webp'], image: '/assets/summer/interaction.webp', href: '/v2/summer' },
];

export default function PortfolioV2Home() {
  return (
    <div className="work-index v2-index" id="top">
      <a className="skip" href="#works">作品一覧へ移動</a>
      <V2Header />

      <PortfolioArchive projects={projects} />
    </div>
  );
}
