import json, urllib.request, urllib.parse, urllib.error, collections, time, ssl, sys
from concurrent.futures import ThreadPoolExecutor
a = json.load(open('audit.json')); ext = a['ext']
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', 'Accept-Language': 'fr', 'Accept': 'text/html,*/*'}
WIKI = ('commons.wikimedia.org', 'fr.wikipedia.org', 'en.wikipedia.org')
ctx = ssl.create_default_context()
def verifie(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=15, context=ctx); return r.status
    except urllib.error.HTTPError as e: return e.code
    except Exception as e: return 'ERR ' + str(e)[:50]
par = collections.defaultdict(list)
for u in ext:
    h = urllib.parse.urlparse(u).netloc
    if h not in WIKI and h != 'wa.me': par[h].append(u)
def domaine(item):
    h, l = item; out = {}; echecs = 0
    for i, u in enumerate(l):
        s = verifie(u); out[u] = s
        echecs = echecs + 1 if s != 200 else 0
        if echecs >= 4 and i < 6:   # le site refuse les robots : inutile d'insister
            for v in l[i + 1:]: out[v] = 'NON VERIFIE (site qui bloque les robots : ' + str(s) + ')'
            break
        time.sleep(0.15)
    return out
etat = {}
with ThreadPoolExecutor(16) as ex:
    for out in ex.map(domaine, par.items()): etat.update(out)
json.dump(etat, open('externes.json', 'w'), ensure_ascii=False, indent=0)
ko = {u: s for u, s in etat.items() if s != 200}
print('vérifiés', len(etat), 'OK', len(etat) - len(ko))
c = collections.Counter((urllib.parse.urlparse(u).netloc, str(s)[:45]) for u, s in ko.items())
for k, v in c.most_common(60): print(v, k)
print('--- détail 404/410')
for u, s in ko.items():
    if s in (404, 410): print(s, u, ext[u][:2])
