import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { serviceTimes } from '@/modules/public-site';
export const metadata: Metadata = { title: 'Service Times' };
export default function ServiceTimesPage() {
  return (
    <>
      <PageHero
        eyebrow="Join us"
        title="Service times and location"
        intro="Everything you need to know about when and where we gather."
      />
      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
        <div className="mt-10 grid gap-6">
          {serviceTimes.map((service) => (
            <section
              key={service.id}
              className="border-ink/10 rounded-2xl border p-8 sm:p-10"
            >
              <div className="grid gap-8 md:grid-cols-3">
                <div>
                  <p className="text-forest-light text-xs font-bold tracking-widest uppercase">
                    Service
                  </p>
                  <h2 className="display-title mt-2 text-3xl font-bold">
                    {service.name}
                  </h2>
                </div>
                <div>
                  <p className="text-forest-light text-xs font-bold tracking-widest uppercase">
                    When
                  </p>
                  <p className="mt-2 font-semibold">
                    {service.dayOfWeek}, {service.startTime}
                  </p>
                </div>
                <div>
                  <p className="text-forest-light text-xs font-bold tracking-widest uppercase">
                    Where
                  </p>
                  <p className="mt-2 font-semibold">{service.locationName}</p>
                  {service.addressLines.map((line) => (
                    <p key={line} className="text-ink/65 mt-1">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
              {service.notes.map((note) => (
                <p
                  key={note}
                  className="border-ink/10 text-ink/65 mt-7 border-t pt-5 text-sm"
                >
                  {note}
                </p>
              ))}
            </section>
          ))}
        </div>
        <ButtonLink
          className="mt-8"
          href="/plan-your-visit"
          variant="secondary"
        >
          Plan your visit
        </ButtonLink>
      </Container>
    </>
  );
}
