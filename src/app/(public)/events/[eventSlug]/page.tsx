import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ContentSections } from '@/components/ui/ContentSections';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { events, staticEventRepository } from '@/modules/events';
type Props = { params: Promise<{ eventSlug: string }> };
export function generateStaticParams() {
  return events.map((item) => ({ eventSlug: item.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await staticEventRepository.findPublishedBySlug(
    (await params).eventSlug,
  );
  return item ? { title: item.title, description: item.summary } : {};
}
export default async function EventPage({ params }: Props) {
  const item = await staticEventRepository.findPublishedBySlug(
    (await params).eventSlug,
  );
  if (!item) notFound();
  return (
    <>
      <PageHero eyebrow="Event" title={item.title} intro={item.summary} />
      <Container className="py-16 sm:py-24">
        <Breadcrumbs
          current={item.title}
          parent={{ label: 'Events', href: '/events' }}
        />
        <dl className="bg-cream mb-8 grid gap-5 rounded-2xl p-7 sm:grid-cols-2">
          <div>
            <dt className="text-forest-light text-xs font-bold tracking-widest uppercase">
              When
            </dt>
            <dd className="mt-2 font-semibold">
              <time dateTime={item.startsAt}>
                {item.startsAt.slice(0, 16).replace('T', ' ')}
              </time>
            </dd>
          </div>
          <div>
            <dt className="text-forest-light text-xs font-bold tracking-widest uppercase">
              Where
            </dt>
            <dd className="mt-2 font-semibold">{item.locationName}</dd>
          </div>
        </dl>
        <PlaceholderNotice />
        <div className="mt-10">
          <ContentSections sections={item.sections} />
        </div>
      </Container>
    </>
  );
}
