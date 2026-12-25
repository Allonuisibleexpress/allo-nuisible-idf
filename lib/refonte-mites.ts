// Pages « Mites à [ville] » (25/12/2026). Une page n'existe que si son texte a été écrit pour la ville.
import type { RefontePun } from '@/lib/refonte-punaises'
import { VILLES_REFONTE_MITES } from '@/lib/refonte-mites-villes'

export function refonteMites(slug: string): RefontePun | undefined {
  return VILLES_REFONTE_MITES[slug]
}
