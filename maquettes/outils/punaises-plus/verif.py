"""Contrôle des compléments punaises : python3 maquettes/outils/punaises-plus/verif.py [slug ...]
Bloquant : structure, tiret long, mots interdits, liens, prix, chiffres absents des données, recopie, longueur."""
import sys, os, re, json, glob
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../../..'); D = R + '/lib/punaises-plus/'
sys.path.insert(0, H + '/../refonte-familles'); from config import MOTS_INTERDITS
urls = set(open(H + '/../refonte-familles/urls.txt').read().split()); INS = json.load(open(H + '/insee.json'))
ch = lambda t: [m[1] for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'", t)]
tx = lambda t: ' '.join(s for s in ch(t) if ' ' in s)
net = lambda s: re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', s).replace('**', '')
mots = lambda s: re.findall(r"[a-zà-ÿœ0-9]+", net(s).lower())
def G(s, n=8): w = mots(s); return set(tuple(w[i:i + n]) for i in range(len(w) - n + 1))
B = open(R + '/lib/refonte-punaises.ts', encoding='utf-8').read(); pos = [(m.start(), m[1]) for m in re.finditer(r"\n  '?([a-z0-9-]+)'?: \{\n    maj:", B)] + [(len(B), '')]
PAGE = {pos[i][1]: B[pos[i][0]:pos[i + 1][0]] for i in range(len(pos) - 1)}
F = {os.path.basename(f)[:-3]: open(f, encoding='utf-8').read() for f in glob.glob(D + '*.ts') if os.path.basename(f) not in ('index.ts', 'type.ts')}
C = {('plus', s): G(tx(t)) for s, t in F.items()}
cibles = sys.argv[1:] or sorted(F)
if len(cibles) <= 40: C |= {('page', s): G(tx(t)) for s, t in PAGE.items()}
# nombres admis partout : biologie, protocole, prix, loi, contacts
OK = set('290 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 24 25 27 30 40 45 48 50 60 72 78 90 100 200 365 500 866 1989 2017 2022 2023 2024 2025 2026 2027 89 462 0806 706 806 706806 0806706806 07 68 72 0 1919 1945 1946 1970 1971 1990 1991 2005 2006 2020 2021 2012 94 75 92 93 77 78 91 95 1,5 4,5 636'.split())
nb = lambda s: set(x.replace(' ', '').replace('\u202f', '').replace('\xa0', '') for x in re.findall(r'\d{1,3}(?:[  \u202f]\d{3})+|\d+(?:,\d+)?', s))
tot = 0
for s in cibles:
    if s not in F: print(s, ': FICHIER ABSENT'); tot += 1; continue
    t = F[s]; x = tx(t); low = x.lower(); E = []
    if '—' in t or '–' in t: E.append('tiret long')
    E += [f'mot interdit « {m} » : …{low[max(0, low.find(m) - 30):low.find(m) + 25]}…' for m in MOTS_INTERDITS + ['partout en france', 'leader', 'n°1'] if m in low]
    E += [f'lien absent {l}' for l in set(re.findall(r'\]\((/[^)\s#]*)', t)) if (l.rstrip('/') or '/') not in urls]
    if re.search(r'\]\(http', t): E.append('lien externe interdit (la source Insee est ajoutée par la page)')
    n = lambda k: len(re.findall(k, t))
    sect = lambda k, a: (re.search(r'\n  %s: \{(.*?)\n  \}' % k, t, re.S) or re.search(r'\n  %s: \[(.*?)\n  \]' % k, t, re.S) or [0, ''])[1]
    for nom, got, mi, ma in [('signes.items', len([c for c in ch(sect('signes', 0))]) - 2, 6, 6), ('chiffres.lignes', sect('chiffres', 0).count('{ i:'), 8, 10), ('logements.lignes', sect('logements', 0).count('{ l:'), 5, 6), ('guide.blocs', sect('guide', 0).count('{ t:') + sect('guide', 0).count('{\n        t:'), 6, 8), ('calendrier.etapes', sect('calendrier', 0).count('{ t:'), 6, 6), ('choisir.criteres', sect('choisir', 0).count('{ t:'), 6, 6), ('faq', sect('faq', 0).count('{ q:'), 6, 6)]:
        if not mi <= got <= ma: E.append(f'{nom} : {got} au lieu de {mi}' + (f' à {ma}' if ma != mi else ''))
    for p in re.findall(r'(\d[\d ]*)\s?€', x):
        if p.strip() not in ('290', '866'): E.append(f'prix {p} €')
    page = PAGE.get(s, ''); admis = OK | nb(json.dumps(INS.get(s, {}), ensure_ascii=False)) | nb(page)
    f = [a for a in nb(net(x)) if a not in admis]
    if f: E.append(f'chiffres absents des données : {f}')
    n_ = len(mots(x)); g = G(x); autres = set().union(*(v for k, v in C.items() if k != ('plus', s))) if len(C) > 1 else set()
    rc = 100 * len(g & autres) / max(1, len(g))
    if rc > 6: ex = [' '.join(q) for q in list(g & autres)[:6]]; E.append(f'recopie {rc:.1f} % : {ex}')
    if n_ < 3000: E.append(f'{n_} mots (3 200 attendus)')
    q1 = set(re.findall(r"q: '([^']+)'", page)); E += [f'question déjà sur la page : {q}' for q in re.findall(r"q: '([^']+)'", t) if q in q1]
    tot += len(E); print(f"{s} : {'OK' if not E else 'ERREURS'} · {n_} mots · recopie {rc:.1f} %"); [print('   ERREUR', e) for e in E]
sys.exit(1 if tot else 0)
