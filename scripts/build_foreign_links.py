"""Generate the reversible foreign trailhead, hotel and external download update."""
import argparse
import json
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('batch', nargs='?', default='foreign-links-02', choices=('foreign-links-02', 'foreign-links-03'))
parser.add_argument('--check', action='store_true')
args = parser.parse_args()
KEY = args.batch
FOLDER = Path(__file__).resolve().parents[1] / 'docs/catalogue' / KEY
records = json.loads((FOLDER / 'manifest.json').read_text())
manifest = json.dumps(records, ensure_ascii=True, separators=(',', ':'))
header = f"""begin;
set local lock_timeout='5s';
set local timezone='UTC';
do $batch$
declare m constant jsonb=$m${manifest}$m$; r jsonb; saved jsonb; current_row jsonb; entries jsonb='{{}}';
  pin public.pois%rowtype; tr public.trails%rowtype; pid bigint; tid bigint; child record; used boolean;
begin
  perform pg_advisory_xact_lock(251122,4);
  select snapshot into saved from peakguide_private.catalogue_batch_receipts where batch_key='{KEY}' for update;
  if saved is not null and saved->'manifest' is distinct from m then raise exception 'Different package receipt'; end if;
"""
loop = """
  for r in select value from jsonb_array_elements(m) loop
    perform 1 from public.peaks where id=(r->>'peak_id')::bigint and slug=r->>'peak_slug' and active for update;
    if not found then raise exception 'Peak identity changed'; end if;
    select * into strict tr from public.trails where id=(r->>'trail_id')::bigint and slug=r->>'trail_slug'
      and peak_id=(r->>'peak_id')::bigint and active for update;
"""
add = """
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
"""
snapshot = """
      select * into strict pin from public.pois where id=pid and peak_id=tr.peak_id for update;
      perform 1 from public.pois_i18n where poi_id=pid order by lang for update;
      select jsonb_build_object('row',to_jsonb(pin),'texts',jsonb_agg(to_jsonb(i) order by lang collate "C"))
        into current_row from public.pois_i18n i where i.poi_id=pid;
      if saved is not null and current_row is distinct from saved->'pois'->(r->>'peak_slug') then
        raise exception 'POI changed for %',r->>'peak_slug'; end if;
"""
apply = header + loop + add + snapshot + f"""
      entries=entries||jsonb_build_object(r->>'peak_slug',current_row);
    end if;
  end loop;
  if saved is null then insert into peakguide_private.catalogue_batch_receipts(batch_key,snapshot)
    values('{KEY}',jsonb_build_object('manifest',m,'pois',entries)); end if;
end $batch$;
commit;
"""
rollback = header + "  if saved is null then return; end if;\n" + loop + """
    if r->>'kind'='gpx' then
      if tr.gpx_url is distinct from r->>'url' or tr.route_geometry is not null then raise exception 'GPX changed'; end if;
      update public.trails set gpx_url=null where id=tr.id;
    else
      pid=(saved->'pois'->(r->>'peak_slug')->'row'->>'id')::bigint;
""" + snapshot + f"""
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
  delete from peakguide_private.catalogue_batch_receipts where batch_key='{KEY}';
end $batch$;
commit;
"""
verify = f"""-- Read-only. {len(records)} rows with both flags true after import.
with expected as (select value r from jsonb_array_elements($m${manifest}$m$::jsonb)),
receipt as (select snapshot s from peakguide_private.catalogue_batch_receipts where batch_key='{KEY}')
select r->>'peak_slug' peak_slug,r->>'kind' kind,
 coalesce((select s->'manifest'=$m${manifest}$m$::jsonb from receipt),false) package_applied,
 coalesce(p.active and t.active and t.peak_id=p.id and case when r->>'kind'='gpx' then t.gpx_url=r->>'url'
 else t.gpx_url is not distinct from r->>'existing_gpx' and
 (select jsonb_build_object('row',to_jsonb(po),'texts',
 (select jsonb_agg(to_jsonb(i) order by lang collate "C") from public.pois_i18n i where i.poi_id=po.id))
 from public.pois po where po.id=(s->'pois'->(r->>'peak_slug')->'row'->>'id')::bigint and po.peak_id=p.id)=jsonb_build_object('row',to_jsonb(jsonb_populate_record(null::public.pois,s->'pois'->(r->>'peak_slug')->'row')),
 'texts',s->'pois'->(r->>'peak_slug')->'texts') end,false) review_matches
from expected left join receipt on true left join public.peaks p on p.id=(r->>'peak_id')::bigint and p.slug=r->>'peak_slug'
left join public.trails t on t.id=(r->>'trail_id')::bigint and t.slug=r->>'trail_slug' order by peak_slug;
"""
check = args.check
for name, sql in [('apply', apply), ('rollback', rollback), ('verify', verify)]:
    path = FOLDER / (name + '.sql')
    if check:
        if path.read_bytes() != sql.encode('ascii'):
            raise SystemExit(f'Regenerate {path}')
    else:
        path.write_bytes(sql.encode('ascii'))
