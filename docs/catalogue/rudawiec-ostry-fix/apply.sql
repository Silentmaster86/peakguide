begin;
set local lock_timeout = '5s';
lock table public.personal_summits, public.trails, public.pois, public.peaks_i18n in share mode;
do $patch$
declare
  duplicate_active boolean;
  at_source boolean;
  at_target boolean;
begin
  perform 1 from public.peaks where id in (4,46,73) order by id for update;
  if not exists (select from public.peaks where id=4 and slug='rudawiec' and active and is_korona
    and range_id=4 and (latitude,longitude,elevation_m)=(50.244770,16.976879,1112)) then
    raise exception 'Canonical Rudawiec changed';
  end if;
  select active into strict duplicate_active from public.peaks where id=46 and slug='rudawiec-zlote'
    and range_id=9 and is_korona is false and (latitude,longitude,elevation_m)=(50.244700,16.976900,1107);
  select (latitude,longitude,elevation_m)=(49.417800,20.420400,851), (latitude,longitude,elevation_m)=(49.438424,21.122965,930)
    into strict at_source, at_target from public.peaks where id=73 and slug='ostry-wierch'
    and range_id=23 and active and is_korona is false;
  if duplicate_active is false and at_target then return; end if;
  if duplicate_active is not true or at_source is not true then raise exception 'Unexpected peak state'; end if;
  if exists (select from public.personal_summits where peak_id in (46,73))
     or exists (select from public.trails where peak_id in (46,73))
     or exists (select from public.pois where peak_id in (46,73)) then
    raise exception 'Linked records changed; review before applying';
  end if;
  if (select jsonb_agg(jsonb_build_object('peak_id',peak_id,'lang',lang,'name',name,'description',description,'short_description',short_description,'tips',tips) order by peak_id,lang)
      from public.peaks_i18n where peak_id in (46,73)) is distinct from $texts$[{"peak_id":46,"lang":"en","name":"Rudawiec (Złote)","description":"Rudawiec (Złote) is a forested peak in the Golden Mountains area, great for a quiet hike away from crowds. The ascent is fairly easy, but the walk can be long along forest roads and gentle ridges. Bring a map or GPS and plan with extra time.","short_description":null,"tips":null},{"peak_id":46,"lang":"pl","name":"Rudawiec (Złote)","description":"Rudawiec (Złote) to leśny szczyt w rejonie Gór Złotych, dobry na spokojną wędrówkę z dala od zgiełku. Podejście jest umiarkowanie łatwe, ale trasa bywa długa przez leśne drogi i łagodne grzbiety. Warto mieć mapę lub GPS i zaplanować wycieczkę z zapasem czasu.","short_description":null,"tips":null},{"peak_id":46,"lang":"ua","name":"Rudawiec (Złote)","description":"Рудавєц (Золоті) — лісиста вершина в районі Золотих гір, добра для спокійного походу. Підйом відносно легкий, але шлях може бути довгим через лісові дороги та пологі хребти. Візьміть карту або GPS і плануйте з запасом часу.","short_description":null,"tips":null},{"peak_id":46,"lang":"zh","name":"Rudawiec (Złote)","description":"鲁达维耶茨（黄金山地区）（Rudawiec Złote）是一座安静的森林山峰，适合远离人群的徒步。上升相对轻松，但多沿林道和缓和山脊行进，行程可能较长。建议携带地图或GPS，并预留充裕时间。","short_description":null,"tips":null},{"peak_id":73,"lang":"en","name":"Ostry Wierch","description":"Ostry Wierch is a Low Beskids summit, great for a quiet hike along forest ridges. The route is technically easy, but navigation helps because forest turn-offs can be confusing. Bring a map or GPS and plan with extra time.","short_description":null,"tips":null},{"peak_id":73,"lang":"pl","name":"Ostry Wierch","description":"Ostry Wierch to szczyt Beskidu Niskiego, dobry na spokojną wędrówkę po leśnych grzbietach. Trasa jest technicznie łatwa, ale może wymagać orientacji, bo w lesie łatwo pomylić odbicia. Warto zabrać mapę lub GPS i zaplanować wycieczkę z zapasem czasu.","short_description":null,"tips":null},{"peak_id":73,"lang":"ua","name":"Ostry Wierch","description":"Острий Вєрх — вершина Низького Бескиду, добра для спокійного походу лісистими хребтами. Маршрут технічно простий, але в лісі корисна навігація, бо легко пропустити потрібні відгалуження. Візьміть карту або GPS та плануйте із запасом часу.","short_description":null,"tips":null},{"peak_id":73,"lang":"zh","name":"Ostry Wierch","description":"奥斯特雷维耶赫峰（Ostry Wierch）位于低贝斯基德山脉，适合沿森林山脊进行安静徒步。路线技术难度低，但林道分叉多，导航会更稳。建议携带地图或GPS，并预留充足时间。","short_description":null,"tips":null}]$texts$::jsonb then
    raise exception 'Reviewed translations changed';
  end if;
  update public.peaks set active=false where id=46;
  update public.peaks set (latitude,longitude,elevation_m)=(49.438424,21.122965,930) where id=73;
end;
$patch$;
commit;
