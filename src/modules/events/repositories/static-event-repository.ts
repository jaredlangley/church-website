import { events } from '../content/events';
import type { EventRepository } from './event-repository';

function sortedEvents() {
  return [...events].sort(
    (left, right) => Date.parse(left.startsAt) - Date.parse(right.startsAt),
  );
}

export const staticEventRepository: EventRepository = Object.freeze({
  async listUpcoming() {
    return sortedEvents();
  },
  async listFeatured(_referenceTime: Date | undefined, limit: number) {
    return sortedEvents().slice(0, limit);
  },
  async findPublishedBySlug(slug: string) {
    return (
      events.find(
        (event) => event.status === 'published' && event.slug === slug,
      ) ?? null
    );
  },
});
