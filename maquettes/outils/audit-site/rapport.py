import json, collections, re
a = json.load(open('audit.json')); res = a['res']
d = json.load(open('crawl.json')); plan = set(d['plan'])
def fam(p):
    s = p.split('/'); return '/' + s[1] + ('/*' if len(s) > 2 else '')
P = lambda *x: print(*x)
P('== assets manquants'); [P(' ', k, len(v), v[:3]) for k, v in a['assets'].items()]
P('== titres en double', len(a['titres_dup'])); [P(' ', k[:80], v[:4]) for k, v in list(a['titres_dup'].items())[:15]]
P('== descriptions en double', len(a['descs_dup'])); [P(' ', k[:80], v[:4]) for k, v in list(a['descs_dup'].items())[:15]]
def liste(nom, cond, n=12, f=lambda p, r: ''):
    l = [p for p, r in res.items() if cond(p, r)]
    P(f'== {nom} : {len(l)}', dict(collections.Counter(fam(p) for p in l).most_common(8)))
    for p in l[:n]: P('   ', p, f(p, res[p]))
liste('sans titre', lambda p, r: not r['title'])
liste('titre > 65', lambda p, r: len(r['title']) > 65, 6, lambda p, r: (len(r['title']), r['title']))
liste('titre < 30', lambda p, r: len(r['title']) < 30, 6, lambda p, r: r['title'])
liste('sans description', lambda p, r: not r['desc'])
liste('description > 165', lambda p, r: len(r['desc']) > 165, 5, lambda p, r: len(r['desc']))
liste('description < 70', lambda p, r: 0 < len(r['desc']) < 70, 5, lambda p, r: r['desc'])
liste('canonique absente', lambda p, r: not r['canon'])
liste('canonique différente', lambda p, r: r['canon'] and r['canon'].rstrip('/') != ('https://allonuisibleidf.fr' + p).rstrip('/'), 12, lambda p, r: r['canon'])
liste('noindex', lambda p, r: 'noindex' in r['robots'], 12, lambda p, r: r['robots'])
liste('noindex dans le plan', lambda p, r: 'noindex' in r['robots'] and p in plan)
liste('max-image-preview absent', lambda p, r: 'max-image-preview:large' not in r['robots'] and 'noindex' not in r['robots'], 8, lambda p, r: r['robots'])
liste('H1 != 1', lambda p, r: len(r['h1']) != 1, 12, lambda p, r: r['h1'])
liste('sans og:image', lambda p, r: not r['og'])
liste('JSON-LD invalide', lambda p, r: r['ld_err'])
liste('JSON-LD incomplet', lambda p, r: r['ld_pb'], 12, lambda p, r: r['ld_pb'][:3])
liste('aggregateRating', lambda p, r: r['agg'])
liste('sans FAQ structurée (plan)', lambda p, r: p in plan and r['faq'] == 0, 40)
liste('FAQ < 8 (plan)', lambda p, r: p in plan and 0 < r['faq'] < 8, 10, lambda p, r: r['faq'])
liste('alt absent', lambda p, r: r['alt_absent'], 8, lambda p, r: r['alt_absent'])
liste('alt vide', lambda p, r: r['alt_vide'], 5, lambda p, r: r['alt_vide'])
liste('emoji', lambda p, r: r['emoji'], 12, lambda p, r: r['emoji'])
liste('tiret long', lambda p, r: r['tiret'], 12, lambda p, r: r['tiret'][:2])
liste('biocide (naturel, sans danger, non toxique)', lambda p, r: r['biocide'], 0)
liste('video controls nu', lambda p, r: r['video_nu'], 12, lambda p, r: r['video_nu'])
liste('target blank sans noopener', lambda p, r: r['blank_sans_rel'])
liste('liens vides', lambda p, r: r['a_vides'], 6, lambda p, r: r['a_vides'])
liste('sauts de niveau de titres', lambda p, r: r['saut'], 6, lambda p, r: r['saut'])
liste('sans <main>', lambda p, r: not r['main'])
liste('entrants < 5 (plan)', lambda p, r: p in plan and r['entrants'] < 5, 30, lambda p, r: r['entrants'])
liste('mots < 600 (plan)', lambda p, r: p in plan and r['mots'] < 600, 30, lambda p, r: r['mots'])
P('== par famille : pages, mots moyens (min), entrants moyens (min), FAQ moy, images moy')
F = collections.defaultdict(list)
for p, r in res.items(): F[fam(p)].append(r)
for f, l in sorted(F.items(), key=lambda x: -len(x[1])):
    P(f'  {f:55} {len(l):4} | mots {sum(r["mots"] for r in l)//len(l):5} ({min(r["mots"] for r in l)}) | entrants {sum(r["entrants"] for r in l)//len(l):4} ({min(r["entrants"] for r in l)}) | FAQ {sum(r["faq"] for r in l)/len(l):.1f} | img {sum(r["img"] for r in l)//len(l)}')
P('== mots-clés obligatoires manquants par famille')
for k in ['urgence', 'traitement', 'société de', 'exterminateur']:
    l = [p for p, r in res.items() if not r['kw'][k] and p in plan]
    P(' ', k, len(l), dict(collections.Counter(fam(p) for p in l).most_common(10)))
l = [p for p, r in res.items() if not r['discret'] and p in plan]; P('== sans véhicule discret', len(l), dict(collections.Counter(fam(p) for p in l).most_common(20)))
c = collections.Counter(); ex = collections.defaultdict(list)
for p, r in res.items():
    for x in r['interdits']:
        m = re.search(r"souvent|la plupart|nombreu|beaucoup|fréquent|majorit|presque toujours|tant d|volontiers|autant d", x[40:]) or re.search(r"souvent|la plupart|nombreu|beaucoup|fréquent|majorit|presque toujours|tant d|volontiers|autant d", x)
        c[(fam(p), m.group(0))] += 1
P('== mots interdits (occurrences) :', sum(c.values()))
ff = collections.Counter()
for (f, w), n in c.items(): ff[f] += n
P(' par famille', ff.most_common()); 
ww = collections.Counter()
for (f, w), n in c.items(): ww[w] += n
P(' par mot', ww.most_common())
