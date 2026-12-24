// Généré par maquettes/outils/refonte-familles/index_dep_puces.py : pages puces par département
import type { RefontePun } from '@/lib/refonte-punaises'

export const PUCES_DEP: Record<string, RefontePun> = {
}
export const refontePucesDep = (d: string): RefontePun | undefined => PUCES_DEP[d]
