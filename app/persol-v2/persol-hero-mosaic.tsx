import type { CSSProperties } from 'react';

// UI crops and restored assets are arranged without process-board annotations.
const sources = {
  'interview-overview': [1500, 900],
  'connection-check': [689, 490],
  'conversation': [583, 415],
  'mobile-dialogue': [294, 606],
  'mobile-question': [294, 612],
  'mobile-character': [294, 612],
  'mobile-result': [294, 612],
  'job-list': [661, 470],
} as const;

const tiles: { source: keyof typeof sources; x: number; y: number; width: number }[] = [
  { source: 'job-list', x: 0, y: 240, width: 600 },
  { source: 'mobile-question', x: 710, y: 200, width: 230 },
  { source: 'connection-check', x: 1050, y: 160, width: 600 },
  { source: 'mobile-dialogue', x: 1760, y: 220, width: 230 },
  { source: 'mobile-character', x: 220, y: 800, width: 230 },
  { source: 'interview-overview', x: 560, y: 820, width: 600 },
  { source: 'mobile-result', x: 1270, y: 780, width: 230 },
  { source: 'conversation', x: 1610, y: 830, width: 600 },
];

export function PersolHeroMosaic() {
  return <figure className="persol-v2-hero-visual persol-hero-mosaic" role="img" aria-label="求人一覧、面接の進行、接続確認と、動画から切り出した4種類のスマホUIを組み合わせたビジュアル">
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        {/* Enhance the original pixels so small labels are never regenerated. */}
        <filter id="persol-job-list-sharpen" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.65" result="soft" />
          <feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.6" k3="-0.6" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.06" intercept="-0.03" />
            <feFuncG type="linear" slope="1.06" intercept="-0.03" />
            <feFuncB type="linear" slope="1.06" intercept="-0.03" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
    <div className="persol-mosaic-canvas" aria-hidden="true">
      {tiles.map((tile, index) => {
        const [width, height] = sources[tile.source];
        return <div className={`persol-mosaic-card${tile.source.startsWith('mobile-') ? ' persol-mosaic-phone' : ''}`} key={`${tile.source}-${index}`} style={{
          left: `${tile.x / 2100 * 100}%`,
          top: `${tile.y / 1300 * 100}%`,
          width: `${tile.width / 2100 * 100}%`,
          aspectRatio: `${width} / ${height}`,
        } as CSSProperties}>
          <img src={`/assets/persol/hero-ui/${tile.source}${tile.source === 'job-list' ? '' : '-hq'}.webp`} alt="" width={width} height={height}
            style={tile.source === 'job-list' ? { filter: 'url(#persol-job-list-sharpen)' } : undefined}
            loading="eager" decoding="async" fetchPriority={index === 1 ? 'high' : 'auto'} />
        </div>;
      })}
    </div>
  </figure>;
}
