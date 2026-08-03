import { afterEach, describe, expect, it, vi } from 'vitest';

async function loadEnvironment() {
  vi.resetModules();
  const { getPublicEnvironment } = await import('./environment');
  return getPublicEnvironment();
}

describe('public environment validation', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('returns validated Supabase configuration', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'test-publishable-key');

    await expect(loadEnvironment()).resolves.toEqual({
      supabaseUrl: 'https://example.supabase.co',
      supabasePublishableKey: 'test-publishable-key',
    });
  });

  it('rejects a missing publishable key', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', '');

    await expect(loadEnvironment()).rejects.toThrow(
      'Missing required environment variable: NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
    );
  });

  it('rejects an invalid Supabase URL', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'not-a-url');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'test-publishable-key');

    await expect(loadEnvironment()).rejects.toThrow(
      'NEXT_PUBLIC_SUPABASE_URL must be a valid URL.',
    );
  });
});
