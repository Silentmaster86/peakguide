-- Read-only. Status for every expected peak, including missing identities.
with expected as (select value e from jsonb_array_elements($covers$[{"id":37,"slug":"jeleniec-orlickie","range_id":10,"cover_image_url":"/images/peaks/nonkgp-05/jeleniec.webp","cover_image_author":"Milda 444","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:V%C3%BDhled_z_rozhledny_Ruprechtick%C3%BD_%C5%A0pi%C4%8D%C3%A1k_na_V.jpg","cover_image_license":"CC BY-SA 4.0","cover_image_license_url":"https://creativecommons.org/licenses/by-sa/4.0/"}]$covers$))
select e->>'slug' as peak_slug,
  case when p.id is null or p.active is not true or p.is_korona is not false
         or p.slug is distinct from e->>'slug' or p.range_id is distinct from (e->>'range_id')::bigint then 'conflict'
       when jsonb_build_object('cover_image_url', p.cover_image_url, 'cover_image_author', p.cover_image_author, 'cover_image_source_url', p.cover_image_source_url, 'cover_image_license', p.cover_image_license, 'cover_image_license_url', p.cover_image_license_url) = (e - 'id' - 'slug' - 'range_id') then 'applied'
       when jsonb_strip_nulls(jsonb_build_object('cover_image_url', p.cover_image_url, 'cover_image_author', p.cover_image_author, 'cover_image_source_url', p.cover_image_source_url, 'cover_image_license', p.cover_image_license, 'cover_image_license_url', p.cover_image_license_url)) = '{}'::jsonb then 'ready'
       else 'conflict' end as cover_status
from expected left join public.peaks p on p.id = (e->>'id')::bigint
order by peak_slug;
