"""Régénère lib/refonte-mites-dep/index.ts et liste.ts. Arguments : départements à exclure (en cours d'écriture)."""
import sys, os, glob
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); D = R + '/lib/refonte-mites-dep'
s = [x for x in sorted(os.path.basename(f)[:-3] for f in glob.glob(D + '/*.ts')) if x not in ('index', 'commun', 'liste') and x not in sys.argv[1:]]
i = lambda x: 'v_' + x.replace('-', '_')
L = ['// Généré par maquettes/outils/refonte-familles/index_dep_mites.py : pages mites par département', "import type { RefontePun } from '@/lib/refonte-punaises'", *[f"import {i(x)} from './{x}'" for x in s], '', 'export const MITES_DEP: Record<string, RefontePun> = {', *[f"  '{x}': {i(x)}," for x in s], '}', 'export const refonteMitesDep = (d: string): RefontePun | undefined => MITES_DEP[d]', '']
open(D + '/index.ts', 'w').write('\n'.join(L))
open(D + '/liste.ts', 'w').write("// Généré par index_dep_mites.py : départements dont la page mites est écrite (liste légère, sans les textes)\nimport type { DepSlug } from '@/lib/departements-services'\n\nexport const DEPS_MITES: DepSlug[] = [" + ', '.join(f"'{x}'" for x in s) + ']\n')
print(len(s), 'départements')
