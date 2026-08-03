create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create type public.account_status as enum ('active', 'suspended');

create table public.roles (
  code text primary key,
  name text not null check (char_length(name) between 1 and 80),
  description text check (description is null or char_length(description) <= 500)
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 120),
  first_name text check (first_name is null or char_length(first_name) between 1 and 80),
  last_name text check (last_name is null or char_length(last_name) between 1 and 80),
  phone text check (phone is null or char_length(phone) between 3 and 40),
  account_status public.account_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role_code text not null references public.roles(code) on delete restrict,
  assigned_by uuid references public.profiles(id) on delete set null,
  assigned_at timestamptz not null default now(),
  primary key (user_id, role_code)
);

create index user_roles_role_code_idx on public.user_roles(role_code);
create index user_roles_assigned_by_idx on public.user_roles(assigned_by);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references public.profiles(id) on delete set null,
  action text not null check (char_length(action) between 1 and 120),
  entity_type text not null check (char_length(entity_type) between 1 and 80),
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  request_id text check (request_id is null or char_length(request_id) <= 200),
  created_at timestamptz not null default now()
);

create index audit_events_actor_user_id_idx on public.audit_events(actor_user_id);
create index audit_events_entity_idx on public.audit_events(entity_type, entity_id);
create index audit_events_created_at_idx on public.audit_events(created_at desc);

create function private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function private.set_updated_at();

alter table public.roles enable row level security;
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.audit_events enable row level security;

alter table public.roles force row level security;
alter table public.profiles force row level security;
alter table public.user_roles force row level security;
alter table public.audit_events force row level security;

revoke all on public.roles from public, anon, authenticated;
revoke all on public.profiles from public, anon, authenticated;
revoke all on public.user_roles from public, anon, authenticated;
revoke all on public.audit_events from public, anon, authenticated;

grant usage on schema public to authenticated;
grant select on public.roles to authenticated;
grant select on public.profiles to authenticated;
grant update (display_name, first_name, last_name, phone) on public.profiles to authenticated;
grant select on public.user_roles to authenticated;

comment on table public.profiles is 'Application-owned identity profile and account status.';
comment on table public.user_roles is 'Normalized additive application role assignments.';
comment on table public.audit_events is 'Append-only audit trail for privileged application actions.';
