import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { ContentSections } from '@/components/ui/ContentSections';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { aboutSections } from '@/modules/public-site';
export const metadata: Metadata = { title: 'About' };
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Rooted in faith. Present in community."
        intro="Learn about the mission, values and story that shape our church community."
      />
      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
        <div className="mt-10">
          <ContentSections sections={aboutSections} />
        </div>
      </Container>
    </>
  );
}
