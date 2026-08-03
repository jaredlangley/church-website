import { courses } from '../content/courses';
import type { PublicCourseRepository } from './public-course-repository';

export const staticPublicCourseRepository: PublicCourseRepository =
  Object.freeze({
    async listPublished() {
      return courses.filter((course) => course.status === 'published');
    },
    async listFeatured(limit: number) {
      return courses
        .filter((course) => course.status === 'published' && course.isFeatured)
        .slice(0, limit);
    },
    async findPublishedBySlug(slug: string) {
      return (
        courses.find(
          (course) => course.status === 'published' && course.slug === slug,
        ) ?? null
      );
    },
  });
