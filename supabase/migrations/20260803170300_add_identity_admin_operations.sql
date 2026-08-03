create function private.active_administrator_count()
returns bigint
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)
  from public.user_roles ur
  join public.profiles p on p.id = ur.user_id
  where ur.role_code = 'administrator' and p.account_status = 'active';
$$;

revoke all on function private.active_administrator_count() from public, anon, authenticated;

create function public.admin_set_account_status(
  target_user_id uuid,
  new_status public.account_status,
  operation_request_id text default null
)
returns public.account_status
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_user_id uuid := auth.uid();
  previous_status public.account_status;
  target_is_administrator boolean;
begin
  if actor_user_id is null or not private.has_role('administrator', actor_user_id) then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  if operation_request_id is not null and char_length(operation_request_id) > 200 then
    raise exception 'Invalid request identifier' using errcode = '22023';
  end if;

  lock table public.profiles in share row exclusive mode;
  lock table public.user_roles in share row exclusive mode;

  select account_status into previous_status
  from public.profiles where id = target_user_id for update;
  if previous_status is null then
    raise exception 'Target account not found' using errcode = 'P0002';
  end if;

  select exists (
    select 1 from public.user_roles
    where user_id = target_user_id and role_code = 'administrator'
  ) into target_is_administrator;

  if new_status = 'suspended'
    and target_is_administrator
    and private.active_administrator_count() <= 1 then
    raise exception 'Cannot suspend the last active administrator' using errcode = '23514';
  end if;
  if previous_status = new_status then
    return previous_status;
  end if;

  update public.profiles set account_status = new_status where id = target_user_id;
  insert into public.audit_events (
    actor_user_id, action, entity_type, entity_id, metadata, request_id
  ) values (
    actor_user_id,
    case when new_status = 'suspended'
      then 'identity.account_suspended'
      else 'identity.account_reactivated'
    end,
    'profile',
    target_user_id,
    jsonb_build_object('previous_status', previous_status, 'new_status', new_status),
    operation_request_id
  );
  return new_status;
end;
$$;

create function public.admin_assign_role(
  target_user_id uuid,
  target_role text,
  operation_request_id text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_user_id uuid := auth.uid();
  inserted_count integer;
begin
  if actor_user_id is null or not private.has_role('administrator', actor_user_id) then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  if target_role not in ('course_leader', 'administrator') then
    raise exception 'Role cannot be assigned through this operation' using errcode = '22023';
  end if;
  if operation_request_id is not null and char_length(operation_request_id) > 200 then
    raise exception 'Invalid request identifier' using errcode = '22023';
  end if;
  if not private.is_active_user(target_user_id) then
    raise exception 'Target account is not active' using errcode = '23514';
  end if;

  insert into public.user_roles (user_id, role_code, assigned_by)
  values (target_user_id, target_role, actor_user_id)
  on conflict (user_id, role_code) do nothing;
  get diagnostics inserted_count = row_count;

  if inserted_count > 0 then
    insert into public.audit_events (
      actor_user_id, action, entity_type, entity_id, metadata, request_id
    ) values (
      actor_user_id,
      'identity.role_assigned',
      'user_role',
      target_user_id,
      jsonb_build_object('role_code', target_role),
      operation_request_id
    );
  end if;
  return inserted_count > 0;
end;
$$;

create function public.admin_remove_role(
  target_user_id uuid,
  target_role text,
  operation_request_id text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_user_id uuid := auth.uid();
  deleted_count integer;
begin
  if actor_user_id is null or not private.has_role('administrator', actor_user_id) then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  if target_role = 'member' then
    raise exception 'The base member role cannot be removed' using errcode = '23514';
  end if;
  if target_role not in ('course_leader', 'administrator') then
    raise exception 'Unknown role' using errcode = '22023';
  end if;
  if operation_request_id is not null and char_length(operation_request_id) > 200 then
    raise exception 'Invalid request identifier' using errcode = '22023';
  end if;

  lock table public.profiles in share row exclusive mode;
  lock table public.user_roles in share row exclusive mode;

  if target_role = 'administrator'
    and exists (
      select 1 from public.user_roles
      where user_id = target_user_id and role_code = 'administrator'
    )
    and private.active_administrator_count() <= 1 then
    raise exception 'Cannot remove the last active administrator' using errcode = '23514';
  end if;

  delete from public.user_roles
  where user_id = target_user_id and role_code = target_role;
  get diagnostics deleted_count = row_count;

  if deleted_count > 0 then
    insert into public.audit_events (
      actor_user_id, action, entity_type, entity_id, metadata, request_id
    ) values (
      actor_user_id,
      'identity.role_removed',
      'user_role',
      target_user_id,
      jsonb_build_object('role_code', target_role),
      operation_request_id
    );
  end if;
  return deleted_count > 0;
end;
$$;

revoke all on function public.admin_set_account_status(uuid, public.account_status, text) from public, anon;
revoke all on function public.admin_assign_role(uuid, text, text) from public, anon;
revoke all on function public.admin_remove_role(uuid, text, text) from public, anon;
grant execute on function public.admin_set_account_status(uuid, public.account_status, text) to authenticated;
grant execute on function public.admin_assign_role(uuid, text, text) to authenticated;
grant execute on function public.admin_remove_role(uuid, text, text) to authenticated;

comment on function public.admin_set_account_status(uuid, public.account_status, text)
is 'Audited administrator-only account suspension/reactivation operation.';
comment on function public.admin_assign_role(uuid, text, text)
is 'Audited administrator-only privileged role assignment operation.';
comment on function public.admin_remove_role(uuid, text, text)
is 'Audited administrator-only privileged role removal operation.';
