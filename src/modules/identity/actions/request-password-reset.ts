'use server';
import { createClient } from '@/lib/supabase/server';
import { validateEmail } from '../schemas/identity-validation';
import { genericEmailMessage } from '../server/auth-errors';
import type { ActionState } from '../types/identity';
export async function requestPasswordReset(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = validateEmail(formData);
  if (!parsed.success)
    return {
      status: 'error',
      message: 'Enter a valid email address.',
      fieldErrors: parsed.fieldErrors,
    };
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://127.0.0.1:3000'}/auth/confirm?next=/reset-password`,
  });
  return { status: 'success', message: genericEmailMessage, fieldErrors: {} };
}
