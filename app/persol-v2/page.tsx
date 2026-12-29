import type { Metadata } from 'next';
import PersolGate from './persol-gate';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: '非公開案件',
  description: 'パスワードをお持ちの方のみご覧いただける案件ページです。',
  robots: { index: false, follow: false },
};

export default function PersolV2() {
  return <PersolGate />;
}
