import type { ArchiveProject } from './portfolio-archive';

// Full PERSOL card data. Kept out of projects-data.ts so the title detail,
// summary and hero image paths are not embedded in the initial HTML of the
// TOP / projects pages; this module is loaded as a separate chunk only
// after login (see use-gated-projects.ts).
export const persolProject: ArchiveProject = {
  title: '等身大のAIバディと一緒に進める、対話型面接サービス',
  subtitle: 'PERSOL AI Interview',
  summary: 'パーソルと連携し、AIがキャリアバディとして仕事を探す人に寄り添う\nサービスを開発。面接画面のデザインリードを務めた。',
  categories: ['サービスデザイン', 'UX・UIデザイン', 'UXリサーチ', 'HRテック', 'AI', '新規事業'],
  themedCategories: ['HRテック', 'AI', '新規事業'],
  periodLabel: '関与期間',
  period: '2024.05–2026.03',
  tools: ['Figma', 'Miro'],
  team: 'PERSOL CAREER・STUDIO HOLIDAY ほか',
  heroImages: [
    '/assets/persol/hero-ui/job-list.webp',
    '/assets/persol/hero-ui/mobile-question-hq.webp',
    '/assets/persol/hero-ui/connection-check-hq.webp',
    '/assets/persol/hero-ui/mobile-dialogue-hq.webp',
    '/assets/persol/hero-ui/mobile-character-hq.webp',
    '/assets/persol/hero-ui/interview-overview-hq.webp',
    '/assets/persol/hero-ui/mobile-result-hq.webp',
    '/assets/persol/hero-ui/conversation-hq.webp',
  ],
  image: '/assets/v2-thumbs/persol.webp',
  href: '/persol',
};
