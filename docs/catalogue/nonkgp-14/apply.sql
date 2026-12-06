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
declare manifest jsonb=$manifest${"version":1,"peaks":[{"id":52,"slug":"dzikowiec","range_id":12,"latitude":50.723889,"longitude":16.205833,"elevation_m":836,"is_korona":false,"active":true},{"id":32,"slug":"maly-snieznik","range_id":2,"latitude":50.1914,"longitude":16.8153,"elevation_m":1327,"is_korona":false,"active":true}],"ranges":[{"id":12,"slug":"gory-walbrzyskie"},{"id":2,"slug":"masyw-snieznika"}],"records":[{"kind":"trail","body":{"peak_slug":"dzikowiec","slug":"dzikowiec-andrzejowka","start_point_name":"Schronisko PTTK Andrzej\u00f3wka","end_point_name":"Dzikowiec Wielki","distance_km":10.4,"time_min":194,"elevation_gain_m":386,"difficulty":null,"route_type":"point-to-point","active":true,"source_url":"https://mapa-turystyczna.pl/route?q=50.684909,16.278203;50.723889,16.205833","last_verified_at":"2026-12-06T00:00:00Z","map_url":"https://mapa-turystyczna.pl/route?q=50.684909,16.278203;50.723889,16.205833","gpx_url":"https://mapa-turystyczna.pl/route/export?q=50.684909,16.278203;50.723889,16.205833","route_geometry":null,"geometry_source_url":null,"geometry_verified_at":null,"i18n":{"pl":{"name":"Schronisko PTTK Andrzej\u00f3wka \u2013 Dzikowiec Wielki","description":"Pocz\u0105tek: Schronisko PTTK Andrzej\u00f3wka. Koniec: Dzikowiec Wielki. Dystans i czas dotycz\u0105 ca\u0142ego wariantu wyznaczonego w planerze Mapa Turystyczna.","notes":"Ca\u0142a trasa prowadzi znakowanymi szlakami. Osobno zaplanuj powr\u00f3t."},"en":{"name":"Schronisko PTTK Andrzej\u00f3wka \u2013 Dzikowiec Wielki","description":"Start: Schronisko PTTK Andrzej\u00f3wka. Finish: Dzikowiec Wielki. Distance and time cover the full itinerary planned with Mapa Turystyczna.","notes":"The whole itinerary follows waymarked trails. Plan the return separately."},"ua":{"name":"Schronisko PTTK Andrzej\u00f3wka \u2013 Dzikowiec Wielki","description":"\u041f\u043e\u0447\u0430\u0442\u043e\u043a: Schronisko PTTK Andrzej\u00f3wka. \u041a\u0456\u043d\u0435\u0446\u044c: Dzikowiec Wielki. \u0412\u0456\u0434\u0441\u0442\u0430\u043d\u044c \u0456 \u0447\u0430\u0441 \u043d\u0430\u0432\u0435\u0434\u0435\u043d\u043e \u0434\u043b\u044f \u0432\u0441\u044c\u043e\u0433\u043e \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0443, \u043f\u0440\u043e\u043a\u043b\u0430\u0434\u0435\u043d\u043e\u0433\u043e \u0432 \u043f\u043b\u0430\u043d\u0443\u0432\u0430\u043b\u044c\u043d\u0438\u043a\u0443 Mapa Turystyczna.","notes":"\u0423\u0432\u0435\u0441\u044c \u043c\u0430\u0440\u0448\u0440\u0443\u0442 \u043f\u0440\u043e\u0445\u043e\u0434\u0438\u0442\u044c \u043c\u0430\u0440\u043a\u043e\u0432\u0430\u043d\u0438\u043c\u0438 \u0441\u0442\u0435\u0436\u043a\u0430\u043c\u0438. \u041f\u043e\u0432\u0435\u0440\u043d\u0435\u043d\u043d\u044f \u0441\u043f\u043b\u0430\u043d\u0443\u0439\u0442\u0435 \u043e\u043a\u0440\u0435\u043c\u043e."},"zh":{"name":"Schronisko PTTK Andrzej\u00f3wka \u2013 Dzikowiec Wielki","description":"\u8d77\u70b9\uff1aSchronisko PTTK Andrzej\u00f3wka\u3002\u7ec8\u70b9\uff1aDzikowiec Wielki\u3002\u8ddd\u79bb\u548c\u65f6\u95f4\u6309 Mapa Turystyczna \u8def\u7ebf\u89c4\u5212\u5668\u7ed9\u51fa\u7684\u5b8c\u6574\u8def\u7ebf\u8ba1\u7b97\u3002","notes":"\u5168\u7a0b\u6cbf\u6709\u6807\u8bb0\u7684\u6b65\u9053\u884c\u8d70\u3002\u8bf7\u53e6\u884c\u5b89\u6392\u8fd4\u7a0b\u3002"}},"distance_source_url":"https://mapa-turystyczna.pl/route?q=50.684909,16.278203;50.723889,16.205833","distance_verified_at":"2026-12-06T00:00:00Z","elevation_gain_source_url":"https://mapa-turystyczna.pl/route?q=50.684909,16.278203;50.723889,16.205833","elevation_gain_verified_at":"2026-12-06T00:00:00Z","time_source_url":"https://mapa-turystyczna.pl/route?q=50.684909,16.278203;50.723889,16.205833","time_verified_at":"2026-12-06T00:00:00Z"}},{"kind":"poi","body":{"peak_slug":"dzikowiec","trail_id":null,"type_slug":"trailhead","latitude":50.684909,"longitude":16.278203,"active":true,"source_url":"https://mapa-turystyczna.pl/route?q=50.684909,16.278203;50.723889,16.205833","last_verified_at":"2026-12-06T00:00:00Z","website_url":null,"google_maps_url":null,"i18n":{"pl":{"name":"Schronisko PTTK Andrzej\u00f3wka \u2014 pocz\u0105tek trasy","description":"Tu rozpoczyna si\u0119 wariant Schronisko PTTK Andrzej\u00f3wka \u2013 Dzikowiec Wielki.","tips":null},"en":{"name":"Schronisko PTTK Andrzej\u00f3wka \u2014 trailhead","description":"The Schronisko PTTK Andrzej\u00f3wka \u2013 Dzikowiec Wielki itinerary starts here.","tips":null},"ua":{"name":"Schronisko PTTK Andrzej\u00f3wka \u2014 \u043f\u043e\u0447\u0430\u0442\u043e\u043a \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0443","description":"\u0422\u0443\u0442 \u043f\u043e\u0447\u0438\u043d\u0430\u0454\u0442\u044c\u0441\u044f \u043c\u0430\u0440\u0448\u0440\u0443\u0442 Schronisko PTTK Andrzej\u00f3wka \u2013 Dzikowiec Wielki.","tips":null},"zh":{"name":"Schronisko PTTK Andrzej\u00f3wka\uff08\u6b65\u9053\u8d77\u70b9\uff09","description":"\u8fd9\u91cc\u662f\u8def\u7ebf Schronisko PTTK Andrzej\u00f3wka \u2013 Dzikowiec Wielki \u7684\u8d77\u70b9\u3002","tips":null}}}},{"kind":"trail","body":{"peak_slug":"maly-snieznik","slug":"maly-snieznik-miedzygorze","start_point_name":"Mi\u0119dzyg\u00f3rze, ul. Pocztowa","end_point_name":"Ma\u0142y \u015anie\u017cnik","distance_km":8.9,"time_min":215,"elevation_gain_m":769,"difficulty":null,"route_type":"point-to-point","active":true,"source_url":"https://mapa-turystyczna.pl/route?q=50.22855,16.765037;50.1914,16.8153","last_verified_at":"2026-12-06T00:00:00Z","map_url":"https://mapa-turystyczna.pl/route?q=50.22855,16.765037;50.1914,16.8153","gpx_url":"https://mapa-turystyczna.pl/route/export?q=50.22855,16.765037;50.1914,16.8153","route_geometry":null,"geometry_source_url":null,"geometry_verified_at":null,"i18n":{"pl":{"name":"Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2013 Ma\u0142y \u015anie\u017cnik","description":"Pocz\u0105tek: Mi\u0119dzyg\u00f3rze, ul. Pocztowa. Koniec: Ma\u0142y \u015anie\u017cnik. Dystans i czas dotycz\u0105 ca\u0142ego wariantu wyznaczonego w planerze Mapa Turystyczna.","notes":"Ostatnie ok. 100 m do wierzcho\u0142ka prowadzi \u015bcie\u017ck\u0105 nieoznakowan\u0105. Osobno zaplanuj powr\u00f3t."},"en":{"name":"Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2013 Ma\u0142y \u015anie\u017cnik","description":"Start: Mi\u0119dzyg\u00f3rze, ul. Pocztowa. Finish: Ma\u0142y \u015anie\u017cnik. Distance and time cover the full itinerary planned with Mapa Turystyczna.","notes":"The last ~100 m to the summit follow an unmarked path. Plan the return separately."},"ua":{"name":"Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2013 Ma\u0142y \u015anie\u017cnik","description":"\u041f\u043e\u0447\u0430\u0442\u043e\u043a: Mi\u0119dzyg\u00f3rze, ul. Pocztowa. \u041a\u0456\u043d\u0435\u0446\u044c: Ma\u0142y \u015anie\u017cnik. \u0412\u0456\u0434\u0441\u0442\u0430\u043d\u044c \u0456 \u0447\u0430\u0441 \u043d\u0430\u0432\u0435\u0434\u0435\u043d\u043e \u0434\u043b\u044f \u0432\u0441\u044c\u043e\u0433\u043e \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0443, \u043f\u0440\u043e\u043a\u043b\u0430\u0434\u0435\u043d\u043e\u0433\u043e \u0432 \u043f\u043b\u0430\u043d\u0443\u0432\u0430\u043b\u044c\u043d\u0438\u043a\u0443 Mapa Turystyczna.","notes":"\u041e\u0441\u0442\u0430\u043d\u043d\u0456 ~100 \u043c \u0434\u043e \u0432\u0435\u0440\u0448\u0438\u043d\u0438 \u043f\u0440\u043e\u0445\u043e\u0434\u044f\u0442\u044c \u043d\u0435\u043c\u0430\u0440\u043a\u043e\u0432\u0430\u043d\u043e\u044e \u0441\u0442\u0435\u0436\u043a\u043e\u044e. \u041f\u043e\u0432\u0435\u0440\u043d\u0435\u043d\u043d\u044f \u0441\u043f\u043b\u0430\u043d\u0443\u0439\u0442\u0435 \u043e\u043a\u0440\u0435\u043c\u043e."},"zh":{"name":"Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2013 Ma\u0142y \u015anie\u017cnik","description":"\u8d77\u70b9\uff1aMi\u0119dzyg\u00f3rze, ul. Pocztowa\u3002\u7ec8\u70b9\uff1aMa\u0142y \u015anie\u017cnik\u3002\u8ddd\u79bb\u548c\u65f6\u95f4\u6309 Mapa Turystyczna \u8def\u7ebf\u89c4\u5212\u5668\u7ed9\u51fa\u7684\u5b8c\u6574\u8def\u7ebf\u8ba1\u7b97\u3002","notes":"\u5230\u8fbe\u5c71\u9876\u524d\u6700\u540e\u7ea6 100 \u7c73\u4e3a\u65e0\u6807\u8bb0\u5c0f\u8def\u3002\u8bf7\u53e6\u884c\u5b89\u6392\u8fd4\u7a0b\u3002"}},"distance_source_url":"https://mapa-turystyczna.pl/route?q=50.22855,16.765037;50.1914,16.8153","distance_verified_at":"2026-12-06T00:00:00Z","elevation_gain_source_url":"https://mapa-turystyczna.pl/route?q=50.22855,16.765037;50.1914,16.8153","elevation_gain_verified_at":"2026-12-06T00:00:00Z","time_source_url":"https://mapa-turystyczna.pl/route?q=50.22855,16.765037;50.1914,16.8153","time_verified_at":"2026-12-06T00:00:00Z"}},{"kind":"poi","body":{"peak_slug":"maly-snieznik","trail_id":null,"type_slug":"trailhead","latitude":50.22855,"longitude":16.765037,"active":true,"source_url":"https://mapa-turystyczna.pl/route?q=50.22855,16.765037;50.1914,16.8153","last_verified_at":"2026-12-06T00:00:00Z","website_url":null,"google_maps_url":null,"i18n":{"pl":{"name":"Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2014 pocz\u0105tek trasy","description":"Tu rozpoczyna si\u0119 wariant Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2013 Ma\u0142y \u015anie\u017cnik.","tips":null},"en":{"name":"Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2014 trailhead","description":"The Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2013 Ma\u0142y \u015anie\u017cnik itinerary starts here.","tips":null},"ua":{"name":"Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2014 \u043f\u043e\u0447\u0430\u0442\u043e\u043a \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0443","description":"\u0422\u0443\u0442 \u043f\u043e\u0447\u0438\u043d\u0430\u0454\u0442\u044c\u0441\u044f \u043c\u0430\u0440\u0448\u0440\u0443\u0442 Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2013 Ma\u0142y \u015anie\u017cnik.","tips":null},"zh":{"name":"Mi\u0119dzyg\u00f3rze, ul. Pocztowa\uff08\u6b65\u9053\u8d77\u70b9\uff09","description":"\u8fd9\u91cc\u662f\u8def\u7ebf Mi\u0119dzyg\u00f3rze, ul. Pocztowa \u2013 Ma\u0142y \u015anie\u017cnik \u7684\u8d77\u70b9\u3002","tips":null}}}}]}$manifest$::jsonb;
 manifest_hash text='bca21f2ab21ab3150d4180d0cbda7939d77bc794a37c20d3372b0563bf9f8cc0';
 receipt jsonb; identity jsonb; entry jsonb; body jsonb; actual jsonb; projected jsonb; expected jsonb;
 records jsonb='[]'; peak bigint; saved_id bigint; tr_lang text; tr jsonb;
 trail public.trails%rowtype; poi public.pois%rowtype; target regclass; reference record; linked boolean;
begin
 perform pg_advisory_xact_lock(251122,4);
 if to_regprocedure('public.admin_save_trail(bigint,jsonb,timestamptz)') is null then raise exception 'Apply catalogue migration 014 first'; end if;
 select snapshot into receipt from peakguide_private.catalogue_batch_receipts where batch_key='nonkgp-14' for update;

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
    or jsonb_typeof(receipt->'records') is distinct from 'array' or jsonb_array_length(receipt->'records')<>4
    or (select count(distinct (e->>'kind',e->>'id')) from jsonb_array_elements(receipt->'records') e)<>4
    or (select count(distinct (e->>'kind',e->>'peak_id')) from jsonb_array_elements(receipt->'records') e)<>4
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
 insert into peakguide_private.catalogue_batch_receipts(batch_key,snapshot)values('nonkgp-14',jsonb_build_object('version',1,'manifest_sha256',manifest_hash,'records',records));
 raise notice 'Added reviewed route and trailhead cards';
end $batch$;
commit;
