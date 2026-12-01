const projects = [
  ['/v2/iii-exhibition-beginning', '東京大学制作展 Beginning — Key Visual'],
  ['/v2/iii-exhibition-main', '東京大学制作展 main — Web'],
  ['/v2/stop-motion-haptics', 'Stop Motion Haptics'],
  ['/v2/persol', 'PERSOL AI Interview'],
  ['/v2/sekisuihouse', '積水ハウス メインビジュアル＆アニメーション'],
  ['/v2/knitted-vj-system', 'TOKYO NODE 攻殻機動隊展 scratch＆build Knitted VJ System'],
  ['/v2/x-couture', 'X couture RAKUTEN FASHION WEEK 2022'],
  ['/v2/koho-tokyo', '東京メトロ月刊 9月号表紙企画デザイン'],
  ['/v2/minnade-shiritai', '電通SDGs児童書 グランドデザイン'],
  ['/v2/focus-on', '感覚過敏・発達学生向けアプリ Focus on'],
  ['/v2/lens', 'Lens — Memory Maker'],
  ['/v2/ryusei-wave', '東急 玉川髙島屋S・C LED VISION CUBE インスタレーション'],
  ['/v2/octomorph', '文化庁メディア芸術祭 アフターイベント VJパフォーマンス'],
  ['/v2/3d-characters', '3D Characters'],
  ['/v2/knitted-display', 'Knitted Display'],
  ['/v2/rain-clock', 'webアート 雨粒時計'],
  ['/v2/summer', 'サウンドインスタレーション 夏の存在証明'],
];

export function ProjectNavV2({ current }: { current: string }) {
  return (
    <nav className="case-project-nav wrap" aria-label="V2の作品を選ぶ">
      <span className="eyebrow">PORTFOLIO / SELECTED WORKS</span>
      <div>
        {projects.map(([href, name]) => (
          <a key={href} href={`${href}/`} aria-current={href === current ? 'page' : undefined}>{name}</a>
        ))}
      </div>
    </nav>
  );
}
