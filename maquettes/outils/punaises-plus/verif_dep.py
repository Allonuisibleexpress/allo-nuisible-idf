"""Contrôle d'une page département : python3 verif_dep.py <dep> (fichier lib/refonte-punaises-dep/<dep>.ts)"""
import sys, os, re, json, glob
H = os.path.dirname(os.path.abspath(__file__)); a = sys.argv[1:]; sys.argv = [sys.argv[0], '___']
src = open(H + '/verif.py', encoding='utf-8').read(); exec(src[:src.index('cibles = ')].replace("os.path.dirname(os.path.abspath(__file__))", repr(H)))
exec(src[src.index('# nombres admis'):src.index('tot = 0')]); V = json.dumps(INS, ensure_ascii=False); tot = 0
DEP = {os.path.basename(f)[:-3]: open(f, encoding='utf-8').read() for f in glob.glob(R + '/lib/refonte-punaises-dep/*.ts') if os.path.basename(f) not in ('index.ts', 'commun.ts')}
paris = open(R + '/lib/refonte-punaises-departements.ts', encoding='utf-8').read()
corpus = {**C, **{('page', s): G(tx(t)) for s, t in PAGE.items()}, **{('dep', s): G(tx(t)) for s, t in DEP.items()}, ('dep', 'paris'): G(tx(paris))}
for s in a:
    t = DEP.get(s); E = []
    if not t: print(s, 'FICHIER ABSENT'); tot += 1; continue
    x = tx(t); low = x.lower()
    if '—' in t or '–' in t: E.append('tiret long')
    E += [f'mot interdit « {m} » : …{low[max(0, low.find(m) - 30):low.find(m) + 25]}…' for m in MOTS_INTERDITS if m in low]
    E += [f'lien absent {l}' for l in set(re.findall(r'\]\((/[^)\s#]*)', t)) if (l.rstrip('/') or '/') not in urls]
    for c in 'accroche societe chiffres quartiers local intervention cas quiPaie faq sources blocs essentiel barometre interventionNote methodes pourquoi attente tarifsIntro garantie pros prevention urgence mairieNote'.split():
        if not re.search(r'\b%s:' % c, t): E.append('champ manquant ' + c)
    for f, sl in re.findall(r"photo\('([a-z0-9-]+)', '([^']+)'", t):
        if not os.path.exists(f'{R}/public/villes/{f}/{sl}'): E.append(f'photo absente {f}/{sl}')
    nq = len(re.findall(r"\{ q: '", t)); nz = len(re.findall(r"\bnom: '", t))
    if not 20 <= nq <= 22: E.append(f'FAQ {nq} (20 à 22)')
    if not 6 <= nz <= 8: E.append(f'{nz} secteurs (6 à 8)')
    for p in re.findall(r'(\d[\d ]*)\s?€', x):
        if p.strip() not in ('290', '866'): E.append(f'prix {p} €')
    villes = set(re.findall(r'/punaises-de-lit/([a-z0-9-]+)\)', t)); print(s, len(villes), 'pages ville liées')
    f = [n for n in nb(net(x)) if n not in OK | nb(V)]
    if f: E.append(f'chiffres absents des données Insee : {f}')
    g = G(x); o = set().union(*(v for k, v in corpus.items() if k != ('dep', s))); rc = 100 * len(g & o) / max(1, len(g)); n_ = len(mots(x))
    if rc > 6: E.append(f'recopie {rc:.1f} % : {[" ".join(q) for q in list(g & o)[:8]]}')
    if n_ < 4300: E.append(f'{n_} mots (4 500 attendus)')
    tot += len(E); print(f"{s} : {'OK' if not E else 'ERREURS'} · {n_} mots · recopie {rc:.1f} %"); [print('   ERREUR', e) for e in E]
sys.exit(1 if tot else 0)
