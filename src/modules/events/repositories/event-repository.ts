import type { PublicEvent } from '../types/public-event';

export interface EventRepository {
  listUpcoming(referenceTime?: Date): Promise<readonly PublicEvent[]>;
  listFeatured(
    referenceTime: Date | undefined,
    limit: number,
  ): Promise<readonly PublicEvent[]>;
  findPublishedBySlug(slug: string): Promise<PublicEvent | null>;
}
