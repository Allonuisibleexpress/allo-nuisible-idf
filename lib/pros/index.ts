// Fichier fabriqué par maquettes/outils/contenu-25-12/index.mjs : ne pas modifier à la main.
import type { FichePro } from './types'


export const SECTEURS_PRO: FichePro[] = []
export const secteurPro = (slug: string) => SECTEURS_PRO.find((s) => s.slug === slug)
