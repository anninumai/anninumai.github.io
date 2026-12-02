'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { ToolList } from './tool-list';

type CreditItem = {
  label: string;
  value: ReactNode;
};

export type ProjectLinkV2 = { label: string; href: string };

type ProjectIntroV2Props = {
  title: ReactNode;
  subtitle: string;
  summary?: string;
  role: string[];
  period?: string;
  tools: string[];
  team: string;
  periodLabel?: string;
  credits?: CreditItem[];
  links?: ProjectLinkV2[];
};

export function ProjectIntroV2({
  title,
  subtitle,
  summary,
  role,
  period,
  tools,
  team,
  periodLabel = '期間',
  credits = [],
  links = [],
}: ProjectIntroV2Props) {
  const [teamOpen, setTeamOpen] = useState(false);
  const hasTeamDetail = credits.length > 0;

  return (
    <div className="v2-project-intro" id="overview">
      <div className="v2-project-intro-overlay">
        <div className="v2-project-intro-copy">
          {title}
          <p className="v2-project-intro-subtitle"><strong>{subtitle}</strong></p>
        </div>
        <div className="v2-project-tags v2-project-intro-overlay-tags" aria-hidden="true">
          {role.map((item) => <span key={item}>#{item}</span>)}
        </div>
      </div>
      {summary && <p className="v2-project-intro-summary"><span>{summary}</span></p>}

      <dl className="v2-project-facts" aria-label="プロジェクト情報">
        <div>
          <dt>担当カテゴリ</dt>
          <dd className="v2-project-tags">
            {role.map((item) => <span key={item}>#{item}</span>)}
          </dd>
        </div>
        {period && <div><dt>{periodLabel}</dt><dd>{period}</dd></div>}
        {tools.length > 0 && <div><dt>使用ツール</dt><dd><ToolList tools={tools} /></dd></div>}
        <div className={hasTeamDetail && !teamOpen ? 'v2-project-fact-action' : undefined}>
          <dt>チーム</dt>
          <dd>
            {hasTeamDetail && !teamOpen ? (
              <button
                type="button"
                aria-expanded={teamOpen}
                aria-controls="v2-team-detail"
                onClick={() => setTeamOpen(true)}
              >
                <span>{team}</span><span className="v2-project-disclosure-icon" aria-hidden="true">+</span>
              </button>
            ) : team}
          </dd>
        </div>
        {links.length > 0 && <div>
          <dt>リンク</dt>
          <dd className="v2-project-links">{links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}</dd>
        </div>}
      </dl>

      {teamOpen && (
        <section className="v2-project-detail-panel v2-project-credits-panel" id="v2-team-detail" aria-label="プロジェクトクレジット">
          <p className="v2-project-panel-label">プロジェクトクレジット</p>
          <dl className="v2-project-credits-list">
            {credits.map((item, index) => <div key={`${item.label}-${index}`}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
          </dl>
          <div className="v2-project-credits-close">
            <button type="button" aria-controls="v2-team-detail" onClick={() => setTeamOpen(false)}>
              <span>閉じる</span><span className="v2-project-disclosure-icon" aria-hidden="true">−</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
