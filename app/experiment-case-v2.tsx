import type { ReactNode } from 'react';
import { ProjectIntroV2, type ProjectLinkV2 } from './project-intro-v2';
import { ProjectNavV2 } from './project-nav-v2';
import { V2Header } from './(site)/v2-header';
import './experiment-case-v2.css';

type Credit = { label: string; value: string };
type Figure = { src: string; alt: string; videoSrc?: string };
type Section = { label?: string; title?: string; paragraphs: string[]; figure?: Figure; gallery?: ReactNode };

type ExperimentCaseV2Props = {
  className?: string;
  current: string;
  title: ReactNode;
  titleLabel: string;
  subtitle: string;
  summary?: string;
  role: string[];
  period?: string;
  tools: string[];
  team: string;
  credits?: Credit[];
  links?: ProjectLinkV2[];
  hero: Figure;
  sections: Section[];
};

export function ExperimentCaseV2({
  className = '',
  current,
  title,
  titleLabel,
  subtitle,
  summary,
  role,
  period,
  tools,
  team,
  credits = [],
  links = [],
  hero,
  sections,
}: ExperimentCaseV2Props) {
  return (
    <div className={`experiment-v2-case ${className}`}>
      <a className="skip" href="#overview">本文へ移動</a>
      <V2Header reserveSpace />
      <main>
        <section className="hero wrap experiment-v2-hero" aria-label={titleLabel}>
          <figure className="experiment-v2-hero-figure">
            {hero.videoSrc ? (
              <>
                <a className="experiment-v2-hero-poster" href={hero.src} target="_blank" rel="noreferrer" aria-label={`${hero.alt}を拡大`}>
                  <img src={hero.src} alt={hero.alt} fetchPriority="high" />
                </a>
                <video className="experiment-v2-hero-video" autoPlay muted loop playsInline preload="auto" poster={hero.src} aria-label={hero.alt}>
                  <source src={hero.videoSrc} type="video/mp4" />
                </video>
              </>
            ) : (
              <a href={hero.src} target="_blank" rel="noreferrer" aria-label={`${hero.alt}を拡大`}>
                <img src={hero.src} alt={hero.alt} fetchPriority="high" />
              </a>
            )}
          </figure>
          <ProjectIntroV2
            title={title}
            subtitle={subtitle}
            summary={summary}
            role={role}
            period={period}
            tools={tools}
            team={team}
            credits={credits}
            links={links}
          />
        </section>

        {sections.map((section, index) => (
          <section className="wrap section-grid experiment-v2-section" key={section.label ?? `section-${index}`}>
            {section.label ? (
              <div className="section-label"><span>{section.label}</span></div>
            ) : (
              <div className="section-label" aria-hidden="true" />
            )}
            <div>
              {section.title && <h2>{section.title}</h2>}
              {section.paragraphs.map((paragraph) => <p className="body-copy" key={paragraph}>{paragraph}</p>)}
              {section.figure && (
                <figure className="experiment-v2-detail">
                  <a href={section.figure.src} target="_blank" rel="noreferrer" aria-label={`${section.figure.alt}を拡大`}>
                    <img src={section.figure.src} alt={section.figure.alt} loading={index === 0 ? 'eager' : 'lazy'} />
                  </a>
                </figure>
              )}
              <div className="experiment-v2-gallery">{section.gallery}</div>
            </div>
          </section>
        ))}
        <ProjectNavV2 current={current} />
      </main>
    </div>
  );
}
