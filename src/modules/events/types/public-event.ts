import type { ContentSection } from '@/modules/public-site';

export type PublicEvent = Readonly<{
  id: string;
  slug: string;
  title: string;
  summary: string;
  sections: readonly ContentSection[];
  locationName: string;
  address?: string;
  startsAt: string;
  endsAt?: string;
  timezone: string;
  status: 'published';
  isPlaceholder: boolean;
}>;
