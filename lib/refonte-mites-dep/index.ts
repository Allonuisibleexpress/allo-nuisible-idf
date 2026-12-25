// Généré par maquettes/outils/refonte-familles/index_dep_mites.py : pages mites par département
import type { RefontePun } from '@/lib/refonte-punaises'

export const MITES_DEP: Record<string, RefontePun> = {
}
export const refonteMitesDep = (d: string): RefontePun | undefined => MITES_DEP[d]
