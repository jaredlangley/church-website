import type { ContentSection } from '@/modules/public-site';

export type Sermon = Readonly<{
  id: string;
  slug: string;
  title: string;
  summary: string;
  speakerLabel: string;
  preachedOn: string;
  scriptureReference: string;
  sections: readonly ContentSection[];
  isPlaceholder: boolean;
}>;
