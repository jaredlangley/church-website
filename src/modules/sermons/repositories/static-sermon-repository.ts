import { sermons } from '../content/sermons';
import type { SermonRepository } from './sermon-repository';

function latestFirst() {
  return [...sermons].sort(
    (left, right) => Date.parse(right.preachedOn) - Date.parse(left.preachedOn),
  );
}

export const staticSermonRepository: SermonRepository = Object.freeze({
  async listPublished() {
    return latestFirst();
  },
  async listLatest(limit: number) {
    return latestFirst().slice(0, limit);
  },
  async findBySlug(slug: string) {
    return sermons.find((sermon) => sermon.slug === slug) ?? null;
  },
});
