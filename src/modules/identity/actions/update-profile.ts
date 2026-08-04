'use server';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { validateProfile } from '../schemas/identity-validation';
import { requireActiveMember } from '../server/authorization';
import type { ActionState } from '../types/identity';
export async function updateProfile(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = validateProfile(formData);
  if (!parsed.success)
    return {
      status: 'error',
      message: 'Correct the highlighted fields.',
      fieldErrors: parsed.fieldErrors,
    };
  const identity = await requireActiveMember();
  const supabase = await createClient();
  const { error } = await supabase
    .from('profiles')
    .update({
      display_name: parsed.data.displayName,
      first_name: parsed.data.firstName,
      last_name: parsed.data.lastName,
      phone: parsed.data.phone,
    })
    .eq('id', identity.id);
  if (error)
    return {
      status: 'error',
      message: 'Your profile could not be updated. Try again.',
      fieldErrors: {},
    };
  revalidatePath('/account/profile');
  return { status: 'success', message: 'Profile updated.', fieldErrors: {} };
}
