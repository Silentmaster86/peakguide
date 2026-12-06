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
  if saved is null then return; end if;

  for r in select value from jsonb_array_elements(m) loop
    perform 1 from public.peaks where id=(r->>'peak_id')::bigint and slug=r->>'peak_slug' and active for update;
    if not found then raise exception 'Peak identity changed'; end if;
    select * into strict tr from public.trails where id=(r->>'trail_id')::bigint and slug=r->>'trail_slug'
      and peak_id=(r->>'peak_id')::bigint and active for update;

    if r->>'kind'='gpx' then
      if tr.gpx_url is distinct from r->>'url' or tr.route_geometry is not null then raise exception 'GPX changed'; end if;
      update public.trails set gpx_url=null where id=tr.id;
    else
      pid=(saved->'pois'->(r->>'peak_slug')->'row'->>'id')::bigint;

      select * into strict pin from public.pois where id=pid and peak_id=tr.peak_id for update;
      perform 1 from public.pois_i18n where poi_id=pid order by lang for update;
      select jsonb_build_object('row',to_jsonb(pin),'texts',jsonb_agg(to_jsonb(i) order by lang collate "C"))
        into current_row from public.pois_i18n i where i.poi_id=pid;
      if saved is not null and current_row is distinct from saved->'pois'->(r->>'peak_slug') then
        raise exception 'POI changed for %',r->>'peak_slug'; end if;

      for child in select c.conrelid::regclass rel,a.attname col
        from pg_constraint c cross join lateral unnest(c.conkey,c.confkey) k(f,t)
        join pg_attribute a on a.attrelid=c.conrelid and a.attnum=k.f
        join pg_attribute b on b.attrelid=c.confrelid and b.attnum=k.t
        where c.contype='f' and c.confrelid='public.pois'::regclass and b.attname='id'
          and c.conrelid<>'public.pois_i18n'::regclass loop
        execute format('select exists(select from %s where %I=$1)',child.rel,child.col) into used using pid;
        if used then raise exception 'POI has dependent records'; end if;
      end loop;
      delete from public.pois_i18n where poi_id=pid;
      delete from public.pois where id=pid;
    end if;
  end loop;
  delete from peakguide_private.catalogue_batch_receipts where batch_key='foreign-links-03';
end $batch$;
commit;
