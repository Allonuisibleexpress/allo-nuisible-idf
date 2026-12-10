# Contrôle des textes de ville des pages dératisation (lib/blocs-deratisation/<slug>.json).
# Usage : python3 verif.py [slug…]   (sans argument : toutes les villes)
# Bloquant (E) : structure, mots interdits, tiret long, mots biocides, liens internes inexistants, phrase reprise d'une autre ville.
# À relire (A) : chiffres absents du dossier de la ville, mots-clés manquants, part de texte partagée avec une autre ville.
import json, os, re, sys
R = '/Users/khloe/Documents/allo-nuisible-idf'
D = R + '/lib/blocs-deratisation'
O = R + '/maquettes/outils/derat-blocs'
URLS = set(open(O + '/urls.txt').read().split())
INTERDITS = re.compile(r'souvent|la plupart|nombreu|beaucoup|fréquent|frequent|majorit|presque toujours|\btant d[e’\']|volontiers|\bautant d[e’\']', re.I)
BIOCIDE = re.compile(r'\bnaturel|non toxique|sans danger|inoffensi|sans risque', re.I)
NB_OK = set('1 2 3 4 5 6 7 8 20 24 48 94 119 120 150 1985 1989 2012 528'.split())  # prix, garantie, textes officiels, 7j/7
ATTENDU = {'enBref': 5, 'essentiel': 7}

def textes(b):
    out = list(b['enBref']) + list(b['essentiel']) + [b['signes']['intro']]
    for i in b['signes']['items']: out += [i['t'], i['x']]
    out += [b['urgence']['titre']] + b['urgence']['paras']
    for i in b['intervention']: out += [i['t'], i['x']]
    out += [b['lieux']['intro']]
    for i in b['lieux']['items']: out += [i['t'], i['x']]
    out += [b['soiMeme']['intro'], b['soiMeme']['quand']] + b['soiMeme']['vous'] + [b['eco']]
    out += [b['pourquoi']['titre']] + b['pourquoi']['paras'] + [b['prix']]
    for k in ('saisons', 'erreurs', 'apres'):
        out += [b[k]['titre'], b[k]['intro']]
        for i in b[k]['items']: out += [i['t'], i['x']]
    for i in b.get('cas', []): out += [i['t'], i['x']]
    out += b.get('quiFait', [])
    for f in b['faq']: out += [f['q'], f['a']]
    return out

brut = lambda t: re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', t).replace('**', '')
mots = lambda t: re.findall(r"[a-zàâäçéèêëîïôöùûüœ0-9]+", brut(t).lower())
def phrases(ts):
    for t in ts:
        for p in re.split(r'(?<=[.!?:;])\s+', brut(t)):
            p = p.strip()
            if len(mots(p)) >= 8: yield p
def tuiles(ts, n=6):
    s = set()
    for t in ts:
        m = mots(t)
        s |= {' '.join(m[i:i + n]) for i in range(len(m) - n + 1)}
    return s

tous = {f[:-5]: json.load(open(f'{D}/{f}')) for f in sorted(os.listdir(D)) if f.endswith('.json')}
cibles = sys.argv[1:] or list(tous)
T = {s: textes(b) for s, b in tous.items()}
P = {s: set(phrases(t)) for s, t in T.items()}
S = {s: tuiles(t) for s, t in T.items()}
bilan = 0
for s in cibles:
    if s not in tous: print(f'--  {s} : fichier absent'); continue
    b, E, A = tous[s], [], []
    ts = T[s]; tout = '\n'.join(ts); net = brut(tout)
    # structure
    for k, n in ATTENDU.items():
        if len(b[k]) != n: E.append(f'{k} : {len(b[k])} au lieu de {n}')
    if len(b['signes']['items']) != 6: E.append('signes : 6 attendus')
    if len(b['urgence']['paras']) != 3: E.append('urgence : 3 paragraphes attendus')
    if len(b['intervention']) != 4: E.append('intervention : 4 étapes attendues')
    if len(b['lieux']['items']) != 7: E.append('lieux : 7 attendus')
    if len(b['soiMeme']['vous']) != 5: E.append('soiMeme.vous : 5 attendus')
    if len(b['pourquoi']['paras']) != 3: E.append('pourquoi : 3 paragraphes attendus')
    for k, n in (('saisons', 4), ('erreurs', 5), ('apres', 5)):
        if len(b[k]['items']) != n: E.append(f'{k} : {n} attendus')
    if re.search(r'\*\*|\]\(', b['prix']): E.append('prix : texte simple, sans gras ni lien')
    if 'cas' in b and len(b['cas']) != 5: E.append('cas : 5 attendus')
    if 'quiFait' in b and not 2 <= len(b['quiFait']) <= 3: E.append('quiFait : 2 ou 3 paragraphes attendus')
    if len(b['faq']) < 20: E.append(f"faq : {len(b['faq'])} questions, 20 attendues")
    if not re.match(r'\d{4}-\d\d-\d\d$', b['maj']): E.append('maj : date ISO attendue')
    qs = [f['q'] for f in b['faq']]
    if len(set(qs)) != len(qs): E.append('faq : question en double')
    for f in b['faq']:
        if not f['q'].rstrip().endswith('?'): E.append('faq : question sans « ? » : ' + f['q'])
        if len(mots(f['a'])) < 25: A.append(f"réponse courte ({len(mots(f['a']))} mots) : {f['q']}")
    # écriture
    for m in INTERDITS.finditer(net): E.append('mot interdit : « ' + net[max(0, m.start() - 30):m.end() + 20].replace('\n', ' ') + ' »')
    for m in BIOCIDE.finditer(net): E.append('mot biocide : « ' + net[max(0, m.start() - 30):m.end() + 20].replace('\n', ' ') + ' »')
    if '—' in tout or '–' in tout: E.append('tiret long ou demi-cadratin')
    if re.search(r"[a-zé]'[a-zéèêàâîôû]", tout): A.append("apostrophe droite (utiliser ’)")
    if tout.count('**') % 2: E.append('gras non fermé (nombre impair de **)')
    # liens
    for txt, url in re.findall(r'\[([^\]]+)\]\(([^)]+)\)', tout):
        u = url.split('#')[0]
        if not u.startswith('/'): E.append('lien externe interdit : ' + url)
        elif u not in URLS: E.append('lien interne inconnu : ' + url)
    if re.search(r'\]\s+\(|\[[^\]]*$', tout, re.M): E.append('lien mal formé')
    # chiffres : chacun doit figurer dans le dossier de la ville
    dos = O + f'/dossiers/{s}.txt'
    if os.path.exists(dos):
        dd = open(dos).read().replace(' ', ' ').replace('\xa0', ' ')
        for n in sorted(set(re.findall(r'\d+(?:[ ,]\d+)*', net.replace(' ', ' ').replace('\xa0', ' ')))):
            n2 = n.strip(' ,')
            if n2 not in NB_OK and n2 not in dd: A.append('chiffre absent du dossier : ' + n2)
    else: A.append('dossier absent : ' + dos)
    # règlement : jamais l'article 119 hors du Val-de-Marne et de Paris
    dep94_75 = s.startswith('paris') or s == 'val-de-marne' or re.search(r'\]\(/deratisation/val-de-marne\) / ', dd) if os.path.exists(dos) else True
    if re.search(r'(?<!\d)119(?!\d)', net) and not dep94_75:
        E.append('article 119 cité alors que le dossier ne le donne pas (règlement d’un autre département)')
    # mots-clés (dans les blocs seuls ; la page en compte d'autres)
    bas = net.lower()
    cle = {k: len(re.findall(k, bas)) for k in ['urgence', 'exterminateur', r'(?:société|entreprise) de dératisation', 'dératiseur', 'traitement', 'véhicule discret']}
    for k, mini, maxi in [('urgence', 2, 4), ('exterminateur', 2, 2), (r'(?:société|entreprise) de dératisation', 3, 5), ('dératiseur', 6, 10), ('traitement', 10, 17), ('véhicule discret', 2, 3)]:
        if not mini <= cle[k] <= maxi: A.append(f'mot-clé « {k} » : {cle[k]} (attendu {mini} à {maxi})')
    nl = len(re.findall(r'\]\(/', tout))
    if not 14 <= nl <= 36: A.append(f"liens internes : {nl} (attendu 15 à 32)")
    if len(mots(tout)) < 3900: A.append(f'texte court : {len(mots(tout))} mots (viser 4 000 à 4 500)')
    # originalité vis-à-vis des autres villes
    pire = (0, '')
    for o in tous:
        if o == s: continue
        for p in P[s] & P[o]: E.append(f'phrase identique à {o} : « {p[:110]} »')
        if S[s]:
            r = len(S[s] & S[o]) / len(S[s])
            if r > pire[0]: pire = (r, o)
    if pire[0] > 0.12: A.append(f'{pire[0]:.0%} de suites de 6 mots communes avec {pire[1]} (viser moins de 12 %)')
    n = len(mots(tout))
    print(f"{'OK ' if not E else 'KO '} {s} : {n} mots, {len(b['faq'])} questions, commun max {pire[0]:.0%} {pire[1]} ; " + ', '.join(f"{k.split(')')[-1].strip() or 'société'} {v}" for k, v in cle.items()))
    for e in E: print('   E ' + e)
    for a in A: print('   A ' + a)
    bilan += bool(E)
sys.exit(1 if bilan else 0)
