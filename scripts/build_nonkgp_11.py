"""Build or check the Sokolica route and viewpoint import offline."""
import argparse
import json
import urllib.request
from pathlib import Path

from build_elevation_profiles import samples_hash, source_samples
from build_foreign_gpx_01 import semantic_gpx_hash
from build_nonkgp_09 import render_package
from build_nonkgp_07_09 import generate as group_packages

FOLDER = Path(__file__).resolve().parents[1] / 'docs/catalogue/nonkgp-11'


def load(name):
    return json.loads((FOLDER / name).read_text(encoding='utf-8'))


# The parent update and catalogue import share a transaction and receipt.
APPLY_LOCATION = """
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
"""

RESTORE_LOCATION = """
 if exists(select from public.trails where peak_id=80) or exists(select from public.pois where peak_id=80) then
  raise exception 'Later Sokolica catalogue entries require review';
 end if;
 identity=manifest->'prior_peak';
 update public.peaks set latitude=(identity->>'latitude')::numeric,
  longitude=(identity->>'longitude')::numeric, elevation_m=(identity->>'elevation_m')::integer,
  geom=(identity->>'geom')::public.geography where id=80;
"""

def generate():
    peaks = load('peaks.json')
    records = load('records.json')
    trail, poi = (r['body'] for r in records)
    review, = load('geometry-review.json')
    assert [(p['id'], p['slug'], p['range_id']) for p in peaks] == [(80, 'sokolica', 26)]
    assert [r['kind'] for r in records] == ['trail', 'poi']
    assert all(r['body']['peak_slug'] == 'sokolica' and set(r['body']['i18n']) == {'en', 'pl', 'ua', 'zh'} for r in records)
    assert (poi['latitude'], poi['longitude']) == (49.417741, 20.440292)
    assert trail['gpx_url'] == review['source_gpx'] == 'https://mapa-turystyczna.pl/route/mcs5.gpx'
    assert samples_hash(trail['route_geometry']['coordinates']) == review['coordinates_sha256']
    assert (trail['distance_km'], trail['time_min'], trail['elevation_gain_m']) == (1.4, 55, 424)
    data = {'version': 1, 'peaks': peaks, 'records': records, 'ranges': [{'id': 26, 'slug': 'pieniny'}]}
    baseline = load('identity-review.json')
    data['prior_peak'] = baseline['before']
    data['reviewed_translations'] = baseline['texts']
    return render_package(data, 'nonkgp-11', 'Added Sokolica ascent and viewpoint',
                          before_parent_check=APPLY_LOCATION, after_removal=RESTORE_LOCATION)



def check_source():
    review, = load('geometry-review.json')
    request = urllib.request.Request(review['source_gpx'], headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(request, timeout=30) as response:
        raw = response.read(2_000_001)
    lines = source_samples(raw, 'none')
    assert samples_hash(lines) == review['samples_sha256']
    assert samples_hash([[p[:2] for p in line] for line in lines]) == review['coordinates_sha256']
    assert semantic_gpx_hash(raw, review['time_policy']) == review['source_semantic_sha256']


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--check-sources', action='store_true')
    args = parser.parse_args()
    for name, sql in generate().items():
        path = FOLDER / name
        if args.check:
            if path.read_bytes() != sql.encode('ascii'):
                raise SystemExit('Regenerate ' + name)
        else:
            path.write_bytes(sql.encode('ascii'))
    grouped = FOLDER.parent / 'nonkgp-10-11'
    for name, sql in group_packages(['nonkgp-10', 'nonkgp-11'], 'both packages', 'Ostrzyca and Sokolica.').items():
        path = grouped / name
        if args.check:
            if path.read_bytes() != sql.encode('ascii'):
                raise SystemExit('Regenerate grouped ' + name)
        else:
            grouped.mkdir(exist_ok=True)
            path.write_bytes(sql.encode('ascii'))
    if args.check_sources:
        check_source()
