// Pages « Mites à [ville] » (/mites/[ville]), 25/12/2026 : mites alimentaires et mites des vêtements, dès 120 € TTC.
// La liste vient des fichiers écrits à la main (lib/refonte-mites-villes) ; nom, « à … », code et communes voisines
// viennent des pages punaises de lit, qui couvrent déjà toute l'Île-de-France.
import { VILLES_PUNAISES } from '@/lib/villes-punaises'
import { VILLES_REFONTE_MITES } from '@/lib/refonte-mites-villes'
import type { Ville, VilleServiceConfig } from '@/components/VilleServicePage'

export const VILLES_MITES: Ville[] = VILLES_PUNAISES.filter((v) => v.slug in VILLES_REFONTE_MITES).map((v) => ({
  slug: v.slug, nom: v.nom, a: v.a, code: v.code, departement: v.departement, zoneHref: v.zoneHref, proches: v.proches,
  description: `Mites alimentaires et mites des vêtements ${v.a} : recherche du foyer et traitement par un technicien certifié. Dès 120 € TTC, devis gratuit, garantie 1 an.`,
  contexte: [], faq: VILLES_REFONTE_MITES[v.slug].faq,
}))
export const getVilleMites = (slug: string) => VILLES_MITES.find((v) => v.slug === slug)

export const CONFIG_MITES: VilleServiceConfig = {
  basePath: '/mites',
  titre: 'Mites',
  serviceType: 'Traitement contre les mites',
  pilier: { href: '/services/mites', label: 'Mites', lien: 'notre traitement contre les mites' },
  enBref: [
    'Allo Nuisible IDF traite les mites alimentaires (cuisine) et les mites des vêtements (penderies, tapis), après identification sur photo.',
    'À partir de 120 € TTC, devis gratuit, garantie 1 an.',
    'La recherche du foyer d’abord : paquet oublié, lainage rangé, tapis, nid d’oiseau. Sans elle, les mites reviennent.',
    'Aspiration, vapeur sèche, froid, pièges à phéromones ou insecticide ciblé dans les fentes : la méthode dépend de l’espèce et de la pièce.',
  ],
  cachettes: { titre: 'Où se cachent les mites', items: ['Le fond des placards de cuisine', 'Les penderies peu ouvertes', 'Le dessous des tapis'], signes: 'Fils de soie, petites larves, trous dans la laine.' },
  methodes: [],
  encadre: { titre: '', items: [] },
  guides: [
    { href: '/blog/mites-alimentaires-ou-mites-des-vetements-difference', label: 'Mite alimentaire ou mite des vêtements : les 7 différences' },
    { href: '/blog/mites-alimentaires-cuisine', label: 'Mites alimentaires dans la cuisine : d’où viennent-elles ?' },
    { href: '/blog/mites-vetements-origine-traitement-prevention', label: 'Mites des vêtements : origine, traitement, prévention' },
  ],
  sources: [],
  maj: '2026-12-25',
  certification: 'Techniciens titulaires du Certibiocide, la certification obligatoire pour utiliser des insecticides professionnels.',
  autresTitre: 'Mites dans d’autres villes',
}
