"""Fiche de travail d'un département : python3 infos_dep.py <dep>   (ex. yvelines)"""
import sys, os, re, json, html, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../../..'); d = sys.argv[1]
N = dict(zip('seine-et-marne yvelines essonne hauts-de-seine seine-saint-denis val-de-marne val-d-oise paris'.split(), '77 78 91 92 93 94 95 75'.split()))[d]
I = json.load(open(H + '/insee.json')); D = I.get('dep-' + d)
print('#', d, N)
for k, v in (D or {}).items():
    if k != 'code': print(f'\n[{k}]'); [print(' | '.join(l)) for l in v]
t = open(R + '/lib/refonte-punaises.ts', encoding='utf-8').read()
P = [(m.start(), m[1]) for m in re.finditer(r"\n  '?([a-z0-9-]+)'?: \{\n    maj:", t)] + [(len(t), '')]
E = {P[i][1]: t[P[i][0]:P[i + 1][0]] for i in range(len(P) - 1)}
C = json.load(open(R + '/maquettes/outils/refonte-familles/geo.json'))
sm = [s for s in E if (I.get(s, {}).get('code') or C.get(s, {}).get('code') or '')[:2] == N]
print('\n## VILLES : slug | appartements % | locataires % | installés < 2 ans % | 1 pièce % | hôtels (chambres)   (Insee RP 2023, hôtels 01/01/2026)')
g = lambda s, k, l, c: next((x[c] for x in I[s][k] if x[0] == l), '?')
for s in sm:
    if s in I: print(s, '|', g(s, 'types', 'Appartement', 6), '|', g(s, 'statut', 'Locataire', 6), '|', g(s, 'emmenagement', 'Depuis moins de 2 ans', 2), '|', g(s, 'pieces', '1 pièce', 6), '|', g(s, 'hotels', 'Ensemble', 1), f"({g(s, 'hotels', 'Ensemble', 2)})")
print('\n## PHOTOS UTILISABLES (une ou deux par ville ; crédits vérifiés)')
for s in sm:
    for m in list(re.finditer(r"src: '(/villes/[^']+)', alt: '([^']*)', legende: '[^']*', credit: '([^']*)', licence: '([^']*)', page: ([^}]*?) \}", E[s]))[:2]:
        print(s, '|', m[1].split('/')[-1], '| alt:', m[2], '| crédit:', m[3], '| licence:', m[4], '| page:', m[5].replace("W + '", "'https://commons.wikimedia.org/wiki/File:"))
print('\n## FAITS LOCAUX VÉRIFIÉS (accroche et quartiers des pages ville)')
for s in sm[:30]: print(s, ':', (re.search(r"accroche: '([^']*)'", E[s]) or ['', ''])[1])
b = urllib.request.urlopen('http://localhost:3140/punaises-de-lit/' + d, timeout=100).read().decode()
m = re.search(r'<main.*</main>', re.sub(r'<(script|style|svg).*?</\1>', ' ', b, flags=re.S), re.S)[0]
print('\n## PAGE ACTUELLE (texte)\n', re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', m)))[:14000])
u = open(H + '/../refonte-familles/urls.txt').read().split()
print('\n## LIENS PERMIS :', ' '.join(x for x in sorted(u) if x.endswith('/' + d) or (x.startswith('/punaises-de-lit/') and x.split('/')[-1] in sm)), ' '.join(x for x in sorted(u) if re.search(r'punaise|cryog|vapeur-seche|piqure', x) and not x.startswith('/punaises-de-lit/')))
