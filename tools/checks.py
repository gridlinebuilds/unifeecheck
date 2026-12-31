# Builds checks.js from the log of every university checked: python3 tools/checks.py path/to/log.jsonl
# checks.js says where each fee and deadline was confirmed, and holds the corrections that a university's own page makes to the Common App table.
import json, pathlib, sys, collections

here = pathlib.Path(__file__).resolve().parent.parent
rows = [json.loads(l) for l in open(sys.argv[1], encoding='utf8') if l.strip()]
fixes = json.load(open(pathlib.Path(sys.argv[1]).with_name('fixes.json'), encoding='utf8'))

def day(at):  # the day in India, where the checks are logged
    import datetime as D
    d = D.datetime.fromisoformat(at.replace('Z', '+00:00')) + D.timedelta(hours=5, minutes=30)
    return f'{d.day} {d:%b %Y}'

out, seen = [], collections.Counter()
for r in rows:
    f = r['fu'] if r['fee'] in ('ok', 'fix') else ''
    d = r['du'] if r['date'] in ('ok', 'fix') else ''
    none = ('n' if r['date'] == 'nc' else '') + ('f' if r['fee'] == 'nc' else '')
    seen['fee' if f else 'nofee'] += 1; seen['date' if d else 'nodate'] += 1
    if not f and not d and not none:
        continue
    out.append('|'.join([r['id'], day(r['at']), f, '=' if d == f and d else d, none]).rstrip('|'))
js = '''// Where each fee and deadline was confirmed. Made by tools/checks.py from the log of checks, do not edit by hand.
// Official services that set or publish the same fee or dates for many universities: [name, fee page, date page, day read]
const SERVICE=''' + json.dumps(json.load(open(pathlib.Path(sys.argv[1]).with_name('services.json'), encoding='utf8')), ensure_ascii=False, separators=(',', ':')) + ''';
// Test prices read on the official test sites: test.country or test: [site, page, day]
const PRICED=''' + json.dumps(json.load(open(pathlib.Path(sys.argv[1]).with_name('tests.json'), encoding='utf8')), ensure_ascii=False, separators=(',', ':')) + ''';
// One row for each university whose own pages were read: id | day | page with the fee | page with the deadline, = if it is the same page | n if no date is confirmed anywhere, f if no fee is
const SEEN=Object.fromEntries(`
''' + '\n'.join(out) + '''
`.trim().split('\\n').map(r=>{const[i,on,f,d,n]=r.split('|');return[i,{on,f:f||'',d:d=='='?f:d||'',none:/n/.test(n||''),nofee:/f/.test(n||'')}]}));
// What a university's own page says wins over the Common App table.
const FIXES=''' + json.dumps(fixes, ensure_ascii=False, separators=(',', ':')).replace('},"', '},\n"') + ''';
for(const[i,x]of Object.entries(FIXES))Object.assign(BY[i],x);
'''
(here / 'checks.js').write_text(js, encoding='utf8')
print(len(out), 'rows', dict(seen), len(fixes), 'fixes', len(js), 'bytes')
