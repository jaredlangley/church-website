import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ContentSections } from '@/components/ui/ContentSections';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { ministries, staticMinistryRepository } from '@/modules/public-site';
type Props = { params: Promise<{ ministrySlug: string }> };
export function generateStaticParams() {
  return ministries.map((item) => ({ ministrySlug: item.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await staticMinistryRepository.findBySlug(
    (await params).ministrySlug,
  );
  return item ? { title: item.name, description: item.summary } : {};
}
export default async function MinistryPage({ params }: Props) {
  const item = await staticMinistryRepository.findBySlug(
    (await params).ministrySlug,
  );
  if (!item) notFound();
  return (
    <>
      <PageHero eyebrow="Ministry" title={item.name} intro={item.summary} />
      <Container className="py-16 sm:py-24">
        <Breadcrumbs
          current={item.name}
          parent={{ label: 'Ministries', href: '/ministries' }}
        />
        <PlaceholderNotice />
        <div className="mt-10">
          <ContentSections sections={item.sections} />
        </div>
      </Container>
    </>
  );
}
