import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ContentSections } from '@/components/ui/ContentSections';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { courses, staticPublicCourseRepository } from '@/modules/learning';
type Props = { params: Promise<{ courseSlug: string }> };
export function generateStaticParams() {
  return courses.map((item) => ({ courseSlug: item.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await staticPublicCourseRepository.findPublishedBySlug(
    (await params).courseSlug,
  );
  return item ? { title: item.title, description: item.summary } : {};
}
export default async function CoursePage({ params }: Props) {
  const item = await staticPublicCourseRepository.findPublishedBySlug(
    (await params).courseSlug,
  );
  if (!item) notFound();
  return (
    <>
      <PageHero eyebrow="Course" title={item.title} intro={item.summary} />
      <Container className="py-16 sm:py-24">
        <Breadcrumbs
          current={item.title}
          parent={{ label: 'Courses', href: '/courses' }}
        />
        <PlaceholderNotice />
        <div className="mt-10">
          <ContentSections sections={item.sections} />
        </div>
      </Container>
    </>
  );
}
