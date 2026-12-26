// Pages « Dépigeonnage à [ville] » (/depigeonnage/[ville]), 26/12/2026 : dès 150 € TTC, pics, filets, fils tendus, nettoyage.
// La liste vient des fichiers écrits à la main (lib/refonte-pigeons-villes).
import { VILLES_PUNAISES } from '@/lib/villes-punaises'
import { VILLES_REFONTE_PIGEONS } from '@/lib/refonte-pigeons-villes'
import type { Ville, VilleServiceConfig } from '@/components/VilleServicePage'

export const VILLES_PIGEONS: Ville[] = VILLES_PUNAISES.filter((v) => v.slug in VILLES_REFONTE_PIGEONS).map((v) => ({
  slug: v.slug, nom: v.nom, a: v.a, code: v.code, departement: v.departement, zoneHref: v.zoneHref, proches: v.proches,
  description: `Dépigeonnage ${v.a} : nettoyage des fientes, pose de pics, de filets et de fils tendus, sans blesser les oiseaux. Dès 150 € TTC, devis gratuit, garantie 1 an.`,
  contexte: [], faq: VILLES_REFONTE_PIGEONS[v.slug].faq,
}))
export const getVillePigeons = (slug: string) => VILLES_PIGEONS.find((v) => v.slug === slug)

export const CONFIG_PIGEONS: VilleServiceConfig = {
  basePath: '/depigeonnage',
  titre: 'Pigeons',
  serviceType: 'Dépigeonnage',
  pilier: { href: '/services/pigeons', label: 'Pigeons', lien: 'notre service de dépigeonnage' },
  enBref: [
    'Allo Nuisible IDF éloigne les pigeons des balcons, rebords, cours et toitures, sans les tuer ni les blesser.',
    'À partir de 150 € TTC pour un balcon ou un rebord, pose comprise, devis gratuit, garantie 1 an.',
    'Pics en inox sur les rebords, filet sur mesure pour un balcon ou une cour, fil tendu sur les garde-corps.',
    'Un nid avec des œufs ou des jeunes ne se retire pas : la pose est programmée après l’envol.',
  ],
  cachettes: { titre: 'Où nichent les pigeons', items: ['Les balcons peu utilisés', 'Le dessous des climatiseurs', 'Les corniches et les combles'], signes: 'Fientes, brindilles, plumes.' },
  methodes: [],
  encadre: { titre: '', items: [] },
  guides: [
    { href: '/blog/nid-de-pigeon-balcon-enlever', label: 'Nid de pigeon sur le balcon : ce que dit la loi' },
    { href: '/blog/fientes-de-pigeon-dangers-nettoyage', label: 'Fientes de pigeon : dangers et nettoyage' },
    { href: '/blog/depigeonnage-balcon-filet-nettoyage', label: 'Un balcon nettoyé et fermé par un filet, en photos' },
  ],
  sources: [],
  maj: '2026-12-26',
  certification: 'Pose et nettoyage réalisés par nos techniciens, avec gants, combinaison et protection respiratoire.',
  autresTitre: 'Dépigeonnage dans d’autres villes',
}
