import 'server-only';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import type { IdentityRole, ProfileDto } from '../types/identity';

export async function getOptionalIdentity(): Promise<ProfileDto | null> {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();
  if (userError || !user || !user.email_confirmed_at) return null;
  const [{ data: profile }, { data: roleRows }] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, display_name, first_name, last_name, phone, account_status')
      .eq('id', user.id)
      .maybeSingle(),
    supabase.from('user_roles').select('role_code').eq('user_id', user.id),
  ]);
  if (
    !profile ||
    profile.account_status !== 'active' ||
    !roleRows?.some(({ role_code }) => role_code === 'member')
  )
    return null;
  return {
    id: profile.id,
    displayName: profile.display_name,
    firstName: profile.first_name ?? '',
    lastName: profile.last_name ?? '',
    phone: profile.phone,
    roles: roleRows.map(({ role_code }) => role_code as IdentityRole),
  };
}

export async function requireActiveMember(): Promise<ProfileDto> {
  const identity = await getOptionalIdentity();
  if (!identity) redirect('/login?reason=session-required');
  return identity;
}

export async function requireRole(role: IdentityRole): Promise<ProfileDto> {
  const identity = await requireActiveMember();
  if (!identity.roles.includes(role))
    redirect('/account/profile?reason=forbidden');
  return identity;
}

export const requireAdministrator = () => requireRole('administrator');
export const getOwnProfile = requireActiveMember;
