-- Uses the private receipt table installed by earlier catalogue packages.
begin;
set local lock_timeout = '5s';
do $batch$
declare
  manifest constant jsonb := $covers$[{"id":55,"slug":"baraniec-kaczawskie","range_id":14,"cover_image_url":"/images/peaks/nonkgp-03/baraniec-kaczawskie.webp","cover_image_author":"Timaska","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Baraniec_mit.JPG","cover_image_license":"Public domain","cover_image_license_url":"https://commons.wikimedia.org/wiki/File:Baraniec_mit.JPG#Licensing"},{"id":149,"slug":"guangming-ding","range_id":33,"cover_image_url":"/images/peaks/nonkgp-03/guangming-ding.webp","cover_image_author":"Emitchan","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:GuangMingDing1.jpg","cover_image_license":"Public domain","cover_image_license_url":"https://commons.wikimedia.org/wiki/File:GuangMingDing1.jpg#Licensing"},{"id":66,"slug":"jaworzyna-kamienicka","range_id":19,"cover_image_url":"/images/peaks/nonkgp-03/jaworzyna-kamienicka.webp","cover_image_author":"Krzysztof Dudzik-G\u00f3rnicki (User:ToSter)","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Gorce,_Jaworzyna_Kamienicka.jpg","cover_image_license":"CC BY-SA 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/3.0"},{"id":71,"slug":"lakowa-wyspowy","range_id":22,"cover_image_url":"/images/peaks/nonkgp-03/lakowa-wyspowy.webp","cover_image_author":"Emperor12345PL","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:%C5%81y%C5%BCka_-_Krzy%C5%BC_%28Beskid_Wyspowy%29.jpg","cover_image_license":"CC BY 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by/4.0"},{"id":84,"slug":"lisa-gora","range_id":28,"cover_image_url":"/images/peaks/nonkgp-03/lisa-gora.webp","cover_image_author":"Jakub Ha\u0142un","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:%C5%81ysa_G%C3%B3ra_w_G%C3%B3rach_%C5%9Awi%C4%99tokrzyskich,_20241102_1000_6532.jpg","cover_image_license":"CC BY 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by/4.0"},{"id":70,"slug":"lysina","range_id":21,"cover_image_url":"/images/peaks/nonkgp-03/lysina.webp","cover_image_author":"Jerzy Opio\u0142a","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:%C5%81ysina_BW42.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":68,"slug":"niemcowa","range_id":20,"cover_image_url":"/images/peaks/nonkgp-03/niemcowa.webp","cover_image_author":"The Last V8 at Polish Wikipedia","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Niemcowa_mountain.jpg","cover_image_license":"CC BY-SA 2.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/2.0"},{"id":35,"slug":"postawna","range_id":4,"cover_image_url":"/images/peaks/nonkgp-03/postawna.webp","cover_image_author":"Timaska","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Postawna_mit.JPG","cover_image_license":"CC0","cover_image_license_url":"https://creativecommons.org/publicdomain/zero/1.0/deed.en"},{"id":50,"slug":"skalniak","range_id":11,"cover_image_url":"/images/peaks/nonkgp-03/skalniak.webp","cover_image_author":"Maternice","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Bor_s_Hej%C5%A1ovinou.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0"},{"id":44,"slug":"sokolik-wielki","range_id":8,"cover_image_url":"/images/peaks/nonkgp-03/sokolik-wielki.webp","cover_image_author":"Wikipedysta:Mariuszjbie","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Sokolik_Rudawy_Janowickie_01.jpg","cover_image_license":"CC BY-SA 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/3.0/"},{"id":33,"slug":"stog-izerski","range_id":3,"cover_image_url":"/images/peaks/nonkgp-03/stog-izerski.webp","cover_image_author":"Jan Pol\u00e1k","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Smrk,_pohled_na_St%C3%B3g_Izerski.jpg","cover_image_license":"CC BY-SA 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/3.0"},{"id":67,"slug":"wielki-rogal","range_id":20,"cover_image_url":"/images/peaks/nonkgp-03/wielki-rogal.webp","cover_image_author":"The Last V8 at Polish Wikipedia","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Wielki_Rogacz_and_Ma%C5%82y_Rogacz.jpg","cover_image_license":"CC BY-SA 2.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/2.0"},{"id":82,"slug":"wiezyca","range_id":27,"cover_image_url":"/images/peaks/nonkgp-03/wiezyca.webp","cover_image_author":"Miros\u0142awa Mielczarek","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:%C5%9Al%C4%99%C5%BCa%C5%84ski_Park_Krajobrazowy_-_wie%C5%BCa_Bismarcka_na_Wie%C5%BCycy_01.jpg","cover_image_license":"CC BY 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by/3.0"},{"id":38,"slug":"zielony-garb","range_id":5,"cover_image_url":"/images/peaks/nonkgp-03/zielony-garb.webp","cover_image_author":"Timaska","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Zielony_Garb_mit.JPG","cover_image_license":"CC0","cover_image_license_url":"https://creativecommons.org/publicdomain/zero/1.0/deed.en"}]$covers$;
  e jsonb;
  receipt jsonb;
  expected jsonb;
  actual jsonb;
begin
  perform pg_advisory_xact_lock(251122, 4);
  select snapshot into receipt from peakguide_private.catalogue_batch_receipts
    where batch_key = 'nonkgp-covers-03' for update;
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
    values ('nonkgp-covers-03', manifest) on conflict (batch_key) do nothing;
end;
$batch$;
commit;
