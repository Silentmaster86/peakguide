-- Uses the private receipt table installed by earlier catalogue packages.
begin;
set local lock_timeout = '5s';
do $batch$
declare
  manifest constant jsonb := $covers$[{"id":52,"slug":"dzikowiec","range_id":12,"cover_image_url":"/images/peaks/nonkgp-04/dzikowiec.webp","cover_image_author":"Bonvol","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Dzikowiec_with_a_paraglider.JPG","cover_image_license":"CC BY 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by/3.0"}]$covers$;
  e jsonb;
  receipt jsonb;
  expected jsonb;
  actual jsonb;
begin
  perform pg_advisory_xact_lock(251122, 4);
  select snapshot into receipt from peakguide_private.catalogue_batch_receipts
    where batch_key = 'nonkgp-covers-04' for update;
  if receipt is not null and receipt <> manifest then raise exception 'Different cover package receipt'; end if;

  for e in select value from jsonb_array_elements(manifest) order by (value->>'id')::bigint loop
    expected := e - 'id' - 'slug' - 'range_id';
    select jsonb_build_object('cover_image_url', p.cover_image_url, 'cover_image_author', p.cover_image_author, 'cover_image_source_url', p.cover_image_source_url, 'cover_image_license', p.cover_image_license, 'cover_image_license_url', p.cover_image_license_url) into strict actual
      from public.peaks p where p.id = (e->>'id')::bigint and p.slug = e->>'slug'
      and p.range_id = (e->>'range_id')::bigint and p.active and p.is_korona is false for update;
    if receipt is not null then
        if actual <> expected then raise exception 'Cover changed: %', e->>'slug'; end if;
        continue;
      end if;
      if jsonb_strip_nulls(actual) <> '{}'::jsonb then raise exception 'Cover already populated: %', e->>'slug'; end if;
    update public.peaks set
        cover_image_url = e->>'cover_image_url',
        cover_image_author = e->>'cover_image_author',
        cover_image_source_url = e->>'cover_image_source_url',
        cover_image_license = e->>'cover_image_license',
        cover_image_license_url = e->>'cover_image_license_url'
      where id = (e->>'id')::bigint;
  end loop;
  insert into peakguide_private.catalogue_batch_receipts(batch_key,snapshot)
    values ('nonkgp-covers-04', manifest) on conflict (batch_key) do nothing;
end;
$batch$;
commit;
