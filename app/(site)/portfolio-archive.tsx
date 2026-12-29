'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { UprightImage } from '../knitted-vj-system-v2/upright-photo';
import { useGatedProjects } from './use-gated-projects';

function LockedPlaceholder({ large = false }: { large?: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: '100%',
        background: large
          ? 'linear-gradient(160deg, #3a3a38 0%, #252522 70%)'
          : 'linear-gradient(160deg, #ececea 0%, #e2e2df 100%)',
        color: large ? 'rgba(255,255,255,0.75)' : 'rgba(26,26,26,0.45)',
      }}
    >
      <svg width={large ? 44 : 28} height={large ? 44 : 28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        <circle cx="12" cy="16" r="1" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}

export { LockedPlaceholder };

export type ArchiveProject = {
  title: string;
  subtitle: string;
  summary?: string;
  summaryWide?: boolean;
  honor?: string;
  categories: string[];
  themedCategories: string[];
  periodLabel?: string;
  period?: string;
  tools?: string[];
  team: string;
  links?: string[];
  heroImages: string[];
  upright?: [number, number];
  video?: string;
  image: string;
  href: string;
  // Placeholder entry for password-gated works; full data loads after login.
  locked?: boolean;
};

// Native document scrolling keeps every work reachable even before hydration,
// on slower devices, and when JavaScript is unavailable.
// The overlay shows only the title, subtitle and role tags, bottom-anchored
// like the detail hero intro. On the detail page the summary and the
// remaining fact rows grow in from zero height and push them up.
export function PortfolioArchive({ projects: initialProjects }: { projects: ArchiveProject[] }) {
  const projects = useGatedProjects(initialProjects);
  const preloaded = useRef(new Set<string>());
  const cardRefs = useRef(new Map<string, HTMLElement>());
  const videoRefs = useRef(new Map<string, HTMLVideoElement>());

  // Warm up the detail page while its card is on screen: prefetch the
  // document itself and preload its hero, so the TOP -> detail cut never
  // waits on (or visibly reloads) anything.
  const preloadHero = (project: ArchiveProject) => {
    if (project.locked) return;
    const docKey = `doc:${project.href}`;
    if (!preloaded.current.has(docKey)) {
      preloaded.current.add(docKey);
      const docLink = document.createElement('link');
      docLink.rel = 'prefetch';
      docLink.href = `${project.href}/`;
      document.head.appendChild(docLink);
    }
    for (const src of project.heroImages) {
      if (preloaded.current.has(src)) continue;
      preloaded.current.add(src);
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      link.setAttribute('fetchpriority', 'high');
      document.head.appendChild(link);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const href = (entry.target as HTMLElement).dataset.href;
        const project = projects.find((p) => p.href === href);
        if (project) preloadHero(project);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.85 });
    cardRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects]);

  // Card videos play only while their card is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.intersectionRatio >= 0.85) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    }, { threshold: [0, 0.85] });
    videoRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [projects]);

  return (
    <main className="v2-archive-track" id="works" style={{
      '--archive-count': projects.length,
    } as CSSProperties}>
      <div className="v2-archive-world">
        {projects.map((project, index) => (
          <article
            className="v2-archive-card"
            id={`project-${project.href.split('/').filter(Boolean).at(-1)}`}
            key={project.href}
            data-href={project.href}
            ref={(el) => { if (el) cardRefs.current.set(project.href, el); }}
          >
            <a href={`${project.href}/`} onMouseEnter={() => preloadHero(project)} onFocus={() => preloadHero(project)}>
              <div className="v2-project-visual">
                {project.locked ? (
                  <LockedPlaceholder large />
                ) : project.video ? (
                  <video muted loop playsInline preload="metadata" poster={project.image} src={project.video}
                    ref={(el) => { if (el) videoRefs.current.set(project.href, el); }} aria-hidden="true" />
                ) : project.upright ? (
                  <UprightImage src={project.image} alt="" width={project.upright[0]} height={project.upright[1]} />
                ) : (
                  <img src={project.image} alt="" loading={index < 2 ? 'eager' : 'lazy'} decoding="async"
                    fetchPriority={index < 2 ? 'high' : 'low'} />
                )}
              </div>
              <span className="v2-project-shade" aria-hidden="true" />
              <div className="v2-archive-copy" aria-label={project.locked ? `${project.title}。${project.subtitle}` : `${project.title}：${project.subtitle}。担当：${project.categories.filter((c) => !project.themedCategories.includes(c)).join('、')}`}>
                <div className="v2-archive-copy-main">
                  {project.honor ? <p className="v2-project-honor">{project.honor}</p> : null}
                  <h2>{project.title}</h2>
                  <p className="v2-project-subtitle"><strong>{project.subtitle}</strong></p>
                </div>
                {project.locked ? null : (
                <dl className="v2-archive-facts">
                  <div>
                    <dt>担当カテゴリ</dt>
                    <dd className="v2-project-tags">
                      {project.categories.filter((category) => !project.themedCategories.includes(category)).map((category) => (
                        <span key={category}>#{category}</span>
                      ))}
                    </dd>
                  </div>
                </dl>
                )}
              </div>
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
