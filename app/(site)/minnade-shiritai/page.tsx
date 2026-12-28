import type { Metadata } from 'next';
import { ProjectIntroV2 } from '../../project-intro-v2';
import { ProjectNavV2 } from '../../project-nav-v2';
import { V2Header } from '../v2-header';
import '../../experiment-case-v2.css';
import './biodiversity.css';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: '電通SDGs児童書 グランドデザイン',
  description: '電通SDGsの児童書シリーズ『みんなで知りたい』で、生物多様性を扱う巻のインフォグラフィックとレイアウトを設計した。',
};

const assets = '/assets/minnade-shiritai';

function Photo({ src, alt, width = 2048, height = 1367 }: {
  src: string; alt: string; width?: number; height?: number;
}) {
  return <figure>
    <a href={`${assets}/${src}`} target="_blank" rel="noreferrer" aria-label={`${alt}を拡大`}>
      <img src={`${assets}/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </a>
  </figure>;
}

export default function MinnadeShiritai() {
  return <div className="experiment-v2-case biodiversity-case">
    <a className="skip" href="#overview">本文へ移動</a>
    <V2Header reserveSpace />
    <main>
      <section className="hero wrap experiment-v2-hero" aria-label="電通SDGs みんなで知りたい生物多様性児童書">
        <figure className="experiment-v2-hero-figure">
          <a href={`${assets}/hero.webp`} target="_blank" rel="noreferrer" aria-label="『みんなで知りたい生物多様性』全5巻の表紙を拡大">
            <img src={`${assets}/hero.webp`} alt="『みんなで知りたい生物多様性』全5巻の表紙を並べたビジュアル" width={1920} height={1080} fetchPriority="high" />
          </a>
        </figure>
        <div className="biodiversity-overview">
          <ProjectIntroV2
            title={<h1 id="project-title">生物多様性を伝える児童書のインフォグラフィックとレイアウト</h1>}
            subtitle="みんなで知りたい｜電通SDGs児童書"
            summary={"電通SDGsの児童書シリーズ『みんなで知りたい』で、生物多様性を扱う巻のインフォグラフィックとレイアウトを設計した。"}
            role={['エディトリアル', 'ビジュアルデザイン', '自然']}
            tools={['Illustrator', 'Photoshop', 'InDesign']}
            team="STUDIO HOLIDAY"
            period="2024.04–08"
            links={[{ label: '電通グループ統合レポート2025', href: 'https://www.group.dentsu.com/jp/sustainability/common/pdf/integrated-report2025.pdf' }, { label: '電通『みんなで知りたいダイバーシティ』公式ページ', href: 'https://www.dentsu.co.jp/knowledge/publish/diversity.html' }]}
          />
        </div>
      </section>
      <div className="biodiversity-photo-story wrap" role="region" aria-label="シリーズの本の写真">
        <Photo src="books-flatlay.webp" alt="『みんなで知りたい』シリーズ各巻の表紙を並べた写真" />
        <Photo src="books-standing.webp" alt="『みんなで知りたい』シリーズの本を立てて並べた写真" />
        <Photo src="hero.webp" alt="『みんなで知りたい生物多様性』全5巻の表紙を並べたビジュアル" width={1920} height={1080} />
      </div>
      <ProjectNavV2 current="/minnade-shiritai" />
    </main>
  </div>;
}
