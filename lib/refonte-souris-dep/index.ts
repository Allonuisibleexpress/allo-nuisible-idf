// Généré par maquettes/outils/refonte-familles/index_dep_souris.py : pages souris par département
import type { RefontePun } from '@/lib/refonte-punaises'
import v_essonne from './essonne'
import v_hauts_de_seine from './hauts-de-seine'
import v_paris from './paris'
import v_seine_et_marne from './seine-et-marne'
import v_seine_saint_denis from './seine-saint-denis'
import v_val_d_oise from './val-d-oise'
import v_val_de_marne from './val-de-marne'
import v_yvelines from './yvelines'

export const SOURIS_DEP: Record<string, RefontePun> = {
  'essonne': v_essonne,
  'hauts-de-seine': v_hauts_de_seine,
  'paris': v_paris,
  'seine-et-marne': v_seine_et_marne,
  'seine-saint-denis': v_seine_saint_denis,
  'val-d-oise': v_val_d_oise,
  'val-de-marne': v_val_de_marne,
  'yvelines': v_yvelines,
}
export const refonteSourisDep = (d: string): RefontePun | undefined => SOURIS_DEP[d]
