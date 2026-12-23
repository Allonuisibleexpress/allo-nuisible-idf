"""Relecture des anciennes fiches (lib/refonte-punaises.ts), 23/12/2026.
  python3 relecture.py extraire <nom> <slug>... : écrit relecture/<nom>.txt (toutes les questions-réponses, puis les phrases suspectes)
  python3 relecture.py appliquer <nom>          : applique relecture/<nom>.json  [["slug", "ancien texte exact", "nouveau texte"], ...]"""
import sys, os, re, json
H = os.path.dirname(os.path.abspath(__file__)); a = sys.argv[1:]; sys.argv = ['x']
exec(open(H + '/repet.py', encoding='utf-8').read().split('a = sys.argv[1:]\n')[0].replace('os.path.abspath(__file__)', repr(H + '/repet.py')))
SUSPECT = re.compile(r"[Bb]ien des (?:[^.:;]{0,90}?(?:,| et| ou) (?:de |d’)|\*\*[^.:;]{0,90}?(?:,| et| ou) (?:de |d’))|énormément|(?:Oui|Non) : (?:oui|non)|provient[^.;]{0,120}, par un|abondent|en général (?:que|plus d)|\b(\w{3,}) \1\b|\bde de |\ble le |\bla la | ,|\(\)|\.\.")
f = H + '/relecture/' + a[1]
if a[0] == 'extraire':
    o = []
    for s in a[2:]:
        o.append('## ' + s); x, y = B[s]; b = t[x:y]
        o += [f'Q {q}\nR {r}' for q, r in re.findall(r"\{\s*q: '([^']*)',\s*a: '([^']*)'", b)]
        o += ['SUSPECT ' + p for _, p in TOUT[s] if SUSPECT.search(p)]
    open(f + '.txt', 'w', encoding='utf-8').write('\n'.join(o)); print(len(a) - 2, 'villes', sum(map(len, o)), 'signes')
else:
    L = json.load(open(f + '.json', encoding='utf-8')); err = 0
    for s, u, v in L:
        x, y = B[s]; k = t[x:y].count(u); m = re.search(INTERDIT, v, re.I)
        if k != 1 or m: err += 1; print('REFUS', s, k, m and m.group(0), u[:80]); continue
        i = t.index(u, x); t = t[:i] + v + t[i + len(u):]; d = len(v) - len(u)
        B = {q: (p + d if p > i else p, r + d if r > i else r) for q, (p, r) in B.items()}
    open(F, 'w', encoding='utf-8').write(t); print(len(L) - err, 'corrections,', err, 'refus')
