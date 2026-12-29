'use client';

import { useEffect, useState } from 'react';
import { useLoggedIn } from '../login-gate';
import type { ArchiveProject } from './portfolio-archive';

// Locked cards (currently PERSOL) ship only a placeholder entry in the
// initial HTML. After login, the full card data is fetched as a separate
// chunk and swapped in; before login it is never requested.
export function useGatedProjects(projects: ArchiveProject[]): ArchiveProject[] {
  const loggedIn = useLoggedIn();
  const [persol, setPersol] = useState<ArchiveProject | null>(null);

  useEffect(() => {
    if (!loggedIn || persol) return;
    let cancelled = false;
    import('./persol-card-data')
      .then((mod) => {
        if (!cancelled) setPersol(mod.persolProject);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [loggedIn, persol]);

  if (!loggedIn || !persol) return projects;
  return projects.map((project) => (project.locked ? persol : project));
}
