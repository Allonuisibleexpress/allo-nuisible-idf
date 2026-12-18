// Refonte des pages « Souris à [ville] » (18/12/2026, demande de l'utilisateur : texte trop commun entre les pages souris,
// 33 à 39 % de texte repris). Même structure que les pages cafards refondues (type RefontePun, blocs écrits pour la ville),
// affichée par components/VilleServicePage.tsx quand une entrée existe. Titre de page et H1 inchangés (règle de l'utilisateur).
// Une ville = un fichier lib/refonte-souris-villes/<slug>.ts (Créteil = page modèle). Sources et photos communes :
// lib/refonte-souris-commun.ts. Outils : maquettes/outils/refonte-familles (infos.py, verif.py, index.py, syntaxe.js).
import type { RefontePun } from '@/lib/refonte-punaises'
import { VILLES_REFONTE_SOURIS } from '@/lib/refonte-souris-villes'

export function refonteSouris(slug: string): RefontePun | undefined {
  return VILLES_REFONTE_SOURIS[slug]
}
