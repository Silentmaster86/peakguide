"""Build an owner-only atomic import/rollback of prepared batches 07, 08 and 09."""
import argparse
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
FOLDER=ROOT/'docs/catalogue/nonkgp-07-09'
KEYS=['nonkgp-07','nonkgp-08','nonkgp-09']

def transaction_body(key,name):
    lines=(ROOT/'docs/catalogue'/key/name).read_text(encoding='ascii').splitlines()
    assert lines.count('begin;')==lines.count('commit;')==1
    assert lines[-1]=='commit;'
    return '\n'.join(line for line in lines if line not in ('begin;','commit;'))

def generate(batch_keys=KEYS, transaction_note='all three packages', verification_note='8 rows: nonkgp-07 (2), nonkgp-08 (4), nonkgp-09 (2).'):
    files={}
    for name,keys in [('apply.sql',batch_keys),('rollback.sql',list(reversed(batch_keys)))]:
        files[name]='-- Owner only. Read README.md; this is ONE transaction for '+transaction_note+'.\nbegin;\n'+'\n'.join(transaction_body(key,name)for key in keys)+'\ncommit;\n'
    queries=[]
    for key in batch_keys:
        text=(ROOT/'docs/catalogue'/key/'verify.sql').read_text(encoding='ascii')
        query=text[text.index('with manifest'):].strip().removesuffix(';')
        queries.append("select '"+key+"'::text batch_key, v.* from ("+query+") v")
    files['verify.sql']='-- Read only: '+verification_note+'\nselect * from (\n'+'\nunion all\n'.join(queries)+'\n) reviewed order by batch_key,peak_slug;\n'
    return files

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--check',action='store_true');args=parser.parse_args()
    for name,text in generate().items():
        assert text.isascii();path=FOLDER/name
        if args.check:assert path.read_text(encoding='ascii')==text,'Regenerate '+str(path.relative_to(ROOT))
        else:FOLDER.mkdir(exist_ok=True);path.write_text(text,encoding='ascii')
    print('Checked'if args.check else'Generated','atomic nonkgp-07 + nonkgp-08 + nonkgp-09')

if __name__=='__main__':main()
