"""Exercise the grouped import only in a disposable local PostGIS database."""
import json
import os
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CAT = ROOT / 'docs/catalogue'
if os.environ.get('PGHOST', 'localhost') not in ('localhost', '127.0.0.1', '/var/run/postgresql'):
    raise SystemExit('Local PostGIS required')


def sql(query, expected_error=None):
    result = subprocess.run(['psql', '-XqAt', '-v', 'ON_ERROR_STOP=1', '-U', 'postgres',
                             '-d', 'nonkgp_11_test'], input=query, text=True, capture_output=True)
    if expected_error:
        assert result.returncode and expected_error in result.stderr, result.stderr
    elif result.returncode:
        raise RuntimeError(result.stderr)
    return result.stdout.strip()


def read(name):
    return (CAT / 'nonkgp-10-11' / name).read_text()


assert sql('select current_database()') == 'nonkgp_11_test'
sql((ROOT/'supabase/tests/catalogue_management_fixture.sql').read_text())
sql((ROOT/'supabase/migrations/202611150014_catalogue_management.sql').read_text())
sql("""create table mountain_ranges(id bigint primary key, slug text unique);
insert into mountain_ranges values(14,'gory-kaczawskie'),(26,'pieniny');
alter table peaks add column range_id bigint references mountain_ranges, add column is_korona boolean,
 add column latitude numeric, add column longitude numeric, add column elevation_m int, add column geom geography(point,4326);
create table peaks_i18n(peak_id bigint,lang text,name text,description text,short_description text,tips text, primary key(peak_id,lang));
insert into poi_types values(2,'viewpoint');""")
baseline = json.loads((CAT/'nonkgp-11/identity-review.json').read_text())
for peak in [json.loads((CAT/'nonkgp-10/peaks.json').read_text())[0], baseline['before']]:
    sql("insert into peaks select * from jsonb_populate_record(null::peaks,$json$"+json.dumps(peak)+"$json$)")


def point():
    return sql('select concat_ws(\',\',latitude,longitude,elevation_m,st_y(geom::geometry),st_x(geom::geometry)) from peaks where id=80')


old = point()
apply, rollback = read('apply.sql'), read('rollback.sql')
sql(apply, 'Sokolica descriptions changed')
assert point() == old and sql('select count(*) from trails') == '0'
sql("insert into peaks_i18n select * from jsonb_populate_recordset(null::peaks_i18n,$json$"+json.dumps(baseline['texts'])+"$json$)")
sql(apply)
sql(apply)
assert point() == '49.417741,20.440292,747,49.417741,20.440292'
rows = sql("select bool_and(review_matches and package_applied and trails=1 and pois=1 and mapped_trails=1) and count(*)=2 from ("+read('verify.sql').strip().removesuffix(';')+") q")
assert rows == 't'
sql(rollback)
sql(rollback)
assert point() == old and sql('select count(*) from trails') == sql('select count(*) from pois') == '0'
print('Grouped verification, atomic rejection, repeat apply and repeat rollback passed')
