# Recrée lib/blocs-deratisation/index.ts à partir des fichiers <slug>.json présents.
import os, re, sys
# Arguments facultatifs : villes à laisser de côté (fichiers encore en cours d'écriture).
R = '/Users/khloe/Documents/allo-nuisible-idf/lib/blocs-deratisation'
slugs = sorted(f[:-5] for f in os.listdir(R) if f.endswith('.json') and f[:-5] not in sys.argv[1:])
nom = lambda s: 'b_' + re.sub(r'[^a-z0-9]', '_', s)
out = ["// Fichier créé par maquettes/outils/derat-blocs/index.py : ne pas modifier à la main.", "import type { BlocsDerat } from './types'"]
out += [f"import {nom(s)} from './{s}.json'" for s in slugs]
out += ['', 'export const BLOCS_DERATISATION = {'] + [f"  '{s}': {nom(s)}," for s in slugs] + ['} as unknown as Record<string, BlocsDerat>', '', 'export const blocsDerat = (slug: string): BlocsDerat | undefined => BLOCS_DERATISATION[slug]', '']
open(R + '/index.ts', 'w').write('\n'.join(out)); print(len(slugs), 'villes')
