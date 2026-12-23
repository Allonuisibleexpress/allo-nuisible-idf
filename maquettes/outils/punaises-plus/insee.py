"""Fiches Insee « dossier complet » des villes punaises (23/12/2026) : télécharge (cache) puis écrit insee.json.
Usage : python3 insee.py [secondes max]. Reprend où il s'est arrêté ; l'Insee répond parfois 500, on réessaie."""
import re, html, json, os, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../../..')
C = '/private/tmp/claude-501/s/164254526589/scratchpad/insee/'; T0 = time.time(); MAX = int(sys.argv[1]) if len(sys.argv) > 1 else 100
t = open(R + '/lib/refonte-punaises.ts', encoding='utf-8').read()
slugs = re.findall(r"\n  '?([a-z0-9-]+)'?: \{\n    maj:", t)
K = dict(re.findall(r'"([a-z0-9-]+)": "(\d+)"', open(R + '/lib/codes-insee.ts').read()))
for s, g in json.load(open(H + '/../refonte-familles/geo.json')).items(): K.setdefault(s, g['code'])
for n in range(1, 21): K[f'paris-{n}'] = str(75100 + n)
K.update(json.load(open(H + '/codes-plus.json')))  # geo.api.gouv.fr
manque = [s for s in slugs if s not in K and s != 'la-defense']
if manque:  # le code est dans la source Insee déjà citée par la page
    pos = {s: re.search(r"\n  '?%s'?: \{\n    maj:" % re.escape(s), t).start() for s in slugs}; ordre = sorted(pos.values()) + [len(t)]
    for s in manque:
        b = t[pos[s]:ordre[ordre.index(pos[s]) + 1]]; m = re.search(r'geo=COM-(\d{5})', b)
        if m: K[s] = m[1]
print('sans code', [s for s in slugs if s not in K])
def tab(x, nom):  # lignes d'un tableau : [[cellules]]
    m = re.search(r'<table[^>]*>(?:(?!</table>).)*?' + re.escape(nom) + r'.*?</table>', x, re.S) or re.search(re.escape(nom) + r'(?:(?!<table).)*<table.*?</table>', x, re.S)
    if not m: return []
    c = lambda z: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', z))).replace('\u202f', ' ').strip()
    return [[c(z) for z in re.findall(r'<t[hd][^>]*>(.*?)</t[hd]>', r, re.S)] for r in re.findall(r'<tr.*?</tr>', m[0], re.S)]
TABS = {'categories': 'LOG T1 -', 'types': 'LOG T3 -', 'pieces': 'LOG T5 -', 'construction': 'LOG T8 -', 'emmenagement': 'LOG T9 -', 'statut': 'LOG T10 -', 'menages': 'FAM T1 -', 'hotels': 'TOU T1 -', 'hebergements': 'TOU T3 -', 'population': 'POP T1 -'}
DEPS = dict(zip('seine-et-marne yvelines essonne hauts-de-seine seine-saint-denis val-de-marne val-d-oise paris'.split(), '77 78 91 92 93 94 95 75'.split()))
for d, n in DEPS.items(): K['dep-' + d] = 'DEP-' + n
def lire(f):
    x = open(f, encoding='utf-8').read() if os.path.exists(f) else ''
    if '<table' not in x: return None
    i = x.rfind('POP T1 -', 0, x.find('<table')); return {k: tab(x[max(0, i):], n) for k, n in TABS.items()}
PETITES = {'92047'}  # Marnes-la-Coquette : l'Insee ne publie pas le tableau des ménages (moins de 2 000 habitants)
def complet(d, code=''):  # l'Insee sert parfois une page avec des cases vides ou « nd » : on la refuse
    if not d or any(not v for k, v in d.items() if not (k == 'menages' and code in PETITES)): return False
    m = {'categories': 5, 'types': 5, 'pieces': 7, 'construction': 7, 'emmenagement': 7, 'statut': 7, 'menages': 11, 'hotels': 8, 'population': 9}
    if code in PETITES: m.pop('menages')
    if any(len(d[k]) < n for k, n in m.items()): return False
    return not any(c in ('nd', '') for k in m if k != 'statut' for l in d[k] for c in l) and not any(c in ('nd', '') for l in d['statut'][1:] for c in l)
def dl(s):
    f = C + K[s] + '.html'
    if complet(lire(f), K[s]): return
    for k in range(40):
        if time.time() - T0 > MAX: return
        try:
            b = urllib.request.urlopen(urllib.request.Request('https://www.insee.fr/fr/statistiques/2011101?geo=' + ('' if K[s].startswith('DEP') else 'COM-') + K[s], headers={'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'fr'}), timeout=30).read()
            if len(b) > 200000:
                open(f + '.tmp', 'wb').write(b)
                if complet(lire(f + '.tmp'), K[s]): os.replace(f + '.tmp', f); return
        except Exception: pass
        time.sleep(20)
L = ['dep-' + d for d in DEPS] + [s for s in slugs if s in K]
with ThreadPoolExecutor(4) as e: list(e.map(dl, L))
D = {}
for s in L:
    d = lire(C + K[s] + '.html')
    if complet(d, K[s]): D[s] = {'code': K[s], **d}
json.dump(D, open(H + '/insee.json', 'w'), ensure_ascii=False)
print(len(D), '/', len(L), 'fiches complètes ; manquent :', [s for s in L if s not in D])
