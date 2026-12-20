import type { Metadata } from 'next';
import { Fragment } from 'react';
import { V2Header } from '../v2-header';
import {
  playgroundDescription,
  playgroundUrl,
  type PlaygroundBlock,
  type PlaygroundEntry,
  type PlaygroundImage,
} from './entries';
import './playground.css';

export function playgroundMetadata(entry: PlaygroundEntry): Metadata {
  const title = `${entry.title}｜annin 岸本安維乃`;
  const description = playgroundDescription(entry);
  const url = playgroundUrl(entry);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'annin｜岸本安維乃 Aino Kishimoto',
      images: [{ url: entry.heroImage.src, alt: entry.heroImage.alt }],
      locale: 'ja_JP',
      type: 'article',
      authors: ['岸本安維乃'],
    },
  };
}

function articleJsonLd(entry: PlaygroundEntry) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.title,
    description: playgroundDescription(entry),
    image: `https://anninumai.github.io${entry.heroImage.src}`,
    author: {
      '@type': 'Person',
      '@id': 'https://anninumai.github.io/v2/about/#person',
      name: '岸本安維乃',
      alternateName: ['annin', 'Aino Kishimoto'],
    },
    mainEntityOfPage: playgroundUrl(entry),
    inLanguage: 'ja',
  };
}

function ParagraphText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={index}>
          {index > 0 ? <br /> : null}
          {line}
        </Fragment>
      ))}
    </>
  );
}

function Photo({
  image,
  className,
  lazy,
}: {
  image: PlaygroundImage;
  className: string;
  lazy?: boolean;
}) {
  return (
    <figure className={className}>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        {...(lazy ? { loading: 'lazy' as const } : {})}
      />
    </figure>
  );
}

// 記事ごとにブロックの順番・大きさ・組み合わせが違うレイアウトを、そのまま再現する。
function Block({ block }: { block: PlaygroundBlock }) {
  switch (block.type) {
    case 'paragraphs':
      return (
        <div className="playground-body">
          {block.paragraphs.map((paragraph, index) => (
            <p key={index}>
              <ParagraphText text={paragraph} />
            </p>
          ))}
        </div>
      );
    case 'image':
      return (
        <Photo
          image={block.image}
          className={
            block.wide ? 'playground-photo playground-photo-wide' : 'playground-photo'
          }
          lazy={block.lazy}
        />
      );
    case 'imagePair':
      return (
        <div className="playground-photo-pair">
          {block.images.map((image) => (
            <Photo key={image.src} image={image} className="playground-photo" lazy />
          ))}
        </div>
      );
    case 'video':
      return (
        <figure
          className={
            block.half
              ? 'playground-photo playground-photo-wide playground-photo-half'
              : 'playground-photo playground-photo-wide'
          }
        >
          <video
            src={block.src}
            poster={block.poster}
            autoPlay
            muted
            loop
            playsInline
            controls
            width={block.width}
            height={block.height}
          />
        </figure>
      );
  }
}

export function PlaygroundEntryPage({ entry }: { entry: PlaygroundEntry }) {
  return (
    <div className="playground-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(entry)) }}
      />
      <a className="skip" href="#playground-main">本文へ移動</a>
      <V2Header />
      <main id="playground-main" className="wrap playground-main playground-detail">
        <p className="playground-toindex"><a href="/v2/playground/">← Playground</a></p>

        <article className="playground-entry">
          <p className="playground-entry-meta">{entry.meta}</p>
          <h1 className="playground-entry-title">{entry.title}</h1>
          {entry.blocks.map((block, index) => (
            <Block key={index} block={block} />
          ))}
        </article>

        <p className="playground-back"><a href="/v2/playground/">← Playground</a></p>
      </main>
    </div>
  );
}
