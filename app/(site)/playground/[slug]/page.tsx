import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPlaygroundEntry, playgroundEntries } from '../entries';
import { PlaygroundEntryPage, playgroundMetadata } from '../playground-entry';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return playgroundEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getPlaygroundEntry(slug);
  if (!entry) return {};
  return playgroundMetadata(entry);
}

export default async function PlaygroundArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getPlaygroundEntry(slug);
  if (!entry) notFound();
  return <PlaygroundEntryPage entry={entry} />;
}
