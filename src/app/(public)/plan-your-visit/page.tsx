import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { visitSections } from '@/modules/public-site';
export const metadata: Metadata = { title: 'Plan Your Visit' };
export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="You are welcome"
        title="Plan your first visit"
        intro="A simple guide to help you feel at home from the moment you arrive."
      />
      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visitSections.map((section, index) => (
            <section
              key={section.id}
              className="border-ink/10 rounded-2xl border p-7"
            >
              <span
                aria-hidden="true"
                className="display-title text-gold/70 text-5xl"
              >
                0{index + 1}
              </span>
              <h2 className="display-title mt-5 text-2xl font-bold">
                {section.heading}
              </h2>
              <p className="text-ink/70 mt-4 leading-7">{section.summary}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
