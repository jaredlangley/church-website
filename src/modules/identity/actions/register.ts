'use server';
import { createClient } from '@/lib/supabase/server';
import { validateRegistration } from '../schemas/identity-validation';
import type { ActionState } from '../types/identity';

export async function register(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = validateRegistration(formData);
  if (!parsed.success)
    return {
      status: 'error',
      message: 'Correct the highlighted fields.',
      fieldErrors: parsed.fieldErrors,
    };
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://127.0.0.1:3000'}/auth/confirm?next=/account/profile`,
      data: {
        first_name: parsed.data.firstName,
        last_name: parsed.data.lastName,
      },
    },
  });
  if (error)
    return {
      status: 'success',
      message:
        'Check your email for a verification link if the address can be registered.',
      fieldErrors: {},
    };
  return {
    status: 'success',
    message:
      'Check your email for a verification link if the address can be registered.',
    fieldErrors: {},
  };
}
