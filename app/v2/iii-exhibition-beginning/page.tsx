import type { Metadata } from 'next';
import { ProjectIntroV2 } from '../../project-intro-v2';
import { ProjectNavV2 } from '../../project-nav-v2';
import { V2Header } from '../v2-header';
import '../../experiment-case-v2.css';
import './beginning.css';

export const dynamic = 'force-static';
export const metadata: Metadata = {
  title: '東京大学制作展2026 Beginning「たゆたう」 — キービジュアル',
  description: '東京大学制作展2026 Beginning「たゆたう」のキービジュアル制作。',
};

const assets = '/assets/iii-exhibition-beginning';

function Photo({ src, alt, width = 1536, height = 1024 }: {
  src: string; alt: string; width?: number; height?: number;
}) {
  return <figure>
    <a href={`${assets}/${src}`} target="_blank" rel="noreferrer" aria-label={`${alt}を拡大`}>
      <img src={`${assets}/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </a>
  </figure>;
}

export default function ExhibitionBeginning() {
  return <div className="experiment-v2-case beginning-case">
    <a className="skip" href="#overview">本文へ移動</a>
    <V2Header reserveSpace />
    <main>
      <section className="hero wrap experiment-v2-hero" aria-label="東京大学制作展2026 Beginning「たゆたう」">
        <figure className="experiment-v2-hero-figure">
          <a href={`${assets}/exhibition-daylight.webp`} target="_blank" rel="noreferrer" aria-label="明るい展示空間のイメージを拡大">
            <img src={`${assets}/exhibition-daylight.webp`} alt="明るい展示空間に赤・緑のキービジュアルを吊るした展示イメージ（AIモックアップ）" width={1536} height={1024} fetchPriority="high" />
          </a>
        </figure>
        <div className="beginning-overview">
          <ProjectIntroV2
            title={<h1 id="project-title">東京大学制作展2026 Beginning「たゆたう」</h1>}
            subtitle="キービジュアル制作"
            summary={"東京大学制作展2026 Beginning「たゆたう」のキービジュアルを制作した。\n赤と緑、2つのビジュアルをデザインした。"}
            role={['VIデザイン']}
            tools={[]}
            team="東京大学制作展"
            period="2026"
            links={[{ label: 'Beginning 公式サイト', href: 'https://iiiexhibition.com/2026/beginning' }]}
          />
        </div>
      </section>
      <div className="beginning-photo-story wrap" role="region" aria-label="キービジュアルとコラージュのディテール">
        <Photo src="collage-detail-red.webp" alt="赤のキービジュアルの色面と切り抜きの輪郭に寄ったディテール（AIモックアップ）" />
        <Photo src="collage-detail-green.webp" alt="緑のキービジュアルの透ける色面と細かな文字に寄ったディテール（AIモックアップ）" />
        <Photo src="exhibition-daylight.webp" alt="明るい展示空間に赤・緑のキービジュアルを吊るした展示イメージ（AIモックアップ）" />
        <div className="beginning-photo-pair">
          <Photo src="sns-01.webp" alt="コラージュと斜めに組んだ開催情報を重ねたSNS用ビジュアル" width={1440} height={1080} />
          <Photo src="sns-02.webp" alt="白地に「たゆたう」の文字と開催情報を配置したSNS用ビジュアル" width={1440} height={1080} />
        </div>
      </div>
      <ProjectNavV2 current="/v2/iii-exhibition-beginning" />
    </main>
  </div>;
}
