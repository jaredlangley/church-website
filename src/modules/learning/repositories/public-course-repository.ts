import type { PublicCourse } from '../types/public-course';

export interface PublicCourseRepository {
  listPublished(): Promise<readonly PublicCourse[]>;
  listFeatured(limit: number): Promise<readonly PublicCourse[]>;
  findPublishedBySlug(slug: string): Promise<PublicCourse | null>;
}
