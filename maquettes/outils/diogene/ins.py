#!/usr/bin/env python3
# Insère (ou remplace) une entrée ville dans lib/refonte-diogene.ts, avant « // __VILLES__ ».
# Usage : python3 ins.py frag/<slug>.frag   (le frag commence par  'slug': { ... },)
import re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[3]
cible = ROOT / 'lib/refonte-diogene.ts'
for f in sys.argv[1:]:
    frag = pathlib.Path(f).read_text().strip().rstrip(',') + ',\n'
    slug = re.search(r"['\"]([^'\"]+)['\"]", frag).group(1)
    s = cible.read_text()
    m = re.search(r"\n  ?'" + re.escape(slug) + r"': \{.*?\n  ?\},\n", s, re.S)
    if m:
        s = s[:m.start() + 1] + frag + s[m.end():]
        print('remplacé', slug)
    else:
        s = s.replace('// __VILLES__', frag + '// __VILLES__')
        print('ajouté', slug)
    cible.write_text(s)
