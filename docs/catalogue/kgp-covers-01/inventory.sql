-- Read-only list of active peaks needing cover work.
select p.id, p.slug, p.is_korona,
  case when nullif(trim(p.cover_image_url), '') is null then 'missing_cover'
       else 'incomplete_credit' end as issue
from public.peaks p
where p.active and (nullif(trim(p.cover_image_url), '') is null
   or nullif(trim(p.cover_image_author), '') is null
   or nullif(trim(p.cover_image_source_url), '') is null
   or nullif(trim(p.cover_image_license), '') is null
   or nullif(trim(p.cover_image_license_url), '') is null)
order by p.is_korona desc nulls last, p.slug;
