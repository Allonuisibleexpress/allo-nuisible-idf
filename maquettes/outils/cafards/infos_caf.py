#!/usr/bin/env python3
"""Fiche de travail pour rédiger la page cafards d'une ville : chiffres geo.api, photos disponibles avec crédits,
pages existantes de la ville, pages cafards voisines, chemin du dossier sourcé.
Usage : python3 maquettes/outils/cafards/infos_caf.py <slug>   (depuis la racine du projet)"""
import sys, os, re, json, glob
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
H = os.path.dirname(os.path.abspath(__file__))
slug = sys.argv[1]
geo = json.load(open(f'{H}/geo94.json')).get(slug)
urls = set(open(f'{H}/urls.txt').read().split())
print(f'# {slug}')
if geo:
    print(f"Insee {geo['code']} · CP {geo['cp']} · {geo['population']} habitants · {geo['surface']/100:.2f} km² · densité {geo['population']/(geo['surface']/100):.0f} hab/km² (geo.api.gouv.fr, source geo('{geo['code']}', '{geo['nom']}'))")
print(f'Dossier sourcé : maquettes/outils/derat-blocs/dossiers/{slug}.txt')
ins = json.load(open(f'{H}/../punaises-plus/insee.json')).get(slug)
if ins:
    print(f"\n## Insee, dossier complet (RP 2023) · source à citer : {{ label: 'Insee, dossier complet, {geo['nom'] if geo else slug} ({ins['code']}) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-{ins['code']}' }}")
    for k, v in ins.items():
        if k == 'code': continue
        print(f'[{k}]')
        for l in v: print('  ' + ' | '.join(l))
print('\n## Pages existantes de la ville (liens permis)')
for base in ['deratisation','punaises-de-lit','souris','fourmis','puces','acariens','anthrenes','destruction-nid-guepes','destruction-nid-frelon','chenilles-processionnaires','nettoyage-diogene']:
    if f'/{base}/{slug}' in urls: print(f'/{base}/{slug}')
print('\n## Toutes les pages cafards existantes (choisir les voisines réelles, voir « Communes limitrophes » du dossier)')
print(' '.join(sorted(x for x in urls if x.startswith('/cafards/'))))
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
        if ph not in t: continue  # tous les motifs contiennent le nom de la photo
        m = re.search(r"src: '/villes/%s/%s', alt: '((?:[^'\\]|\\.)*)', legende: '(?:[^'\\]|\\.)*', credit: '((?:[^'\\]|\\.)*)', licence: '([^']*)', page: ([^}]*?)\s*\}" % (re.escape(slug), re.escape(ph)), t)
        if m:
            page = m.group(4).strip().replace("W + '", "'https://commons.wikimedia.org/wiki/File:")
            found = (m.group(1), m.group(2), m.group(3), page); break
        for m in re.finditer(r"(\w+)\('%s', '((?:[^'\\]|\\.)*)', '(?:[^'\\]|\\.)*', '((?:[^'\\]|\\.)*)', '([^']*)', '([^']*)'\)" % re.escape(ph), t):
            if helpers.get((f, m.group(1))) == slug:
                found = (m.group(2), m.group(3), m.group(4), "'https://commons.wikimedia.org/wiki/File:" + m.group(5) + "'"); break
        if found: break
    if found:
        print(f"- {ph} | alt d'origine : {found[0]} | crédit : {found[1]} | licence : {found[2]} | page : {found[3]}")
    else:
        print(f'- {ph} | CRÉDIT INTROUVABLE : ne pas utiliser')
