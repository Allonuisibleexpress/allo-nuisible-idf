import json, urllib.request, urllib.parse, urllib.error, time
a = json.load(open('audit.json')); ext = a['ext']; pb = {}
for host in ['commons.wikimedia.org', 'fr.wikipedia.org', 'en.wikipedia.org']:
    urls = [u for u in ext if urllib.parse.urlparse(u).netloc == host and '/wiki/' in u]
    t2u = {}
    for u in urls:
        t = urllib.parse.unquote(urllib.parse.urlparse(u).path.split('/wiki/', 1)[1]).replace('_', ' ')
        t2u.setdefault(t, u)
    titres = list(t2u); absents = 0; erreurs = 0
    for i in range(0, len(titres), 50):
        lot = titres[i:i + 50]; r = None
        data = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'titles': '|'.join(lot), 'redirects': 1}).encode()
        for essai in range(5):
            try:
                r = json.load(urllib.request.urlopen(urllib.request.Request(f'https://{host}/w/api.php', data=data, headers={'User-Agent': 'VerificationLiens/1.0 (controle de liens sortants)'}), timeout=60)); break
            except urllib.error.HTTPError as e:
                time.sleep(min(120, int(e.headers.get('Retry-After') or 30)) + 5)
            except Exception: time.sleep(10)
        if r is None: erreurs += len(lot); continue
        norm = {n['to']: n['from'] for n in r['query'].get('normalized', [])}
        for pg in r['query'].get('pages', {}).values():
            if 'missing' in pg or 'invalid' in pg:
                t = norm.get(pg.get('title'), pg.get('title')); u = t2u.get(t) or t2u.get((t or '').replace('_', ' ')) or t
                pb[u] = ext.get(u, [])[:3]; absents += 1
        time.sleep(5)
    print(host, len(titres), 'titres ; absents', absents, '; non vérifiés', erreurs, flush=True)
json.dump(pb, open('wiki.json', 'w'), ensure_ascii=False, indent=1)
for u, p in pb.items(): print('ABSENT', u, p)
print('FINI')
