import type { Metadata } from 'next';
import { V2Header } from '../v2-header';
import { projects } from '../projects-data';
import { ProjectsIndex } from './projects-index';
import './projects.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Projects — annin',
  description: '岸本安維乃のプロジェクト一覧。カテゴリで絞り込めます。',
};

export default function ProjectsPage() {
  return (
    <div className="projects-page">
      <V2Header />
      <main className="projects-main wrap">
        <p className="projects-label">PROJECTS</p>
        <ProjectsIndex projects={projects} />
      </main>
    </div>
  );
}
