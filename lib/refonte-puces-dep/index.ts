// Généré par maquettes/outils/refonte-familles/index_dep_puces.py : pages puces par département
import type { RefontePun } from '@/lib/refonte-punaises'
import v_essonne from './essonne'
import v_paris from './paris'
import v_seine_et_marne from './seine-et-marne'
import v_seine_saint_denis from './seine-saint-denis'
import v_val_d_oise from './val-d-oise'
import v_val_de_marne from './val-de-marne'
import v_yvelines from './yvelines'

export const PUCES_DEP: Record<string, RefontePun> = {
  'essonne': v_essonne,
  'paris': v_paris,
  'seine-et-marne': v_seine_et_marne,
  'seine-saint-denis': v_seine_saint_denis,
  'val-d-oise': v_val_d_oise,
  'val-de-marne': v_val_de_marne,
  'yvelines': v_yvelines,
}
export const refontePucesDep = (d: string): RefontePun | undefined => PUCES_DEP[d]
