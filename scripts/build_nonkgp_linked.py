"""Render the reviewed trail and trailhead cards with externally hosted GPX."""
import argparse
import json

from build_nonkgp_09 import ROOT, render_package


def generate(check):
    for key in ('nonkgp-12', 'nonkgp-13', 'nonkgp-14'):
        folder = ROOT / 'docs/catalogue' / key
        manifest = json.loads((folder / 'manifest.json').read_text(encoding='utf-8'))
        for filename, contents in render_package(manifest, key, 'Added reviewed route and trailhead cards').items():
            path = folder / filename
            if check:
                if path.read_bytes() != contents.encode('ascii'):
                    raise SystemExit(f'Regenerate {path}')
            else:
                path.write_bytes(contents.encode('ascii'))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    generate(parser.parse_args().check)
