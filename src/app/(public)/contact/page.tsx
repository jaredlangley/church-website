import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { siteSettings } from '@/modules/public-site';
export const metadata: Metadata = { title: 'Contact' };
export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We would love to hear from you"
        intro="Approved contact details will be published here before launch."
      />
      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="bg-cream rounded-2xl p-8">
            <h2 className="display-title text-3xl font-bold">
              Contact information
            </h2>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-forest-light text-xs font-bold tracking-widest uppercase">
                  Email
                </dt>
                <dd className="mt-1">{siteSettings.email}</dd>
              </div>
              <div>
                <dt className="text-forest-light text-xs font-bold tracking-widest uppercase">
                  Telephone
                </dt>
                <dd className="mt-1">{siteSettings.phone}</dd>
              </div>
              <div>
                <dt className="text-forest-light text-xs font-bold tracking-widest uppercase">
                  Address
                </dt>
                {siteSettings.address.map((line) => (
                  <dd key={line} className="mt-1">
                    {line}
                  </dd>
                ))}
              </div>
            </dl>
          </section>
          <section className="border-ink/10 rounded-2xl border p-8">
            <h2 className="display-title text-3xl font-bold">Send a message</h2>
            <p className="text-ink/70 mt-5 text-lg leading-8">
              Online contact form coming soon.
            </p>
            <p className="text-ink/55 mt-4 text-sm leading-6">
              Please use the approved contact information when it becomes
              available.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
