import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ContentSections } from '@/components/ui/ContentSections';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { sermons, staticSermonRepository } from '@/modules/sermons';
type Props = { params: Promise<{ sermonSlug: string }> };
export function generateStaticParams() {
  return sermons.map((item) => ({ sermonSlug: item.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await staticSermonRepository.findBySlug(
    (await params).sermonSlug,
  );
  return item ? { title: item.title, description: item.summary } : {};
}
export default async function SermonPage({ params }: Props) {
  const item = await staticSermonRepository.findBySlug(
    (await params).sermonSlug,
  );
  if (!item) notFound();
  return (
    <>
      <PageHero
        eyebrow={item.scriptureReference}
        title={item.title}
        intro={item.summary}
      />
      <Container className="py-16 sm:py-24">
        <Breadcrumbs
          current={item.title}
          parent={{ label: 'Sermons', href: '/sermons' }}
        />
        <div className="text-ink/60 mb-8 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold">
          <span>{item.speakerLabel}</span>
          <time dateTime={item.preachedOn}>{item.preachedOn}</time>
        </div>
        <PlaceholderNotice />
        <div className="mt-10">
          <ContentSections sections={item.sections} />
        </div>
      </Container>
    </>
  );
}
