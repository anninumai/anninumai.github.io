import type { Metadata } from 'next';
import { V2Header } from '../../v2-header';
import '../playground.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: '素材の匂いのする場所で — Playground',
  description: '横須賀・汐入の古民家をみんなで改装した、場所作りの記録。',
};

export default function PlaygroundShioiriPage() {
  return (
    <div className="playground-page">
      <a className="skip" href="#playground-main">本文へ移動</a>
      <V2Header />
      <main id="playground-main" className="wrap playground-main playground-detail">
        <p className="playground-toindex"><a href="/v2/playground/">← Playground</a></p>

        <article className="playground-entry">
          <p className="playground-entry-meta">横須賀・汐入 — 古民家のDIYと場所作り</p>
          <h1 className="playground-entry-title">素材の匂いのする場所で</h1>
          <figure className="playground-photo playground-photo-wide">
            <img src="/assets/playground/shioiri-hero.webp" alt="夕日の中、木材を担いで運ぶ人" width={2032} height={1354} />
          </figure>
          <div className="playground-body">
            <p>横須賀・汐入の古民家をDIYに参加していた。この地域は、坂と階段の多い、土地としても面白い地域だ。家は山の上にあって、そこからさらに階段を下った先にある。木材は一本ずつ肩に担いで運んだ。夕日の中で何度も上り下りしていると、木の重さと温かみが、肩と手に残った。</p>
          </div>
          <div className="playground-photo-pair">
            <figure className="playground-photo">
              <img src="/assets/playground/shioiri-stairs.webp" alt="木材を担いで階段を下りる人たち" width={1200} height={1600} loading="lazy" />
            </figure>
            <figure className="playground-photo">
              <img src="/assets/playground/shioiri-ceiling.webp" alt="脚立に乗って天井を塗る人たち" width={1200} height={900} loading="lazy" />
            </figure>
          </div>
          <div className="playground-body">
            <p>天井や壁を塗り、土壁を作り、木を染めた。土は冷たくて、少し湿った匂いがした。木は染めるたびに木目が浮き上がって、色が深くなっていく。派手な変化じゃない。でも、丁寧に触れていると、手が少しずつ素材を覚えていく。</p>
          </div>
          <div className="playground-photo-pair">
            <figure className="playground-photo">
              <img src="/assets/playground/shioiri-wood.webp" alt="染められた木の木目" width={701} height={935} loading="lazy" />
            </figure>
            <figure className="playground-photo">
              <img src="/assets/playground/shioiri-wall.webp" alt="塗りかけの土壁" width={666} height={888} loading="lazy" />
            </figure>
          </div>
          <figure className="playground-photo playground-photo-wide">
            <img src="/assets/playground/shioiri-interior.webp" alt="梁の見える古民家の室内" width={768} height={1024} loading="lazy" />
          </figure>
          <div className="playground-body">
            <p>完成してから人が集まるんじゃない。一緒に作っている時間そのものに、もう人が集まっていたんだなあ。</p>
          </div>
        </article>

        <p className="playground-back"><a href="/v2/playground/">← Playground</a></p>
      </main>
    </div>
  );
}
