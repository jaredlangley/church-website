'use server';
import { redirect } from 'next/navigation';
import { getSafeInternalPath } from '@/lib/security/safe-redirect';
import { createClient } from '@/lib/supabase/server';
import { validateCredentials } from '../schemas/identity-validation';
import { safeAuthenticationMessage } from '../server/auth-errors';
import type { ActionState } from '../types/identity';

export async function login(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = validateCredentials(formData);
  if (!parsed.success)
    return {
      status: 'error',
      message: 'Correct the highlighted fields.',
      fieldErrors: parsed.fieldErrors,
    };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !data.user.email_confirmed_at)
    return {
      status: 'error',
      message: safeAuthenticationMessage(),
      fieldErrors: {},
    };
  const { data: profile } = await supabase
    .from('profiles')
    .select('account_status')
    .eq('id', data.user.id)
    .maybeSingle();
  if (!profile || profile.account_status !== 'active') {
    await supabase.auth.signOut();
    redirect('/account/suspended');
  }
  const nextValue = formData.get('next');
  redirect(
    getSafeInternalPath(typeof nextValue === 'string' ? nextValue : null),
  );
}
