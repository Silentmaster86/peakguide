-- Uses the private receipt table installed by earlier catalogue packages.
begin;
set local lock_timeout = '5s';
do $batch$
declare
  manifest constant jsonb := $covers$[{"id":31,"slug":"czarna-gora","range_id":2,"cover_image_url":"/images/peaks/nonkgp-02/czarna-gora.webp","cover_image_author":"Jacek Halicki","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:2026_Czarna_G%C3%B3ra_%282%29.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":76,"slug":"gora-zar","range_id":24,"cover_image_url":"/images/peaks/nonkgp-02/gora-zar.webp","cover_image_author":"Kamillaess","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:G%C3%B3ra_%C5%BBar_jesieni%C4%85.jpg","cover_image_license":"CC BY-SA 3.0 pl","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en"},{"id":36,"slug":"iwinka","range_id":4,"cover_image_url":"/images/peaks/nonkgp-02/iwinka.webp","cover_image_author":"Timaska","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Iwinka._mit.JPG","cover_image_license":"CC0","cover_image_license_url":"https://creativecommons.org/publicdomain/zero/1.0/deed.en"},{"id":39,"slug":"kalenica","range_id":6,"cover_image_url":"/images/peaks/nonkgp-02/kalenica.webp","cover_image_author":"Togamek","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Kalenica,_wie%C5%BCa1.jpg","cover_image_license":"CC BY-SA 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/3.0"},{"id":59,"slug":"mieguszowiecki-szczyt","range_id":16,"cover_image_url":"/images/peaks/nonkgp-02/mieguszowiecki-szczyt.webp","cover_image_author":"Adam Opio\u0142a","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Mi%C4%99guszowiecki_Szczyt_Wielki_MSP2020_%282%29.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":49,"slug":"naroza","range_id":11,"cover_image_url":"/images/peaks/nonkgp-02/naroza.webp","cover_image_author":"Wisniowy","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Naro%C5%BCnik_01.jpg","cover_image_license":"Public domain","cover_image_license_url":"https://commons.wikimedia.org/wiki/File:Naro%C5%BCnik_01.jpg#Licensing"},{"id":56,"slug":"ostrzyca","range_id":14,"cover_image_url":"/images/peaks/nonkgp-02/ostrzyca.webp","cover_image_author":"Pawe\u0142 Ku\u017aniar (Jojo_1, Jojo","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Ostrzyca_01.jpg","cover_image_license":"CC BY-SA 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},{"id":51,"slug":"ptasia-kopa","range_id":12,"cover_image_url":"/images/peaks/nonkgp-02/ptasia-kopa.webp","cover_image_author":"Radwa at Polish Wikipedia","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Ptasia_Kopa1.jpg","cover_image_license":"CC BY-SA 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},{"id":81,"slug":"radunia","range_id":27,"cover_image_url":"/images/peaks/nonkgp-02/radunia.webp","cover_image_author":"Agnieszka Kwiecie\u0144, Nova","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Radunia_2021-04-04_13.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":74,"slug":"rotunda","range_id":23,"cover_image_url":"/images/peaks/nonkgp-02/rotunda.webp","cover_image_author":"Tomasz Kuran aka Meteor2017","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Mountain_rotunda_cm01.jpg","cover_image_license":"CC BY-SA 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},{"id":30,"slug":"smogornia","range_id":1,"cover_image_url":"/images/peaks/nonkgp-02/smogornia.webp","cover_image_author":"Maoman","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Stribrny_hrbet.jpg","cover_image_license":"Public domain","cover_image_license_url":"https://commons.wikimedia.org/wiki/File:Stribrny_hrbet.jpg#Licensing"},{"id":57,"slug":"srebrna-kopa","range_id":15,"cover_image_url":"/images/peaks/nonkgp-02/srebrna-kopa.webp","cover_image_author":"Kynionowak","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Srebrna_Kopa.JPG","cover_image_license":"CC BY 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by/3.0"},{"id":48,"slug":"suchawa","range_id":10,"cover_image_url":"/images/peaks/nonkgp-02/suchawa.webp","cover_image_author":"Timaska","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Suchawa_mit.JPG","cover_image_license":"CC0","cover_image_license_url":"https://creativecommons.org/publicdomain/zero/1.0/deed.en"},{"id":45,"slug":"trojak-zlote","range_id":9,"cover_image_url":"/images/peaks/nonkgp-02/trojak-zlote.webp","cover_image_author":"Jacek Halicki","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:2025_Trojak_%281%29.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":43,"slug":"wolek","range_id":8,"cover_image_url":"/images/peaks/nonkgp-02/wolek.webp","cover_image_author":"Siliesiac at Polish Wikipedia","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Wolek-krzyz_na_szczycie.jpg","cover_image_license":"Public domain","cover_image_license_url":"https://commons.wikimedia.org/wiki/File:Wolek-krzyz_na_szczycie.jpg#Licensing"},{"id":34,"slug":"wysoki-kamien","range_id":3,"cover_image_url":"/images/peaks/nonkgp-02/wysoki-kamien.webp","cover_image_author":"Stanis\u0142aw Szewczyk","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:G%C3%B3ry_Izerskie_-_Wysoki_Kamie%C5%84_1058_m_n.p.m.jpg","cover_image_license":"CC BY 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by/3.0"}]$covers$;
  e jsonb;
  receipt jsonb;
  expected jsonb;
  actual jsonb;
begin
  perform pg_advisory_xact_lock(251122, 4);
  select snapshot into receipt from peakguide_private.catalogue_batch_receipts
    where batch_key = 'nonkgp-covers-02' for update;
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
    values ('nonkgp-covers-02', manifest) on conflict (batch_key) do nothing;
end;
$batch$;
commit;
