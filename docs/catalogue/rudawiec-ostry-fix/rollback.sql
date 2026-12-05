begin;
set local lock_timeout = '5s';
lock table public.personal_summits, public.trails, public.pois, public.peaks_i18n in share mode;
do $patch$
declare
  duplicate_active boolean;
  at_source boolean;
  at_target boolean;
begin
  perform 1 from public.peaks where id in (4,46,73) order by id for update;
  if not exists (select from public.peaks where id=4 and slug='rudawiec' and active and is_korona
    and range_id=4 and (latitude,longitude,elevation_m)=(50.244770,16.976879,1112)) then
    raise exception 'Canonical Rudawiec changed';
  end if;
  select active into strict duplicate_active from public.peaks where id=46 and slug='rudawiec-zlote'
    and range_id=9 and is_korona is false and (latitude,longitude,elevation_m)=(50.244700,16.976900,1107);
  select (latitude,longitude,elevation_m)=(49.438424,21.122965,930), (latitude,longitude,elevation_m)=(49.417800,20.420400,851)
    into strict at_source, at_target from public.peaks where id=73 and slug='ostry-wierch'
    and range_id=23 and active and is_korona is false;
  if duplicate_active is true and at_target then return; end if;
  if duplicate_active is not false or at_source is not true then raise exception 'Unexpected peak state'; end if;
  if exists (select from public.personal_summits where peak_id in (46,73))
     or exists (select from public.trails where peak_id in (46,73))
     or exists (select from public.pois where peak_id in (46,73)) then
    raise exception 'Linked records changed; review before applying';
  end if;
  update public.peaks set active=true where id=46;
  update public.peaks set (latitude,longitude,elevation_m)=(49.417800,20.420400,851) where id=73;
end;
$patch$;
commit;
