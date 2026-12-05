begin;
set local lock_timeout='5s';
lock table public.trails, public.pois, public.personal_summits, public.peaks_i18n in share row exclusive mode;
do $patch$
declare
  previous constant jsonb := $texts${"37": {"en": {"name": "Jeleniec", "tips": null, "description": "Jeleniec is a quiet Orlické Mountains peak, great for an easy forest hike. The route is technically simple and mostly follows forest roads with gentle gradients. Carry a map or GPS, as it is easy to mix up junctions in the woods.", "short_description": null}, "pl": {"name": "Jeleniec", "tips": null, "description": "Jeleniec to spokojny szczyt w Górach Orlickich, dobry na łatwą wędrówkę wśród lasów. Trasa jest technicznie prosta i prowadzi głównie drogami leśnymi, bez stromych odcinków. Warto zabrać mapę lub GPS, bo w lesie łatwo pomylić skrzyżowania.", "short_description": null}, "ua": {"name": "Jeleniec", "tips": null, "description": "Єлєнєц — тиха вершина в Орлицьких горах, добра для легкої лісової прогулянки. Маршрут технічно простий і проходить переважно лісовими дорогами без крутих ділянок. Візьміть карту або GPS, бо в лісі легко переплутати роздоріжжя.", "short_description": null}, "zh": {"name": "Jeleniec", "tips": null, "description": "耶莱涅茨峰（Jeleniec）位于奥尔利采山脉，是一座适合轻松林间徒步的安静山峰。路线技术难度低，多沿坡度平缓的林道前进。建议携带地图或GPS，因为林中岔口容易弄混。", "short_description": null}}, "40": {"en": {"name": "Średniak", "tips": null, "description": "Średniak is a forested Owl Mountains summit, great for a calm hike with no major difficulties. The route is technically easy, but navigation can matter in dense woodland. Consider a loop route and bring a map, as there are many junctions.", "short_description": null}, "pl": {"name": "Średniak", "tips": null, "description": "Średniak to leśny szczyt w Górach Sowich, dobry na spokojną wędrówkę bez dużych trudności. Podejście jest łatwe technicznie, ale w gęstym lesie orientacja bywa kluczowa. Warto wybrać trasę w formie pętli i zabrać mapę, bo skrzyżowań jest sporo.", "short_description": null}, "ua": {"name": "Średniak", "tips": null, "description": "Середняк — лісиста вершина Совиних гір, добра для спокійного походу без великих складнощів. Маршрут технічно простий, але в густому лісі орієнтування важливе. Оберіть маршрут-петлю й візьміть карту, адже роздоріж багато.", "short_description": null}, "zh": {"name": "Średniak", "tips": null, "description": "谢德尼亚克峰（Średniak）位于索维耶山脉，是一座适合轻松徒步的森林山峰，没有明显难点。路线技术难度低，但在密林中导航很重要。建议选择环线并携带地图，因为岔路口较多。", "short_description": null}}, "54": {"en": {"name": "Srebrna Góra", "tips": null, "description": "Srebrna Góra is an attractive Sudetes-area destination, known for its historic sites and easy walking routes. The hike is easy to moderate and works well as a shorter outing. Combine the walk with exploring the area for a nice mix of hiking and sightseeing.", "short_description": null}, "pl": {"name": "Srebrna Góra", "tips": null, "description": "Srebrna Góra to atrakcyjny cel w okolicy Sudetów, znany z historycznych miejsc i spacerowych tras. Podejście jest łatwe do umiarkowanego i dobrze sprawdza się na krótszą wycieczkę. Warto połączyć wejście z odkrywaniem okolicy, bo to miejsce świetnie łączy góry i zwiedzanie.", "short_description": null}, "ua": {"name": "Srebrna Góra", "tips": null, "description": "Срібна Гура — приваблива ціль у районі Судетів, відома історичними місцями та прогулянковими маршрутами. Похід легкий або помірний і добре підходить для короткої поїздки. Поєднайте прогулянку з оглядом околиць, адже тут легко поєднати гори та знайомство з місцем.", "short_description": null}, "zh": {"name": "Srebrna Góra", "tips": null, "description": "谢布日纳古拉（Srebrna Góra）是苏台德地区很有吸引力的目的地，附近有历史景点并适合轻松步行。徒步强度从轻松到中等，适合短途行程。建议把登高与周边游览结合起来，体验徒步与观光的组合。", "short_description": null}}}$texts$;
  desired constant jsonb := $texts${"37": {"en": {"name": "Jeleniec", "tips": null, "description": "Jeleniec (902 m) is a summit in the Góry Suche, part of the Kamienne Mountains.", "short_description": null}, "pl": {"name": "Jeleniec", "tips": null, "description": "Jeleniec (902 m) wznosi się w Górach Suchych, części Gór Kamiennych.", "short_description": null}, "ua": {"name": "Jeleniec", "tips": null, "description": "Єлєнєц (902 м) — вершина Сухих гір, які входять до складу Кам’яних гір.", "short_description": null}, "zh": {"name": "Jeleniec", "tips": null, "description": "耶莱涅茨峰（Jeleniec）海拔902米，位于卡缅内山脉的苏赫山地。", "short_description": null}}, "40": {"en": {"name": "Średniak", "tips": null, "description": "Średniak (781 m) lies south of Sokołowsko in the Kamienne Mountains.", "short_description": null}, "pl": {"name": "Średniak", "tips": null, "description": "Średniak (781 m) leży na południe od Sokołowska, w Górach Kamiennych.", "short_description": null}, "ua": {"name": "Średniak", "tips": null, "description": "Середняк (781 м) розташований на південь від Соколовська в Кам’яних горах.", "short_description": null}, "zh": {"name": "Średniak", "tips": null, "description": "谢德尼亚克峰（Średniak）海拔781米，位于索科沃夫斯科以南的卡缅内山脉。", "short_description": null}}, "54": {"en": {"name": "Srebrna Góra", "tips": null, "description": "Srebrna Góra is an attractive Sudetes-area destination, known for its historic sites and easy walking routes. The hike is easy to moderate and works well as a shorter outing. Combine the walk with exploring the area for a nice mix of hiking and sightseeing.", "short_description": null}, "pl": {"name": "Srebrna Góra", "tips": null, "description": "Srebrna Góra to atrakcyjny cel w okolicy Sudetów, znany z historycznych miejsc i spacerowych tras. Podejście jest łatwe do umiarkowanego i dobrze sprawdza się na krótszą wycieczkę. Warto połączyć wejście z odkrywaniem okolicy, bo to miejsce świetnie łączy góry i zwiedzanie.", "short_description": null}, "ua": {"name": "Srebrna Góra", "tips": null, "description": "Срібна Гура — приваблива ціль у районі Судетів, відома історичними місцями та прогулянковими маршрутами. Похід легкий або помірний і добре підходить для короткої поїздки. Поєднайте прогулянку з оглядом околиць, адже тут легко поєднати гори та знайомство з місцем.", "short_description": null}, "zh": {"name": "Srebrna Góra", "tips": null, "description": "谢布日纳古拉（Srebrna Góra）是苏台德地区很有吸引力的目的地，附近有历史景点并适合轻松步行。徒步强度从轻松到中等，适合短途行程。建议把登高与周边游览结合起来，体验徒步与观光的组合。", "short_description": null}}}$texts$;
  actual jsonb;
  at_source boolean;
  at_target boolean;
begin
  perform 1 from public.mountain_ranges where id in (5,6,10,13,15) order by id for share;
  if (select count(*) from public.mountain_ranges where (id,slug) in
    ((5,'gory-orlickie'),(6,'gory-sowie'),(10,'gory-kamienne'),(13,'gory-bardzkie'),(15,'gory-opawskie'))) <> 5
  then raise exception 'Range identities changed'; end if;
  perform 1 from public.peaks where id in (37,40,54,57) order by id for update;
  if (select count(*) from public.peaks where is_korona is false and subrange_id is null
    and (id,slug,latitude,longitude,elevation_m) in
    ((37,'jeleniec-orlickie',50.690150,16.311350,902),(40,'sredniak-sowie',50.671700,16.235300,781),
     (54,'srebrna-gora',50.256700,17.455600,686),(57,'srebrna-kopa',50.256700,17.455600,785))
    and (active or id=54) and (id<>57 or range_id=15) and (id<>54 or range_id=13)) <> 4
  then raise exception 'Peak identities changed'; end if;
  select jsonb_object_agg(t.peak_id,t.texts) into actual from (
    select i.peak_id,jsonb_object_agg(i.lang,jsonb_build_object('name',i.name,'description',i.description,
      'short_description',i.short_description,'tips',i.tips)) as texts
    from public.peaks_i18n i where i.peak_id in (37,40,54) group by i.peak_id
  ) t;
  select bool_and(case when id=54 then active is true else range_id is not distinct from case id when 37 then 5 else 6 end end),
         bool_and(case when id=54 then active is false else range_id is not distinct from 10 end)
    into at_source,at_target from public.peaks where id in (37,40,54);
  if at_target and actual=desired then return; end if;
  if at_source is not true or actual is distinct from previous then raise exception 'Reviewed state changed'; end if;
  if exists(select from public.personal_summits where peak_id in (37,40,54))
    or exists(select from public.trails where peak_id in (37,40,54))
    or exists(select from public.pois where peak_id in (37,40,54))
  then raise exception 'New linked records require review'; end if;
  update public.peaks set range_id=10 where id in (37,40);
  update public.peaks set active=false where id=54;
  update public.peaks_i18n i set description=desired->(i.peak_id::text)->i.lang->>'description'
    where i.peak_id in (37,40);
end;
$patch$;
commit;
