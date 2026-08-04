import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { primaryNavigation } from '@/modules/public-site';
describe('company route isolation', () => {
  it('does not expose changes through public navigation or sitemap', () => {
    expect(
      primaryNavigation.some((item) => item.href.startsWith('/company')),
    ).toBe(false);
    expect(
      sitemap().some((item) => item.url.includes('/company/changes')),
    ).toBe(false);
  });
});
