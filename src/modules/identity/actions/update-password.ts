'use server';
import { createClient } from '@/lib/supabase/server';
import { validateNewPassword } from '../schemas/identity-validation';
import { safeAuthenticationMessage } from '../server/auth-errors';
import type { ActionState } from '../types/identity';
export async function updatePassword(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = validateNewPassword(formData);
  if (!parsed.success)
    return {
      status: 'error',
      message: 'Correct the highlighted fields.',
      fieldErrors: parsed.fieldErrors,
    };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user)
    return {
      status: 'error',
      message: 'This recovery session has expired. Request a new link.',
      fieldErrors: {},
    };
  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });
  if (error)
    return {
      status: 'error',
      message: safeAuthenticationMessage(),
      fieldErrors: {},
    };
  await supabase.auth.signOut();
  return {
    status: 'success',
    message: 'Password updated. Sign in with your new password.',
    fieldErrors: {},
  };
}
