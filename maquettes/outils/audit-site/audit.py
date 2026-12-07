import json, re, html, hashlib, os, collections, sys, urllib.parse
R = '/Users/khloe/Documents/allo-nuisible-idf'
d = json.load(open('crawl.json')); plan = list(dict.fromkeys(d['plan'])); pages = d['pages']
def lire(p):
    f = f'html/{hashlib.md5(p.encode()).hexdigest()}.html'
    return open(f).read() if os.path.exists(f) else None
INTERDITS = r"souvent|la plupart|nombreu|beaucoup|fréquent|majorit|presque toujours|tant d[e’']|volontiers|autant d[e’']"
BIOCIDE = r"non toxique|sans danger|\bnaturel"
EMOJI = re.compile('[\U0001F300-\U0001FAFF☀-➿⭐⬆✅❌]')
res = {}; titres = collections.defaultdict(list); descs = collections.defaultdict(list)
entrants = collections.Counter(); assets_manquants = collections.defaultdict(set); ext = collections.defaultdict(set)
liens_casses = collections.defaultdict(set); tels = collections.Counter()
def existe_asset(u):
    u = urllib.parse.unquote(u.split('?')[0].split('#')[0])
    return os.path.exists(R + '/public' + u)
for p in pages:
    t = lire(p)
    if t is None: continue
    r = {}
    m = re.search(r'<title>(.*?)</title>', t, re.S); r['title'] = html.unescape(m.group(1)).strip() if m else ''
    m = re.search(r'<meta name="description" content="([^"]*)"', t); r['desc'] = html.unescape(m.group(1)) if m else ''
    m = re.search(r'<link rel="canonical" href="([^"]*)"', t); r['canon'] = m.group(1) if m else ''
    m = re.search(r'<meta name="robots" content="([^"]*)"', t); r['robots'] = m.group(1) if m else ''
    m = re.search(r'<meta property="og:image" content="([^"]*)"', t); r['og'] = html.unescape(m.group(1)) if m else ''
    m = re.search(r'<meta property="og:title" content="([^"]*)"', t); r['ogt'] = html.unescape(m.group(1)) if m else ''
    r['lang'] = bool(re.search(r'<html[^>]+lang="fr', t))
    r['viewport'] = 'name="viewport"' in t
    body = re.sub(r'<(script|style|noscript)[^>]*>.*?</\1>', ' ', t, flags=re.S)
    r['h1'] = [html.unescape(re.sub('<[^>]+>', '', x)).strip() for x in re.findall(r'<h1[^>]*>(.*?)</h1>', body, re.S)]
    r['h2'] = [html.unescape(re.sub('<[^>]+>', '', x)).strip() for x in re.findall(r'<h2[^>]*>(.*?)</h2>', body, re.S)]
    # ordre des titres
    niveaux = [int(x) for x in re.findall(r'<h([1-6])[\s>]', body)]
    r['saut'] = sum(1 for a, b in zip(niveaux, niveaux[1:]) if b > a + 1)
    mm = re.search(r'<main.*?</main>', body, re.S); main = mm.group(0) if mm else body
    r['main'] = bool(mm)
    txt = html.unescape(re.sub(r'<[^>]+>', ' ', main)); txt = re.sub(r'\s+', ' ', txt)
    low = txt.lower(); r['mots'] = len(txt.split())
    def ctx(rx, s=low):
        return [s[max(0, m.start() - 45):m.end() + 45] for m in re.finditer(rx, s)]
    r['interdits'] = ctx(INTERDITS); r['biocide'] = ctx(BIOCIDE)
    full = html.unescape(re.sub(r'<[^>]+>', ' ', body))
    r['tiret'] = ctx('—', full); r['emoji'] = sorted(set(EMOJI.findall(full)))
    r['kw'] = {k: (k in low) for k in ['urgence', 'traitement', 'société de', 'exterminateur']}
    r['discret'] = 'discret' in low
    r['euro'] = len(re.findall(r'\d\s?€', full))
    r['garantie1an'] = len(re.findall(r'garanti[es]* (?:de |d[’\']un |pendant |jusqu[’\']à )?(?:1|un) an', low))
    r['garantie3mois'] = len(re.findall(r'3 mois', low))
    # JSON-LD
    types = collections.Counter(); r['ld_err'] = 0; r['faq'] = 0; r['agg'] = False; r['video_ld'] = []; r['ld_pb'] = []
    def walk(o):
        if isinstance(o, dict):
            ty = o.get('@type')
            for x in (ty if isinstance(ty, list) else [ty]):
                if x: types[x] += 1
            if ty == 'Question': r['faq'] += 1
            if 'aggregateRating' in o or ty == 'AggregateRating': r['agg'] = True
            if ty == 'VideoObject':
                manq = [k for k in ['name', 'description', 'thumbnailUrl', 'uploadDate', 'contentUrl'] if not o.get(k)]
                r['video_ld'].append(o.get('contentUrl', ''))
                if manq: r['ld_pb'].append('VideoObject sans ' + ','.join(manq))
            if ty in ('Article', 'BlogPosting'):
                manq = [k for k in ['headline', 'image', 'datePublished', 'author'] if not o.get(k)]
                if manq: r['ld_pb'].append('Article sans ' + ','.join(manq))
                if len(o.get('headline', '')) > 110: r['ld_pb'].append('headline > 110')
            for v in o.values(): walk(v)
        elif isinstance(o, list):
            for v in o: walk(v)
    lds = re.findall(r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', t, re.S)
    for j in lds:
        try: walk(json.loads(j))
        except Exception: r['ld_err'] += 1
    r['types'] = dict(types)
    ldtxt = ' '.join(lds)
    for u in re.findall(r'https://allonuisibleidf\.fr(/[^"\\ ]+\.(?:jpg|jpeg|png|webp|mp4|svg))', ldtxt):
        if not existe_asset(u): assets_manquants[u].add(p)
    # images
    imgs = re.findall(r'<img\b[^>]*>', body); r['img'] = len(imgs); r['alt_absent'] = 0; r['alt_vide'] = 0; r['img_sans_dim'] = 0
    for im in imgs:
        a = re.search(r'\balt="([^"]*)"', im)
        if a is None: r['alt_absent'] += 1
        elif a.group(1) == '': r['alt_vide'] += 1
        if not re.search(r'\bwidth=', im) and 'aspect' not in im and 'object-cover' not in im: r['img_sans_dim'] += 1
    srcs = set(re.findall(r'(?:src|poster)="(/[^"]+)"', body)) | set(re.findall(r'<source[^>]+src="(/[^"]+)"', body))
    for ss in re.findall(r'srcset="([^"]+)"', body, re.I) + re.findall(r'srcSet="([^"]+)"', body):
        for part in html.unescape(ss).split(','):
            u = part.strip().split(' ')[0]
            if u.startswith('/'): srcs.add(u)
    for u in srcs:
        u = html.unescape(u)
        if u.startswith('/_next/image'):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(u).query).get('url', [''])[0]
            if q.startswith('/') and not existe_asset(q): assets_manquants[q].add(p)
        elif u.startswith('/_next/'): continue
        elif not existe_asset(u): assets_manquants[u].add(p)
    if r['og'].startswith('https://allonuisibleidf.fr/') and re.search(r'\.(jpg|jpeg|png|webp)$', r['og']):
        if not existe_asset(r['og'][len('https://allonuisibleidf.fr'):]): assets_manquants[r['og']].add(p)
    r['videos'] = sorted(set(re.findall(r'/[a-z0-9/_-]+\.mp4', body)))
    r['video_nu'] = len(re.findall(r'<video\b[^>]*\bcontrols', body))
    # liens
    hrefs = [html.unescape(x) for x in re.findall(r'<a\b[^>]*\bhref="([^"]*)"', body)]
    internes = set()
    for h in hrefs:
        if h.startswith('tel:'): tels[h] += 1
        elif h.startswith('/') and not h.startswith('//'):
            c = (h.split('#')[0].split('?')[0].rstrip('/') or '/'); internes.add(c)
            if c not in pages: liens_casses[c].add(p)
            elif pages[c]['st'] != 200: liens_casses[c].add(p)
        elif h.startswith('https://allonuisibleidf.fr'):
            c = (h[len('https://allonuisibleidf.fr'):].split('#')[0].rstrip('/') or '/'); internes.add(c)
        elif h.startswith('http'): ext[h].add(p)
    internes.discard(p); r['sortants'] = len(internes)
    for c in internes: entrants[c] += 1
    r['a_vides'] = len(re.findall(r'<a\b[^>]*>\s*</a>', body))
    r['blank_sans_rel'] = len([x for x in re.findall(r'<a\b[^>]*target="_blank"[^>]*>', body) if 'noopener' not in x])
    r['mairie'] = '/mairies/' in body
    r['faq_visible'] = bool(re.search(r'questions fréquentes|faq', low))
    r['formulaire'] = 'rappel' in low
    res[p] = r
    titres[r['title']].append(p); descs[r['desc']].append(p)
for p in res: res[p]['entrants'] = entrants[p]
json.dump({'res': res, 'assets': {k: sorted(v) for k, v in assets_manquants.items()}, 'ext': {k: sorted(v)[:5] for k, v in ext.items()},
           'casses': {k: sorted(v) for k, v in liens_casses.items()}, 'tels': dict(tels),
           'titres_dup': {k: v for k, v in titres.items() if len(v) > 1}, 'descs_dup': {k: v for k, v in descs.items() if len(v) > 1}}, open('audit.json', 'w'), ensure_ascii=False)
print('pages analysées', len(res)); print('assets manquants', len(assets_manquants)); print('liens cassés', len(liens_casses)); print('liens externes uniques', len(ext)); print('tels', dict(tels))
