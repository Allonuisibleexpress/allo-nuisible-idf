"""Phrases communes des anciennes fiches punaises (lib/refonte-punaises.ts), 23/12/2026.
  python3 repet.py                  : bilan (part de texte répété par ville)
  python3 repet.py liste <slug>     : phrases à réécrire, numérotées, avec la section et le nombre de villes qui les partagent
  python3 repet.py verif <slug>...  : contrôle les réécritures repet/<slug>.json  {"12": "nouvelle phrase", ...}
  python3 repet.py appliquer <slug>... : remplace dans lib/refonte-punaises.ts (un seul processus à la fois)"""
import re, sys, os, json, glob, collections
H = os.path.dirname(os.path.abspath(__file__)); F = os.path.abspath(H + '/../../../lib/refonte-punaises.ts'); D = H + '/repet/'
t = open(F, encoding='utf-8').read()
P = [(m.group(1), m.start()) for m in re.finditer(r"\n  '?([a-z0-9-]+)'?: \{\n    maj:", t)]
fin = P[-1][1] + t[P[-1][1]:].find('\n  },\n')
B = {s: (a, P[i + 1][1] if i + 1 < len(P) else fin) for i, (s, a) in enumerate(P)}
W = lambda x: re.findall(r'\w+', re.sub(r'\]\([^)]*\)', ']', x).lower())
G = lambda w: [tuple(w[i:i + 8]) for i in range(len(w) - 7)]
CH = re.compile(r"(?m)(?:^|[\[{,:(]) *'((?:[^'\\\n]|\\.)*)'")
def phrases(s):
    a, b = B[s]
    for m in CH.finditer(t, a, b):
        q = m.group(1)
        if q.startswith(('http', '/')) or re.search(r'CC BY|Wikimedia|Insee|Légifrance', q): continue
        i = m.start(1)
        for p in re.finditer(r'.+?(?:[.?!](?=\s|$)|$)', q):
            x = p.group(0).strip()
            if len(W(x)) >= 8:
                j = i + p.start() + (len(p.group(0)) - len(p.group(0).lstrip())); yield j, x
TOUT = {s: list(phrases(s)) for s in B}
cnt = collections.Counter()
for s, L in TOUT.items(): cnt.update({g for _, p in L for g in G(W(p))})
def part(p, moi=1):  # part des suites de 8 mots déjà présentes dans une autre ville, nombre de villes
    g = G(W(p)); return (sum(cnt[x] > moi for x in g) / len(g), max(cnt[x] for x in g)) if g else (0, 0)
def repetees(s):
    f = D + s + '.liste'  # liste figée à la première lecture : la numérotation ne bouge plus quand une autre ville est appliquée
    if os.path.exists(f):
        R = []; c = B[s][0]
        for p, n in json.load(open(f, encoding='utf-8')):
            j = t.find(p, c, B[s][1]); assert j >= 0, (s, 'phrase introuvable', p[:60]); R.append((j, p, n)); c = j + len(p)
        return R
    return [(j, p, n) for j, p in TOUT[s] for r, n in [part(p)] if r >= .35 and n >= 3]
def section(j):
    a = t[:j]; k = re.findall(r"\n {4,8}(\w+): [\[{]", a[-60000:]); return k[-1] if k else '?'
INTERDIT = r"souvent|la plupart|nombreu|beaucoup|fréquent|majorit|presque toujours|\btant d|volontiers|autant d|tenue de ville|prix ferme|pas un euro de plus|jour même|naturel|non toxique|sans danger|—|–|['\"\\]|\bbio\b"
def verif(s):
    f = D + s + '.json'
    if not os.path.exists(f): return [f'{s} : pas de fichier']
    N = json.load(open(f, encoding='utf-8')); R = repetees(s); E = []
    for i, (j, p, n) in enumerate(R, 1):
        x = N.get(str(i))
        if not x: E.append(f'{i} manquante'); continue
        m = re.search(INTERDIT, x, re.I)
        if m: E.append(f'{i} mot ou signe interdit « {m.group(0)} »')
        if sorted(re.findall(r'\]\(([^)]*)\)', p)) != sorted(re.findall(r'\]\(([^)]*)\)', x)): E.append(f'{i} liens modifiés')
        a, b = set(re.findall(r'\d+', re.sub(r'\]\([^)]*\)', '', p))), set(re.findall(r'\d+', re.sub(r'\]\([^)]*\)', '', x)))
        if b - a: E.append(f'{i} chiffre ajouté {sorted(b - a)}')
        if x.count('**') % 2: E.append(f'{i} gras mal fermé')
        if p[-1] in '.?!' and x[-1] not in '.?!': E.append(f'{i} ponctuation finale')
        l, k = len(W(p)), len(W(x))
        if k < l * .7: E.append(f'{i} trop court ({k} mots pour {l})')
        r, n2 = part(x, 0)
        if r > .25: E.append(f'{i} encore commun à {n2} ville(s) : {x[:80]}')
        g = {y for y in G(W(x))}
        for s2, M in AUTRES.items():
            if s2 != s and len(g) and len(g & M) / len(g) > .3: E.append(f'{i} trop proche de la réécriture de {s2}'); break
    return E
def autres(lot=None):  # à l'application : seulement les villes déjà faites et le lot (premier arrivé, premier servi)
    A = {}
    for f in glob.glob(D + '*.json') + glob.glob(D + 'fait/*.json'):
        if lot is not None and '/fait/' not in f and os.path.basename(f)[:-5] not in lot: continue
        try: A[os.path.basename(f)[:-5]] = {g for x in json.load(open(f, encoding='utf-8')).values() for g in G(W(x))}
        except Exception as e: print('illisible', f, e)
    return A
a = sys.argv[1:]
if not a:
    X = {s: (sum(len(W(p)) for _, p in TOUT[s]), sum(len(W(p)) for _, p, _ in repetees(s)), len(repetees(s))) for s in B}
    print(len(X), 'villes ;', sum(x[1] for x in X.values()), 'mots à réécrire ;', sum(x[2] for x in X.values()), 'phrases')
    for s, (m, r, n) in sorted(X.items(), key=lambda z: -z[1][1])[:15]: print(f'  {s} : {r}/{m} mots, {n} phrases')
elif a[0] == 'liste':
    for s in a[1:]:
        print('##', s); R = repetees(s)
        if not os.path.exists(D + s + '.liste'): json.dump([(p, n) for _, p, n in R], open(D + s + '.liste', 'w', encoding='utf-8'), ensure_ascii=False)
        for i, (j, p, n) in enumerate(repetees(s), 1): print(f'{i} [{section(j)}, {n} villes] {p}')
elif a[0] == 'verif':
    AUTRES = autres(); k = 0
    for s in a[1:]:
        E = verif(s); k += len(E); print(s, ':', 'OK' if not E else 'ERREURS'); [print('   ', e) for e in E]
    sys.exit(bool(k))
elif a[0] == 'appliquer':
    AUTRES = autres(a[1:]); C = []
    for s in a[1:]:
        E = verif(s)
        if E: sys.exit(f'{s} : {E[:3]}')
        N = json.load(open(D + s + '.json', encoding='utf-8'))
        for i, (j, p, n) in enumerate(repetees(s), 1): assert t[j:j + len(p)] == p; C.append((j, len(p), N[str(i)]))
        os.makedirs(D + 'fait', exist_ok=True)
    for j, l, x in sorted(C, reverse=True): t = t[:j] + x + t[j + l:]
    open(F, 'w', encoding='utf-8').write(t); [os.replace(D + s + e, D + 'fait/' + s + e) for s in a[1:] for e in ('.json', '.liste')]
    print(len(C), 'phrases remplacées dans', len(a) - 1, 'villes')
