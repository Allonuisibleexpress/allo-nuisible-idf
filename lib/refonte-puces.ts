// Refonte des pages « Puces à [ville] » (18/12/2026, demande de l'utilisateur : texte trop commun entre les pages puces).
// Même structure que les pages cafards refondues (type RefontePun), affichée par components/VilleServicePage.tsx quand une
// entrée existe (les blocs communs PucesBloc1 et PucesBloc2 ne s'affichent alors plus). Titre et H1 inchangés.
// Une ville = un fichier lib/refonte-puces-villes/<slug>.ts. Sources et photos : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { VILLES_REFONTE_PUCES } from '@/lib/refonte-puces-villes'

export function refontePuces(slug: string): RefontePun | undefined {
  return VILLES_REFONTE_PUCES[slug]
}
