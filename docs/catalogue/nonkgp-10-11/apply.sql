-- Owner only. Read README.md; this is ONE transaction for both packages.
begin;
-- Reviewed non-KGP data. Read README.md; keep a current backup. Project owner only.
-- ASCII-only SQL; Unicode is encoded inside JSON. No network calls.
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
-- Reviewed non-KGP data. Read README.md; keep a current backup. Project owner only.
-- ASCII-only SQL; Unicode is encoded inside JSON. No network calls.
set local lock_timeout='5s';
set local timezone='UTC';
create schema if not exists peakguide_private;
create table if not exists peakguide_private.catalogue_batch_receipts(batch_key text primary key,snapshot jsonb not null,created_at timestamptz not null default now());
alter table peakguide_private.catalogue_batch_receipts enable row level security;
revoke all on peakguide_private.catalogue_batch_receipts from public,anon,authenticated;
do $batch$
declare manifest jsonb=$manifest${"version":1,"peaks":[{"id":80,"slug":"sokolica","latitude":49.417741,"longitude":20.440292,"elevation_m":747,"active":true,"is_korona":false,"range_id":26,"geom":"0101000020E6100000C0B0FCF9B670344063997E8978B54840"}],"records":[{"kind":"trail","body":{"peak_slug":"sokolica","slug":"sokolica-przeprawa-dunajec-wejscie","start_point_name":"Przeprawa pod Sokolic\u0105","end_point_name":"Sokolica","distance_km":1.4,"elevation_gain_m":424,"time_min":55,"difficulty":null,"route_type":"point-to-point","active":true,"source_url":"https://mapa-turystyczna.pl/route/mcs5","last_verified_at":"2026-11-29T00:00:00Z","map_url":"https://mapa-turystyczna.pl/route/mcs5","gpx_url":"https://mapa-turystyczna.pl/route/mcs5.gpx","route_geometry":{"type":"MultiLineString","coordinates":[[[20.452933,49.417336],[20.453414,49.417426],[20.453589,49.417456],[20.45351,49.417562],[20.452974,49.417424],[20.45286,49.417449],[20.452222,49.417747],[20.452127,49.417798],[20.452065,49.417838],[20.451841,49.417754],[20.451533,49.41763],[20.451312,49.41754],[20.451326,49.417592],[20.451248,49.417588],[20.451087,49.417554],[20.450921,49.417548],[20.450733,49.417592],[20.450259,49.417667],[20.449966,49.417693],[20.449698,49.4177],[20.449427,49.417763],[20.449179,49.417937],[20.449116,49.418079],[20.449097,49.418257],[20.449068,49.418435],[20.448947,49.418574],[20.448767,49.418651],[20.448494,49.418723],[20.448161,49.418771],[20.447971,49.418852],[20.447788,49.418929],[20.447548,49.418971],[20.447303,49.419016],[20.447029,49.419066],[20.446828,49.419112],[20.446589,49.419096],[20.446351,49.419063],[20.446119,49.419093],[20.446093,49.419096],[20.445937,49.419084],[20.445795,49.419087],[20.445621,49.419068],[20.445404,49.419028],[20.445205,49.419019],[20.445023,49.419007],[20.444701,49.41895],[20.444387,49.418882],[20.444218,49.418855],[20.444022,49.418874],[20.443829,49.418883],[20.443751,49.418841],[20.443711,49.418777],[20.443652,49.418724],[20.443497,49.418668],[20.443422,49.418562],[20.44333,49.418529],[20.443218,49.418501],[20.443167,49.418431],[20.443135,49.418354],[20.4431,49.4183],[20.442995,49.418304],[20.442941,49.418257],[20.442966,49.418203],[20.442915,49.418173],[20.442775,49.418194],[20.442711,49.418149],[20.44266,49.418075],[20.442515,49.418074],[20.442494,49.418009],[20.442488,49.417932],[20.442434,49.417861],[20.442333,49.417883],[20.442182,49.41796],[20.442059,49.418016],[20.441909,49.417992],[20.441775,49.417934],[20.441783,49.417876],[20.441729,49.417814],[20.441622,49.417821],[20.441437,49.417852],[20.44112,49.417958],[20.440766,49.418082],[20.440581,49.418145],[20.440515,49.418093],[20.440363,49.418073],[20.44035,49.418033],[20.440604,49.417895],[20.440595,49.417864],[20.440488,49.417862],[20.440332,49.417885],[20.440262,49.417866],[20.440243,49.417828],[20.440262,49.417786],[20.440259,49.417726],[20.440323,49.417703],[20.440483,49.417657]]]},"geometry_source_url":"https://mapa-turystyczna.pl/route/mcs5","geometry_verified_at":"2026-11-29T00:00:00Z","distance_source_url":"https://mapa-turystyczna.pl/route/mcs5","distance_verified_at":"2026-11-29T00:00:00Z","elevation_gain_source_url":"https://mapa-turystyczna.pl/route/mcs5","elevation_gain_verified_at":"2026-11-29T00:00:00Z","time_source_url":"https://mapa-turystyczna.pl/route/mcs5","time_verified_at":"2026-11-29T00:00:00Z","i18n":{"pl":{"name":"Na Sokolic\u0119 od przeprawy przez Dunajec","description":"Trasa obejmuje przepraw\u0119 \u0142odzi\u0105 i podej\u015bcie niebieskim szlakiem na skalisty wierzcho\u0142ek w Pieninach.","notes":"Przeprawa jest sezonowa. Przed wyj\u015bciem sprawd\u017a kursowanie \u0142odzi i warunki powrotu."},"en":{"name":"Sokolica from the Dunajec crossing","description":"The route includes the boat crossing and the blue trail up to the rocky summit in the Pieniny.","notes":"The ferry is seasonal. Check its operating times and plan your return before setting out."},"ua":{"name":"\u041d\u0430 \u0421\u043e\u043a\u043e\u043b\u0438\u0446\u044e \u0432\u0456\u0434 \u043f\u0435\u0440\u0435\u043f\u0440\u0430\u0432\u0438 \u0447\u0435\u0440\u0435\u0437 \u0414\u0443\u043d\u0430\u0454\u0446\u044c","description":"\u041c\u0430\u0440\u0448\u0440\u0443\u0442 \u043e\u0445\u043e\u043f\u043b\u044e\u0454 \u043f\u0435\u0440\u0435\u043f\u0440\u0430\u0432\u0443 \u0447\u043e\u0432\u043d\u043e\u043c \u0456 \u043f\u0456\u0434\u0439\u043e\u043c \u0441\u0438\u043d\u044c\u043e\u044e \u0441\u0442\u0435\u0436\u043a\u043e\u044e \u043d\u0430 \u0441\u043a\u0435\u043b\u044f\u0441\u0442\u0443 \u0432\u0435\u0440\u0448\u0438\u043d\u0443 \u0432 \u041f\u2019\u0454\u043d\u0456\u043d\u0430\u0445.","notes":"\u041f\u0435\u0440\u0435\u043f\u0440\u0430\u0432\u0430 \u0441\u0435\u0437\u043e\u043d\u043d\u0430. \u041f\u0435\u0440\u0435\u0434 \u0432\u0438\u0445\u043e\u0434\u043e\u043c \u043f\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0440\u043e\u0437\u043a\u043b\u0430\u0434 \u0447\u043e\u0432\u043d\u0456\u0432 \u0456 \u0441\u043f\u043b\u0430\u043d\u0443\u0439\u0442\u0435 \u043f\u043e\u0432\u0435\u0440\u043d\u0435\u043d\u043d\u044f."},"zh":{"name":"\u4ece\u675c\u7eb3\u8036\u8328\u6cb3\u6e21\u53e3\u767b\u7d22\u79d1\u5229\u5bdf\u5cf0","description":"\u8def\u7ebf\u5305\u62ec\u4e58\u8239\u8fc7\u6cb3\uff0c\u518d\u6cbf\u84dd\u8272\u6807\u8bb0\u7684\u6b65\u9053\u767b\u4e0a\u76ae\u8036\u5c3c\u5185\u5c71\u8109\u7684\u5ca9\u77f3\u5c71\u9876\u3002","notes":"\u6e21\u8239\u6309\u5b63\u8282\u8fd0\u8425\u3002\u51fa\u53d1\u524d\u8bf7\u786e\u8ba4\u73ed\u6b21\u5e76\u5b89\u6392\u8fd4\u7a0b\u3002"}}}},{"kind":"poi","body":{"peak_slug":"sokolica","trail_id":null,"type_slug":"viewpoint","latitude":49.417741,"longitude":20.440292,"active":true,"source_url":"https://malopolska.szlaki.pttk.pl/2070-pttk-malopolska-sokolica","last_verified_at":"2026-11-29T00:00:00Z","website_url":null,"google_maps_url":null,"i18n":{"pl":{"name":"Galeria widokowa na Sokolicy","description":"Ze skalnej galerii ponad Dunajcem wida\u0107 zakola rzeki. Ostatni odcinek podej\u015bcia jest eksponowany i ma por\u0119cze.","tips":"Sprawd\u017a aktualne zasady wst\u0119pu Pieni\u0144skiego Parku Narodowego."},"en":{"name":"Sokolica summit viewpoint","description":"The rock ledge overlooks the bends of the Dunajec. The exposed final approach has handrails.","tips":"Check the current admission rules of Pieniny National Park."},"ua":{"name":"\u041e\u0433\u043b\u044f\u0434\u043e\u0432\u0438\u0439 \u043c\u0430\u0439\u0434\u0430\u043d\u0447\u0438\u043a \u043d\u0430 \u0421\u043e\u043a\u043e\u043b\u0438\u0446\u0456","description":"\u0417\u0456 \u0441\u043a\u0435\u043b\u044c\u043d\u043e\u0433\u043e \u0432\u0438\u0441\u0442\u0443\u043f\u0443 \u0432\u0438\u0434\u043d\u043e \u0432\u0438\u0433\u0438\u043d\u0438 \u0414\u0443\u043d\u0430\u0439\u0446\u044f. \u041d\u0430 \u0432\u0456\u0434\u043a\u0440\u0438\u0442\u0456\u0439 \u0434\u0456\u043b\u044f\u043d\u0446\u0456 \u0431\u0456\u043b\u044f \u0432\u0435\u0440\u0448\u0438\u043d\u0438 \u0432\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u043e \u043f\u043e\u0440\u0443\u0447\u043d\u0456.","tips":"\u041f\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0447\u0438\u043d\u043d\u0456 \u043f\u0440\u0430\u0432\u0438\u043b\u0430 \u0432\u0456\u0434\u0432\u0456\u0434\u0443\u0432\u0430\u043d\u043d\u044f \u041f\u2019\u0454\u043d\u0456\u043d\u0441\u044c\u043a\u043e\u0433\u043e \u043d\u0430\u0446\u0456\u043e\u043d\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u043f\u0430\u0440\u043a\u0443."},"zh":{"name":"\u7d22\u79d1\u5229\u5bdf\u5cf0\u89c2\u666f\u53f0","description":"\u4ece\u5ca9\u77f3\u89c2\u666f\u53f0\u53ef\u4fef\u77b0\u675c\u7eb3\u8036\u8328\u6cb3\u7684\u6cb3\u6e7e\u3002\u63a5\u8fd1\u5c71\u9876\u7684\u4e34\u5d16\u8def\u6bb5\u8bbe\u6709\u6276\u624b\u3002","tips":"\u8bf7\u67e5\u770b\u76ae\u8036\u5c3c\u5185\u56fd\u5bb6\u516c\u56ed\u6700\u65b0\u7684\u5165\u56ed\u89c4\u5b9a\u3002"}}}}],"ranges":[{"id":26,"slug":"pieniny"}],"prior_peak":{"id":80,"slug":"sokolica","latitude":49.58434,"longitude":19.56425,"elevation_m":1367,"active":true,"is_korona":false,"range_id":26,"geom":"0101000020E61000009CC420B07290334050DF32A7CBCA4840"},"reviewed_translations":[{"lang":"en","name":"Sokolica","tips":null,"peak_id":80,"description":"Sokolica is a popular Pieniny viewpoint, famous for its panorama over the Dunajec Gorge. The hike is short but can be steep in places, so good-grip footwear helps. Visit in the morning or outside weekends to avoid crowds.","short_description":null},{"lang":"pl","name":"Sokolica","tips":null,"peak_id":80,"description":"Sokolica to popularny punkt widokowy w Pieninach, s\u0142yn\u0105cy z panoramy na prze\u0142om Dunajca. Wej\u015bcie jest kr\u00f3tkie, ale miejscami strome, dlatego przydadz\u0105 si\u0119 buty z dobr\u0105 przyczepno\u015bci\u0105. Najlepiej wybra\u0107 poranek lub dzie\u0144 poza weekendem, by unikn\u0105\u0107 t\u0142oku.","short_description":null},{"lang":"ua","name":"Sokolica","tips":null,"peak_id":80,"description":"\u0421\u043e\u043a\u043e\u043b\u0438\u0446\u0430 \u2014 \u043f\u043e\u043f\u0443\u043b\u044f\u0440\u043d\u0438\u0439 \u043e\u0433\u043b\u044f\u0434\u043e\u0432\u0438\u0439 \u043f\u0443\u043d\u043a\u0442 \u0443 \u041f\u0456\u0454\u043d\u0438\u043d\u0430\u0445, \u0432\u0456\u0434\u043e\u043c\u0438\u0439 \u043f\u0430\u043d\u043e\u0440\u0430\u043c\u043e\u044e \u043d\u0430 \u0414\u0443\u043d\u0430\u0454\u0446\u044c\u043a\u0443 \u0443\u0449\u0435\u043b\u0438\u043d\u0443. \u041f\u0456\u0434\u0439\u043e\u043c \u043a\u043e\u0440\u043e\u0442\u043a\u0438\u0439, \u0430\u043b\u0435 \u043c\u0456\u0441\u0446\u044f\u043c\u0438 \u043a\u0440\u0443\u0442\u0438\u0439, \u0442\u043e\u0436 \u0441\u0442\u0430\u043d\u0435 \u0432 \u043f\u0440\u0438\u0433\u043e\u0434\u0456 \u0432\u0437\u0443\u0442\u0442\u044f \u0437 \u0445\u043e\u0440\u043e\u0448\u0438\u043c \u0437\u0447\u0435\u043f\u043b\u0435\u043d\u043d\u044f\u043c. \u041d\u0430\u0439\u043a\u0440\u0430\u0449\u0435 \u0439\u0442\u0438 \u0437\u0440\u0430\u043d\u043a\u0443 \u0430\u0431\u043e \u043f\u043e\u0437\u0430 \u0432\u0438\u0445\u0456\u0434\u043d\u0438\u043c\u0438, \u0449\u043e\u0431 \u0443\u043d\u0438\u043a\u043d\u0443\u0442\u0438 \u043d\u0430\u0442\u043e\u0432\u043f\u0443.","short_description":null},{"lang":"zh","name":"Sokolica","tips":null,"peak_id":80,"description":"\u7d22\u79d1\u5229\u5bdf\u5cf0\uff08Sokolica\uff09\u662f\u76ae\u8036\u5c3c\u5185\u5c71\u8109\u8457\u540d\u89c2\u666f\u70b9\uff0c\u53ef\u4fef\u77b0\u675c\u7459\u8036\u8328\u6cb3\u5ce1\u8c37\u3002\u8def\u7ebf\u4e0d\u957f\uff0c\u4f46\u90e8\u5206\u8def\u6bb5\u8f83\u9661\uff0c\u5efa\u8bae\u7a7f\u9632\u6ed1\u6293\u5730\u597d\u7684\u978b\u3002\u5c3d\u91cf\u9009\u62e9\u6e05\u6668\u6216\u907f\u5f00\u5468\u672b\uff0c\u4ee5\u51cf\u5c11\u62e5\u6324\u3002","short_description":null}]}$manifest$::jsonb;
 manifest_hash text='6c37f32e409433d3988692a5f196635984b936448132a4e24d4a5a894fdd9f55';
 receipt jsonb; identity jsonb; entry jsonb; body jsonb; actual jsonb; projected jsonb; expected jsonb;
 records jsonb='[]'; peak bigint; saved_id bigint; tr_lang text; tr jsonb;
 trail public.trails%rowtype; poi public.pois%rowtype; target regclass; reference record; linked boolean;
begin
 perform pg_advisory_xact_lock(251122,4);
 if to_regprocedure('public.admin_save_trail(bigint,jsonb,timestamptz)') is null then raise exception 'Apply catalogue migration 014 first'; end if;
 select snapshot into receipt from peakguide_private.catalogue_batch_receipts where batch_key='nonkgp-11' for update;

 if receipt is null then
  select to_jsonb(p) into actual from public.peaks p where id=80 for update;
  if actual is null or not (actual @> (manifest->'prior_peak')) then
   raise exception 'Sokolica location or identity changed';
  end if;
  perform 1 from public.peaks_i18n where peak_id=80 order by lang for update;
  if (select jsonb_agg(to_jsonb(i) order by lang collate "C") from public.peaks_i18n i where peak_id=80)
    is distinct from manifest->'reviewed_translations' then
   raise exception 'Sokolica descriptions changed';
  end if;
  identity=manifest->'peaks'->0;
  update public.peaks set latitude=(identity->>'latitude')::numeric,
   longitude=(identity->>'longitude')::numeric, elevation_m=(identity->>'elevation_m')::integer,
   geom=(identity->>'geom')::public.geography where id=80;
 end if;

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
 insert into peakguide_private.catalogue_batch_receipts(batch_key,snapshot)values('nonkgp-11',jsonb_build_object('version',1,'manifest_sha256',manifest_hash,'records',records));
 raise notice 'Added Sokolica ascent and viewpoint';
end $batch$;
commit;
