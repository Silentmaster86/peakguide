begin;
set local lock_timeout='5s';
set local timezone='UTC';
do $batch$
declare m constant jsonb=$m$[{"kind":"poi","peak_id":150,"peak_slug":"krivan","trail_id":10,"trail_slug":"krivan-tri-studnicky-loop","existing_gpx":"https://mapa-turystyczna.pl/route/31p2a.gpx","url":"https://mapa-turystyczna.pl/route/31p2a","latitude":49.139943,"longitude":19.966308,"type":"trailhead","i18n":{"pl":{"name":"Tri studni\u010dky","description":"Punkt startowy p\u0119tli na Krywa\u0144 z Tri studni\u010dky.","tips":"Sprawd\u017a bie\u017c\u0105ce zamkni\u0119cia TANAP."},"en":{"name":"Tri studni\u010dky","description":"Starting point of the Kriv\u00e1\u0148 loop from Tri studni\u010dky.","tips":"Check current TANAP closures."},"ua":{"name":"Tri studni\u010dky","description":"\u041f\u043e\u0447\u0430\u0442\u043e\u043a \u043a\u0456\u043b\u044c\u0446\u0435\u0432\u043e\u0433\u043e \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0443 \u043d\u0430 \u041a\u0440\u0438\u0432\u0430\u043d\u044c \u0456\u0437 Tri studni\u010dky.","tips":"\u041f\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0430\u043a\u0442\u0443\u0430\u043b\u044c\u043d\u0456 \u043e\u0431\u043c\u0435\u0436\u0435\u043d\u043d\u044f TANAP."},"zh":{"name":"Tri studni\u010dky","description":"\u4ece Tri studni\u010dky \u51fa\u53d1\u7684\u514b\u91cc\u4e07\u5cf0\u73af\u7ebf\u8d77\u70b9\u3002","tips":"\u8bf7\u67e5\u770b TANAP \u6700\u65b0\u5c01\u95ed\u516c\u544a\u3002"}}},{"kind":"poi","peak_id":148,"peak_slug":"hoverla","trail_id":8,"trail_slug":"hoverla-mountain-trail","existing_gpx":"https://karpatskyi-park.in.ua/wp-content/uploads/2021/01/Na-horu-Hoverla-1.gpx","url":"https://karpatskyi-park.in.ua/en/route/hoverla-mount/","latitude":48.2075,"longitude":24.5916,"type":"trailhead","i18n":{"pl":{"name":"Zavoie","description":"Punkt kontrolny w uroczysku Zavoie, pocz\u0105tek trasy parku na Howerl\u0119.","tips":"Przed wyjazdem sprawd\u017a zasady wej\u015bcia u administracji parku."},"en":{"name":"Zavoie","description":"Checkpoint in the Zavoie tract where the park itinerary to Hoverla begins.","tips":"Check entry conditions with the park before travelling."},"ua":{"name":"Zavoie","description":"\u041a\u043e\u043d\u0442\u0440\u043e\u043b\u044c\u043d\u0438\u0439 \u043f\u0443\u043d\u043a\u0442 \u0432 \u0443\u0440\u043e\u0447\u0438\u0449\u0456 \u0417\u0430\u0432\u043e\u0454, \u043f\u043e\u0447\u0430\u0442\u043e\u043a \u043f\u0430\u0440\u043a\u043e\u0432\u043e\u0433\u043e \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0443 \u043d\u0430 \u0413\u043e\u0432\u0435\u0440\u043b\u0443.","tips":"\u041f\u0435\u0440\u0435\u0434 \u043f\u043e\u0457\u0437\u0434\u043a\u043e\u044e \u0443\u0442\u043e\u0447\u043d\u0456\u0442\u044c \u043f\u0440\u0430\u0432\u0438\u043b\u0430 \u0432\u0456\u0434\u0432\u0456\u0434\u0443\u0432\u0430\u043d\u043d\u044f \u0432 \u0430\u0434\u043c\u0456\u043d\u0456\u0441\u0442\u0440\u0430\u0446\u0456\u0457 \u043f\u0430\u0440\u043a\u0443."},"zh":{"name":"Zavoie","description":"Zavoie \u5730\u533a\u7684\u68c0\u67e5\u70b9\uff0c\u662f\u516c\u56ed\u970d\u97e6\u5c14\u62c9\u5c71\u5f92\u6b65\u8def\u7ebf\u7684\u8d77\u70b9\u3002","tips":"\u51fa\u53d1\u524d\u8bf7\u5411\u516c\u56ed\u7ba1\u7406\u5904\u786e\u8ba4\u5165\u56ed\u89c4\u5b9a\u3002"}}},{"kind":"poi","peak_id":149,"peak_slug":"guangming-ding","trail_id":9,"trail_slug":"huangshan-south-gate-guangming-ding","existing_gpx":null,"url":"https://www.openstreetmap.org/way/137554299","latitude":30.13472,"longitude":118.16412,"type":"accommodation","i18n":{"pl":{"name":"Hotel Guang Ming Ding","description":"Budynek hotelu Guang Ming Ding na Huangshan, w pobli\u017cu wierzcho\u0142ka Guangming Ding.","tips":"Po\u0142o\u017cenie budynku wed\u0142ug \u00a9 OpenStreetMap contributors (ODbL)."},"en":{"name":"Guang Ming Ding Hotel","description":"Guang Ming Ding Hotel building near Bright Summit on Huangshan.","tips":"Building location \u00a9 OpenStreetMap contributors (ODbL)."},"ua":{"name":"\u0413\u043e\u0442\u0435\u043b\u044c Guang Ming Ding","description":"\u0411\u0443\u0434\u0456\u0432\u043b\u044f \u0433\u043e\u0442\u0435\u043b\u044e Guang Ming Ding \u043f\u043e\u0431\u043b\u0438\u0437\u0443 \u0432\u0435\u0440\u0448\u0438\u043d\u0438 \u0490\u0443\u0430\u043d\u043c\u0456\u043d\u0434\u0456\u043d \u0443 \u0433\u043e\u0440\u0430\u0445 \u0425\u0443\u0430\u043d\u0448\u0430\u043d\u044c.","tips":"\u0420\u043e\u0437\u0442\u0430\u0448\u0443\u0432\u0430\u043d\u043d\u044f \u0431\u0443\u0434\u0456\u0432\u043b\u0456 \u00a9 OpenStreetMap contributors (ODbL)."},"zh":{"name":"\u5149\u660e\u9876\u5c71\u5e84","description":"\u9ec4\u5c71\u5149\u660e\u9876\u9644\u8fd1\u7684\u5149\u660e\u9876\u5c71\u5e84\u5efa\u7b51\u3002","tips":"\u5efa\u7b51\u4f4d\u7f6e\u6570\u636e \u00a9 OpenStreetMap contributors\uff08ODbL\uff09\u3002"}}},{"kind":"gpx","trail_id":5,"trail_slug":"ben-nevis-mountain-track","peak_id":147,"peak_slug":"ben-nevis","route_type":"out-and-back","start":"Glen Nevis Visitor Centre","end":"Ben Nevis summit","url":"https://markxplore.co.uk/downloads/ben-nevis.gpx","page":"https://markxplore.co.uk/downloads/","points":1908,"sha256":"83ed832929fc7f10f045a616bec2ff3b39e0c4f463cc02a2ab02cd8bb4b73dff"},{"kind":"gpx","trail_id":7,"trail_slug":"scafell-pike-hollow-stones","peak_id":145,"peak_slug":"scafell-pike","route_type":"out-and-back","start":"Lake Head National Trust car park, Wasdale","end":"Scafell Pike summit","url":"https://www.uklakedistrict.com/assets/gpx/wainwrights/001-scafell-pike.gpx","page":"https://www.uklakedistrict.com/walks/scafell-pike/","points":425,"sha256":"2a6b90e0dd36fee0dd5de5c1adef0e8d0af423849298ad7db3c88581dc5343fe"}]$m$; r jsonb; saved jsonb; current_row jsonb; entries jsonb='{}';
  pin public.pois%rowtype; tr public.trails%rowtype; pid bigint; tid bigint; child record; used boolean;
begin
  perform pg_advisory_xact_lock(251122,4);
  select snapshot into saved from peakguide_private.catalogue_batch_receipts where batch_key='foreign-links-02' for update;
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
    values('foreign-links-02',jsonb_build_object('manifest',m,'pois',entries)); end if;
end $batch$;
commit;
