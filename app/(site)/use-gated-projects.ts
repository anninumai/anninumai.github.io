'use client';

import { useEffect, useState } from 'react';
import { useLoggedIn } from '../login-gate';
import type { ArchiveProject } from './portfolio-archive';

// The password-gated work has no entry at all in the initial list, so
// nothing of it (card, title, placeholder) ships in the initial HTML.
// After login, the full card data is fetched as a separate chunk and
// prepended; before login it is never requested.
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
  return [persol, ...projects];
}
