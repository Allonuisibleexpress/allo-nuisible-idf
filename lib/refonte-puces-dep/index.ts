// Généré par maquettes/outils/refonte-familles/index_dep_puces.py : pages puces par département
import type { RefontePun } from '@/lib/refonte-punaises'
import v_essonne from './essonne'
import v_paris from './paris'

export const PUCES_DEP: Record<string, RefontePun> = {
  'essonne': v_essonne,
  'paris': v_paris,
}
export const refontePucesDep = (d: string): RefontePun | undefined => PUCES_DEP[d]
