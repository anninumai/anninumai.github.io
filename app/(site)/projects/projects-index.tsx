'use client';

import { useMemo, useState } from 'react';
import { LockedPlaceholder, type ArchiveProject } from '../portfolio-archive';
import { useGatedProjects } from '../use-gated-projects';
import { UprightImage } from '../../knitted-vj-system-v2/upright-photo';

export function ProjectsIndex({ projects: initialProjects }: { projects: ArchiveProject[] }) {
  const projects = useGatedProjects(initialProjects);
  const [selected, setSelected] = useState<string | null>(null);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tag of project.categories) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts.entries()];
  }, [projects]);

  const visible = selected
    ? projects.filter((project) => project.categories.includes(selected))
    : projects;

  return (
    <>
      <div className="projects-filter" role="group" aria-label="カテゴリで絞り込み">
        <button
          type="button"
          className={selected === null ? 'is-active' : ''}
          aria-pressed={selected === null}
          onClick={() => setSelected(null)}
        >
          All<span className="projects-filter-count">{projects.length}</span>
        </button>
        {tags.map(([tag, count]) => (
          <button
            key={tag}
            type="button"
            className={selected === tag ? 'is-active' : ''}
            aria-pressed={selected === tag}
            onClick={() => setSelected(selected === tag ? null : tag)}
          >
            {tag}<span className="projects-filter-count">{count}</span>
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {visible.map((project) => (
          <a key={project.href} className="projects-card" href={`${project.href}/`}>
            <span className="projects-card-media">
              {project.locked ? (
                <LockedPlaceholder />
              ) : project.upright ? (
                <UprightImage src={project.image} alt="" width={project.upright[0]} height={project.upright[1]} />
              ) : (
                <img src={project.image} alt="" loading="lazy" decoding="async" />
              )}
            </span>
            <span className="projects-card-title">{project.title}</span>
            <span className="projects-card-subtitle">{project.subtitle}</span>
            {project.locked ? null : (
              <span className="projects-card-tags">{project.categories.map((category) => `#${category}`).join(' ')}</span>
            )}
            {project.honor ? <span className="projects-card-honor">{project.honor}</span> : null}
          </a>
        ))}
      </div>
    </>
  );
}
