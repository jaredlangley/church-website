import type { PublicCourse } from '../types/public-course';

export const courses: readonly PublicCourse[] = Object.freeze([
  {
    id: 'course-foundations',
    slug: 'foundations',
    title: 'Foundations',
    summary: 'Placeholder public summary for a future church course.',
    status: 'published',
    isFeatured: true,
    isPlaceholder: true,
    sections: [
      {
        heading: 'Course overview',
        body: [
          'Approved course aims, audience, schedule, and leader information will be added before launch.',
        ],
      },
      {
        heading: 'Taking part',
        body: [
          'Enrolment is not available in this static public implementation.',
        ],
      },
    ],
  },
  {
    id: 'course-community-life',
    slug: 'community-life',
    title: 'Community Life',
    summary: 'A second placeholder course used to verify the catalogue layout.',
    status: 'published',
    isFeatured: true,
    isPlaceholder: true,
    sections: [
      {
        heading: 'Course overview',
        body: [
          'Approved course content and participation details coming soon.',
        ],
      },
    ],
  },
]);
