// Refonte des pages « Fourmis à [ville] » (18/12/2026, demande de l'utilisateur : texte trop commun entre les pages fourmis).
// Même structure que les pages cafards refondues (type RefontePun), affichée par components/VilleServicePage.tsx quand une
// entrée existe. Titre et H1 inchangés. Une ville = un fichier lib/refonte-fourmis-villes/<slug>.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { VILLES_REFONTE_FOURMIS } from '@/lib/refonte-fourmis-villes'

export function refonteFourmis(slug: string): RefontePun | undefined {
  return VILLES_REFONTE_FOURMIS[slug]
}
