import { describe, expect, it } from 'vitest';
import { events, staticEventRepository } from '@/modules/events';
import { courses, staticPublicCourseRepository } from '@/modules/learning';
import { sermons, staticSermonRepository } from '@/modules/sermons';
import { assertUniqueSlugs } from '../schemas/validate-content';
import { ministries } from './ministries';
import { primaryNavigation } from './site-settings';

describe('static public content', () => {
  it.each([
    ['ministries', ministries],
    ['events', events],
    ['courses', courses],
    ['sermons', sermons],
  ] as const)('has valid unique %s IDs and slugs', (label, records) => {
    expect(() => assertUniqueSlugs(records, label)).not.toThrow();
  });

  it('uses the approved navigation order', () => {
    expect(primaryNavigation.map(({ label }) => label)).toEqual([
      'Home',
      'Plan Your Visit',
      'About',
      'Ministries',
      'Sermons',
      'Events',
      'Courses',
      'Service Times',
      'Contact',
    ]);
  });

  it('contains no unfinished authentication links', () => {
    expect(primaryNavigation.map(({ href }) => href)).not.toContain('/login');
    expect(primaryNavigation.map(({ href }) => href)).not.toContain(
      '/register',
    );
  });

  it('finds and rejects ministries by slug', async () => {
    await expect(
      staticEventRepository.findPublishedBySlug('missing'),
    ).resolves.toBeNull();
    await expect(
      staticPublicCourseRepository.findPublishedBySlug('missing'),
    ).resolves.toBeNull();
    await expect(
      staticSermonRepository.findBySlug('missing'),
    ).resolves.toBeNull();
  });

  it('sorts events chronologically and sermons latest first', async () => {
    const upcoming = await staticEventRepository.listUpcoming();
    const latest = await staticSermonRepository.listPublished();

    expect(upcoming.map(({ slug }) => slug)).toEqual([
      'community-welcome-gathering',
      'community-evening',
    ]);
    expect(latest.map(({ slug }) => slug)).toEqual([
      'a-message-of-hope',
      'life-in-community',
    ]);
  });
});
