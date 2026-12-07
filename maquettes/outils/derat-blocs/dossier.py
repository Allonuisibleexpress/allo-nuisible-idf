# Dossier d'une ville pour l'écriture des textes dératisation : ce que la page dit déjà (faits sourcés), les liens
# internes autorisés, et l'article Wikipédia de la ville (géographie, urbanisme, logement, transports).
# Usage : python3 dossier.py <slug> [<slug>…]   (HTML des pages : dossier d'audit, voir H ci-dessous)
import re, os, sys, json, html, hashlib, urllib.request, urllib.parse, time
R = '/Users/khloe/Documents/allo-nuisible-idf'
H = os.environ.get('AUDIT', '/private/tmp/claude-501/s/164254526589/scratchpad/audit')
D = R + '/maquettes/outils/derat-blocs'
os.makedirs(D + '/dossiers', exist_ok=True); os.makedirs(D + '/wiki', exist_ok=True)
pages = json.load(open(H + '/crawl.json'))['pages']
def page(p): return open(f'{H}/html/{hashlib.md5(p.encode()).hexdigest()}.html').read()
def md(h):
    h = re.sub(r'<(script|style|noscript|svg|figure)[^>]*>.*?</\1>', ' ', h, flags=re.S)
    h = re.sub(r'<strong[^>]*>(.*?)</strong>', r'**\1**', h, flags=re.S)
    h = re.sub(r'<a[^>]+href="(/[^"]*)"[^>]*>(.*?)</a>', lambda m: f'[{re.sub("<[^>]+>", "", m.group(2)).strip()}]({m.group(1)})', h, flags=re.S)
    h = re.sub(r'<h3[^>]*>(.*?)</h3>', r'\n### \1\n', h, flags=re.S)
    h = re.sub(r'</(p|li|div|article|tr|summary|details)>', '\n', h)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', h))
    return re.sub(r'\n\s*\n+', '\n', re.sub(r'[ \t]+', ' ', t)).strip()
GARDER = ('Société de dératisation', 'Entreprise de dératisation', 'Où se cachent', 'Dératiseur ', 'Intervention contre', 'Vos questions', 'Qui fait quoi', 'en chiffres')
def wiki(slug, t):
    f = f'{D}/wiki/{slug}.txt'
    for alt in (f, f'{R}/maquettes/outils/{slug}/wiki.txt', f'{R}/maquettes/outils/villes/{slug}/wiki.txt'):
        if os.path.exists(alt) and os.path.getsize(alt) > 2000: return open(alt).read()
    m = re.search(r'href="https://fr\.wikipedia\.org/wiki/([^"#]+)"', t)
    if not m: return ''
    titre = urllib.parse.unquote(html.unescape(m.group(1)))
    try:
        raw = urllib.request.urlopen(urllib.request.Request('https://fr.wikipedia.org/w/index.php?action=raw&title=' + urllib.parse.quote(titre), headers={'User-Agent': 'VerificationLiens/1.0 (lecture d article)'}), timeout=60).read().decode()
    except Exception as e:
        print('  wiki indisponible', slug, e); return ''
    time.sleep(2); open(f, 'w').write(raw); return raw
def nettoie_wiki(raw):
    raw = re.sub(r'<ref[^>]*/>', '', raw); raw = re.sub(r'<ref[^>]*>.*?</ref>', '', raw, flags=re.S)
    raw = re.sub(r'\{\|.*?\|\}', '', raw, flags=re.S)
    for _ in range(4): raw = re.sub(r'\{\{[^{}]*\}\}', '', raw)
    raw = re.sub(r'\[\[(?:Fichier|File|Image|Catégorie):[^\]]*\]\]', '', raw)
    raw = re.sub(r'\[\[[^\]|]*\|([^\]]*)\]\]', r'\1', raw); raw = re.sub(r'\[\[([^\]]*)\]\]', r'\1', raw)
    raw = re.sub(r"'{2,}", '', raw); raw = re.sub(r'<[^>]+>', '', raw)
    parts = re.split(r'\n(==+[^=\n]+==+)\n', '\n' + raw); out = [parts[0][:1800]]
    veut = re.compile(r'géograph|situation|localisation|hydrograph|relief|urbanisme|morphologie|quartier|logement|habitat|transport|voies|économie|commerce|lieux|monument|patrimoine|parc|espaces verts|risques|toponym|histoire|équipement|enseignement|santé|culture', re.I)
    garde = False
    for i in range(1, len(parts), 2):
        titre, corps = parts[i], parts[i + 1]
        niveau = len(titre) - len(titre.lstrip('='))
        if niveau == 2: garde = bool(veut.search(titre))
        if garde or veut.search(titre): out.append(titre + '\n' + corps.strip()[:2600])
    t = re.sub(r'\n{3,}', '\n\n', '\n'.join(out))
    return t[:16000]
for slug in sys.argv[1:]:
    p = '/deratisation/' + slug; t = page(p)
    m = re.search(r'<main.*?</main>', t, re.S).group(0)
    titre = html.unescape(re.search(r'<title>(.*?)</title>', t).group(1)); h1 = md(re.search(r'<h1[^>]*>.*?</h1>', m, re.S).group(0))
    parts = re.split(r'(<h2[^>]*>.*?</h2>)', m, flags=re.S)
    out = [f'# DOSSIER {slug}', f'Titre de la page : {titre}', f'H1 : {h1}', '', '## Haut de page (accroche, en bref)', md(parts[0])[:1500], '']
    for i in range(1, len(parts), 2):
        h2 = md(parts[i]); corps = md(parts[i + 1])
        if any(g in h2 for g in GARDER): out += [f'## {h2}', corps, '']
    liens = sorted(set(html.unescape(x).split('#')[0] for x in re.findall(r'<a[^>]+href="(/[^"]*)"', m)))
    liens = [l for l in liens if l in pages and not re.search(r'\.(jpg|png|mp4|csv|json|md)$', l)]
    meme = [l for l in liens if l.endswith('/' + slug)]
    out += ['## Liens internes autorisés (uniquement ceux-ci)', 'Autres pages de la ville : ' + ', '.join(meme), 'Tous : ' + ', '.join(liens), '']
    src = [html.unescape(re.sub('<[^>]+>', '', x)).strip() for x in re.findall(r'<a[^>]+target="_blank"[^>]*>(.*?)</a>', m, re.S)]
    out += ['## Sources déjà citées sur la page', '\n'.join('- ' + s for s in dict.fromkeys(src) if len(s) > 12 and 'CC BY' not in s and 'domaine public' not in s.lower())[:2500], '']
    w = wiki(slug, t)
    if w: out += ['## Article Wikipédia de la ville (extraits, pour la géographie, l’urbanisme, le logement, les transports : à citer « d’après Wikipédia » si un chiffre en est tiré)', nettoie_wiki(w)]
    open(f'{D}/dossiers/{slug}.txt', 'w').write('\n'.join(out)); print(slug, len('\n'.join(out)) // 1000, 'ko, wiki', 'oui' if w else 'non')
