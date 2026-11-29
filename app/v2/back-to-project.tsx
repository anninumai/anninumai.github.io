'use client';

import { usePathname } from 'next/navigation';

export function BackToProject() {
  const pathname = usePathname();
  const slug = pathname.split('/').filter(Boolean).at(-1);

  return (
    <a className="v2-back-link" href={`/v2/#project-${slug}`} aria-label="この作品のTOPカードに戻る">‹</a>
  );
}
