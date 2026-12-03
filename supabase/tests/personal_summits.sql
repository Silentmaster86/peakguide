-- Run in a dedicated empty database as its test administrator.
\set ON_ERROR_STOP on
do $$ begin
  if not exists(select from pg_roles where rolname='anon') then create role anon; end if;
  if not exists(select from pg_roles where rolname='authenticated') then create role authenticated; end if;
end $$;
create schema auth;
create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
grant usage on schema auth to authenticated;
create table public.peaks(id bigint primary key, active boolean);
grant select on public.peaks to authenticated;
insert into auth.users values ('00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002');
insert into public.peaks values(1,true),(2,false);
\ir ../migrations/202612030015_personal_summits.sql
set role authenticated;
set request.jwt.claim.sub='00000000-0000-4000-8000-000000000001';
insert into personal_summits values(auth.uid(),1);
insert into personal_summits values(auth.uid(),1) on conflict(user_id,peak_id) do nothing;
do $$ begin
  assert (select count(*)=1 from personal_summits);
  begin
    insert into personal_summits values(auth.uid(),2);
    raise exception 'Inactive peak accepted';
  exception when insufficient_privilege then null; end;
end $$;
set request.jwt.claim.sub='00000000-0000-4000-8000-000000000002';
do $$ begin
  assert (select count(*)=0 from personal_summits);
  delete from personal_summits;
  assert not found;
  begin
    insert into personal_summits values('00000000-0000-4000-8000-000000000001',1);
    raise exception 'Wrong owner accepted';
  exception when insufficient_privilege then null; end;
end $$;
insert into personal_summits values(auth.uid(),1);
delete from personal_summits where user_id=auth.uid();
reset role;
set role anon;
do $$ begin
  assert not has_table_privilege(current_user,'public.personal_summits','select,insert,update,delete,truncate');
end $$;
reset role;
do $$ begin assert (select count(*)=1 from personal_summits); end $$;
delete from auth.users where id='00000000-0000-4000-8000-000000000001';
do $$ begin assert (select count(*)=0 from personal_summits); end $$;
