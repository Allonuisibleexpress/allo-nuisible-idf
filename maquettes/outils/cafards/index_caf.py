#!/usr/bin/env python3
"""Régénère lib/refonte-cafards-villes/index.ts à partir des fichiers <slug>.ts du dossier.
Arguments facultatifs : slugs à exclure (brouillons en cours)."""
import sys, os, glob, re
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
D = f'{R}/lib/refonte-cafards-villes'
exclus = set(sys.argv[1:])
slugs = sorted(os.path.basename(f)[:-3] for f in glob.glob(f'{D}/*.ts') if not f.endswith('index.ts'))
slugs = [s for s in slugs if s not in exclus]
ident = lambda s: 'v_' + re.sub(r'[^a-z0-9]', '_', s)
lignes = ['// Généré par maquettes/outils/cafards/index_caf.py : une entrée par fichier <slug>.ts de ce dossier.', "import type { RefontePun } from '@/lib/refonte-punaises'"]
lignes += [f"import {ident(s)} from './{s}'" for s in slugs]
lignes += ['', 'export const VILLES_REFONTE_CAFARDS: Record<string, RefontePun> = {'] + [f"  '{s}': {ident(s)}," for s in slugs] + ['}', '']
open(f'{D}/index.ts', 'w').write('\n'.join(lignes))
print(len(slugs), 'villes dans index.ts')
