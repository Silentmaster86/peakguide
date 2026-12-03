begin;

create table public.personal_summits (
  user_id uuid not null references auth.users(id) on delete cascade,
  peak_id bigint not null references public.peaks(id) on delete cascade,
  primary key (user_id, peak_id)
);
create index personal_summits_peak_idx on public.personal_summits (peak_id);
alter table public.personal_summits enable row level security;
revoke all on public.personal_summits from public, anon, authenticated;
grant select, insert, delete on public.personal_summits to authenticated;

create policy read_own on public.personal_summits for select to authenticated
  using (user_id = (select auth.uid()));
create policy mark_own on public.personal_summits for insert to authenticated
  with check (user_id = (select auth.uid()) and exists (
    select 1 from public.peaks p where p.id = peak_id and p.active
  ));
create policy unmark_own on public.personal_summits for delete to authenticated
  using (user_id = (select auth.uid()));

notify pgrst, 'reload schema';
commit;
