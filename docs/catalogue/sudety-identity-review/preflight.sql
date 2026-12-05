-- Supabase SQL Editor, project owner. Counts include private summit marks.
with expected(id, expected_slug) as (
  values (37, 'jeleniec-orlickie'), (40, 'sredniak-sowie'),
         (54, 'srebrna-gora'), (57, 'srebrna-kopa')
)
select e.id, e.expected_slug, p.slug as current_slug, p.active, p.is_korona,
       r.slug as range_slug, p.latitude, p.longitude, p.elevation_m,
       (select count(*) from public.trails t where t.peak_id = p.id) as trails,
       (select count(*) from public.pois o where o.peak_id = p.id) as pois,
       (select count(*) from public.personal_summits s where s.peak_id = p.id) as summit_marks,
       (select jsonb_object_agg(i.lang, jsonb_build_object(
                 'name', i.name, 'short_description', i.short_description,
                 'description', i.description, 'tips', i.tips) order by i.lang)
        from public.peaks_i18n i where i.peak_id = p.id) as translations
from expected e
left join public.peaks p on p.id = e.id
left join public.mountain_ranges r on r.id = p.range_id
order by e.id;
