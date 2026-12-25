#!/usr/bin/env python3
"""Contrôle des pages mites par département (lib/refonte-mites-dep/<dep>.ts), copie adaptée de verif_caf.py.
Usage : python3 maquettes/outils/refonte-familles/verif_dep_mites.py [dep ...]   (sans argument : tous les fichiers)
Bloquant (ERREUR) : tiret long, mot interdit, lien absent du site, photo absente, FAQ ≠ 20, structure, prix ≠ 120 €,
mots de Créteil recopiés, recopie > 10 % des 8-grammes avec une autre page refondue."""
import sys, os, re, glob, json, unicodedata
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
H = os.path.dirname(os.path.abspath(__file__))
D = f'{R}/lib/refonte-mites-villes'
urls = set(open(f'{H}/urls.txt').read().split()) | {'/services/mites', '/tarifs/mites'} | {'/mites/' + s for l in json.load(open(f'{H}/mites-prevues.json')).values() for s in l} | {'/mites/' + x for x in 'paris val-de-marne hauts-de-seine seine-saint-denis essonne yvelines seine-et-marne val-d-oise'.split()}

def chaines(t):
    return [m.group(1) for m in re.finditer(r"'((?:[^'\\]|\\.)*)'", t)]

def texte(t):
    # chaînes de contenu seulement (pas les chemins ni les URL)
    return ' '.join(s for s in chaines(t) if ' ' in s and not s.startswith('http'))

def mots(s):
    s = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', s).replace('**', '')
    s = unicodedata.normalize('NFC', s.lower())
    return re.findall(r"[a-zàâäéèêëîïôöùûüç0-9]+", s)

def grammes(s, n=8):
    w = mots(s)
    return set(tuple(w[i:i+n]) for i in range(len(w) - n + 1))

villes = {os.path.basename(f)[:-3]: f for f in glob.glob(f'{D}/*.ts') if not f.endswith('index.ts')}
fichiers = {os.path.basename(f)[:-3]: f for f in glob.glob(f'{R}/lib/refonte-mites-dep/*.ts') if os.path.basename(f) not in ('index.ts', 'commun.ts', 'liste.ts')}
corpus = {}
for s, f in {**villes, **fichiers}.items():
    corpus[s] = grammes(texte(open(f, encoding='utf-8').read()))

# comparaison élargie : départements souris, cafards et puces
for f in glob.glob(f'{R}/lib/refonte-souris-dep/*.ts') + glob.glob(f'{R}/lib/refonte-cafards-dep/*.ts') + glob.glob(f'{R}/lib/refonte-puces-dep/*.ts'):
    if os.path.basename(f) not in ('index.ts', 'commun.ts', 'liste.ts'): corpus['autre/' + f.split('/lib/refonte-')[1][:-3]] = grammes(texte(open(f, encoding='utf-8').read()))

cibles = sys.argv[1:] or sorted(fichiers)
total_err = 0
for slug in cibles:
    f = fichiers.get(slug)
    if not f:
        print(f'{slug} : FICHIER ABSENT'); total_err += 1; continue
    t = open(f, encoding='utf-8').read()
    tx = texte(t)
    err, avert = [], []
    if '—' in t: err.append('tiret long')
    low = tx.lower()
    for m in ['naturel', 'non toxique', 'sans danger', 'écolog', ' bio ', 'éradication définitive', 'biologique', 'jour même', 'tenue de ville', 'inoffensi', 'sans risque', '100 %', 'garanti à vie', '–', 'souvent', 'la plupart', 'nombreu', 'beaucoup', 'fréquent', 'majorit', 'presque toujours', 'tant d', 'volontiers', 'autant d', 'prix ferme', 'pas un euro de plus']:
        if m in low: err.append(f'mot interdit « {m} »')
    for l in set(re.findall(r'\]\((/[^)\s]*)\)', t)):
        p = l.split('#')[0].rstrip('/') or '/'
        if p not in urls: err.append(f'lien absent du site {l}')
    for ph in re.findall(r"src: '(/[^']+\.jpg)'", t) + [f"/villes/{a}/{b}" for a, b in re.findall(r"photoVille\('([a-z0-9-]+)', '([^']+)'", t)]:
        if not os.path.exists(f'{R}/public{ph}'): err.append(f'photo absente {ph}')
    nq = len(re.findall(r"\{ q: '", t))
    if not 20 <= nq <= 22: err.append(f'FAQ {nq} questions (20 à 22)')
    if 'faqComplete: true' not in t: err.append('faqComplete: true manquant')
    nz = len(re.findall(r"\bnom: '", t))
    if not 10 <= nz <= 12: err.append(f'{nz} entrées « nom » (6 à 8 secteurs + 4 espèces)')
    I = json.load(open(f'{H}/../punaises-plus/insee.json')); N = I['dep-' + slug]['code'][-2:] if I['dep-' + slug]['code'][-2:].isdigit() else ''
    prevues = json.load(open(f'{H}/mites-prevues.json')); cle = '75' if slug == 'paris' else N
    manque = [s for s in prevues.get(cle, []) if f'/mites/{s})' not in t]
    if manque: err.append(f'pages ville jamais liées : {manque}')
    for champ in ['accroche', 'societe', 'chiffres', 'quartiers', 'especes', 'local', 'intervention', 'cas', 'quiPaie', 'faq', 'sources', 'blocs', 'essentiel', 'barometre', 'interventionNote', 'methodes', 'pourquoi', 'attente', 'tarifsIntro', 'garantie', 'pros', 'prevention', 'urgence', 'mairieNote']:
        if not re.search(r'\b%s:' % champ, t): err.append(f'champ {champ} manquant')
    for p in set(re.findall(r'(\d[\d  ]*)\s?€', tx)):
        if p.replace(' ', '').replace('\u202f', '').replace('\xa0', '') != '120': err.append(f'prix {p} €')
    lowm = ' '.join(mots(tx))
    kw = {'urgence': lowm.count('urgence'), 'traitement': lowm.count('traitement'), 'société de désinsectisation': lowm.count('société de désinsectisation'), 'exterminateur': lowm.count('exterminateur')}
    if kw['urgence'] < 3 or kw['société de désinsectisation'] < 2 or kw['exterminateur'] < 2 or kw['traitement'] < 15:
        err.append(f'mots-clés insuffisants {kw}')
    g = corpus[slug]
    pire = ('', 0)
    tous = set()
    for s, g2 in corpus.items():
        if s == slug: continue
        c = len(g & g2); tous |= (g & g2)
        if c > pire[1]: pire = (s, c)
    pc = 100 * len(tous) / max(1, len(g)); pp = 100 * pire[1] / max(1, len(g))
    if pc > 6: err.append(f'recopie {pc:.1f} % (pire : {pire[0]} {pp:.1f} %)')
    nmots = len(mots(tx))
    if nmots < 5000: err.append(f'seulement {nmots} mots écrits (5 000 attendus)')
    total_err += len(err)
    print(f"{slug} : {'OK' if not err else 'ERREURS'} · {nmots} mots · recopie {pc:.1f} % (pire {pire[0]} {pp:.1f} %) · {kw}")
    for e in err: print('   ERREUR', e)
    for a in avert: print('   avert.', a)
sys.exit(1 if total_err else 0)
