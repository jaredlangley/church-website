begin;

create extension if not exists pgtap with schema extensions;
select plan(27);

select has_table('public', 'profiles', 'profiles table exists');
select has_table('public', 'user_roles', 'user_roles table exists');
select has_table('public', 'audit_events', 'audit_events table exists');
select is((select count(*)::integer from public.roles), 3, 'fixed role catalogue has three roles');
select ok(not exists(select 1 from public.roles where code = 'visitor'), 'visitor is not a stored role');

insert into auth.users (
  id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) values
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'member-a@example.test', '', now(), '{}', '{"first_name":"  Member ","last_name":" A  ","role":"administrator","account_status":"suspended"}', now(), now()),
  ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'member-b@example.test', '', now(), '{}', '{"first_name":"Member","last_name":"B"}', now(), now()),
  ('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'admin@example.test', '', now(), '{}', '{"first_name":"Admin","last_name":"User"}', now(), now());

select is((select display_name from public.profiles where id = '10000000-0000-0000-0000-000000000001'), 'Member A', 'trigger normalizes generated display name');
select is((select account_status::text from public.profiles where id = '10000000-0000-0000-0000-000000000001'), 'active', 'metadata cannot choose account status');
select is((select count(*)::integer from public.user_roles where user_id = '10000000-0000-0000-0000-000000000001'), 1, 'trigger creates exactly one role');
select ok(exists(select 1 from public.user_roles where user_id = '10000000-0000-0000-0000-000000000001' and role_code = 'member'), 'trigger grants only member role');

insert into public.user_roles(user_id, role_code) values ('10000000-0000-0000-0000-000000000003', 'administrator');

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000001', true);
select set_config('request.jwt.claim.role', 'authenticated', true);

select is((select count(*)::integer from public.profiles), 1, 'member can read only own profile');
select is((select count(*)::integer from public.user_roles), 1, 'member can read only own roles');
select throws_ok($$update public.profiles set account_status = 'suspended' where id = '10000000-0000-0000-0000-000000000001'$$, '42501', null, 'member cannot update account status');
select lives_ok($$update public.profiles set display_name = 'Member Alpha', phone = '+27 00 000 0000' where id = '10000000-0000-0000-0000-000000000001'$$, 'member can update approved own fields');
select is((select count(*)::integer from public.profiles where id = '10000000-0000-0000-0000-000000000002'), 0, 'member cannot read another profile');
select throws_ok($$select public.admin_assign_role('10000000-0000-0000-0000-000000000002', 'course_leader')$$, '42501', 'Not authorized', 'member cannot invoke privileged role assignment');

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000003', true);
select set_config('request.jwt.claim.role', 'authenticated', true);
select ok(public.admin_assign_role('10000000-0000-0000-0000-000000000002', 'course_leader', 'test-role'), 'administrator assigns course leader');
select throws_ok($$select * from public.audit_events$$, '42501', null, 'authenticated administrators cannot directly read audit events');
reset role;
select ok(exists(select 1 from public.audit_events where action = 'identity.role_assigned' and request_id = 'test-role'), 'role assignment is audited');
set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000003', true);
select set_config('request.jwt.claim.role', 'authenticated', true);
select is(public.admin_set_account_status('10000000-0000-0000-0000-000000000002', 'suspended', 'test-suspend')::text, 'suspended', 'administrator suspends member');
reset role;
select ok(exists(select 1 from public.audit_events where action = 'identity.account_suspended' and request_id = 'test-suspend'), 'suspension is audited');
set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000003', true);
select set_config('request.jwt.claim.role', 'authenticated', true);
select throws_ok($$select public.admin_set_account_status('10000000-0000-0000-0000-000000000003', 'suspended')$$, '23514', 'Cannot suspend the last active administrator', 'last active administrator cannot be suspended');
select throws_ok($$select public.admin_remove_role('10000000-0000-0000-0000-000000000003', 'administrator')$$, '23514', 'Cannot remove the last active administrator', 'last active administrator role cannot be removed');
select throws_ok($$select public.admin_remove_role('10000000-0000-0000-0000-000000000001', 'member')$$, '23514', 'The base member role cannot be removed', 'base member role cannot be removed');

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000002', true);
select set_config('request.jwt.claim.role', 'authenticated', true);
select is((select count(*)::integer from public.profiles), 0, 'suspended user cannot read profiles with a valid JWT');
select is((select count(*)::integer from public.user_roles), 0, 'suspended user cannot read roles with a valid JWT');
select lives_ok($test$
  do $$
  declare changed_count integer;
  begin
    update public.profiles set display_name = 'Denied'
    where id = '10000000-0000-0000-0000-000000000002';
    get diagnostics changed_count = row_count;
    if changed_count <> 0 then
      raise exception 'suspended update affected rows';
    end if;
  end
  $$
$test$, 'suspended user cannot update profile');

reset role;
select is((select count(*)::integer from public.audit_events where request_id in ('test-role', 'test-suspend')), 2, 'successful privileged transitions create exactly one audit event each');
select * from finish();
rollback;
