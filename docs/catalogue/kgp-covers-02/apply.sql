-- Uses the private receipt table installed by earlier catalogue packages.
begin;
set local lock_timeout = '5s';
do $batch$
declare
  manifest constant jsonb := $covers$[{"id":7,"slug":"jagodna","range_id":7,"cover_image_url":"/images/peaks/kgp-02/jagodna.webp","cover_image_author":"Jacek Halicki","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:2025_Jagodna.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":9,"slug":"kowadlo","range_id":9,"cover_image_url":"/images/peaks/kgp-02/kowadlo.webp","cover_image_author":"Jacek Halicki","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:2016_Kowad%C5%82o,_G%C3%B3ry_Z%C5%82ote.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":23,"slug":"lackowa","range_id":23,"cover_image_url":"/images/peaks/kgp-02/lackowa.webp","cover_image_author":"Lucjan Baran","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Lackowa_(Beskid_Niski).jpg","cover_image_license":"CC BY-SA 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/3.0"},{"id":21,"slug":"lubomir","range_id":21,"cover_image_url":"/images/peaks/kgp-02/lubomir.webp","cover_image_author":"Sia\u0144ski","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Lubomir_obserwatorium_astronomiczne.JPG","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":4,"slug":"rudawiec","range_id":4,"cover_image_url":"/images/peaks/kgp-02/rudawiec.webp","cover_image_author":"Jaknowy","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Rudawiec.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":8,"slug":"skalnik","range_id":8,"cover_image_url":"/images/peaks/kgp-02/skalnik.webp","cover_image_author":"MOs810","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Pick_of_Skalnik,_Rudawy_Janowickie_(1).jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":14,"slug":"skopiec","range_id":14,"cover_image_url":"/images/peaks/kgp-02/skopiec.webp","cover_image_author":"Fallaner","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Skopiec_2016_P02.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":2,"slug":"snieznik","range_id":2,"cover_image_url":"/images/peaks/kgp-02/snieznik.webp","cover_image_author":"Marcin D\u0105browski","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Snieznik_Klodzki_mountain_(southern_side).jpeg","cover_image_license":"CC BY-SA 2.5","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/2.5"},{"id":10,"slug":"waligora","range_id":10,"cover_image_url":"/images/peaks/kgp-02/waligora.webp","cover_image_author":"Mateusz Ma\u0142kowski","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Szczyt_Walig%C3%B3ry_zim%C4%85.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"}]$covers$;
  e jsonb;
  receipt jsonb;
  expected jsonb;
  actual jsonb;
begin
  perform pg_advisory_xact_lock(251122, 4);
  select snapshot into receipt from peakguide_private.catalogue_batch_receipts
    where batch_key = 'kgp-covers-02' for update;
  if receipt is not null and receipt <> manifest then raise exception 'Different cover package receipt'; end if;

  for e in select value from jsonb_array_elements(manifest) order by (value->>'id')::bigint loop
    expected := e - 'id' - 'slug' - 'range_id';
    select jsonb_build_object('cover_image_url', p.cover_image_url, 'cover_image_author', p.cover_image_author, 'cover_image_source_url', p.cover_image_source_url, 'cover_image_license', p.cover_image_license, 'cover_image_license_url', p.cover_image_license_url) into strict actual
      from public.peaks p where p.id = (e->>'id')::bigint and p.slug = e->>'slug'
      and p.range_id = (e->>'range_id')::bigint and p.active and p.is_korona for update;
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
    values ('kgp-covers-02', manifest) on conflict (batch_key) do nothing;
end;
$batch$;
commit;
