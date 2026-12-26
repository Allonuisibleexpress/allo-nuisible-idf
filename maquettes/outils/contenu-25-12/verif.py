#!/usr/bin/env python3
"""Contrôle d'un contenu écrit le 25/12/2026. Usage : PYTHONHASHSEED=0 python3 verif.py <fichier.ts> [...]
Types reconnus par le dossier : lib/pros, lib/service-complement, app/blog/nouveaux, lib/blog-complements."""
import sys, os, re, json, glob, pickle, subprocess, unicodedata
if os.environ.get('PYTHONHASHSEED') != '0': os.execve(sys.executable, [sys.executable] + sys.argv, {**os.environ, 'PYTHONHASHSEED': '0'})
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(f'{H}/../../..'); os.chdir(R)
NODE = os.path.expanduser('~/.local/node-v22.23.3-darwin-arm64/bin/node')
CORPUS = pickle.load(open(f'{R}/../corpus.pkl', 'rb')) if os.path.exists(f'{R}/../corpus.pkl') else {}
URLS = set(open(f'{H}/urls.txt').read().split())
for d, p in (('lib/pros', '/professionnels/'), ('app/blog/nouveaux', '/blog/')):
    URLS |= {p + os.path.basename(f)[:-3] for f in glob.glob(d + '/*.ts')}
URLS |= {'/professionnels/' + s for s in 'restaurants hotels commerces-alimentaires coproprietes ehpad ecoles creches bureaux entrepots pharmacies musees universites piscines banques'.split()}
URLS |= {'/blog/' + s for s in 'cafard-ou-blatte-difference petit-insecte-noir-cuisine larve-punaise-de-lit poisson-d-argent-dans-le-lit scutigere-veloce-maison surmulot-rat-brun mite-alimentaire-paquet-ferme insectes-xylophages-bois-maison'.split()}
INTERDITS = ['naturel', 'non toxique', 'non-toxique', 'sans danger', 'inoffensif', 'sans risque', '100 %', 'éradication garantie', 'résultat garanti', 'techniciens disponibles', 'n°1', 'numéro 1', 'leader']
CONCURRENTS = ['express', 'urgences nuisibles', 'rentokil', 'docteur nuisible', 'm3d', 'kosmos', 'anticimex', 'ecolab', 'flybusters', 'badbugs', 'super nuisible']
# Récits de chantier : suite plus courte (rien n'est inventé sur le chantier)
RECITS = {'souris-airbnb-saint-maur-des-fosses', 'nid-frelons-sous-toiture-echafaudage', 'nid-guepes-sous-tuile-essonne', 'nid-guepes-gretz-armainvilliers', 'punaises-de-lit-traitement-insecticide-appartement',
          'trois-rongeurs-captures-plaques-glu', 'cryogenie-punaises-de-lit-sommier', 'nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne', 'nids-frelons-buissons-haies-intervention',
          # 2e lot, 26/12/2026
          'rat-piege-cuisine-electromenager', 'souris-piege-glu-gite-location', 'punaises-de-lit-vincennes-punaises-mortes', 'punaises-de-lit-paris-12-grosse-infestation', 'nid-frelons-porte-hauteur-perche',
          'gros-nid-frelons-combles-grenier', 'nid-frelons-cheminee-nogent-sur-marne', 'enorme-nid-frelons-asiatiques-arbre', 'depigeonnage-balcon-filet-nettoyage'}
DOSSIERS = glob.glob('lib/pros/*.ts') + glob.glob('lib/service-complement/*.ts') + glob.glob('app/blog/nouveaux/*.ts') + glob.glob('lib/blog-complements/*.ts') + glob.glob('lib/villes-textile/*/*.ts')
FICHIERS = [os.path.relpath(f) for f in sys.argv[1:]]
_tous = sorted({f for f in DOSSIERS if os.path.basename(f) not in ('index.ts', 'types.ts')} | set(FICHIERS))
_p = subprocess.run([NODE, f'{H}/lire-tout.cjs'], input='\n'.join(_tous), capture_output=True, text=True, env={**os.environ, 'NODE_PATH': f'{R}/node_modules'})
if _p.returncode: raise SystemExit(_p.stderr[-1500:])
LUS = json.loads(_p.stdout)
def textes(o, cle=''):
    if isinstance(o, str):
        if cle not in ('t', 'src', 'href', 'url', 'page', 'slug', 'credit', 'licence', 'ogImage', 'tone', 'date', 'maj', 'org', 'source', 'label'): yield o
    elif isinstance(o, list):
        for x in o: yield from textes(x, cle)
    elif isinstance(o, dict):
        for k, v in o.items(): yield from textes(v, k)
def mots(t): return re.findall(r"[a-zàâäéèêëîïôöùûüçœæ0-9]+", unicodedata.normalize('NFC', re.sub(r'\]\([^)]*\)', ' ', t).replace('**', '').lower()))
def grammes(l):
    s = set()
    for t in l:
        w = mots(t); s |= {hash(' '.join(w[i:i+8])) & 0xffffffffffff for i in range(len(w) - 7)}
    return s
GRAMMES = {f: grammes(textes(o)) for f, o in LUS.items() if '__erreur' not in o}
def controle(f):
    o = LUS[f]; err, av = [], []
    if '__erreur' in o: return True, f"{f} : ERREUR de syntaxe\n{o['__erreur']}" 
    T = list(textes(o)); tout = '\n'.join(T); low = tout.lower(); brut = open(f).read()
    genre = 'pro' if 'lib/pros' in f else 'service' if 'service-complement' in f else 'blog' if 'nouveaux' in f else 'suite' if 'blog-compl' in f else 'ville'
    if '—' in tout or ' – ' in tout: err.append('tiret long')
    if re.search('[\U0001F300-\U0001FAFF\u2600-\u27BF]', tout): err.append('emoji ou symbole')
    for m in INTERDITS:
        if m in low: (av if m in ('naturel', '100 %', 'inoffensif', 'sans risque') else err).append(f'mot à éviter « {m} » : ' + ' | '.join(low[max(0, i.start()-40):i.end()+30].replace('\n', ' ') for i in list(re.finditer(re.escape(m), low))[:3]))
    for m in CONCURRENTS:
        if re.search(r'\b' + re.escape(m) + r'\b', low): err.append(f'concurrent cité : {m}')
    for l in sorted(set(re.findall(r'\]\((/[^)\s]*)\)', brut)) | {x for x in re.findall(r"href: ['\"](/[^'\"]+)", brut)}):
        if (l.split('#')[0].rstrip('/') or '/') not in URLS: err.append(f'lien inexistant {l}')
    for i in set(re.findall(r"['\"](/[a-z0-9_/.-]+\.(?:jpg|png|webp|mp4))['\"]", brut)):
        if not os.path.exists('public' + i): err.append(f'image absente {i}')
    n = sum(len(mots(t)) for t in T)
    mini = {'pro': 6500, 'service': 3000, 'blog': 5000, 'suite': 2500, 'ville': 2000}[genre]
    if genre == 'suite' and os.path.basename(f)[:-3] in RECITS: mini = 1500
    if n < mini: err.append(f'{n} mots écrits, minimum {mini}')
    blocs = o.get('blocs') or o.get('blocks') or []
    nt = sum(b['t'] == 'table' for b in blocs); ni = sum(b['t'] == 'img' for b in blocs); nh = sum(b['t'] == 'h2' for b in blocs)
    vt = {'pro': 4, 'service': 3, 'blog': 4, 'suite': 2, 'ville': 1}[genre]; vi = {'pro': 4, 'service': 3, 'blog': 8, 'suite': 2, 'ville': 0}[genre]
    if nt < vt: err.append(f'{nt} tableaux, minimum {vt}')
    if ni < vi: av.append(f'{ni} photos, viser {vi}')
    if len(o['faq']) < {'pro': 18, 'service': 10, 'blog': 12, 'suite': 6, 'ville': 10}[genre]: err.append(f"{len(o['faq'])} questions de FAQ")
    for q in o['faq']:
        if '**' in q['a'] or '](' in q['a']: err.append(f"FAQ : gras ou lien interdit ({q['q'][:40]})")
    if genre in ('pro', 'blog'):
        if not 40 <= len(o['seoTitle']) <= 60: err.append(f"seoTitle {len(o['seoTitle'])} caractères")
        if not 120 <= len(o['description']) <= 158: err.append(f"description {len(o['description'])} caractères")
    src = o['sources']['items'] if genre == 'pro' else o['sources']
    if len(src) < {'pro': 8, 'service': 5, 'blog': 6, 'suite': 3, 'ville': 2}[genre]: err.append(f'{len(src)} sources')
    longs = [t for t in T if len(t) > 900]
    if longs: av.append(f'{len(longs)} paragraphes de plus de 900 caractères (à couper)')
    # répétitions internes et recopies
    vus, rep = set(), 0
    for t in T:
        w = mots(t)
        for i in range(len(w) - 7):
            h = hash(' '.join(w[i:i+8])); rep += h in vus; vus.add(h)
    pr = 100 * rep / max(1, n)
    if pr > 3: err.append(f'répétitions internes {pr:.1f} % (maximum 3)')
    g = grammes(T); info = []
    for site, d in CORPUS.items():
        pages = {}
        for h in g:
            if h in d: pages[d[h]] = pages.get(d[h], 0) + 1
        c = 100 * sum(pages.values()) / max(1, len(g)); lim = 1.0 if 'express' in site else 4.0
        info.append(f"recopie {'autre site' if 'express' in site else 'notre site'} {c:.1f} %")
        if c > lim: err.append(f'recopie {c:.1f} % (maximum {lim}) ; surtout {sorted(pages.items(), key=lambda x: -x[1])[:4]}')
    autres = {}
    for a, ga in GRAMMES.items():
        if a == f or ('villes-textile' in a and genre != 'ville'): continue
        c = 100 * len(g & ga) / max(1, len(g))
        if c > 2: err.append(f'recopie {c:.1f} % avec {a}')
    lignes = [f"{f} : {'OK' if not err else 'ERREURS'} · {n} mots · {nh} H2 · {nt} tableaux · {ni} photos · {len(o['faq'])} questions · {len(src)} sources · répétitions {pr:.1f} % · {' · '.join(info)}"]
    lignes += [f'   ERREUR {e}' for e in err] + [f'   avert. {a}' for a in av]
    return bool(err), '\n'.join(lignes)
if __name__ == '__main__':
    import multiprocessing as mp
    if len(FICHIERS) > 4:
        with mp.get_context('fork').Pool(4) as p: R_ = p.map(controle, FICHIERS)
    else: R_ = [controle(f) for f in FICHIERS]
    for _, t in R_: print(t)
    sys.exit(any(b for b, _ in R_))
