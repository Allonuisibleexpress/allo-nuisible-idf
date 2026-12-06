// Pages « Nettoyage syndrome de Diogène à [ville] » (/nettoyage-diogene/[ville]), créées le 06/12/2026 à la demande de
// l'utilisateur (« fais-moi des pages pour les nettoyages syndrome de Diogène », « page + ville »).
// Prix aligné sur Allo Nuisible Express (lecture seule) : dès 24 € le m², débarras, nettoyage et désinfection compris,
// visite et devis gratuits. Garantie 1 an sur le traitement des nuisibles.
// Une page ville n'existe que si son contenu écrit à la main existe dans lib/refonte-diogene.ts (pas de page vide).
// Données de base (nom, département, villes proches) reprises de lib/villes-frelons.ts, qui couvre toute l'Île-de-France.
import { VILLES_FRELONS } from '@/lib/villes-frelons'
import { REFONTE_DIOGENE } from '@/lib/refonte-diogene'
import type { Ville } from '@/components/VilleServicePage'
import { codePostal } from '@/lib/codes-postaux'

export const DIOGENE = {
  base: '/nettoyage-diogene',
  service: '/services/nettoyage-diogene',
  prix: '24 €',
  prixNum: '24',
  unite: 'le m²',
  label: 'Nettoyage syndrome de Diogène',
  court: 'Nettoyage Diogène',
}

export type VilleDiogene = Ville & { title: string }

const titre = (nom: string, code: string) => {
  const t = `Nettoyage Diogène ${nom} (${code}) : dès 24 €/m²`
  return t.length <= 60 ? t : `Nettoyage Diogène ${nom} : dès 24 €/m²`
}

export const VILLES_DIOGENE: VilleDiogene[] = VILLES_FRELONS
  .filter((v) => REFONTE_DIOGENE[v.slug])
  .map((v) => ({
    slug: v.slug, nom: v.nom, a: v.a, code: v.code, departement: v.departement, zoneHref: v.zoneHref,
    proches: v.proches, contexte: [], faq: [],
    title: titre(v.nom, codePostal(v.slug) || v.code),
    description: `Syndrome de Diogène ${v.a} : débarras, nettoyage, désinfection et nuisibles en une intervention discrète. Dès 24 € le m², visite gratuite.`,
  }))

export const getVilleDiogene = (slug: string) => VILLES_DIOGENE.find((v) => v.slug === slug)
