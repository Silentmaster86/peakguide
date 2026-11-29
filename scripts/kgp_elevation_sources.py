"""Explicit source slices for existing KGP routes; no database operations."""
import hashlib
import json
from datetime import datetime
import xml.etree.ElementTree as ET
from build_foreign_gpx_01 import semantic_gpx_hash

PEAKS = dict(enumerate('sniezka snieznik wysoka-kopa rudawiec orlica wielka-sowa jagodna skalnik kowadlo waligora szczeliniec-wielki chelmiec klodzka-gora skopiec biskupia-kopa rysy babia-gora tarnica turbacz radziejowa lubomir mogielica lackowa czupel skrzyczne wysoka-pieniny sleza'.split(), 1))
FOLDER = 'docs/catalogue/elevation-profiles/kgp-legacy'


def digest(value):
    return hashlib.sha256(json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'), allow_nan=False).encode()).hexdigest()


def canonical(root):
    trails, refs = {}, {}
    base = root/'docs/catalogue'
    for batch in ['batch-02', 'batch-03', 'batch-04', 'gpx-completion']:
        relative = f'docs/catalogue/{batch}/geometry-review.json'
        reviewed = json.loads((root/relative).read_text(encoding='utf-8'))
        if batch == 'gpx-completion':
            original = {r['body']['slug']: r['body'] for r in json.loads((base/'batch-01/records.json').read_text(encoding='utf-8')) if r['kind'] == 'trail'}
            bodies = [{**original[c['slug']], **c['after'], 'peak_slug': c['peak_slug']} for c in json.loads((base/batch/'changes.json').read_text(encoding='utf-8'))]
        else:
            bodies = [r['body'] for r in json.loads((base/batch/'records.json').read_text(encoding='utf-8')) if r['kind'] == 'trail']
        for body in bodies:
            ref = next(r for r in reviewed if r.get('slug') == body['slug'] or r.get('peak_slug') == body['peak_slug'])
            sources = ref.get('sources') or [{'url': ref.get('source_gpx', ref.get('source_url')), 'original_sha256': ref.get('source_sha256', ref.get('original_sha256'))}]
            trails[body['slug']] = body
            refs[body['slug']] = {'review_file': relative, 'review_sha256': digest(ref), 'documented_adaptation': ref['adaptation'], 'original_sources': sources}
    if len(trails) != 27 or {t['peak_slug'] for t in trails.values()} != set(PEAKS.values()):
        raise ValueError('Unexpected KGP canonical set')
    return trails, refs


def parents(root):
    trails, refs = canonical(root)
    sources = json.loads((root/FOLDER/'sources.json').read_text(encoding='utf-8'))
    if len(sources) != 27 or {s['trail_slug'] for s in sources} != set(trails):
        raise ValueError('Unexpected KGP source set')
    by_peak, peaks = {}, {}
    for source in sources:
        slug = source['trail_slug']
        trail, ref = trails[slug], refs[slug]
        if type(source['peak_id']) is not int or PEAKS.get(source['peak_id']) != source['peak_slug'] or trail['peak_slug'] != source['peak_slug']:
            raise ValueError('KGP peak identity changed')
        if any(source.get(k) != v for k, v in ref.items()):
            raise ValueError('KGP original source review changed')
        urls = [s['url'] for s in ref['original_sources']]
        if source['source_url'] != trail['source_url'] or source['source_gpx'] != urls[0] or source['adaptation'] != 'reviewed_segments':
            raise ValueError('KGP source binding changed')
        if [s['url'] for s in source['files']] != urls:
            raise ValueError('KGP source files changed')
        first = source['files'][0]
        if (source['source_semantic_sha256'], source['time_policy']) != (first['semantic_sha256'], first['time_policy']):
            raise ValueError('KGP primary fingerprint changed')
        for file in source['files']:
            expected_policy = 'slaskie_export_times' if file['url'] in ['https://www.beskidy.slaskie.travel/download/route/gpx/1019739', 'https://slaskie.travel/download/route/gpx/1020144'] else ('mapa_relative_export_times' if file['url'] == 'https://mapa-turystyczna.pl/route/2965.gpx' else 'none')
            if file['time_policy'] != expected_policy:
                raise ValueError('KGP time policy changed')
            for key in ['raw_sha256', 'semantic_sha256']:
                if len(file[key]) != 64 or any(c not in '0123456789abcdef' for c in file[key]):
                    raise ValueError('Invalid KGP fingerprint')
        if {s['source_url'] for s in source['steps']} != set(urls):
            raise ValueError('KGP slice source changed')
        by_peak[source['peak_slug']] = source
        peaks[source['peak_slug']] = {'id': source['peak_id']}
    return trails, by_peak, peaks


def select_segments(sources, steps):
    """Inclusive source indices; preserve each original piece and its direction."""
    if not isinstance(steps, list) or not steps:
        raise ValueError('Missing reviewed slices')
    output = []
    for step in steps:
        url = step['source_url']
        indices = [step[k] for k in ['source_segment', 'first_point', 'last_point', 'direction']]
        if url not in sources or any(type(i) is not int for i in indices):
            raise ValueError('Invalid slice source or index')
        segment, first, last, direction = indices
        if direction not in [-1, 1] or segment < 0 or segment >= len(sources[url]):
            raise ValueError('Invalid source segment or direction')
        line = sources[url][segment]
        if min(first, last) < 0 or max(first, last) >= len(line) or (last-first)*direction <= 0:
            raise ValueError('Invalid slice bounds')
        output.append([line[i] for i in range(first, last+direction, direction)])
    return output


def source_fingerprint(raw, policy):
    if policy != 'slaskie_export_times':
        return semantic_gpx_hash(raw, policy)
    # These two official phpGPX exports stamp every point with the export time.
    # Accept only that exact behaviour; a genuine point time is never discarded.
    if len(raw) > 2_000_000 or b'<!DOCTYPE' in raw.upper() or b'<!ENTITY' in raw.upper():
        raise ValueError('Invalid GPX input')
    root = ET.fromstring(raw, parser=ET.XMLParser(target=ET.TreeBuilder(insert_comments=True)))
    exported = root.findtext('./{*}metadata/{*}time')
    if root.get('creator') != 'phpGPX/1.0RC5' or not exported or datetime.fromisoformat(exported).utcoffset() is None:
        raise ValueError('Unexpected Slaskie export metadata')
    times = root.findall('.//{*}time')
    if not times or any(t.text != exported for t in times):
        raise ValueError('Unexpected Slaskie point timestamp')
    for time in times:
        time.text = '2000-01-01T00:00:00+00:00'
    return semantic_gpx_hash(ET.tostring(root, encoding='utf-8'), 'none')
