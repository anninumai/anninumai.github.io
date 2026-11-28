import Image from 'next/image';
import sizes from './project-process-sizes.json';

export function ProjectProcessPlateV2({ name, alt }: { name: keyof typeof sizes; alt: string }) {
  const src = `/assets/process-plates/${name}.webp`;
  return (
    <figure className="project-process-media">
      <a href={src} target="_blank" rel="noreferrer" aria-label={`${alt}を拡大`}>
        <Image unoptimized src={src} alt={alt} {...sizes[name]} loading="lazy" />
      </a>
    </figure>
  );
}
