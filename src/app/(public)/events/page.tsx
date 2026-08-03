import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { ListingCard } from '@/components/ui/ListingCard';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { staticEventRepository } from '@/modules/events';
export const metadata: Metadata = { title: 'Events' };
export default async function EventsPage() {
  const items = await staticEventRepository.listUpcoming();
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Gather, connect and take part"
        intro="See placeholder examples of upcoming events in the life of our community."
      />
      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <ListingCard
              key={item.id}
              href={`/events/${item.slug}`}
              eyebrow="Upcoming event"
              title={item.title}
              summary={item.summary}
              meta={`${item.startsAt.slice(0, 10)} · ${item.locationName}`}
            />
          ))}
        </div>
      </Container>
    </>
  );
}
