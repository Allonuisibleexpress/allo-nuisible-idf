"""Fiche de travail d'une ville : python3 maquettes/outils/punaises-plus/infos.py <slug>  (données Insee, page actuelle, liens)"""
import sys, os, re, json
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../../..'); s = sys.argv[1]
D = json.load(open(H + '/insee.json')).get(s)
print('# ', s)
if D:
    print('Code Insee', D['code'])
    for k, v in D.items():
        if k == 'code': continue
        print(f'\n[{k}]')
        for l in v: print(' | '.join(l))
else: print('PAS DE FICHE INSEE : reprendre uniquement les chiffres déjà présents dans la page')
t = open(R + '/lib/refonte-punaises.ts', encoding='utf-8').read()
m = re.search(r"\n  '?%s'?: \{\n    maj:" % re.escape(s), t); f = re.search(r"\n  '?[a-z0-9-]+'?: \{\n    maj:", t[m.end():])
print('\n## PAGE ACTUELLE (ne rien répéter de ce qu’elle dit déjà ; ses faits locaux sont vérifiés et réutilisables)\n', t[m.start():m.end() + (f.start() if f else len(t))])
u = set(open(H + '/../refonte-familles/urls.txt').read().split())
print('\n## LIENS PERMIS vers la ville :', ' '.join(x for x in sorted(u) if x.endswith('/' + s)))
print('Articles et pages punaises :', ' '.join(x for x in sorted(u) if re.search(r'punaise|cryog|vapeur-seche|piqure', x) and not x.startswith('/punaises-de-lit/')))
