#!/usr/bin/env python3
"""Contrôle les réécritures : python3 frelons-controle.py <dossier-lots> [numéro de lot]. Fichier attendu à côté de chaque <ville>.json : <ville>.out.json = liste de textes, même ordre."""
import sys, json, glob, re, os, collections
D = sys.argv[1]; lot = sys.argv[2] if len(sys.argv) > 2 else '*'
mots = lambda t: re.findall(r"\w+", re.sub(r'\]\([^)]*\)', ' ', t).replace('**', '').lower())
gr = lambda t: {tuple(mots(t)[i:i+8]) for i in range(len(mots(t)) - 7)}
O = {f: json.load(open(f)) for f in glob.glob(f'{D}/lot-*/*.out.json')}
c = collections.Counter(g for l in O.values() for g in set().union(*map(gr, l)) ) if O else {}
att = [f for f in sorted(glob.glob(f'{D}/lot-{lot}/*.json')) if not f.endswith('.out.json')]; faits = bad = 0
nomb = lambda t: sorted(re.findall(r'\d+', re.sub(r'\]\([^)]*\)', '', t)))
for f in att:
    o = f[:-5] + '.out.json'
    if o not in O: continue
    faits += 1; e = []; A = json.load(open(f)); a = A['a_reecrire']; b = O[o]; propre = set().union(*map(gr, A['page_propre_a_la_ville'])) if A['page_propre_a_la_ville'] else set()
    if len(a) != len(b): print(f, 'ERREUR nombre', len(b), 'au lieu de', len(a)); bad += 1; continue
    for i, (x, y) in enumerate(zip(a, b)):
        x = x['texte']; n, m = len(mots(x)), len(mots(y))
        if not .75 * n <= m <= 2.2 * n: e.append(f'{i} longueur {m} mots pour {n}')
        manque = set(nomb(x)) - set(nomb(y))
        if manque: e.append(f'{i} chiffre perdu {manque}')
        ajout = set(nomb(y)) - set(nomb(x)) - set(nomb(' '.join(A['page_propre_a_la_ville'])))
        if ajout: e.append(f'{i} chiffre ajouté {ajout}')
        if sorted(set(re.findall(r'\]\(([^)]*)\)', x))) != sorted(set(re.findall(r'\]\(([^)]*)\)', y))): e.append(f'{i} liens différents')
        if y.count('**') % 2: e.append(f'{i} gras mal fermé')
        if '—' in y or ' – ' in y or re.search('[\U0001F300-\U0001FAFF]', y): e.append(f'{i} tiret long ou emoji')
        if re.search(r'non toxique|sans danger|naturel|inoffensif|techniciens disponibles', re.sub('histoire naturelle', '', y, flags=re.I), re.I): e.append(f'{i} mot interdit')
        g = gr(y)
        r = [' '.join(k) for k in g if c[k] > 3]
        if len(r) > .25 * max(1, len(g)): e.append(f'{i} répété dans plus de 3 villes : « {r[0]} »')
        if g & gr(x) and len(g & gr(x)) > .4 * len(g): e.append(f'{i} trop proche de l’original')
        if len(g & propre) > 3: e.append(f'{i} recopie un passage de la page')
    if e: bad += 1; print(os.path.basename(f), 'ERREUR', ' ; '.join(e))
print(f'{faits}/{len(att)} villes écrites, {bad} avec erreur')
