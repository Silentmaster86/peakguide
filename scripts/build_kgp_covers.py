"""Render standalone Supabase SQL files from the reviewed peak cover manifest."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('batch', nargs='?', default='kgp-covers-01', choices=('kgp-covers-01', 'kgp-covers-02', 'nonkgp-covers-01', 'nonkgp-covers-02', 'nonkgp-covers-03', 'nonkgp-covers-04', 'nonkgp-covers-05'))
batch = parser.parse_args().batch
nonkgp = batch.startswith('nonkgp-')
wrong_membership = 'p.is_korona is not false' if nonkgp else 'p.is_korona is not true'
membership = 'p.is_korona is false' if nonkgp else 'p.is_korona'
PACKAGE = ROOT / 'docs/catalogue' / batch
RECORDS = json.loads((PACKAGE / 'records.json').read_text())
FIELDS = [key for key in RECORDS[0] if key.startswith('cover_image_')]
MANIFEST = json.dumps(RECORDS, ensure_ascii=True, separators=(',', ':'))
TARGET = "e - 'id' - 'slug' - 'range_id'"
ACTUAL = "jsonb_build_object(" + ", ".join(f"'{field}', p.{field}" for field in FIELDS) + ")"

verify = f"""-- Read-only. Status for every expected peak, including missing identities.
with expected as (select value e from jsonb_array_elements($covers${MANIFEST}$covers$))
select e->>'slug' as peak_slug,
  case when p.id is null or p.active is not true or {wrong_membership}
         or p.slug is distinct from e->>'slug' or p.range_id is distinct from (e->>'range_id')::bigint then 'conflict'
       when {ACTUAL} = ({TARGET}) then 'applied'
       when jsonb_strip_nulls({ACTUAL}) = '{{}}'::jsonb then 'ready'
       else 'conflict' end as cover_status
from expected left join public.peaks p on p.id = (e->>'id')::bigint
order by peak_slug;
"""
(PACKAGE / 'verify.sql').write_text(verify)

for apply in [True, False]:
    action = 'apply' if apply else 'rollback'
    assign = ',\n        '.join(f"{f} = " + (f"e->>'{f}'" if apply else "null") for f in FIELDS)
    guard = """if receipt is not null then
        if actual <> expected then raise exception 'Cover changed: %', e->>'slug'; end if;
        continue;
      end if;
      if jsonb_strip_nulls(actual) <> '{}'::jsonb then raise exception 'Cover already populated: %', e->>'slug'; end if;""" if apply else """if actual <> expected then raise exception 'Cover changed: %', e->>'slug'; end if;"""
    finish = f"""insert into peakguide_private.catalogue_batch_receipts(batch_key,snapshot)
    values ('{batch}', manifest) on conflict (batch_key) do nothing;""" if apply else f"""delete from peakguide_private.catalogue_batch_receipts where batch_key = '{batch}';"""
    sql = f"""-- Uses the private receipt table installed by earlier catalogue packages.
begin;
set local lock_timeout = '5s';
do $batch$
declare
  manifest constant jsonb := $covers${MANIFEST}$covers$;
  e jsonb;
  receipt jsonb;
  expected jsonb;
  actual jsonb;
begin
  perform pg_advisory_xact_lock(251122, 4);
  select snapshot into receipt from peakguide_private.catalogue_batch_receipts
    where batch_key = '{batch}' for update;
  if receipt is not null and receipt <> manifest then raise exception 'Different cover package receipt'; end if;
  {'' if apply else 'if receipt is null then return; end if;'}
  for e in select value from jsonb_array_elements(manifest) order by (value->>'id')::bigint loop
    expected := {TARGET};
    select {ACTUAL} into strict actual
      from public.peaks p where p.id = (e->>'id')::bigint and p.slug = e->>'slug'
      and p.range_id = (e->>'range_id')::bigint and p.active and {membership} for update;
    {guard}
    update public.peaks set
        {assign}
      where id = (e->>'id')::bigint;
  end loop;
  {finish}
end;
$batch$;
commit;
"""
    (PACKAGE / f'{action}.sql').write_text('\n'.join(line.rstrip() for line in sql.splitlines()) + '\n')
