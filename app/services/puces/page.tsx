import { FAQ_SERVICES } from '@/lib/faq-services'
import { SignaturePage } from '@/components/DatesPage'
import { secteurService } from '@/lib/secteurs'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import { METHODES_PUCES, GUIDE_PUCES } from '@/lib/contenu-services/acariens-puces'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import { VILLES_PUCES } from '@/lib/villes-puces'
import { CONTENU_PUCES } from '@/lib/contenu-nuisibles/puces'
import { FAQ_PLUS_PUCES, GUIDE_PLUS_PUCES, CHIFFRES_PUCES, SOURCES_PUCES } from '@/lib/service-plus/puces'

// Traitement contre les puces (créé le 09/11/2026). Prix aligné sur Allo Nuisible Express : dès 120 € TTC.
// Faits sourcés : Wikipédia (Ctenocephalides felis, Siphonaptera), cités sur /blog/puces-tout-savoir.
// 18/12/2026 : refonte (contenu approfondi, 20 questions de FAQ, chiffres clés et sources) : lib/contenu-nuisibles/puces.ts, lib/service-plus/puces.ts.
const data: ServiceData = {
  badge: 'Logement · Animaux · Sols et textiles',
  devis: 'Devis gratuit puces',
  heroTitle: 'Traitement contre les puces',
  heroHighlight: 'Paris, Val-de-Marne et Hauts-de-Seine',
  heroDescription: 'Piqûres aux chevilles, chat ou chien qui se gratte, puces de parquet au retour de vacances : nos techniciens certifiés traitent tout le logement, en lien avec le traitement de vos animaux chez le vétérinaire.',
  heroPrices: [
    { price: '120', label: 'Appartement' },
    { price: 'Sur devis', label: 'Maison' },
    { price: 'Sur devis', label: 'Professionnels' },
  ],
  trustBar: ['Insecticide professionnel', 'Second passage si besoin', 'Certibiocide', 'Garantie 1 an', '7j/7'],
  benefits: [
    { icon: 'spray', title: 'Traitement de tout le logement', text: 'Insecticide professionnel sur les sols, les fentes du parquet, les plinthes, les tapis, les canapés et le couchage de l’animal : là où vivent les œufs, les larves et les cocons.' },
    { icon: 'repeat', title: 'Second passage contre les cocons', text: 'Les cocons protègent les puces en formation. Un second passage touche celles qui sortent dans les semaines suivantes.' },
    { icon: 'health', title: 'En lien avec le vétérinaire', text: 'Votre vétérinaire traite l’animal, nous traitons la maison : c’est la seule façon de casser le cycle des puces.' },
    { icon: 'search', title: 'Recherche de l’origine', text: 'Sans animal ? Nous cherchons d’où viennent les puces : ancien occupant, rongeurs des caves, jardin, meuble d’occasion.' },
  ],
  process: [
    { title: 'Appel ou photo', text: 'Une photo des piqûres ou de l’insecte suffit souvent pour confirmer qu’il s’agit de puces. Devis gratuit.' },
    { title: 'Préparation', text: 'Aspiration complète (sac jeté dehors), lavage à 60 °C du couchage et des plaids, sols dégagés.' },
    { title: 'Traitement', text: 'Insecticide professionnel sur les sols, les textiles et les zones de repos de l’animal, en insistant sur les fentes et le dessous des meubles.' },
    { title: 'Second passage et suivi', text: 'Aspiration quotidienne quelques semaines, second passage si besoin. Garantie 1 an.' },
  ],
  methodes: METHODES_PUCES,
  contenu: CONTENU_PUCES,
  chiffres: CHIFFRES_PUCES,
  sources: SOURCES_PUCES,
  guide: { sections: [...GUIDE_PUCES.sections, ...GUIDE_PLUS_PUCES] },
  pricing: [
    { label: 'Appartement', price: '120', description: 'Sols, textiles et couchage de l’animal', features: ['Toutes les pièces', 'Insecticide professionnel', 'Conseils de préparation', 'Garantie 1 an'] },
    { label: 'Maison', price: 'Sur devis', description: 'Toutes les pièces, garage et véranda', features: ['Traitement complet', 'Second passage si besoin', 'Recherche de l’origine', 'Garantie 1 an'], highlight: true },
    { label: 'Professionnels', price: 'Sur devis', description: 'Locations meublées, hôtels, pensions', features: ['Intervention planifiée', 'Attestation', 'Suivi', 'Contrat possible'], cta: 'Demander un devis' },
  ],
  avis: ['lisa', 'christine', 'lina'],
  // 18/12/2026 : 5 questions de base + 12 ajoutées + 3 questions de saison (modèle) = 20
  faq: [...FAQ_SERVICES['puces'], ...FAQ_PLUS_PUCES],
  related: {
    extra: maillageService('/services/puces'),
    villes: { title: 'Traitement des puces par ville', links: VILLES_PUCES.map((v) => ({ href: `/puces/${v.slug}`, label: `Puces ${v.a} (${v.code})` })) },
    guides: { title: 'Pour tout comprendre', links: [
      { href: '/blog/puces-tout-savoir', label: 'Puces : origine, cycle de vie et traitement' },
      { href: '/identifier-nuisible', label: 'Identifier une petite bête qui saute' },
      { href: '/blog/acariens-ou-punaises-de-lit', label: 'Piqûres : acariens, punaises ou puces ?' },
    ] },
  },
  ctaTitle: 'Des puces chez vous ?\nOn s’en occupe.',
}

export const metadata = pageMetadata({
  title: 'Traitement puces dès 120 € : maison et appartement',
  description: 'Puces dans la maison, piqûres aux chevilles : traitement du logement par des techniciens Certibiocide, en lien avec le vétérinaire. Dès 120 € TTC.',
  path: '/services/puces',
})

export default function PucesPage() {
  return <ServicePageTemplate chemin="/services/puces" data={{ ...data, urgenceSection: 'puces', secteur: secteurService('/services/puces') }} signature={<SignaturePage chemin="/services/puces" nom={data.metaTitle} />} />
}
