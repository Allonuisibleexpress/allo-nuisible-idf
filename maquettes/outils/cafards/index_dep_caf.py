"""Régénère lib/refonte-cafards-dep/index.ts. Arguments : départements à exclure (en cours d'écriture)."""
import sys, os, glob
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); D = R + '/lib/refonte-cafards-dep'
s = [x for x in sorted(os.path.basename(f)[:-3] for f in glob.glob(D + '/*.ts')) if x not in ('index', 'commun') and x not in sys.argv[1:]]
i = lambda x: 'v_' + x.replace('-', '_')
L = ['// Généré par maquettes/outils/cafards/index_dep_caf.py : pages cafards par département', "import type { RefontePun } from '@/lib/refonte-punaises'", *[f"import {i(x)} from './{x}'" for x in s], '', 'export const CAFARDS_DEP: Record<string, RefontePun> = {', *[f"  '{x}': {i(x)}," for x in s], '}', 'export const refonteCafardsDep = (d: string): RefontePun | undefined => CAFARDS_DEP[d]', '']
open(D + '/index.ts', 'w').write('\n'.join(L)); print(len(s), 'départements')
