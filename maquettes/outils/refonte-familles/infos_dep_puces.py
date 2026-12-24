"""Fiche de travail d'une page puces + département : python3 maquettes/outils/refonte-familles/infos_dep_puces.py <dep>"""
import sys, os, re, json, glob, html, subprocess, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../../..'); d = sys.argv[1]
N = dict(zip('seine-et-marne yvelines essonne hauts-de-seine seine-saint-denis val-de-marne val-d-oise paris'.split(), '77 78 91 92 93 94 95 75'.split()))[d]
I = json.load(open(H + '/../punaises-plus/insee.json')); D = I['dep-' + d]; u = sorted(open(H + '/urls.txt').read().split())
print('#', d, N, '(Insee : RP 2023, hôtels au 1er janvier 2026)')
for k, v in D.items():
    if k != 'code': print(f'\n[{k}]'); [print(' | '.join(l)) for l in v]
sm = [s for s in I if not s.startswith('dep-') and I[s].get('code', '')[:2] == N]
g = lambda s, k, l, c: next((x[c] for x in I[s].get(k, []) if x[0] == l and len(x) > c), '?')
print('\n## VILLES : slug | appartements % | maisons % | locataires % | 1 pièce % | installés < 2 ans % | hôtels (chambres) | page puces ?')
for s in sm: print(s, '|', g(s, 'types', 'Appartement', 6), '|', g(s, 'types', 'Maison', 6), '|', g(s, 'statut', 'Locataire', 6), '|', g(s, 'pieces', '1 pièce', 6), '|', g(s, 'emmenagement', 'Depuis moins de 2 ans', 2), '|', g(s, 'hotels', 'Ensemble', 1), f"({g(s, 'hotels', 'Ensemble', 2)})", '|', 'OUI' if '/puces/' + s in u else 'non')
print('\n## PAGES PUCES DÉJÀ ÉCRITES (accroche et secteurs ; faits vérifiés, phrases à ne pas reprendre)')
for s in sm:
    f = f'{R}/lib/refonte-puces-villes/{s}.ts'
    if os.path.exists(f):
        t = open(f, encoding='utf-8').read(); print(s, ':', (re.search(r"accroche: '([^']*)'", t) or ['', ''])[1][:260], '| secteurs :', ' ; '.join(re.findall(r"\bnom: '([^']*)'", t)[:5]))
print('\n## PHOTOS UTILISABLES (crédits vérifiés) : écrire photoVille(ville, fichier, alt, légende à toi, crédit, licence, page)')
vu = {}
for f in glob.glob(f'{R}/lib/**/*.ts', recursive=True):
    t = open(f, encoding='utf-8').read()
    for m in re.finditer(r"src: '/villes/([a-z0-9-]+)/([^']+\.jpg)', alt: '([^']*)', legende: '[^']*', credit: '([^']*)', licence: '([^']*)', page: ([^}]*?),? \}", t):
        vu.setdefault((m[1], m[2]), (m[3], m[4], m[5], m[6].replace("W + '", "'https://commons.wikimedia.org/wiki/File:")))
    for m in re.finditer(r"photo(?:Ville)?\('([a-z0-9-]+)', '([^']+\.jpg)', '([^']*)', '[^']*', '([^']*)', '([^']*)', '([^']*)'\)", t):
        vu.setdefault((m[1], m[2]), (m[3], m[4], m[5], "'" + m[6] + "'"))
n = {}
for (s, p), v in sorted(vu.items()):
    if s in sm and n.get(s, 0) < 5 and v[3].startswith("'http"): n[s] = n.get(s, 0) + 1; print(s, '|', p, '| alt :', v[0], '| crédit :', v[1], '| licence :', v[2], '| page :', v[3])
try:
    b = urllib.request.urlopen('http://localhost:3140/puces/' + d, timeout=100).read().decode()
    m = re.search(r'<main.*</main>', re.sub(r'<(script|style|svg).*?</\1>', ' ', b, flags=re.S), re.S)[0]
    print('\n## PAGE ACTUELLE (texte, à remplacer)\n', re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', m)))[:6000])
except Exception as e: print('\n(page actuelle non lue :', e, ')')
print('\n## LIENS PERMIS :', ' '.join(x for x in u if (x.startswith('/puces/') and (x.split('/')[-1] in sm or x.split('/')[-1] in ('paris', 'val-de-marne', 'hauts-de-seine', 'seine-saint-denis', 'essonne', 'yvelines', 'seine-et-marne', 'val-d-oise'))) or x.endswith('/' + d)), ' '.join(x for x in u if x.startswith('/blog/') and re.search(r'puce|nuisibles-location', x)), '/services/puces /services/deratisation /tarifs/puces /identifier-nuisible')
