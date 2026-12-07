# Parcourt tout le site local (plan de site + liens découverts) et enregistre le HTML
import re, urllib.request, urllib.error, json, sys, os, hashlib, html
from concurrent.futures import ThreadPoolExecutor
B = 'http://localhost:3123'
OUT = os.path.dirname(os.path.abspath(__file__)) + '/html'
os.makedirs(OUT, exist_ok=True)
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
opener = urllib.request.build_opener(NoRedirect)
def fetch(p):
    try:
        r = opener.open(urllib.request.Request(B + urllib.request.quote(p, safe="/%?=&:,+~@!$'()*;"), headers={'User-Agent': 'AuditLocal'}), timeout=90)
        return r.status, r.headers.get('Content-Type', ''), r.read(), None
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get('Content-Type', ''), b'', e.headers.get('Location')
    except Exception as e:
        return 0, '', b'', str(e)[:80]
sm = fetch('/sitemap.xml')[2].decode()
plan = [re.sub(r'^https://allonuisibleidf\.fr', '', u) or '/' for u in re.findall(r'<loc>([^<]+)', sm)]
plan = [html.unescape(u) for u in plan]
vus = {}; file = list(dict.fromkeys(plan)); pos = 0
def traite(p):
    st, ct, body, extra = fetch(p)
    liens = []
    if st == 200 and 'text/html' in ct:
        t = body.decode('utf-8', 'replace')
        open(f'{OUT}/{hashlib.md5(p.encode()).hexdigest()}.html', 'w').write(t)
        liens = sorted(set(html.unescape(x).split('#')[0].split('?')[0] for x in re.findall(r'<a[^>]+href="(/[^"]*)"', t)))
        liens = [(l.rstrip('/') or '/') for l in liens if not l.startswith('//')]
    return p, st, ct, extra, liens
while pos < len(file):
    lot = file[pos:pos + 400]; pos += len(lot)
    with ThreadPoolExecutor(10) as ex:
        for p, st, ct, extra, liens in ex.map(traite, lot):
            vus[p] = {'st': st, 'ct': ct, 'extra': extra, 'liens': liens}
            for l in liens:
                if l not in vus and l not in file: file.append(l)
    print(pos, '/', len(file), flush=True)
json.dump({'plan': plan, 'pages': vus}, open(os.path.dirname(OUT) + '/crawl.json', 'w'))
print('plan', len(plan), 'pages vues', len(vus), 'hors plan', len([p for p in vus if p not in set(plan)]))
print('non 200 :', [(p, v['st'], v['extra']) for p, v in vus.items() if v['st'] != 200][:80])
