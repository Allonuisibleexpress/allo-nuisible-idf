// Pages « Dépigeonnage à [ville] » (26/12/2026). Une page n'existe que si son texte a été écrit pour la ville.
import type { RefontePun } from '@/lib/refonte-punaises'
import { VILLES_REFONTE_PIGEONS } from '@/lib/refonte-pigeons-villes'

export function refontePigeons(slug: string): RefontePun | undefined {
  return VILLES_REFONTE_PIGEONS[slug]
}
