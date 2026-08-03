import type { Ministry } from '../types/content';

export interface MinistryRepository {
  listActive(): Promise<readonly Ministry[]>;
  listFeatured(limit: number): Promise<readonly Ministry[]>;
  findBySlug(slug: string): Promise<Ministry | null>;
}
