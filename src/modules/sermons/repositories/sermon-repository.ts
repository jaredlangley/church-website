import type { Sermon } from '../types/sermon';

export interface SermonRepository {
  listPublished(): Promise<readonly Sermon[]>;
  listLatest(limit: number): Promise<readonly Sermon[]>;
  findBySlug(slug: string): Promise<Sermon | null>;
}
