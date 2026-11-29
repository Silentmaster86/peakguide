"""Build or check the Ostrzyca route and viewpoint import offline."""
import argparse
import json
import urllib.request
from pathlib import Path

from build_elevation_profiles import samples_hash, source_samples
from build_foreign_gpx_01 import semantic_gpx_hash
from build_nonkgp_09 import render_package

FOLDER = Path(__file__).resolve().parents[1] / 'docs/catalogue/nonkgp-10'


def load(name):
    return json.loads((FOLDER / name).read_text(encoding='utf-8'))


def generate():
    peaks = load('peaks.json')
    records = load('records.json')
    trail, poi = (r['body'] for r in records)
    review, = load('geometry-review.json')
    assert [(p['id'], p['slug'], p['range_id']) for p in peaks] == [(56, 'ostrzyca', 14)]
    assert [r['kind'] for r in records] == ['trail', 'poi']
    assert all(r['body']['peak_slug'] == 'ostrzyca' and set(r['body']['i18n']) == {'en', 'pl', 'ua', 'zh'} for r in records)
    assert (poi['latitude'], poi['longitude']) == (51.056056, 15.763444)
    assert trail['gpx_url'] == review['source_gpx'] == 'https://mapa-turystyczna.pl/route/h4wf.gpx'
    assert samples_hash(trail['route_geometry']['coordinates']) == review['coordinates_sha256']
    assert (trail['distance_km'], trail['time_min'], trail['elevation_gain_m']) == (1.4, 38, 185)
    data = {'version': 1, 'peaks': peaks, 'records': records, 'ranges': [{'id': 14, 'slug': 'gory-kaczawskie'}]}
    return render_package(data, 'nonkgp-10', 'Added Ostrzyca ascent and viewpoint in four languages')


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
    if args.check_sources:
        check_source()
