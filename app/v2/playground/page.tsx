import type { Metadata } from 'next';
import { V2Header } from '../v2-header';
import { playgroundEntries } from './entries';
import './playground.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Playground｜annin 岸本安維乃 Aino Kishimoto',
  description: 'annin（岸本安維乃 / Aino Kishimoto）のPlayground。仕事の本線から少し外れた、好きで関わった寄り道の記録。',
  alternates: { canonical: 'https://anninumai.github.io/v2/playground/' },
  openGraph: {
    title: 'Playground｜annin 岸本安維乃 Aino Kishimoto',
    description: 'annin（岸本安維乃 / Aino Kishimoto）のPlayground。仕事の本線から少し外れた、好きで関わった寄り道の記録。',
    url: 'https://anninumai.github.io/v2/playground/',
    siteName: 'annin｜岸本安維乃 Aino Kishimoto',
    images: [{ url: '/assets/playground/nagano-field.webp', alt: '長野の野山を背に、野外で集まる親子たち' }],
    locale: 'ja_JP',
    type: 'website',
  },
};

export default function PlaygroundPage() {
  return (
    <div className="playground-page">
      <a className="skip" href="#playground-main">本文へ移動</a>
      <V2Header />
      <main id="playground-main" className="wrap playground-main">
        <p className="playground-label">PLAYGROUND</p>
        <p className="playground-intro">仕事の本線から少し外れた、好きで関わったことの記録。</p>
        <div className="playground-index">
          {playgroundEntries.map((entry) => (
            <a key={entry.slug} className="playground-card" href={`/v2/playground/${entry.slug}/`}>
              <figure className="playground-photo">
                <img src={entry.cardImage.src} alt={entry.cardImage.alt} width={2048} height={1365} />
              </figure>
              <p className="playground-card-title">{entry.title}</p>
            </a>
          ))}
        </div>
        <p className="playground-back"><a href="/v2/">← Works</a></p>
      </main>
    </div>
  );
}
