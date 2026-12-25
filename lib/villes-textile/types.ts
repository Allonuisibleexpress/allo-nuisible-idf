// Pages acariens et anthrènes par ville (25/12/2026) : texte propre à chaque ville, à la place des blocs communs
// (72 à 75 % du texte était le même d'une ville à l'autre). Un fichier par page : lib/villes-textile/<famille>/<slug>.ts.
import type { BlocPro } from '@/lib/pros/types'
export interface FicheTextile {
  enBref: string[] // 4 ou 5
  blocs: BlocPro[] // premier bloc : un h2
  faq: { q: string; a: string }[] // 10 questions propres à la ville
  sources: { label: string; url: string }[]
  maj: string
}
