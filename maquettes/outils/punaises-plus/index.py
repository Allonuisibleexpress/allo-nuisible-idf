"""Régénère lib/punaises-plus/index.ts : une entrée par fichier <slug>.ts."""
import glob, os, re, sys
R = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../..'); D = R + '/lib/punaises-plus/'; ex = set(sys.argv[1:])
s = [x for x in sorted(os.path.basename(f)[:-3] for f in glob.glob(D + '*.ts')) if x not in ('index', 'type') and x not in ex]
i = lambda x: 'v_' + re.sub(r'[^a-z0-9]', '_', x)
open(D + 'index.ts', 'w').write('\n'.join(['// Généré par maquettes/outils/punaises-plus/index.py', "import type { PunPlus } from './type'"] + [f"import {i(x)} from './{x}'" for x in s] + ['', 'const PLUS: Record<string, PunPlus> = {'] + [f"  '{x}': {i(x)}," for x in s] + ['}', 'export const punPlus = (slug: string): PunPlus | undefined => PLUS[slug]', '']))
print(len(s), 'villes')

E = R + '/lib/refonte-punaises-dep/'; d = [x for x in sorted(os.path.basename(f)[:-3] for f in glob.glob(E + '*.ts')) if x not in ('index', 'commun') and x not in ex]
open(E + 'index.ts', 'w').write('\n'.join(['// Généré par maquettes/outils/punaises-plus/index.py : pages punaises de lit par département', "import type { RefontePun } from '@/lib/refonte-punaises'"] + [f"import {i(x)} from './{x}'" for x in d] + ['', 'export const PUNAISES_DEP: Record<string, RefontePun> = {'] + [f"  '{x}': {i(x)}," for x in d] + ['}', '']))
print(len(d), 'départements')
