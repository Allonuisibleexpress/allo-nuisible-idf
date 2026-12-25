// Fichier fabriqué par maquettes/outils/contenu-25-12/index.mjs : ne pas modifier à la main.
import type { FicheTextile } from './types'


const FICHES: Record<string, FicheTextile | undefined> = {
}
export const ficheTextile = (chemin: string) => FICHES[chemin]
