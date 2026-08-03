import type { ContentSection } from '@/modules/public-site';

export type PublicCourse = Readonly<{
  id: string;
  slug: string;
  title: string;
  summary: string;
  sections: readonly ContentSection[];
  status: 'published';
  isFeatured: boolean;
  isPlaceholder: boolean;
}>;
