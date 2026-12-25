// Pages « professionnels » par secteur (25/12/2026) : une fiche par secteur dans lib/pros/<slug>.ts, affichée par components/PagePro.tsx.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'

export type BlocPro =
  | { t: 'p'; x: string }
  | { t: 'h2'; x: string }
  | { t: 'h3'; x: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'callout'; tone: 'warn' | 'ok' | 'info'; title: string; x: string }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'img'; src: string; alt: string; legende: string; credit?: string; licence?: string; page?: string }

export interface FichePro {
  slug: string
  nom: string // nom court du secteur, pour les cartes et les liens (« Restaurants »)
  resume: string // une phrase pour la carte de la page /professionnels
  h1: string
  h1Orange: string // fin du H1, en orange
  seoTitle: string // 40 à 60 caractères
  description: string // 120 à 158 caractères
  accroche: string
  enBref: string[] // 5 à 7 réponses directes, avec les chiffres clés
  chiffres: BlocChiffres
  blocs: BlocPro[]
  faqTitre: string
  faq: { q: string; a: string }[]
  sources: BlocSources
  ctaTitre: string
  voisins: string[] // 3 à 5 secteurs proches (slugs)
  maj: string
}
