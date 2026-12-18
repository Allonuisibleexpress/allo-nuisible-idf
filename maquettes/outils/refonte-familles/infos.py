#!/usr/bin/env python3
"""Fiche de travail pour rédiger la page d'une famille refondue dans une ville.
Usage : python3 maquettes/outils/refonte-familles/infos.py <famille> <slug>   (depuis la racine du projet)"""
import sys, os, re, json, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from config import FAMILLES, DEPS
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
H = os.path.dirname(os.path.abspath(__file__))
fam, slug = sys.argv[1], sys.argv[2]
F = FAMILLES[fam]
geo = json.load(open(f'{H}/geo.json')).get(slug)
urls = set(open(f'{H}/urls.txt').read().split())
print(f'# {fam} · {slug}')
if geo:
    dep = DEPS.get(geo['code'][:2])
    print(f"Insee {geo['code']} · CP {geo['cp']} · {geo['population']} habitants · {geo['surface']/100:.2f} km² · densité {geo['population']/(geo['surface']/100):.0f} hab/km² (geo.api.gouv.fr, source geo('{geo['code']}', '{geo['nom']}'))")
    print(f"Page département de la famille : {F['base']}/{dep}" + ('' if f"{F['base']}/{dep}" in urls else ' (ABSENTE, ne pas lier)'))
print(f'Dossier sourcé : maquettes/outils/derat-blocs/dossiers/{slug}.txt')
print('\n## Pages existantes de la ville (liens permis)')
for base in ['deratisation','punaises-de-lit','cafards','souris','fourmis','puces','acariens','anthrenes','destruction-nid-guepes','destruction-nid-frelon','chenilles-processionnaires','nettoyage-diogene']:
    if f'/{base}/{slug}' in urls: print(f'/{base}/{slug}')
print(f"\n## Toutes les pages {F['base']}/ existantes (choisir les voisines réelles, voir « Communes limitrophes » du dossier)")
print(' '.join(sorted(x for x in urls if x.startswith(F['base'] + '/'))))
print('\n## Photos de la ville (public/villes/%s) : crédits trouvés dans lib/' % slug)
txt = {f: open(f, encoding='utf-8').read() for f in glob.glob(f'{R}/lib/**/*.ts', recursive=True)}
helpers = {}
for f, t in txt.items():
    for m in re.finditer(r"const (\w+) = \([^)]*\)[^=]*=>\s*\(\{\s*src: `/villes/([a-z0-9-]+)/", t):
        helpers[(f, m.group(1))] = m.group(2)
d = f'{R}/public/villes/{slug}'
for ph in sorted(os.listdir(d)) if os.path.isdir(d) else []:
    if not ph.endswith('.jpg'): continue
    found = None
    for f, t in txt.items():
        m = re.search(r"src: '/villes/%s/%s', alt: '((?:[^'\\]|\\.)*)', legende: '(?:[^'\\]|\\.)*', credit: '((?:[^'\\]|\\.)*)', licence: '([^']*)', page: ([^}]*?)\s*\}" % (re.escape(slug), re.escape(ph)), t)
        if m:
            page = m.group(4).strip().replace("W + '", "'https://commons.wikimedia.org/wiki/File:")
            found = (m.group(1), m.group(2), m.group(3), page); break
        for m in re.finditer(r"(\w+)\('%s', '((?:[^'\\]|\\.)*)', '(?:[^'\\]|\\.)*', '((?:[^'\\]|\\.)*)', '([^']*)', '([^']*)'\)" % re.escape(ph), t):
            if helpers.get((f, m.group(1))) == slug:
                found = (m.group(2), m.group(3), m.group(4), "'https://commons.wikimedia.org/wiki/File:" + m.group(5) + "'"); break
        if found: break
        m = re.search(r"photoVille\('%s', '%s', '((?:[^'\\]|\\.)*)', '(?:[^'\\]|\\.)*', '((?:[^'\\]|\\.)*)', '([^']*)', '([^']*)'\)" % (re.escape(slug), re.escape(ph)), t)
        if m:
            found = (m.group(1), m.group(2), m.group(3), "'" + m.group(4) + "'"); break
    if found:
        print(f"- {ph} | alt d'origine : {found[0]} | crédit : {found[1]} | licence : {found[2]} | page : {found[3]}")
    else:
        print(f'- {ph} | CRÉDIT INTROUVABLE : ne pas utiliser')
