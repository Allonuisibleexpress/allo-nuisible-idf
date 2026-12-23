// Généré par maquettes/outils/refonte-familles/index_dep_souris.py : pages souris par département
import type { RefontePun } from '@/lib/refonte-punaises'

export const SOURIS_DEP: Record<string, RefontePun> = {
}
export const refonteSourisDep = (d: string): RefontePun | undefined => SOURIS_DEP[d]
