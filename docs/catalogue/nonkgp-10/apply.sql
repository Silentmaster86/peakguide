-- Reviewed non-KGP data. Read README.md; keep a current backup. Project owner only.
-- ASCII-only SQL; Unicode is encoded inside JSON. No network calls.
begin;
set local lock_timeout='5s';
set local timezone='UTC';
create schema if not exists peakguide_private;
create table if not exists peakguide_private.catalogue_batch_receipts(batch_key text primary key,snapshot jsonb not null,created_at timestamptz not null default now());
alter table peakguide_private.catalogue_batch_receipts enable row level security;
revoke all on peakguide_private.catalogue_batch_receipts from public,anon,authenticated;
do $batch$
declare manifest jsonb=$manifest${"version":1,"peaks":[{"id":56,"slug":"ostrzyca","latitude":51.0565,"longitude":15.7654,"elevation_m":501,"active":true,"is_korona":false,"range_id":14}],"records":[{"kind":"trail","body":{"peak_slug":"ostrzyca","slug":"ostrzyca-rozdroze-wejscie","start_point_name":"Podej\u015bcie od strony Proboszczowa","end_point_name":"Ostrzyca","distance_km":1.4,"elevation_gain_m":185,"time_min":38,"difficulty":null,"route_type":"point-to-point","active":true,"source_url":"https://www.gorykaczawskie.pl/ostrzyca/","last_verified_at":"2026-11-29T00:00:00Z","map_url":"https://mapa-turystyczna.pl/route/h4wf","gpx_url":"https://mapa-turystyczna.pl/route/h4wf.gpx","route_geometry":{"type":"MultiLineString","coordinates":[[[15.775198,51.061145],[15.77517,51.061129],[15.775286,51.061036],[15.775301,51.061028],[15.775363,51.060969],[15.775234,51.060925],[15.774827,51.060784],[15.773885,51.060456],[15.773717,51.060392],[15.77355,51.06033],[15.773476,51.060302],[15.773088,51.060096],[15.772911,51.060003],[15.772654,51.059746],[15.772452,51.059498],[15.772309,51.059374],[15.772104,51.05928],[15.77168,51.059126],[15.771618,51.059104],[15.771046,51.058949],[15.77102,51.058942],[15.770443,51.058823],[15.769359,51.058564],[15.768824,51.058455],[15.768465,51.058406],[15.768292,51.05837],[15.767719,51.05821],[15.767515,51.05815],[15.767221,51.058041],[15.766535,51.057811],[15.766358,51.057776],[15.766225,51.057761],[15.766038,51.057752],[15.765777,51.057736],[15.765496,51.057698],[15.765237,51.057694],[15.764854,51.057694],[15.764535,51.05772],[15.764054,51.05775],[15.763531,51.057773],[15.763316,51.05776],[15.763083,51.057708],[15.762694,51.057573],[15.76263,51.057558],[15.76237,51.057498],[15.761934,51.057376],[15.762042,51.057281],[15.762071,51.057237],[15.762086,51.057085],[15.762107,51.056978],[15.762122,51.056926],[15.762145,51.056884],[15.762121,51.056842],[15.762062,51.056789],[15.762028,51.056739],[15.761993,51.056652],[15.761991,51.056543],[15.761985,51.056369],[15.761958,51.056284],[15.761972,51.056244],[15.761949,51.056192],[15.761937,51.056181],[15.761936,51.056158],[15.761965,51.05613],[15.762055,51.056106],[15.76214,51.05607],[15.762187,51.056062],[15.762249,51.056072],[15.762329,51.056116],[15.76242,51.056161],[15.762567,51.056218],[15.76266,51.056242],[15.762774,51.056257],[15.762827,51.056266],[15.762879,51.056265],[15.762899,51.056245],[15.762906,51.056211],[15.762897,51.05615],[15.762886,51.056135],[15.762884,51.056101],[15.762904,51.056081],[15.763027,51.056072],[15.763123,51.056059],[15.763185,51.056053],[15.763237,51.05601]]]},"geometry_source_url":"https://mapa-turystyczna.pl/route/h4wf","geometry_verified_at":"2026-11-29T00:00:00Z","distance_source_url":"https://mapa-turystyczna.pl/route/h4wf","distance_verified_at":"2026-11-29T00:00:00Z","elevation_gain_source_url":"https://mapa-turystyczna.pl/route/h4wf","elevation_gain_verified_at":"2026-11-29T00:00:00Z","time_source_url":"https://mapa-turystyczna.pl/route/h4wf","time_verified_at":"2026-11-29T00:00:00Z","i18n":{"pl":{"name":"Na Ostrzyc\u0119 przez Rozdro\u017ce pod Ostrzyc\u0105","description":"Od strony Proboszczowa szlak prowadzi do Rozdro\u017ca pod Ostrzyc\u0105. Ostatni odcinek wiedzie kamiennymi schodami na wierzcho\u0142ek.","notes":"Podane parametry obejmuj\u0105 wej\u015bcie. Powr\u00f3t prowadzi t\u0105 sam\u0105 drog\u0105."},"en":{"name":"Ostrzyca via Rozdro\u017ce pod Ostrzyc\u0105","description":"Approach from the Proboszcz\u00f3w side to the junction below Ostrzyca. Stone steps lead up the final section to the summit.","notes":"The figures cover the ascent. Return along the same path."},"ua":{"name":"\u041d\u0430 \u041e\u0441\u0442\u0448\u0438\u0446\u044e \u0447\u0435\u0440\u0435\u0437 \u0440\u043e\u0437\u0434\u043e\u0440\u0456\u0436\u0436\u044f \u043f\u0456\u0434 \u0432\u0435\u0440\u0448\u0438\u043d\u043e\u044e","description":"\u0417 \u0431\u043e\u043a\u0443 \u041f\u0440\u043e\u0431\u043e\u0449\u0443\u0432\u0430 \u0441\u0442\u0435\u0436\u043a\u0430 \u0432\u0435\u0434\u0435 \u0434\u043e \u0440\u043e\u0437\u0434\u043e\u0440\u0456\u0436\u0436\u044f Rozdro\u017ce pod Ostrzyc\u0105. \u041e\u0441\u0442\u0430\u043d\u043d\u044f \u0434\u0456\u043b\u044f\u043d\u043a\u0430 \u043f\u0456\u0434\u0439\u043e\u043c\u0443 \u043f\u0440\u043e\u0445\u043e\u0434\u0438\u0442\u044c \u043a\u0430\u043c\u2019\u044f\u043d\u0438\u043c\u0438 \u0441\u0445\u043e\u0434\u0430\u043c\u0438.","notes":"\u0412\u0456\u0434\u0441\u0442\u0430\u043d\u044c \u0456 \u0447\u0430\u0441 \u0432\u043a\u0430\u0437\u0430\u043d\u043e \u0434\u043b\u044f \u043f\u0456\u0434\u0439\u043e\u043c\u0443. \u041f\u043e\u0432\u0435\u0440\u0442\u0430\u0439\u0442\u0435\u0441\u044f \u0442\u0456\u0454\u044e \u0441\u0430\u043c\u043e\u044e \u0441\u0442\u0435\u0436\u043a\u043e\u044e."},"zh":{"name":"\u7ecf\u5c71\u811a\u5c94\u8def\u767b Ostrzyca \u5c71","description":"\u4ece Proboszcz\u00f3w \u65b9\u5411\u8d70\u5230 Rozdro\u017ce pod Ostrzyc\u0105 \u5c94\u8def\u53e3\uff0c\u518d\u6cbf\u77f3\u9636\u767b\u9876\u3002","notes":"\u91cc\u7a0b\u548c\u65f6\u95f4\u4ec5\u8ba1\u4e0a\u5c71\uff0c\u8fd4\u7a0b\u6cbf\u539f\u8def\u4e0b\u5c71\u3002"}}}},{"kind":"poi","body":{"peak_slug":"ostrzyca","trail_id":null,"type_slug":"viewpoint","latitude":51.056056,"longitude":15.763444,"active":true,"source_url":"https://www.gorykaczawskie.pl/ostrzyca/","last_verified_at":"2026-11-29T00:00:00Z","website_url":null,"google_maps_url":null,"i18n":{"pl":{"name":"Bazaltowy wierzcho\u0142ek Ostrzycy","description":"Ze skalistego wierzcho\u0142ka wida\u0107 Pog\u00f3rze Kaczawskie. W szczytowej cz\u0119\u015bci rezerwatu ods\u0142ania si\u0119 bazalt dawnego komina wulkanicznego.","tips":"Do punktu widokowego prowadz\u0105 kamienne schody."},"en":{"name":"Ostrzyca basalt summit","description":"The rocky summit overlooks the Kaczawa Foothills. Basalt from an ancient volcanic conduit is exposed in the summit reserve.","tips":"Follow the stone steps to the viewpoint."},"ua":{"name":"\u0411\u0430\u0437\u0430\u043b\u044c\u0442\u043e\u0432\u0430 \u0432\u0435\u0440\u0448\u0438\u043d\u0430 \u041e\u0441\u0442\u0448\u0438\u0446\u0456","description":"\u0417\u0456 \u0441\u043a\u0435\u043b\u044f\u0441\u0442\u043e\u0457 \u0432\u0435\u0440\u0448\u0438\u043d\u0438 \u0432\u0438\u0434\u043d\u043e \u041a\u0430\u0447\u0430\u0432\u0441\u044c\u043a\u0435 \u043f\u0435\u0440\u0435\u0434\u0433\u0456\u0440\u2019\u044f. \u0423 \u0437\u0430\u043f\u043e\u0432\u0456\u0434\u043d\u0438\u043a\u0443 \u043e\u0433\u043e\u043b\u044e\u0454\u0442\u044c\u0441\u044f \u0431\u0430\u0437\u0430\u043b\u044c\u0442 \u0434\u0430\u0432\u043d\u044c\u043e\u0433\u043e \u0432\u0443\u043b\u043a\u0430\u043d\u0456\u0447\u043d\u043e\u0433\u043e \u043a\u0430\u043d\u0430\u043b\u0443.","tips":"\u0414\u043e \u043e\u0433\u043b\u044f\u0434\u043e\u0432\u043e\u0433\u043e \u043c\u0430\u0439\u0434\u0430\u043d\u0447\u0438\u043a\u0430 \u0432\u0435\u0434\u0443\u0442\u044c \u043a\u0430\u043c\u2019\u044f\u043d\u0456 \u0441\u0445\u043e\u0434\u0438."},"zh":{"name":"Ostrzyca \u7384\u6b66\u5ca9\u5cf0\u9876","description":"\u4ece\u5ca9\u77f3\u5c71\u9876\u53ef\u773a\u671b\u5361\u6070\u74e6\u5c71\u9e93\u3002\u5cf0\u9876\u4fdd\u62a4\u533a\u5185\u51fa\u9732\u7740\u53e4\u706b\u5c71\u901a\u9053\u4e2d\u7684\u7384\u6b66\u5ca9\u3002","tips":"\u6cbf\u77f3\u9636\u524d\u5f80\u89c2\u666f\u70b9\u3002"}}}}],"ranges":[{"id":14,"slug":"gory-kaczawskie"}]}$manifest$::jsonb;
 manifest_hash text='dd9409949bf4b0d9ebd58c5a83b8e356476bcb7fba1745f4b17a35136c2cc365';
 receipt jsonb; identity jsonb; entry jsonb; body jsonb; actual jsonb; projected jsonb; expected jsonb;
 records jsonb='[]'; peak bigint; saved_id bigint; tr_lang text; tr jsonb;
 trail public.trails%rowtype; poi public.pois%rowtype; target regclass; reference record; linked boolean;
begin
 perform pg_advisory_xact_lock(251122,4);
 if to_regprocedure('public.admin_save_trail(bigint,jsonb,timestamptz)') is null then raise exception 'Apply catalogue migration 014 first'; end if;
 select snapshot into receipt from peakguide_private.catalogue_batch_receipts where batch_key='nonkgp-10' for update;

 for identity in select value from jsonb_array_elements(manifest->'peaks') loop
  select to_jsonb(p) into actual from public.peaks p where id=(identity->>'id')::bigint for update;
  if actual is null then raise exception 'Reviewed peak missing: %',identity->>'slug'; end if;
  select jsonb_object_agg(k,actual->k) into projected from jsonb_object_keys(identity) k;
  expected=identity;
  if projected is distinct from expected then raise exception 'Reviewed peak identity changed: %',identity->>'slug'; end if;
 end loop;
 for identity in select value from jsonb_array_elements(manifest->'ranges') loop
  if not exists(select from public.mountain_ranges where id=(identity->>'id')::bigint and slug=identity->>'slug') then raise exception 'Reviewed range changed'; end if;
 end loop;
 if receipt is not null then

 if receipt->>'manifest_sha256' is distinct from manifest_hash or receipt->>'version' is distinct from '1'
    or jsonb_typeof(receipt->'records') is distinct from 'array' or jsonb_array_length(receipt->'records')<>2
    or (select count(distinct (e->>'kind',e->>'id')) from jsonb_array_elements(receipt->'records') e)<>2
    or (select count(distinct (e->>'kind',e->>'peak_id')) from jsonb_array_elements(receipt->'records') e)<>2
 then raise exception 'Incomplete or different non-KGP receipt'; end if;
 for entry in select value from jsonb_array_elements(receipt->'records') loop
  if entry->>'kind' is null or entry->>'kind' not in ('trail','poi') or not exists(select from jsonb_array_elements(manifest->'peaks') p where p->>'id'=entry->>'peak_id') then raise exception 'Unexpected receipt identity'; end if;
  saved_id=(entry->>'id')::bigint;

 if entry->>'kind'='trail' then
  perform 1 from public.trails where id=saved_id for update;
  perform 1 from public.trails_i18n where trail_id=saved_id order by lang collate "C" for update;
  select jsonb_build_object('row',to_jsonb(t),'i18n',coalesce((select jsonb_agg(to_jsonb(i) order by i.lang collate "C") from public.trails_i18n i where i.trail_id=t.id),'[]')) into actual from public.trails t where t.id=saved_id;
 else
  perform 1 from public.pois where id=saved_id for update;
  perform 1 from public.pois_i18n where poi_id=saved_id order by lang collate "C" for update;
  select jsonb_build_object('row',to_jsonb(p),'i18n',coalesce((select jsonb_agg(to_jsonb(i) order by i.lang collate "C") from public.pois_i18n i where i.poi_id=p.id),'[]')) into actual from public.pois p where p.id=saved_id;
 end if;

  if actual is distinct from entry->'snapshot' then raise exception 'Imported record changed: % %',entry->>'kind',saved_id; end if;
 end loop;
 raise notice 'Non-KGP package already applied; unchanged'; return; end if;

 for identity in select value from jsonb_array_elements(manifest->'peaks') loop
  if exists(select from public.trails where peak_id=(identity->>'id')::bigint)
   or exists(select from public.pois where peak_id=(identity->>'id')::bigint) then raise exception 'Existing catalogue content; review required: %',identity->>'slug'; end if;
 end loop;
 for entry in select value from jsonb_array_elements(manifest->'records') loop
  body=entry->'body';
  select id into peak from public.peaks where slug=body->>'peak_slug' and active for update;
  if peak is null then raise exception 'Reviewed peak missing'; end if;
  body=body||jsonb_build_object('peak_id',peak);
  if entry->>'kind'='trail' then
   if exists(select from public.trails where slug=body->>'slug') then raise exception 'Trail slug already exists'; end if;
   trail=jsonb_populate_record(null::public.trails,body);
   insert into public.trails (peak_id,slug,start_point_name,end_point_name,distance_km,elevation_gain_m,time_min,difficulty,route_type,active,source_url,last_verified_at,map_url,gpx_url,distance_source_url,distance_verified_at,elevation_gain_source_url,elevation_gain_verified_at,time_source_url,time_verified_at,route_geometry,geometry_source_url,geometry_verified_at) values (trail.peak_id,trail.slug,trail.start_point_name,trail.end_point_name,trail.distance_km,trail.elevation_gain_m,trail.time_min,trail.difficulty,trail.route_type,trail.active,trail.source_url,trail.last_verified_at,trail.map_url,trail.gpx_url,trail.distance_source_url,trail.distance_verified_at,trail.elevation_gain_source_url,trail.elevation_gain_verified_at,trail.time_source_url,trail.time_verified_at,trail.route_geometry,trail.geometry_source_url,trail.geometry_verified_at) returning id into saved_id;
   for tr_lang,tr in select key,value from jsonb_each(body->'i18n') loop
    insert into public.trails_i18n(trail_id,lang,name,description,notes) values(saved_id,tr_lang,tr->>'name',tr->>'description',tr->>'notes'); end loop;

  else
   if (select count(*) from public.poi_types where slug=body->>'type_slug')<>1 then raise exception 'POI type missing or ambiguous'; end if;
   body=body||jsonb_build_object('type_id',(select id from public.poi_types where slug=body->>'type_slug'));
   poi=jsonb_populate_record(null::public.pois,body);
   insert into public.pois (peak_id,trail_id,type_id,latitude,longitude,active,source_url,last_verified_at,website_url,google_maps_url) values (poi.peak_id,poi.trail_id,poi.type_id,poi.latitude,poi.longitude,poi.active,poi.source_url,poi.last_verified_at,poi.website_url,poi.google_maps_url) returning id into saved_id;
   for tr_lang,tr in select key,value from jsonb_each(body->'i18n') loop
    insert into public.pois_i18n(poi_id,lang,name,description,tips) values(saved_id,tr_lang,tr->>'name',tr->>'description',tr->>'tips'); end loop;

  end if;

 if entry->>'kind'='trail' then
  perform 1 from public.trails where id=saved_id for update;
  perform 1 from public.trails_i18n where trail_id=saved_id order by lang collate "C" for update;
  select jsonb_build_object('row',to_jsonb(t),'i18n',coalesce((select jsonb_agg(to_jsonb(i) order by i.lang collate "C") from public.trails_i18n i where i.trail_id=t.id),'[]')) into actual from public.trails t where t.id=saved_id;
 else
  perform 1 from public.pois where id=saved_id for update;
  perform 1 from public.pois_i18n where poi_id=saved_id order by lang collate "C" for update;
  select jsonb_build_object('row',to_jsonb(p),'i18n',coalesce((select jsonb_agg(to_jsonb(i) order by i.lang collate "C") from public.pois_i18n i where i.poi_id=p.id),'[]')) into actual from public.pois p where p.id=saved_id;
 end if;

  records=records||jsonb_build_array(jsonb_build_object('kind',entry->>'kind','id',saved_id,'peak_id',peak,'snapshot',actual));
 end loop;
 insert into peakguide_private.catalogue_batch_receipts(batch_key,snapshot)values('nonkgp-10',jsonb_build_object('version',1,'manifest_sha256',manifest_hash,'records',records));
 raise notice 'Added Ostrzyca ascent and viewpoint in four languages';
end $batch$;
commit;
