create function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  normalized_first_name text;
  normalized_last_name text;
  generated_display_name text;
begin
  normalized_first_name := nullif(btrim(new.raw_user_meta_data ->> 'first_name'), '');
  normalized_last_name := nullif(btrim(new.raw_user_meta_data ->> 'last_name'), '');
  generated_display_name := nullif(
    btrim(concat_ws(' ', normalized_first_name, normalized_last_name)),
    ''
  );

  if normalized_first_name is not null and char_length(normalized_first_name) > 80 then
    raise exception 'First name exceeds maximum length';
  end if;
  if normalized_last_name is not null and char_length(normalized_last_name) > 80 then
    raise exception 'Last name exceeds maximum length';
  end if;

  insert into public.profiles (id, display_name, first_name, last_name)
  values (
    new.id,
    coalesce(generated_display_name, 'Member'),
    normalized_first_name,
    normalized_last_name
  );

  insert into public.user_roles (user_id, role_code, assigned_by)
  values (new.id, 'member', null);

  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_user();
