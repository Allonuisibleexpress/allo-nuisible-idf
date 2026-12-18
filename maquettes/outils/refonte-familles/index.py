#!/usr/bin/env python3
"""Régénère <dossier>/index.ts d'une famille. Usage : python3 index.py <famille> [slugs à exclure]"""
import sys, os, glob, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from config import FAMILLES
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
fam = sys.argv[1]; F = FAMILLES[fam]; D = f"{R}/{F['dossier']}"
exclus = set(sys.argv[2:])
slugs = [s for s in sorted(os.path.basename(f)[:-3] for f in glob.glob(f'{D}/*.ts') if not f.endswith('index.ts')) if s not in exclus]
ident = lambda s: 'v_' + re.sub(r'[^a-z0-9]', '_', s)
L = [f'// Généré par maquettes/outils/refonte-familles/index.py {fam} : une entrée par fichier <slug>.ts de ce dossier.', "import type { RefontePun } from '@/lib/refonte-punaises'"]
L += [f"import {ident(s)} from './{s}'" for s in slugs]
L += ['', f"export const {F['const']}: Record<string, RefontePun> = {{"] + [f"  '{s}': {ident(s)}," for s in slugs] + ['}', '']
open(f'{D}/index.ts', 'w').write('\n'.join(L)); print(len(slugs), 'villes dans', F['dossier'] + '/index.ts')
