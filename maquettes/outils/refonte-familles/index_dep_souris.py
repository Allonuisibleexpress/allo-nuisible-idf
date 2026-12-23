"""Régénère lib/refonte-souris-dep/index.ts. Arguments : départements à exclure (en cours d'écriture)."""
import sys, os, glob
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); D = R + '/lib/refonte-souris-dep'
s = [x for x in sorted(os.path.basename(f)[:-3] for f in glob.glob(D + '/*.ts')) if x not in ('index', 'commun') and x not in sys.argv[1:]]
i = lambda x: 'v_' + x.replace('-', '_')
L = ['// Généré par maquettes/outils/refonte-familles/index_dep_souris.py : pages souris par département', "import type { RefontePun } from '@/lib/refonte-punaises'", *[f"import {i(x)} from './{x}'" for x in s], '', 'export const SOURIS_DEP: Record<string, RefontePun> = {', *[f"  '{x}': {i(x)}," for x in s], '}', 'export const refonteSourisDep = (d: string): RefontePun | undefined => SOURIS_DEP[d]', '']
open(D + '/index.ts', 'w').write('\n'.join(L)); print(len(s), 'départements')
