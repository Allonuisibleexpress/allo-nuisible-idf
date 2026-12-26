#!/usr/bin/env python3
"""Contrôle des pages refondues d'une famille (souris, puces, fourmis, chenilles).
Usage : python3 maquettes/outils/refonte-familles/verif.py <famille> [slug ...]   (sans slug : tous les fichiers)
Bloquant : tiret long, mot interdit, lien absent du site, photo absente, FAQ ≠ 20, structure, prix, mots-clés,
recopie > 10 % des 8-grammes avec une autre page refondue (toutes familles, cafards compris)."""
import sys, os, re, glob, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from config import FAMILLES, MOTS_INTERDITS
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
H = os.path.dirname(os.path.abspath(__file__))
fam = sys.argv[1]; F = FAMILLES[fam]
urls = set(open(f'{H}/urls.txt').read().split()) | {F['service']}

def chaines(t): return [m.group(1) for m in re.finditer(r"'((?:[^'\\]|\\.)*)'", t)]
def texte(t): return ' '.join(s for s in chaines(t) if ' ' in s and not s.startswith('http'))
def mots(s):
    s = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', s).replace('**', '')
    return re.findall(r"[a-zàâäéèêëîïôöùûüçœ0-9]+", unicodedata.normalize('NFC', s.lower()))
def grammes(s, n=8):
    w = mots(s); return set(tuple(w[i:i+n]) for i in range(len(w) - n + 1))

def entrees_modele(path):
    """Découpe un fichier modèle (Record<string, RefontePun>) en entrées par slug."""
    if not os.path.exists(path): return {}
    t = open(path, encoding='utf-8').read()
    pos = [(m.start(), m.group(1)) for m in re.finditer(r"^  '?([a-z0-9-]+)'?: \{$", t, re.M)]
    return {s: t[a:(pos[i+1][0] if i + 1 < len(pos) else len(t))] for i, (a, s) in enumerate(pos)}

# Fichiers de la famille contrôlée : dossier + entrées du fichier modèle
D = f"{R}/{F['dossier']}"
fichiers = {os.path.basename(f)[:-3]: open(f, encoding='utf-8').read() for f in glob.glob(f'{D}/*.ts') if not f.endswith('index.ts')}
for s, t in entrees_modele(f"{R}/{F['modele']}").items(): fichiers.setdefault(s, t)
# Corpus de comparaison : toutes les familles refondues (dont cafards)
corpus = {}
autres = [('cafards', 'lib/refonte-cafards-villes', 'lib/refonte-cafards.ts')] + [(k, v['dossier'], v['modele']) for k, v in FAMILLES.items()]
for nom, dos, mod in autres:
    for f in glob.glob(f'{R}/{dos}/*.ts'):
        if f.endswith('index.ts'): continue
        corpus[f'{nom}/{os.path.basename(f)[:-3]}'] = grammes(texte(open(f, encoding='utf-8').read()))
    for s, t in entrees_modele(f'{R}/{mod}').items(): corpus[f'{nom}/{s}'] = grammes(texte(t))

cibles = sys.argv[2:] or sorted(fichiers)
total_err = 0
for slug in cibles:
    t = fichiers.get(slug)
    if t is None: print(f'{slug} : FICHIER ABSENT'); total_err += 1; continue
    tx = texte(t); low = tx.lower()
    err, avert = [], []
    if '—' in t or '–' in t: err.append('tiret long')
    for m in MOTS_INTERDITS:
        if m in low: err.append(f'mot interdit « {m.strip()} »')
    for l in set(re.findall(r'\]\((/[^)\s]*)\)', t)):
        p = l.split('#')[0].rstrip('/') or '/'
        if p not in urls: err.append(f'lien absent du site {l}')
    for ph in re.findall(r"src: '(/[^']+\.jpg)'", t) + [f"/villes/{a}/{b}" for a, b in re.findall(r"photoVille\('([a-z0-9-]+)', '([^']+)'", t)]:
        if not os.path.exists(f'{R}/public{ph}'): err.append(f'photo absente {ph}')
    nq = len(re.findall(r"\{ q: '", t))
    if nq != 20: err.append(f'FAQ {nq} questions (20 attendues)')
    if 'faqComplete: true' not in t: err.append('faqComplete: true manquant')
    nz = len(re.findall(r"\bnom: '", t))
    if nz != 5 + F['especes']: err.append(f"{nz} entrées « nom » (5 quartiers + {F['especes']} espèces attendus)")
    for champ in ['accroche', 'societe', 'chiffres', 'quartiers', 'especes', 'local', 'intervention', 'cas', 'quiPaie', 'faq', 'sources', 'blocs', 'essentiel', 'barometre', 'interventionNote', 'methodes', 'pourquoi', 'attente', 'tarifsIntro', 'garantie', 'pros', 'prevention', 'urgence', 'mairieNote']:
        if not re.search(r'\b%s:' % champ, t): err.append(f'champ {champ} manquant')
    for p in set(re.findall(r'(\d[\d  ]*)\s?€', tx)):
        if p.replace(' ', '').replace('\u202f', '').replace('\xa0', '') not in F['prix']: err.append(f'prix {p} €')
    lowm = ' '.join(mots(tx))
    kw = {'urgence': lowm.count('urgence'), 'traitement': lowm.count('traitement'), F['societe']: lowm.count(F['societe']), 'exterminateur': lowm.count('exterminateur')}
    mini = {'traitement': 15, 'exterminateur': 2, **F.get('minimums', {})}
    if 'dépigeonnage' in mini: kw['dépigeonnage'] = lowm.count('dépigeonnage')
    if any(kw[k] < n for k, n in mini.items() if k == 'dépigeonnage'): err.append(f'mots-clés insuffisants {kw}')
    if kw['urgence'] < 3 or kw[F['societe']] < 2 or (kw['exterminateur'] < mini['exterminateur'] and slug != 'drancy') or kw['traitement'] < mini['traitement']:
        err.append(f'mots-clés insuffisants {kw}')
    g = grammes(tx); cle = f'{fam}/{slug}'
    pire = ('', 0); tous = set()
    for s, g2 in corpus.items():
        if s == cle: continue
        c = g & g2; tous |= c
        if len(c) > pire[1]: pire = (s, len(c))
    pc = 100 * len(tous) / max(1, len(g)); pp = 100 * pire[1] / max(1, len(g))
    if pc > 10: err.append(f'recopie {pc:.1f} % (pire : {pire[0]} {pp:.1f} %)')
    nmots = len(mots(tx))
    if nmots < 4200: avert.append(f'seulement {nmots} mots écrits (viser 4 500 et plus)')
    total_err += len(err)
    print(f"{slug} : {'OK' if not err else 'ERREURS'} · {nmots} mots · recopie {pc:.1f} % (pire {pire[0]} {pp:.1f} %) · {kw}")
    for e in err: print('   ERREUR', e)
    for a in avert: print('   avert.', a)
sys.exit(1 if total_err else 0)
