import { ministries } from '../content/ministries';
import type { MinistryRepository } from './ministry-repository';

export const staticMinistryRepository: MinistryRepository = Object.freeze({
  async listActive() {
    return ministries;
  },
  async listFeatured(limit: number) {
    return ministries.filter((ministry) => ministry.isFeatured).slice(0, limit);
  },
  async findBySlug(slug: string) {
    return ministries.find((ministry) => ministry.slug === slug) ?? null;
  },
});
