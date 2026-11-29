import copy
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import build_elevation_profiles as profiles


class ElevationProfilesTest(unittest.TestCase):
    def test_geodesic_distance_zero_and_negative_elevations(self):
        value = profiles.profile_samples([[[0, 0, -10], [0, .01, 0], [0, .02, 20]]])
        self.assertAlmostEqual(value['distance_m'], 2223.899, places=2)
        self.assertEqual(value['min_m'], -10)
        self.assertEqual(value['segments'][0][1][2], 0)
        self.assertEqual(value['height_count'], 3)

    def test_disconnected_segments_do_not_invent_connectors(self):
        first = [[0, 0, 100], [0, .01, 150]]
        second = [[100, 50, 700], [100, 50.01, 800]]
        value = profiles.profile_samples([first, second])
        self.assertTrue(value['has_discontinuities'])
        self.assertEqual(value['segments'][1][0][3], value['segments'][0][-1][3])
        self.assertLess(value['distance_m'], 2300)

    def test_missing_heights_keep_distance_and_are_not_zero_filled(self):
        value = profiles.profile_samples([[[0, 0, 10], [0, .01, 20], [0, .02, None], [0, .03, 40]]])
        self.assertIsNone(value['segments'][0][2][2])
        self.assertEqual(value['height_count'], 3)
        self.assertAlmostEqual(value['distance_m'], 3335.848, places=2)

    def test_height_jump_at_shared_coordinate_is_marked_without_smoothing(self):
        first = [[16, 50, 480], [16, 50.001, 481.7]]
        second = [[16, 50.001, 487.2], [16, 50.002, 490]]
        value = profiles.profile_samples([first, second])
        self.assertTrue(value['has_discontinuities'])
        self.assertEqual(value['segments'][0][-1][2], 481.7)
        self.assertEqual(value['segments'][1][0][2], 487.2)
        self.assertEqual(value['segments'][0][-1][3], value['segments'][1][0][3])
        self.assertEqual(value['point_count'], 4)

    def test_rejects_nonfinite_invalid_and_absent_elevations(self):
        for data in [[], [None], [[[0, 0, None], [0, .01, None]]], [[[0, 0, 10], [0, .01, None]]], [[[0, 0, True], [0, .01, 20]]], [[[181, 0, 10], [0, .01, 20]]], [[[0, 0, float('nan')], [0, .01, 20]]]]:
            with self.subTest(data=data), self.assertRaises(ValueError):
                profiles.profile_samples(data)

    def test_flat_real_samples_are_valid(self):
        value = profiles.profile_samples([[[0, 0, 100], [0, .01, 100]]])
        self.assertEqual(value['min_m'], value['max_m'])

    def test_gpx_preserves_reverse_direction_segments_and_missing_samples(self):
        raw = b'<gpx xmlns="http://www.topografix.com/GPX/1/1"><trk><trkseg><trkpt lon="1" lat="2"><ele>0</ele></trkpt><trkpt lon="1.1" lat="2.1"/></trkseg><trkseg><trkpt lon="3" lat="4"><ele>-10</ele></trkpt><trkpt lon="3.1" lat="4.1"><ele>40</ele></trkpt></trkseg></trk></gpx>'
        result = profiles.source_samples(raw, 'reverse_all')
        self.assertEqual(result[0], [[3.1, 4.1, 40], [3, 4, -10]])
        self.assertEqual(result[1], [[1.1, 2.1, None], [1, 2, 0]])
        with self.assertRaises(ValueError):
            profiles.source_samples(b'<!DOCTYPE gpx><gpx/>', 'none')

    def test_reviewed_assets_match_offline_generator(self):
        generated = profiles.generate()
        self.assertEqual(len(generated), 61)
        for name, content in generated.items():
            self.assertEqual((profiles.OUTPUT/name).read_text(encoding='utf-8'), content)
        rows = [json.loads(content) for name, content in generated.items() if name != 'index.json']
        self.assertEqual(sum(r['height_count'] for r in rows), 11444)
        self.assertTrue(all(r['point_count'] == r['height_count'] for r in rows))

    def test_source_or_geometry_edits_need_review(self):
        original = json.loads(profiles.REVIEW.read_text(encoding='utf-8'))
        for change in ['samples', 'geometry', 'identity', 'source']:
            rows = copy.deepcopy(original)
            if change == 'samples':
                rows[0]['segments'][0][0][2] += 1
            elif change == 'geometry':
                rows[0]['segments'][0][0][0] += .001
                rows[0]['samples_sha256'] = profiles.samples_hash(rows[0]['segments'])
            elif change == 'identity':
                rows[0]['peak_id'] = 999
            else:
                rows[0]['source_semantic_sha256'] = 'changed'
            with tempfile.TemporaryDirectory() as folder:
                path = Path(folder)/'review.json'
                path.write_text(json.dumps(rows), encoding='utf-8')
                with patch.object(profiles, 'REVIEW', path), self.assertRaises(ValueError):
                    profiles.generate()

    def test_catalogue_family_and_source_cannot_be_swapped(self):
        original = json.loads(profiles.REVIEW.read_text(encoding='utf-8'))
        for change in ['wrong_batch', 'unreviewed_batch', 'wrong_gpx', 'wrong_legacy_family']:
            rows = copy.deepcopy(original)
            row = next(r for r in rows if r['peak_slug'] == 'stog-izerski')
            if change == 'wrong_batch':
                row['catalogue_batch'] = 'nonkgp-06'
            elif change == 'unreviewed_batch':
                row['catalogue_batch'] = '../nonkgp-05'
            elif change == 'wrong_legacy_family':
                row['catalogue_batch'] = 'legacy-01'
            else:
                row['source_gpx'] = next(r['source_gpx'] for r in rows if r['peak_slug'] == 'wiezyca')
            with tempfile.TemporaryDirectory() as folder:
                path = Path(folder)/'review.json'
                path.write_text(json.dumps(rows), encoding='utf-8')
                with patch.object(profiles, 'REVIEW', path), self.assertRaises(ValueError):
                    profiles.generate()

    def test_legacy_profiles_match_full_public_geometry_and_original_parents(self):
        path = profiles.ROOT/'docs/catalogue/elevation-profiles/legacy-01/public-binding.json'
        public = json.loads(path.read_text(encoding='utf-8'))
        generated = profiles.generate()
        self.assertEqual(len(public['trails']), 3)
        for trail in public['trails']:
            data = json.loads(generated[trail['slug']+'.json'])
            self.assertEqual(data['peak_id'], trail['peak_id'])
            self.assertEqual(data['gpx_url'], trail['gpx_url'])
            self.assertEqual(data['geometry_source_url'], trail['geometry_source_url'])
            self.assertEqual([[p[:2] for p in s] for s in data['segments']], trail['route_geometry']['coordinates'])
        self.assertEqual(sum(json.loads(generated[t['slug']+'.json'])['height_count'] for t in public['trails']), 1369)

    def test_legacy_source_manifest_cannot_override_canonical_identity_or_policy(self):
        relative = 'docs/catalogue/elevation-profiles/legacy-01/sources.json'
        originals = json.loads((profiles.ROOT/relative).read_text(encoding='utf-8'))
        for change in ['id', 'page', 'gpx', 'policy', 'adaptation', 'fingerprint', 'missing', 'extra']:
            sources = copy.deepcopy(originals)
            row = next(s for s in sources if s['peak_slug'] == 'krivan')
            if change == 'id': row['peak_id'] = 999
            elif change == 'page': row['source_url'] = 'https://example.com/other'
            elif change == 'gpx': row['source_gpx'] = 'https://example.com/other.gpx'
            elif change == 'policy': row['time_policy'] = 'none'
            elif change == 'adaptation': row['adaptation'] = 'reverse_all'
            elif change == 'fingerprint': row['source_semantic_sha256'] = 'a'*64
            elif change == 'missing': sources.pop()
            else: sources.append(copy.deepcopy(row))
            with self.subTest(change=change), tempfile.TemporaryDirectory() as folder:
                root = Path(folder)
                for name in ['docs/catalogue/batch-01/records.json', 'docs/catalogue/foreign-gpx-01/changes.json']:
                    target = root/name
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_bytes((profiles.ROOT/name).read_bytes())
                target = root/relative
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text(json.dumps(sources), encoding='utf-8')
                with patch.object(profiles, 'ROOT', root), self.assertRaises(ValueError):
                    profiles.legacy_parents()

    def test_rehashing_legacy_heights_does_not_bypass_the_source_review(self):
        rows = json.loads(profiles.REVIEW.read_text(encoding='utf-8'))
        row = next(r for r in rows if r['catalogue_batch'] == 'legacy-01')
        row['segments'][0][0][2] += 1
        row['samples_sha256'] = profiles.samples_hash(row['segments'])
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder)/'review.json'
            path.write_text(json.dumps(rows), encoding='utf-8')
            with patch.object(profiles, 'REVIEW', path), self.assertRaisesRegex(ValueError, 'Legacy elevations changed'):
                profiles.generate()

    def test_kgp_public_binding_preserves_every_coordinate_and_both_geometry_types(self):
        public = json.loads((profiles.ROOT/profiles.kgp.FOLDER/'public-binding.json').read_text(encoding='utf-8'))
        self.assertEqual(len(public['trails']), 27)
        self.assertEqual({t['route_geometry']['type'] for t in public['trails']}, {'LineString', 'MultiLineString'})
        generated = profiles.generate()
        for trail in public['trails']:
            data = json.loads(generated[trail['slug']+'.json'])
            geometry = trail['route_geometry']
            coordinates = [geometry['coordinates']] if geometry['type'] == 'LineString' else geometry['coordinates']
            self.assertEqual([[p[:2] for p in s] for s in data['segments']], coordinates)
            self.assertEqual((data['peak_id'], data['gpx_url'], data['geometry_source_url']), (trail['peak_id'], trail['gpx_url'], trail['geometry_source_url']))
        self.assertEqual(sum(json.loads(generated[t['slug']+'.json'])['height_count'] for t in public['trails']), 4595)

    def test_kgp_rehashed_height_or_identity_changes_do_not_bypass_source_review(self):
        original = json.loads(profiles.REVIEW.read_text(encoding='utf-8'))
        for change in ['height', 'identity', 'source', 'family']:
            rows = copy.deepcopy(original)
            row = next(r for r in rows if r['catalogue_batch'] == 'kgp-legacy')
            if change == 'height':
                row['segments'][0][0][2] += 1
                row['samples_sha256'] = profiles.samples_hash(row['segments'])
            elif change == 'identity': row['peak_id'] = 28
            elif change == 'source': row['source_gpx'] = 'https://example.com/other.gpx'
            else: row['catalogue_batch'] = 'legacy-01'
            with self.subTest(change=change), tempfile.TemporaryDirectory() as folder:
                path = Path(folder)/'review.json'
                path.write_text(json.dumps(rows), encoding='utf-8')
                with patch.object(profiles, 'REVIEW', path), self.assertRaises(ValueError):
                    profiles.generate()

    def test_kgp_slices_preserve_reverse_pieces_and_multiple_sources(self):
        a = [[1, 2, 10], [2, 3, 20], [3, 4, 30], [4, 5, 40]]
        b = [[50, 60, 70], [51, 61, 71]]
        steps = [dict(source_url='a', source_segment=0, first_point=3, last_point=1, direction=-1), dict(source_url='b', source_segment=0, first_point=0, last_point=1, direction=1)]
        self.assertEqual(profiles.kgp.select_segments({'a': [a], 'b': [b]}, steps), [[a[3], a[2], a[1]], b])
        for key, value in [('source_url', 'unknown'), ('source_segment', -1), ('source_segment', True), ('source_segment', 1), ('first_point', 4), ('last_point', -1), ('direction', 1), ('direction', 0)]:
            changed = copy.deepcopy(steps)
            changed[0][key] = value
            with self.subTest(key=key, value=value), self.assertRaises(ValueError):
                profiles.kgp.select_segments({'a': [a], 'b': [b]}, changed)

    def test_slaskie_export_policy_keeps_elevations_attribution_and_real_point_times(self):
        raw = b'<gpx xmlns="http://www.topografix.com/GPX/1/1" creator="phpGPX/1.0RC5"><metadata><time>2026-11-29T10:00:00+00:00</time><desc>Credit</desc></metadata><trk><trkseg><trkpt lon="1" lat="2"><ele>100</ele><time>2026-11-29T10:00:00+00:00</time></trkpt></trkseg></trk></gpx>'
        fingerprint = profiles.kgp.source_fingerprint(raw, 'slaskie_export_times')
        shifted = raw.replace(b'10:00:00', b'11:00:00')
        self.assertEqual(fingerprint, profiles.kgp.source_fingerprint(shifted, 'slaskie_export_times'))
        for before, after in [(b'<ele>100', b'<ele>101'), (b'Credit', b'Other credit'), (b'lon="1"', b'lon="1.1"')]:
            self.assertNotEqual(fingerprint, profiles.kgp.source_fingerprint(raw.replace(before, after), 'slaskie_export_times'))
        for value in [raw.replace(b'10:00:00', b'10:00:01', 1), raw.replace(b'phpGPX/1.0RC5', b'other')]:
            with self.assertRaises(ValueError):
                profiles.kgp.source_fingerprint(value, 'slaskie_export_times')

    def test_kgp_manifest_cannot_override_original_review_sources_or_policies(self):
        kgp = profiles.kgp
        canonical = kgp.canonical(profiles.ROOT)
        path = profiles.ROOT/kgp.FOLDER/'sources.json'
        originals = json.loads(path.read_text(encoding='utf-8'))
        read_text = Path.read_text
        for change in ['id', 'original_review', 'gpx', 'secondary_source', 'slice_source', 'policy', 'missing', 'duplicate']:
            sources = copy.deepcopy(originals)
            row = sources[0]
            if change == 'id': row['peak_id'] = 999
            elif change == 'original_review': row['review_sha256'] = 'a'*64
            elif change == 'gpx': row['source_gpx'] = 'https://example.com/other.gpx'
            elif change == 'secondary_source': sources[-1]['files'][-1]['url'] = 'https://example.com/other.gpx'
            elif change == 'slice_source': row['steps'][0]['source_url'] = 'https://example.com/other.gpx'
            elif change == 'policy': row['files'][0]['time_policy'] = 'slaskie_export_times'
            elif change == 'missing': sources.pop()
            else: sources.append(copy.deepcopy(row))
            def read(file, *args, **kwargs):
                return json.dumps(sources) if file == path else read_text(file, *args, **kwargs)
            with self.subTest(change=change), patch.object(kgp, 'canonical', return_value=canonical), patch.object(Path, 'read_text', read), self.assertRaises(ValueError):
                kgp.parents(profiles.ROOT)
