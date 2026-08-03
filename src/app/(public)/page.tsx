import { Container } from '@/components/layout/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ListingCard } from '@/components/ui/ListingCard';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { staticEventRepository } from '@/modules/events';
import {
  serviceTimes,
  siteSettings,
  staticMinistryRepository,
} from '@/modules/public-site';
import { staticSermonRepository } from '@/modules/sermons';
export default async function HomePage() {
  const [ministries, sermons, events] = await Promise.all([
    staticMinistryRepository.listFeatured(3),
    staticSermonRepository.listLatest(2),
    staticEventRepository.listFeatured(undefined, 2),
  ]);
  const service = serviceTimes[0];
  return (
    <>
      <section className="surface-grid bg-forest py-24 text-white sm:py-32">
        <Container>
          <p className="text-gold text-sm font-bold tracking-[.24em] uppercase">
            Welcome
          </p>
          <h1 className="display-title mt-5 max-w-4xl text-6xl leading-none font-bold text-balance sm:text-7xl lg:text-8xl">
            A place to belong, believe and grow.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
            {siteSettings.description}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/plan-your-visit">Plan your visit</ButtonLink>
            <ButtonLink href="/service-times" variant="light">
              Service times
            </ButtonLink>
          </div>
        </Container>
      </section>
      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
        <section className="mt-16">
          <SectionHeading
            eyebrow="Find your place"
            title="Life together"
            intro="Explore some of the ways people will be able to connect with our church community."
          />
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {ministries.map((item) => (
              <ListingCard
                key={item.id}
                href={`/ministries/${item.slug}`}
                eyebrow="Ministry"
                title={item.name}
                summary={item.summary}
              />
            ))}
          </div>
        </section>
        <section className="mt-24 grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="This Sunday"
            title={service?.name ?? 'Service times'}
            intro="You are welcome here. Confirmed times, location and arrival information will be published before launch."
          />
          <div className="bg-cream rounded-2xl p-8">
            <p className="text-forest-light text-sm font-bold tracking-widest uppercase">
              {service?.dayOfWeek}
            </p>
            <p className="display-title mt-3 text-4xl font-bold">
              {service?.startTime}
            </p>
            <p className="text-ink/65 mt-3">{service?.locationName}</p>
            <ButtonLink
              className="mt-7"
              href="/plan-your-visit"
              variant="secondary"
            >
              What to expect
            </ButtonLink>
          </div>
        </section>
        <section className="mt-24">
          <SectionHeading eyebrow="Listen and reflect" title="Recent sermons" />
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {sermons.map((item) => (
              <ListingCard
                key={item.id}
                href={`/sermons/${item.slug}`}
                eyebrow={item.scriptureReference}
                title={item.title}
                summary={item.summary}
                meta={item.speakerLabel}
              />
            ))}
          </div>
        </section>
        <section className="mt-24">
          <SectionHeading eyebrow="Coming together" title="Upcoming events" />
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {events.map((item) => (
              <ListingCard
                key={item.id}
                href={`/events/${item.slug}`}
                eyebrow="Event"
                title={item.title}
                summary={item.summary}
                meta={item.locationName}
              />
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
