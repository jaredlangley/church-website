'use client';

import { createBrowserClient } from '@supabase/ssr';
import { getPublicEnvironment } from '@/lib/validation/environment';
import type { Database } from './database.types';

export function createClient() {
  const environment = getPublicEnvironment();

  return createBrowserClient<Database>(
    environment.supabaseUrl,
    environment.supabasePublishableKey,
  );
}
