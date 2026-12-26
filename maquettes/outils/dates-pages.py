#!/usr/bin/env python3
"""Calcule la date de publication réelle de chaque page à partir de l'historique Git
(jour où la ville a été ajoutée au fichier de sa famille, ou jour de création du fichier de la page)
et la date de dernière modification des pages fixes. Écrit lib/dates-pages.json.
Usage : python3 maquettes/outils/dates-pages.py (depuis la racine du dépôt, serveur local sur 3123 pour lire le plan du site)"""
import re, json, subprocess, os, sys, urllib.request
from functools import lru_cache  # 23/12/2026 : même fichier demandé des centaines de fois, réponse gardée en mémoire
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(R)
PORT = sys.argv[1] if len(sys.argv) > 1 else '3123'
sm = urllib.request.urlopen(f'http://localhost:{PORT}/sitemap.xml').read().decode()
urls = sorted(set(u.replace('https://allonuisibleidf.fr', '') or '/' for u in re.findall(r'<loc>([^<]+)</loc>', sm)))
git = lambda *a: subprocess.run(['git', *a], capture_output=True, text=True).stdout
FAM = {
    'acariens': ['lib/villes-acariens.ts'], 'anthrenes': ['lib/villes-anthrenes.ts'], 'cafards': ['lib/villes-cafards.ts'],
    'chenilles-processionnaires': ['lib/villes-chenilles.ts'], 'deratisation': ['lib/villes-deratisation.ts'],
    'destruction-nid-frelon': ['lib/villes-frelons.ts'], 'destruction-nid-guepes': ['lib/refonte-guepes.ts', 'lib/refonte-guepes-departements.ts'],
    'fourmis': ['lib/villes-fourmis.ts'], 'nettoyage-diogene': ['lib/refonte-diogene.ts'], 'puces': ['lib/villes-puces.ts'], 'mites': ['lib/refonte-mites-villes/index.ts'], 'depigeonnage': ['lib/refonte-pigeons-villes/index.ts'],
    'punaises-de-lit': ['lib/villes-punaises.ts'], 'souris': ['lib/villes-souris.ts'], 'zones': ['lib/communes94.ts'],
}
DEPS = ['val-de-marne', 'hauts-de-seine', 'paris', 'seine-saint-denis', 'val-d-oise', 'essonne', 'seine-et-marne', 'yvelines']
cache = {}
# Villes ajoutées par lots, via une fonction ou une liste définie dans un autre fichier
LOTS = {'acariens': ['nouvelles94b'], 'anthrenes': ['nouvelles94b'], 'cafards': ['nouvelles94'], 'puces': ['nouvelles94'],
        'fourmis': ['VILLES_FOURMIS_9293', 'nouvelles94c'], 'souris': ['nouvelles94c'], 'punaises-de-lit': ['VILLES_PUNAISES_9293']}
def definit(nom):
    o = subprocess.run(['grep', '-rlE', f'export (const|function) {nom}\\b', 'lib'], capture_output=True, text=True).stdout.split()
    return o[0] if o else None
LOTS_SRC = {fam: [(n, definit(n)) for n in noms] for fam, noms in LOTS.items()}
LOTS_FICHIERS = {f for v in LOTS_SRC.values() for _, f in v if f}
@lru_cache(None)
def ajout_lot(fam_fichier, nom):
    o = git('log', '--reverse', '--format=%as', '-S', '...' + nom, '--', fam_fichier).split()
    return o[0] if o else None
def premieres(f):
    if f in cache: return cache[f]
    d, cur = {}, None
    for l in git('log', '--reverse', '--format=@@C %as', '-p', '-U0', '--', f).split('\n'):
        if l.startswith('@@C '): cur = l[4:]; continue
        if not l.startswith('+') or l.startswith('+++'): continue
        Q = r"""(?:'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")"""
        trouves = re.findall(r"^\+ {4}slug:\s*'([a-z0-9-]+)'", l)                      # objets { slug: 'x' } (dératisation, fourmis, punaises)
        trouves += re.findall(r"\b(?:ville|villeLocale|vp|vf)\(\s*" + Q + r"\s*,\s*" + Q + r"\s*,\s*'([a-z0-9-]+)'", l)  # ville('Nom', 'à Nom', 'x', ...)
        trouves += re.findall(r"\bvg?\(\s*'([a-z0-9-]+)'", l)                            # v('x', ...) / vg('x', ...) (frelons)
        trouves += re.findall(r"^\+ {0,2}'([a-z0-9-]+)'\s*:\s*\{", l)                      # clés de premier niveau 'x': { (refontes)
        trouves += re.findall(r'^\+\s*"slug":\s*"([a-z0-9-]+)"', l)                         # "slug": "x" (lots au format JSON)
        trouves += re.findall(r"^\+\s*'([a-z]+:[a-z0-9-]+)'\s*:", l)                     # clés 'famille:x' (lots du 94)
        if f in LOTS_FICHIERS: trouves += re.findall(r"^\+\s*slug:\s*'([a-z0-9-]+)'", l)
        for s in trouves:
            d.setdefault(s, cur)
    cache[f] = d; return d
def contenu(f):
    # page serveur qui enrobe un composant client (Client.tsx) : l'historique du contenu est celui de Client.tsx
    c = os.path.join(os.path.dirname(f), 'Client.tsx')
    return c if os.path.exists(c) else f
@lru_cache(None)
def creation(f):
    # la plus ancienne des deux (Client.tsx est vu comme un nouveau fichier par Git, page.tsx garde l'historique)
    d = [o[-1] for g in dict.fromkeys([contenu(f), f]) for o in [git('log', '--diff-filter=A', '--follow', '--format=%as', '--', g).split()] if o]
    return min(d) if d else None
@lru_cache(None)
def derniere(f):
    # les changements purement techniques (message « Technique : … ») ne comptent pas comme une mise à jour du contenu
    d = [o for g in dict.fromkeys([contenu(f), f]) for o in [git('log', '-1', '--format=%as', '--invert-grep', '--grep=^Technique :', '--', g).strip()] if o]
    return max(d) if d else None

def fichier_page(u):
    p = 'app' + ('' if u == '/' else u) + '/page.tsx'
    if os.path.exists(p): return p
    parts = u.strip('/').split('/')
    for i in range(len(parts), 0, -1):
        base = 'app/' + '/'.join(parts[:i - 1])
        if os.path.isdir(base):
            dyn = [x for x in os.listdir(base) if x.startswith('[')]
            if dyn:
                q = base + '/' + dyn[0] + ('/' + '/'.join(['[x]'] * 0)) + '/page.tsx'
                if os.path.exists(q): return q
                for root, _, fs in os.walk(base + '/' + dyn[0]):
                    if 'page.tsx' in fs: return os.path.join(root, 'page.tsx')
    return None
pub, maj, sans = {}, {}, []
for u in urls:
    if u.startswith('/blog/') and not os.path.exists('app' + u + '/page.tsx'): continue
    parts = u.strip('/').split('/')
    f = fichier_page(u)
    d = None
    if len(parts) >= 2 and parts[0] in FAM:
        s = parts[-1]
        for g in FAM[parts[0]]:
            d = d or premieres(g).get(s)
        if not d and parts[0] in LOTS_SRC:
            for nom, src in LOTS_SRC[parts[0]]:
                ds = src and (premieres(src).get(parts[0].split('-')[0] + ':' + s) or premieres(src).get(s))
                if ds:
                    da = ajout_lot(FAM[parts[0]][0], nom) or ds
                    d = max(ds, da); break
        # 17/12/2026 : dératisation des 7 petites communes du 94 (un fichier par ville dans lib/derat-94-petites) : date de création du fichier
        if not d and parts[0] == 'deratisation' and os.path.exists(f'lib/derat-94-petites/{s}.ts'):
            o = git('log', '--diff-filter=A', '--format=%as', '--', f'lib/derat-94-petites/{s}.ts').split()
            d = o[-1] if o else None
        if not d and s in DEPS and f:
            o = git('log', '--reverse', '--format=%as', '-S', 'DEP_SLUGS', '--', f).split()
            d = o[0] if o else None
    c = creation(f) if f else None
    if c and d and c > d: d = c
    if not d and len(parts) >= 2 and parts[0] in FAM: sans.append(u)
    if not d: d = c
    if d: pub[u] = d
    if f and not (len(parts) >= 2 and parts[0] in FAM) and derniere(f): maj[u] = derniere(f)
# Articles de blog : jour du dernier changement de contenu de chaque article (lignes modifiées entre son « slug: » et le suivant)
blog = {}
for fb in ['app/blog/articles.ts', 'app/blog/articles-insectes-araignees.ts']:
    for ligne in reversed(git('log', '--format=%H %as', '--invert-grep', '--grep=^Technique :', '--', fb).split('\n')):
        if not ligne.strip(): continue
        h, d = ligne.split()
        contenu = git('show', f'{h}:{fb}').split('\n')
        debuts = [(i + 1, m.group(1)) for i, l in enumerate(contenu) for m in [re.match(r"^    slug: '([a-z0-9-]+)'", l)] if m]
        if not debuts: continue
        for hk in re.findall(r'^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@', git('show', h, '-U0', '--format=', '--', fb), re.M):
            n0, nb = int(hk[0]), int(hk[1] or 1)
            for n in range(n0, n0 + max(nb, 1)):
                # article qui contient la ligne n (le slug est à la 2e ligne de l'objet)
                avant = [s for (k, s) in debuts if k - 1 <= n]
                if avant: blog[avant[-1]] = d
# 24/12/2026 : page prix punaises, contenu propre dans ses fichiers (le modèle commun aux 11 pages prix ne suffit pas)
maj['/tarifs/punaises-de-lit'] = max(d for d in [maj.get('/tarifs/punaises-de-lit')] + [git('log', '-1', '--format=%as', '--invert-grep', '--grep=^Technique :', '--', f'lib/prix-nuisibles/{x}.ts').strip() for x in ('punaises', 'punaises-plus')] if d)
# 25/12/2026 : textes ajoutés dans des fichiers à part (services complétés, articles allongés)
def jour(f): return git('log', '-1', '--format=%as', '--invert-grep', '--grep=^Technique :', '--', f).strip()
for dossier, cible in (('lib/service-complement', maj), ('lib/blog-complements', blog)):
    for x in sorted(os.listdir(dossier)):
        s = x[:-3]
        if s in ('index', 'types') or not x.endswith('.ts'): continue
        cle = s if cible is blog else '/' + s if s == 'mairies-collectivites' else '/services/' + s
        d = jour(f'{dossier}/{x}')
        if d: cible[cle] = max(d, cible.get(cle) or '')
# 26/12/2026 : questions ajoutées aux articles (lib/blog-questions.ts), date de chaque article d'après ses propres lignes
cle = None
for l in git('blame', '--date=short', '--', 'lib/blog-questions.ts').split('\n'):
    m = re.match(r"^\S+ .*?(\d{4}-\d\d-\d\d)\s+\d+\) (.*)$", l)
    if not m: continue
    k = re.match(r"^  '([\w-]+)': \{", m.group(2))
    if k: cle = k.group(1)
    if cle: blog[cle] = max(m.group(1), blog.get(cle) or '')
json.dump({'pub': pub, 'maj': maj, 'blog': blog}, open('lib/dates-pages.json', 'w'), ensure_ascii=False, indent=0, sort_keys=True)
manq = [u for u in urls if (not u.startswith('/blog/') or os.path.exists('app' + u + '/page.tsx')) and u not in pub]
os.makedirs('/private/tmp/claude-501/s/164254526589/scratchpad/eeat', exist_ok=True); json.dump(sans, open('/private/tmp/claude-501/s/164254526589/scratchpad/eeat/sans.json', 'w')); print('repli sur la date du fichier :', len(sans))
print(f'{len(pub)} dates de publication, {len(maj)} dates de mise à jour (pages fixes), sans date : {manq}')
