begin;
set local lock_timeout='5s';
set local timezone='UTC';
do $batch$
declare m constant jsonb=$m$[{"kind":"gpx","trail_id":6,"trail_slug":"yr-wyddfa-llanberis-path","peak_id":146,"peak_slug":"yr-wyddfa","route_type":"out-and-back","start":"Far end of Victoria Terrace, Llanberis","end":"Yr Wyddfa summit","url":"https://britlens.com/walks/llanberis-path-snowdon.gpx","page":"https://britlens.com/walks/llanberis-path-snowdon/","points":351,"sha256":"ce6d3561590ff98d0c74f3c5d534a9d92b5a10d93f1dd797ffb32fbffbef0014"}]$m$; r jsonb; saved jsonb; current_row jsonb; entries jsonb='{}';
  pin public.pois%rowtype; tr public.trails%rowtype; pid bigint; tid bigint; child record; used boolean;
begin
  perform pg_advisory_xact_lock(251122,4);
  select snapshot into saved from peakguide_private.catalogue_batch_receipts where batch_key='foreign-links-03' for update;
  if saved is not null and saved->'manifest' is distinct from m then raise exception 'Different package receipt'; end if;

  for r in select value from jsonb_array_elements(m) loop
    perform 1 from public.peaks where id=(r->>'peak_id')::bigint and slug=r->>'peak_slug' and active for update;
    if not found then raise exception 'Peak identity changed'; end if;
    select * into strict tr from public.trails where id=(r->>'trail_id')::bigint and slug=r->>'trail_slug'
      and peak_id=(r->>'peak_id')::bigint and active for update;

    if r->>'kind'='gpx' then
      if tr.start_point_name is distinct from r->>'start' or tr.end_point_name is distinct from r->>'end'
         or tr.route_type is distinct from r->>'route_type' or tr.route_geometry is not null
         or tr.gpx_url is distinct from (case when saved is null then null else r->>'url' end)
         then raise exception 'GPX baseline changed for %',tr.slug; end if;
      if saved is null then update public.trails set gpx_url=r->>'url' where id=tr.id; end if;
    else
      if tr.gpx_url is distinct from r->>'existing_gpx' then raise exception 'Parent itinerary changed'; end if;
      if saved is null then
        if exists(select from public.pois where peak_id=tr.peak_id) then raise exception 'Existing POI requires review'; end if;
        select id into strict tid from public.poi_types where slug=r->>'type';
        insert into public.pois(peak_id,trail_id,type_id,latitude,longitude,active,source_url,last_verified_at)
          values(tr.peak_id,null,tid,(r->>'latitude')::numeric,(r->>'longitude')::numeric,true,r->>'url','2026-12-06T00:00:00Z') returning id into pid;
        insert into public.pois_i18n(poi_id,lang,name,description,tips)
          select pid,key,value->>'name',value->>'description',value->>'tips' from jsonb_each(r->'i18n');
      else
        pid=(saved->'pois'->(r->>'peak_slug')->'row'->>'id')::bigint;
      end if;

      select * into strict pin from public.pois where id=pid and peak_id=tr.peak_id for update;
      perform 1 from public.pois_i18n where poi_id=pid order by lang for update;
      select jsonb_build_object('row',to_jsonb(pin),'texts',jsonb_agg(to_jsonb(i) order by lang collate "C"))
        into current_row from public.pois_i18n i where i.poi_id=pid;
      if saved is not null and current_row is distinct from saved->'pois'->(r->>'peak_slug') then
        raise exception 'POI changed for %',r->>'peak_slug'; end if;

      entries=entries||jsonb_build_object(r->>'peak_slug',current_row);
    end if;
  end loop;
  if saved is null then insert into peakguide_private.catalogue_batch_receipts(batch_key,snapshot)
    values('foreign-links-03',jsonb_build_object('manifest',m,'pois',entries)); end if;
end $batch$;
commit;
