-- Read-only. 1 rows with both flags true after import.
with expected as (select value r from jsonb_array_elements($m$[{"kind":"gpx","trail_id":6,"trail_slug":"yr-wyddfa-llanberis-path","peak_id":146,"peak_slug":"yr-wyddfa","route_type":"out-and-back","start":"Far end of Victoria Terrace, Llanberis","end":"Yr Wyddfa summit","url":"https://britlens.com/walks/llanberis-path-snowdon.gpx","page":"https://britlens.com/walks/llanberis-path-snowdon/","points":351,"sha256":"ce6d3561590ff98d0c74f3c5d534a9d92b5a10d93f1dd797ffb32fbffbef0014"}]$m$::jsonb)),
receipt as (select snapshot s from peakguide_private.catalogue_batch_receipts where batch_key='foreign-links-03')
select r->>'peak_slug' peak_slug,r->>'kind' kind,
 coalesce((select s->'manifest'=$m$[{"kind":"gpx","trail_id":6,"trail_slug":"yr-wyddfa-llanberis-path","peak_id":146,"peak_slug":"yr-wyddfa","route_type":"out-and-back","start":"Far end of Victoria Terrace, Llanberis","end":"Yr Wyddfa summit","url":"https://britlens.com/walks/llanberis-path-snowdon.gpx","page":"https://britlens.com/walks/llanberis-path-snowdon/","points":351,"sha256":"ce6d3561590ff98d0c74f3c5d534a9d92b5a10d93f1dd797ffb32fbffbef0014"}]$m$::jsonb from receipt),false) package_applied,
 coalesce(p.active and t.active and t.peak_id=p.id and case when r->>'kind'='gpx' then t.gpx_url=r->>'url'
 else t.gpx_url is not distinct from r->>'existing_gpx' and
 (select jsonb_build_object('row',to_jsonb(po),'texts',
 (select jsonb_agg(to_jsonb(i) order by lang collate "C") from public.pois_i18n i where i.poi_id=po.id))
 from public.pois po where po.id=(s->'pois'->(r->>'peak_slug')->'row'->>'id')::bigint and po.peak_id=p.id)=jsonb_build_object('row',to_jsonb(jsonb_populate_record(null::public.pois,s->'pois'->(r->>'peak_slug')->'row')),
 'texts',s->'pois'->(r->>'peak_slug')->'texts') end,false) review_matches
from expected left join receipt on true left join public.peaks p on p.id=(r->>'peak_id')::bigint and p.slug=r->>'peak_slug'
left join public.trails t on t.id=(r->>'trail_id')::bigint and t.slug=r->>'trail_slug' order by peak_slug;
