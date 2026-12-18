// Refonte des pages « Chenilles processionnaires à [ville] » (18/12/2026, demande de l'utilisateur : texte trop commun).
// Même structure que les pages cafards refondues (type RefontePun), affichée par components/VilleServicePage.tsx quand une
// entrée existe. Titre et H1 inchangés. Une ville = un fichier lib/refonte-chenilles-villes/<slug>.ts.
// Faits autorisés : maquettes/outils/refonte-familles/faits-chenilles.md ; sources et photos : lib/refonte-chenilles-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { VILLES_REFONTE_CHENILLES } from '@/lib/refonte-chenilles-villes'

export function refonteChenilles(slug: string): RefontePun | undefined {
  return VILLES_REFONTE_CHENILLES[slug]
}
