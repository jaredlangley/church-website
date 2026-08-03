import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { ListingCard } from '@/components/ui/ListingCard';
import { PageHero } from '@/components/ui/PageHero';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { staticPublicCourseRepository } from '@/modules/learning';
export const metadata: Metadata = { title: 'Courses' };
export default async function CoursesPage() {
  const items = await staticPublicCourseRepository.listPublished();
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Learn and grow together"
        intro="Explore public course information. Enrolment and member learning features remain outside this static implementation."
      />
      <Container className="py-16 sm:py-24">
        <PlaceholderNotice />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <ListingCard
              key={item.id}
              href={`/courses/${item.slug}`}
              eyebrow="Course"
              title={item.title}
              summary={item.summary}
            />
          ))}
        </div>
      </Container>
    </>
  );
}
