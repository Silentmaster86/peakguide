-- Read-only. Status for every expected peak, including missing identities.
with expected as (select value e from jsonb_array_elements($covers$[{"id":52,"slug":"dzikowiec","range_id":12,"cover_image_url":"/images/peaks/nonkgp-04/dzikowiec.webp","cover_image_author":"Bonvol","cover_image_source_url":"https://commons.wikimedia.org/wiki/File:Dzikowiec_with_a_paraglider.JPG","cover_image_license":"CC BY 3.0","cover_image_license_url":"https://creativecommons.org/licenses/by/3.0"}]$covers$))
select e->>'slug' as peak_slug,
  case when p.id is null or p.active is not true or p.is_korona is not false
         or p.slug is distinct from e->>'slug' or p.range_id is distinct from (e->>'range_id')::bigint then 'conflict'
       when jsonb_build_object('cover_image_url', p.cover_image_url, 'cover_image_author', p.cover_image_author, 'cover_image_source_url', p.cover_image_source_url, 'cover_image_license', p.cover_image_license, 'cover_image_license_url', p.cover_image_license_url) = (e - 'id' - 'slug' - 'range_id') then 'applied'
       when jsonb_strip_nulls(jsonb_build_object('cover_image_url', p.cover_image_url, 'cover_image_author', p.cover_image_author, 'cover_image_source_url', p.cover_image_source_url, 'cover_image_license', p.cover_image_license, 'cover_image_license_url', p.cover_image_license_url)) = '{}'::jsonb then 'ready'
       else 'conflict' end as cover_status
from expected left join public.peaks p on p.id = (e->>'id')::bigint
order by peak_slug;
