"""Prépare les corpus de comparaison (suites de 8 mots) à partir des pages enregistrées. Usage : corpus.py <dossier html par site>"""
import sys, os, re, glob, html, hashlib, pickle, unicodedata
B = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__))
def mots(t): return re.findall(r"[a-zàâäéèêëîïôöùûüçœæ0-9]+", unicodedata.normalize('NFC', t.lower()))
def texte(p):
    t = open(p, encoding='utf-8', errors='ignore').read()
    t = re.sub(r'<(script|style|svg|nav|footer)\b.*?</\1>', ' ', t, flags=re.S)
    return html.unescape(re.sub(r'<[^>]+>', ' ', t))
def pages(site, prefixes):
    for u in re.findall(r'<loc>([^<]+)</loc>', open(f'{B}/{site}/sitemap.xml').read()) if False else LISTE[site]:
        c = '/' + u.split('/', 3)[3] if u.count('/') > 2 else '/'
        if any(c.startswith(p) for p in prefixes) or c == '/':
            f = f'{B}/{site}/html/{hashlib.md5(u.encode()).hexdigest()}.html'
            if os.path.exists(f): yield c, f
r = pickle.load(open(f'{B}/r.pkl', 'rb'))
LISTE = {s: [x['u'] for x in r if x['d'] == s] for s in ('allonuisibleidf.fr', 'allonuisibleexpress.fr')}
C = {}
for site in LISTE:
    d = {}
    for c, f in pages(site, ['/blog/', '/services/', '/professionnels', '/mairies', '/tarifs', '/service', '/faq']):
        w = mots(texte(f)); 
        for i in range(len(w) - 7): d.setdefault(hash(' '.join(w[i:i+8])) & 0xffffffffffff, c)
    C[site] = d; print(site, len(d))
pickle.dump(C, open(f'{B}/corpus.pkl', 'wb'))
