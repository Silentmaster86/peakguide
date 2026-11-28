import hashlib
import json
import unittest
import build_nonkgp_09 as batch
import build_nonkgp_07_09 as grouped
import build_elevation_profiles as profiles


class NonKgp09Test(unittest.TestCase):
    def test_exact_source_scopes_and_segment_boundaries(self):
        expected = {'trojak-zlote': (3.6,333,85,160,1,[16.871686,50.346036],[16.911616,50.338591]),
                    'ptasia-kopa': (3.84,346,110,110,9,[16.28418943,50.77117233],[16.302657,50.786529])}
        reviews = {r['peak_slug']:r for r in json.loads((batch.FOLDER/'geometry-review.json').read_text())}
        for row in batch.payload()['records']:
            if row['kind'] != 'trail': continue
            b=row['body'];km,gain,minutes,count,segments,first,last=expected[b['peak_slug']]
            lines=b['route_geometry']['coordinates'];review=reviews[b['peak_slug']]
            self.assertEqual((b['distance_km'],b['elevation_gain_m'],b['time_min']),(km,gain,minutes))
            self.assertEqual((sum(map(len,lines)),len(lines),lines[0][0],lines[-1][-1]),(count,segments,first,last))
            self.assertTrue(all(a[-1]==b[0] for a,b in zip(lines,lines[1:])))
            self.assertEqual(hashlib.sha256(json.dumps(lines,separators=(',',':')).encode()).hexdigest(),review['coordinates_sha256'])
            self.assertEqual(b['gpx_url'],review['source_gpx']);self.assertIsNone(b['difficulty'])
        self.assertEqual(reviews['ptasia-kopa']['time_policy'],'none')
        self.assertIn('/item/gpx/2872',reviews['ptasia-kopa']['source_gpx'])

    def test_poi_markers_preserve_source_precision_and_scopes(self):
        data=batch.payload();self.assertEqual({p['id']for p in data['peaks']},{45,51})
        pois={r['body']['peak_slug']:r['body']for r in data['records']if r['kind']=='poi'}
        self.assertEqual((pois['trojak-zlote']['latitude'],pois['trojak-zlote']['longitude']),(50.338593,16.911168))
        self.assertEqual(pois['trojak-zlote']['type_slug'],'viewpoint')
        self.assertEqual((pois['ptasia-kopa']['latitude'],pois['ptasia-kopa']['longitude']),(50.771172,16.284189))
        self.assertEqual(pois['ptasia-kopa']['type_slug'],'trailhead')
        self.assertTrue(all(p['trail_id'] is None for p in pois.values()))
        self.assertIn('pobliskim węźle',pois['trojak-zlote']['i18n']['pl']['tips'])
        self.assertTrue(all(set(r['body']['i18n'])=={'en','pl','ua','zh'} for r in data['records']))

    def test_profiles_use_all_270_source_heights_in_ten_segments(self):
        rows=[r for r in json.loads(profiles.REVIEW.read_text())if r['catalogue_batch']=='nonkgp-09']
        self.assertEqual(len(rows),2);self.assertEqual(sum(sum(map(len,r['segments']))for r in rows),270)
        self.assertEqual(sum(len(r['segments'])for r in rows),10)
        generated=profiles.generate()
        for r in rows:
            profile=json.loads(generated[r['trail_slug']+'.json'])
            self.assertEqual(profile['height_count'],profile['point_count'])
            self.assertEqual([[p[:3]for p in line]for line in profile['segments']],r['segments'])
            self.assertEqual(profile['has_discontinuities'],r['peak_slug']=='ptasia-kopa')

    def test_owner_paste_is_one_transaction_and_keeps_old_batches(self):
        for folder,files in [(batch.FOLDER,batch.generate()),(grouped.FOLDER,grouped.generate())]:
            for name,text in files.items():
                self.assertTrue(text.isascii());self.assertEqual(text,(folder/name).read_text(encoding='ascii'))
                self.assertNotIn('update public.peaks',text.lower())
        for name in ['apply.sql','rollback.sql']:
            text=grouped.generate()[name];lines=text.splitlines()
            self.assertEqual(lines.count('begin;'),1);self.assertEqual(lines.count('commit;'),1)
            keys=['07','08','09']if name=='apply.sql'else['09','08','07']
            positions=[text.index("batch_key='nonkgp-"+key+"'")for key in keys]
            self.assertEqual(positions,sorted(positions))
        raw=(batch.FOLDER/'records.json').read_text()
        for broken in ['\ufffd','Ð','ï¼','Ã³','Å‚']:self.assertNotIn(broken,raw)


if __name__=='__main__':unittest.main()
