#!/usr/bin/env python3
"""Relecture rapide d'un lot : liens vers des villes non limitrophes, cas datés, habitudes affirmées, prix, photos en double.
Usage : python3 maquettes/outils/refonte-familles/relire.py <famille> [slug …]   (sans slug : toutes les villes)"""
import sys, re, json, glob, os
fam = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__)); D = f'lib/refonte-{fam}-villes'
V = json.load(open(f'{H}/voisines.json'))
slugs = sys.argv[2:] or sorted(os.path.basename(f)[:-3] for f in glob.glob(f'{D}/*.ts') if not f.endswith('index.ts'))
MOIS = 'janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre'
ALERTES = {
  'date précise': rf'\b\d{{1,2}} (?:{MOIS})\b(?! 1989)',
  'chantier affirmé': r'\b[Nn]ous (?:avons|sommes) (?:traité|intervenus|trouvé|reçu|vu|sauvé)',
  'promesse': r'chambre froide|aussitôt|dans l’heure|en \d+ minutes|\d+ minutes de|chaque mois|contrat|rapport détaillé|nom du produit|remboursé|gratuitement si|passage gratuit|clinique|crèche',
  'habitude': r'(?:les habitants|on y|ici, on|les familles) (?:range|stocke|garde|préfère|aime|achète)',
  'produit du commerce': r'(?:suffit|suffisent|suffire)[^.]{0,60}(?:bombe|boule|sachet|piège|spray)',
}
n = 0
for s in slugs:
    t = open(f'{D}/{s}.ts', encoding='utf-8').read()
    hors = set(re.findall(r'\]\(/%s/([a-z0-9-]+)\)' % {'pigeons': 'depigeonnage'}.get(fam, fam), t)) - {s} - set(V.get(s, []))
    if hors: print(s, '| non limitrophe :', ', '.join(sorted(hors))); n += 1
    ph = re.findall(r"photoVille\('[^']+', '([^']+)'", t)
    if len(set(ph)) < 5: print(s, '| photos :', ph); n += 1
    for p in re.split(r"(?<=[.!?:]) |'", t):
        for nom, m in ALERTES.items():
            if re.search(m, p): print(f'{s} | {nom} : {p[:230]}'); n += 1
print(len(slugs), 'pages relues,', n, 'points à voir')
