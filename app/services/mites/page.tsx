import { FAQ_SERVICES } from '@/lib/faq-services'
import { SignaturePage } from '@/components/DatesPage'
import { secteurService } from '@/lib/secteurs'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import { CafEspeces } from '@/components/RefonteCafards'
import type { RefontePun } from '@/lib/refonte-punaises'
import { VILLES_MITES } from '@/lib/villes-mites'
import { ESPECES_MITES, METHODES_MITES, GUIDE_MITES, FAQ_PLUS_MITES, CHIFFRES_MITES, SOURCES_MITES } from '@/lib/service-plus/mites'

// Traitement contre les mites (25/12/2026) : mites alimentaires et mites des vêtements, dès 120 € TTC, toutes les méthodes
// (confirmé par le gérant). Textes, chiffres et sources : lib/service-plus/mites.ts.
const data: ServiceData = {
  badge: 'Cuisine · Penderie · Tapis · Réserves',
  devis: 'Devis gratuit mites',
  heroTitle: 'Traitement contre les mites',
  heroHighlight: 'Alimentaires et des vêtements',
  heroDescription: 'Papillons dans la cuisine, larves dans la farine, pulls et tapis troués : nous identifions la mite, trouvons son foyer et traitons avec ou sans insecticide, à Paris et dans toute l’Île-de-France.',
  heroPrices: [
    { price: '120', label: 'Une pièce' },
    { price: 'Sur devis', label: 'Logement complet' },
    { price: 'Sur devis', label: 'Professionnels' },
  ],
  trustBar: ['Recherche du foyer', 'Vapeur sèche', 'Froid', 'Certibiocide', 'Garantie 1 an'],
  benefits: [
    { icon: 'search', title: 'Le foyer d’abord', text: 'Paquet oublié, croquettes, tapis roulé, nid d’oiseau : sans supprimer la source, les papillons reviennent. Nous la cherchons avant de traiter.' },
    { icon: 'health', title: 'Ni vos aliments ni vos vêtements', text: 'Aucun produit sur les denrées, les textiles portés ou la literie : le traitement va dans les fentes, les étagères vidées et les plinthes.' },
    { icon: 'spray', title: 'Toutes les méthodes', text: 'Aspiration, vapeur sèche, froid, insecticide ciblé, pièges de contrôle : nous choisissons selon l’espèce et le support.' },
    { icon: 'repeat', title: 'Garantie 1 an', text: 'Des larves neuves dans l’année ? Nous revenons chercher ce qui a échappé à la première inspection et traitons de nouveau si besoin.' },
  ],
  process: [
    { title: 'Photo et identification', text: 'Une photo du papillon, de la larve ou du dégât : nous nommons l’insecte et vous donnons le prix. Devis gratuit.' },
    { title: 'Recherche du foyer', text: 'Placards, réserves, penderies, tapis, combles : nous remontons jusqu’à la source.' },
    { title: 'Traitement', text: 'Aspiration, puis vapeur sèche, froid ou insecticide ciblé dans les fentes, selon la pièce et les objets.' },
    { title: 'Contrôle et garantie', text: 'Pièges de surveillance, consignes de rangement, garantie 1 an, attestation sur demande.' },
  ],
  apresHero: <CafEspeces r={{ especes: ESPECES_MITES } as RefontePun} />,
  methodes: METHODES_MITES,
  chiffres: CHIFFRES_MITES,
  sources: SOURCES_MITES,
  guide: GUIDE_MITES,
  pricing: [
    { label: 'Une pièce', price: '120', description: 'Cuisine ou penderie, recherche du foyer comprise', features: ['Identification sur photo', 'Recherche du foyer', 'Traitement des fentes', 'Garantie 1 an'] },
    { label: 'Logement complet', price: 'Sur devis', description: 'Cuisine, dressings, tapis, combles, cave', features: ['Toutes les pièces touchées', 'Textiles fragiles pris en compte', 'Pièges de contrôle', 'Garantie 1 an'], highlight: true },
    { label: 'Professionnels', price: 'Sur devis', description: 'Restaurants, épiceries, hôtels, boutiques', features: ['Hors heures d’ouverture', 'Attestation', 'Pièges de suivi', 'Compte rendu'], cta: 'Demander un devis' },
  ],
  avis: ['lisa', 'christine', 'lina'],
  faq: [...FAQ_SERVICES['mites'], ...FAQ_PLUS_MITES],
  related: {
    extra: maillageService('/services/mites'),
    villes: { title: 'Traitement des mites par ville', links: VILLES_MITES.map((v) => ({ href: `/mites/${v.slug}`, label: `Mites ${v.a} (${v.code})` })) },
    guides: { title: 'Pour tout comprendre', links: [
      { href: '/blog/mites-alimentaires-ou-mites-des-vetements-difference', label: 'Quelle mite avez-vous ? Les 7 différences' },
      { href: '/tarifs/mites', label: 'Prix d’un traitement contre les mites' },
      { href: '/identifier-nuisible', label: 'Identifier un insecte de la maison' },
    ] },
  },
  ctaTitle: 'Des mites chez vous ?\nOn trouve le foyer.',
}

export const metadata = pageMetadata({
  title: 'Traitement mites dès 120 € : cuisine et vêtements',
  description: 'Mites alimentaires ou mites des vêtements : foyer trouvé, traitement avec ou sans insecticide par un technicien Certibiocide. Dès 120 € TTC, garantie 1 an.',
  path: '/services/mites',
})

export default function MitesPage() {
  return <ServicePageTemplate chemin="/services/mites" data={{ ...data, urgenceSection: 'mites', secteur: secteurService('/services/mites') }} signature={<SignaturePage chemin="/services/mites" nom={data.metaTitle} />} />
}
