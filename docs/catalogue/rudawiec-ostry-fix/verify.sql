select p.id, p.slug, p.active, p.latitude, p.longitude, p.elevation_m,
       public.st_x(p.geom::public.geometry) = p.longitude::double precision
       and public.st_y(p.geom::public.geometry) = p.latitude::double precision as geometry_matches,
       (select count(*) from public.personal_summits s where s.peak_id=p.id) as summit_marks,
       (select count(*) from public.trails t where t.peak_id=p.id) as trails,
       (select count(*) from public.pois o where o.peak_id=p.id) as pois
from public.peaks p where p.id in (4,46,73) order by p.id;
