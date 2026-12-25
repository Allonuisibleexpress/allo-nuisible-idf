import { FAQ_SERVICES } from '@/lib/faq-services'
import { SignaturePage } from '@/components/DatesPage'
import { secteurService } from '@/lib/secteurs'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import { METHODES_DESINFECTION, GUIDE_DESINFECTION } from '@/lib/contenu-services/exterieur'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import { CONTENU_DESINFECTION } from '@/lib/contenu-nuisibles/desinfection'
import { FAQ_PLUS_DESINFECTION, CHIFFRES_DESINFECTION, SOURCES_DESINFECTION, GUIDE_PLUS_DESINFECTION } from '@/lib/service-plus/desinfection'

const data: ServiceData = {
  badge: 'Bactéries · Virus · Champignons · Moisissures · Attestation officielle',
  devis: 'Devis gratuit désinfection',
  heroTitle: 'Désinfection',
  heroHighlight: 'Assainissement complet',
  heroDescription: 'Désinfection professionnelle après infestation, sinistre ou contamination. Produits biocides à large spectre. Attestation officielle fournie pour vos obligations réglementaires.',
  heroPrices: [
    { price: '150', label: 'Studio' },
    { price: 'Sur devis', label: 'T2 ou T3' },
    { price: 'Sur devis', label: 'Local pro' },
  ],
  trustBar: ['Produits homologués', 'Large spectre', 'Attestation officielle', 'ERP & collectivités', 'RC Pro incluse'],
  benefits: [
    { icon: 'flask', title: 'Biocides à large spectre', text: 'Nos produits désinfectants sont homologués PT2 (bactéricides, virucides, fongicides). Actifs sur bactéries, virus, levures et champignons. Conformes aux directives européennes sur les biocides.' },
    { icon: 'clipboard', title: 'Attestation officielle', text: 'Fourniture d\'une attestation d\'intervention certifiée pour vos obligations légales (ERP, restaurants, crèches, EHPAD). Document valide pour vos contrôles sanitaires et administrations.' },
    { icon: 'health', title: 'Secteurs réglementés', text: 'Expérience dans les établissements sensibles : restauration, santé, petite enfance, hôtellerie. Protocoles adaptés aux contraintes de chaque secteur et certification Certibiocide.' },
  ],
  process: [
    { title: 'Évaluation de la situation', text: 'Identification du type de contamination (post-infestation, post-sinistre, contamination bactérienne), de la surface à traiter et des contraintes spécifiques du lieu.' },
    { title: 'Préparation du local', text: 'Évacuation des personnes et animaux. Préparation du local selon le protocole (retrait des aliments, protection des surfaces sensibles). Nos techniciens vous guident étape par étape.' },
    { title: 'Traitement désinfectant', text: 'Nettoyage des souillures, puis désinfection de contact par pulvérisation ou essuyage, et nébulisation si la pièce compte beaucoup de recoins. Toutes les surfaces sont traitées, y compris les zones difficiles d\'accès.' },
    { title: 'Ventilation & attestation', text: 'Temps de contact respecté selon le produit. Ventilation du local. Fourniture de l\'attestation d\'intervention et du rapport de désinfection.' },
  ],
  methodes: METHODES_DESINFECTION,
  contenu: CONTENU_DESINFECTION,
  chiffres: CHIFFRES_DESINFECTION,
  sources: SOURCES_DESINFECTION,
  guide: { sections: [...GUIDE_DESINFECTION.sections, ...GUIDE_PLUS_DESINFECTION] },
  pricing: [
    {
      label: 'Logement',
      price: '150',
      description: 'Studio ou T1',
      features: ['Traitement complet', 'Produit large spectre', 'Nébulisation si nécessaire', 'Attestation fournie'],
    },
    {
      label: 'T2 ou T3',
      price: 'Sur devis',
      description: 'Appartement de 2 à 3 pièces',
      features: ['Désinfection intégrale', 'Surfaces et recoins traités', 'Zones difficiles incluses', 'Rapport d\'intervention', 'Attestation officielle'],
      highlight: true,
    },
    {
      label: 'Local professionnel',
      price: 'Sur devis',
      description: 'Restaurant, crèche, EHPAD, hôtel',
      features: ['Protocole sectoriel adapté', 'Produits adaptés au contact alimentaire', 'Attestation réglementaire', 'Disponible hors horaires', 'Urgences 7j/7'],
      cta: 'Devis urgent disponible',
    },
  ],
  related: { extra: maillageService('/services/desinfection') },
  faq: [...FAQ_SERVICES['desinfection'], ...FAQ_PLUS_DESINFECTION],
  ctaTitle: 'Besoin d\'une désinfection ?\nContactez-nous maintenant.',
}

export const metadata = pageMetadata({
  title: 'Désinfection après nuisibles dès 150 €, attestation',
  description: 'Désinfection après infestation, sinistre ou contamination : bactéries, virus, moisissures. Attestation officielle fournie. Devis gratuit.',
  path: '/services/desinfection',
})

export default function DesinfectionPage() {
  return <ServicePageTemplate chemin="/services/desinfection" data={{ ...data, secteur: secteurService('/services/desinfection') }} signature={<SignaturePage chemin="/services/desinfection" nom={data.metaTitle} />} />
}
