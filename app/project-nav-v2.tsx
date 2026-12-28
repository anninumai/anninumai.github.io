const projects = [
  ['/iii-exhibition-beginning', '東京大学制作展 Beginning — Key Visual'],
  ['/iii-exhibition-main', '東京大学制作展 main — Web'],
  ['/stop-motion-haptics', 'Stop Motion Haptics'],
  ['/persol', 'PERSOL AI Interview'],
  ['/sekisuihouse', '積水ハウス メインビジュアル＆アニメーション'],
  ['/knitted-vj-system', 'TOKYO NODE 攻殻機動隊展 scratch＆build Knitted VJ System'],
  ['/x-couture', 'X couture RAKUTEN FASHION WEEK 2022'],
  ['/koho-tokyo', '東京メトロ月刊 9月号表紙企画デザイン'],
  ['/minnade-shiritai', '電通SDGs児童書 グランドデザイン'],
  ['/focus-on', '感覚過敏・発達学生向けアプリ Focus on'],
  ['/lens', 'Lens — Memory Maker'],
  ['/ryusei-wave', '東急 玉川髙島屋S・C LED VISION CUBE インスタレーション'],
  ['/octomorph', '文化庁メディア芸術祭 アフターイベント VJパフォーマンス'],
  ['/3d-characters', '3D Characters'],
  ['/knitted-display', 'Knitted Display'],
  ['/rain-clock', 'webアート 雨粒時計'],
  ['/summer', 'サウンドインスタレーション 夏の存在証明'],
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
