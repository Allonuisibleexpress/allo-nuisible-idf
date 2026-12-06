// Contenu écrit à la main des pages « Nettoyage syndrome de Diogène à [ville] » (06/12/2026).
// Même structure que les pages ville refondues (type RefontePun avec blocs, lib/refonte-punaises.ts).
// Règles : aucun chiffre inventé (Insee, Wikipédia, textes officiels), aucune personne, société ni média nommé, pas de tiret
// long, jamais « naturel », « non toxique », « sans danger » pour un produit, ton respectueux envers les personnes concernées.
// Entrées ajoutées avec maquettes/outils/diogene/ins.py.
import type { RefontePun } from '@/lib/refonte-punaises'

export const REFONTE_DIOGENE: Record<string, RefontePun> = {
// __VILLES__
}

export const refonteDiogene = (slug: string): RefontePun | undefined => REFONTE_DIOGENE[slug]
