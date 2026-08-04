import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { ContentSections } from '@/components/ui/ContentSections';
import { PageHero } from '@/components/ui/PageHero';
import { aboutSections } from '@/modules/public-site';
export const metadata: Metadata = { title: 'About' };
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Ecclesia Kingdom Community"
        title="About Us"
        intro="Prepared for Eternity — on Earth as it is in Heaven..."
      />
      <Container className="py-16 sm:py-24">
        <ContentSections sections={aboutSections} />
      </Container>
    </>
  );
}
