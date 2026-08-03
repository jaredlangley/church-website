insert into public.roles (code, name, description)
values
  ('member', 'Member', 'Base role assigned to every application member.'),
  ('course_leader', 'Course Leader', 'Eligibility to lead specifically assigned courses.'),
  ('administrator', 'Administrator', 'Privileged application administration role.')
on conflict (code) do update
set name = excluded.name,
    description = excluded.description;

create function private.is_active_user(check_user_id uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = check_user_id and account_status = 'active'
  );
$$;

create function private.has_role(required_role text, check_user_id uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.is_active_user(check_user_id)
    and exists (
      select 1 from public.user_roles
      where user_id = check_user_id and role_code = required_role
    );
$$;

revoke all on function private.is_active_user(uuid) from public, anon, authenticated;
revoke all on function private.has_role(text, uuid) from public, anon, authenticated;
grant execute on function private.is_active_user(uuid) to authenticated;
grant execute on function private.has_role(text, uuid) to authenticated;

create policy authenticated_read_roles on public.roles
for select to authenticated
using (private.is_active_user());

create policy members_read_own_profile on public.profiles
for select to authenticated
using (
  private.is_active_user()
  and (id = auth.uid() or private.has_role('administrator'))
);

create policy members_update_own_profile on public.profiles
for update to authenticated
using (private.is_active_user() and id = auth.uid())
with check (
  private.is_active_user()
  and id = auth.uid()
  and account_status = 'active'
);

create policy members_read_own_roles on public.user_roles
for select to authenticated
using (
  private.is_active_user()
  and (user_id = auth.uid() or private.has_role('administrator'))
);

create policy administrators_read_audit_events on public.audit_events
for select to authenticated
using (private.has_role('administrator'));
