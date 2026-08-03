import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { ListingCard } from '@/components/ui/ListingCard';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { staticSermonRepository } from '@/modules/sermons';
export const metadata: Metadata = { title: 'Sermons' };
export default async function SermonsPage() {
  const items = await staticSermonRepository.listPublished();
  return (
    <>
      <PageHero
        eyebrow="Sermons"
        title="Messages for everyday faith"
        intro="Browse placeholder sermon summaries and references. Video and audio are not included in Version 1."
      />
      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <ListingCard
              key={item.id}
              href={`/sermons/${item.slug}`}
              eyebrow={item.scriptureReference}
              title={item.title}
              summary={item.summary}
              meta={`${item.speakerLabel} · ${item.preachedOn}`}
            />
          ))}
        </div>
      </Container>
    </>
  );
}
