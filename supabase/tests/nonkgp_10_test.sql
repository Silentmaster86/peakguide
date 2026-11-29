\set ON_ERROR_STOP on
do $$ begin
 if current_database() <> 'nonkgp_10_test' then raise exception 'Dedicated test database required'; end if;
end $$;
\ir catalogue_management_fixture.sql
\ir ../migrations/202611150014_catalogue_management.sql
create table mountain_ranges(id bigint primary key,slug text unique not null);
insert into mountain_ranges values(14,'gory-kaczawskie');
alter table peaks add column range_id bigint references mountain_ranges,
 add column latitude numeric(9,6), add column longitude numeric(9,6),
 add column elevation_m integer, add column is_korona boolean default false;
insert into peaks(id,slug,active,range_id,latitude,longitude,elevation_m)
 values(56,'ostrzyca',true,14,51.0565,15.7654,501);
insert into poi_types values(2,'viewpoint');
\ir ../../docs/catalogue/nonkgp-10/apply.sql
\ir ../../docs/catalogue/nonkgp-10/apply.sql
\ir ../../docs/catalogue/nonkgp-10/verify.sql
do $$ begin
 if (select count(*) from trails where peak_id=56) <> 1
 or (select count(*) from pois where peak_id=56) <> 1
 or (select count(*) from trails_i18n) <> 4 or (select count(*) from pois_i18n) <> 4
 or (select count(*) from peakguide_private.catalogue_batch_receipts where batch_key='nonkgp-10') <> 1
 then raise exception 'Unexpected import counts'; end if;
end $$;
\ir ../../docs/catalogue/nonkgp-10/rollback.sql
\ir ../../docs/catalogue/nonkgp-10/rollback.sql
\ir ../../docs/catalogue/nonkgp-10/verify.sql
do $$ begin
 if exists(select from trails where peak_id=56) or exists(select from pois where peak_id=56)
 or exists(select from peakguide_private.catalogue_batch_receipts where batch_key='nonkgp-10')
 then raise exception 'Unexpected rollback result'; end if;
end $$;
