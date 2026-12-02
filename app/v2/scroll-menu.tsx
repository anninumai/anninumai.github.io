'use client';

import { useEffect, useState } from 'react';

const LINKS = [
  { label: 'PROJECTS', href: '/v2/projects/' },
  { label: 'PLAYGROUND', href: '/v2/playground/' },
  { label: 'ABOUT', href: '/v2/about/' },
];

export function ScrollMenu() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const header = document.querySelector('.v2-shared-header');
    if (!header) {
      const onScroll = () => setVisible(window.scrollY > 120);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open ]);

  return (
    <>
      <button
        type="button"
        className={`v2-scroll-menu-button${visible && !open ? ' is-visible' : ''}`}
        aria-expanded={open}
        aria-label="メニューを開く"
        onClick={() => setOpen(true)}
      >
        <span className="v2-scroll-menu-lines" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="v2-scroll-menu-label" aria-hidden="true">MENU</span>
      </button>
      {open && (
        <div className="v2-scroll-drawer">
          <button
            type="button"
            className="v2-scroll-drawer-close"
            aria-label="メニューを閉じる"
            onClick={() => setOpen(false)}
          >
            <span className="v2-scroll-drawer-close-mark" aria-hidden="true">×</span>
            <span aria-hidden="true">CLOSE</span>
          </button>
          <nav aria-label="サイトメニュー">
            <a href="/v2/" onClick={() => setOpen(false)}>annin | Aino Kishimoto</a>
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
