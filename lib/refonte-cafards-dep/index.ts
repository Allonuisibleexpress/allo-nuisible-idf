// Généré par maquettes/outils/cafards/index_dep_caf.py : pages cafards par département
import type { RefontePun } from '@/lib/refonte-punaises'
import v_essonne from './essonne'
import v_hauts_de_seine from './hauts-de-seine'
import v_val_de_marne from './val-de-marne'
import v_yvelines from './yvelines'

export const CAFARDS_DEP: Record<string, RefontePun> = {
  'essonne': v_essonne,
  'hauts-de-seine': v_hauts_de_seine,
  'val-de-marne': v_val_de_marne,
  'yvelines': v_yvelines,
}
export const refonteCafardsDep = (d: string): RefontePun | undefined => CAFARDS_DEP[d]
