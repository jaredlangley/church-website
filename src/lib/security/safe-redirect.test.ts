import { describe, expect, it } from 'vitest';
import { getSafeInternalPath } from './safe-redirect';

describe('getSafeInternalPath', () => {
  it.each([
    null,
    '',
    'https://evil.test',
    '//evil.test',
    '/company',
    '/company/tasks',
  ])('rejects unsafe destination %s', (value) => {
    expect(getSafeInternalPath(value)).toBe('/account/profile');
  });
  it('preserves a safe internal path', () => {
    expect(getSafeInternalPath('/account/profile?updated=true')).toBe(
      '/account/profile?updated=true',
    );
  });
});
