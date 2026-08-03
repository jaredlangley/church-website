import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { ListingCard } from '@/components/ui/ListingCard';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { staticMinistryRepository } from '@/modules/public-site';
export const metadata: Metadata = { title: 'Ministries' };
export default async function MinistriesPage() {
  const items = await staticMinistryRepository.listActive();
  return (
    <>
      <PageHero
        eyebrow="Ministries"
        title="Find community and purpose"
        intro="Discover spaces for every age and stage to connect, serve and grow."
      />
      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ListingCard
              key={item.id}
              href={`/ministries/${item.slug}`}
              eyebrow={item.audienceLabel ?? 'Ministry'}
              title={item.name}
              summary={item.summary}
              meta={item.meetingInformation}
            />
          ))}
        </div>
      </Container>
    </>
  );
}
