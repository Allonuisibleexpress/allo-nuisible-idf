import { FAQ_SERVICES } from '@/lib/faq-services'
import { SignaturePage } from '@/components/DatesPage'
import { secteurService } from '@/lib/secteurs'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import { METHODES_PIGEONS, GUIDE_PIGEONS } from '@/lib/contenu-services/exterieur'
// 22/12/2026 : page complétée (tableau, guide, chiffres, sources, questions)
import { TABLEAU_PIGEONS, GUIDE_PLUS_PIGEONS, CHIFFRES_PIGEONS, SOURCES_PIGEONS, FAQ_PLUS_PIGEONS } from '@/lib/service-plus/pigeons'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import { MEDIAS_PIGEONS } from '@/lib/photos-chantiers'

const data: ServiceData = {
  badge: 'Pics · Filets · Dispositifs électriques · Sans nuire aux oiseaux',
  devis: 'Devis gratuit dépigeonnage',
  heroTitle: 'Pigeons envahissants',
  heroHighlight: 'Protection permanente',
  heroDescription: 'Pics inox, filets sur mesure, dispositifs répulsifs : on sécurise vos toits, rebords, balcons et façades durablement. Intervention en hauteur sécurisée.',
  heroPrices: [
    { price: '150', label: 'Balcon, rebord' },
    { price: 'Sur devis', label: 'Terrasse' },
    { price: 'Sur devis', label: 'Façade' },
  ],
  trustBar: ['Intervention en hauteur', 'Pics inox longue durée', 'Filets sur mesure', 'Sans nuire aux oiseaux', 'Discret et esthétique'],
  benefits: [
    { icon: 'pin', title: 'Pics anti-pose inox', text: 'Fixation sur rebords, corniches, gouttières et toitures. Acier inoxydable galvanisé, résistant aux UV et aux intempéries. Solution la plus utilisée et la plus durable en milieu urbain.' },
    { icon: 'net', title: 'Filets de protection sur mesure', text: 'Filets en polypropylène haute résistance découpés aux dimensions exactes de votre balcon, cour intérieure ou façade. Empêche totalement l\'accès des pigeons aux zones protégées.' },
    { icon: 'zap', title: 'Dispositif électrique discret', text: 'Câble électrifié à basse tension sur les zones de pose préférentielles. Indolore et invisible, idéal pour les bâtiments classés, monuments historiques ou façades Haussmanniennes.' },
  ],
  process: [
    { title: 'Visite d\'évaluation', text: 'Inspection des zones infestées, identification des postes de repos et de nidification. Évaluation de la meilleure solution technique selon votre bâtiment et vos contraintes esthétiques.' },
    { title: 'Devis détaillé', text: 'Présentation des solutions adaptées avec tarif précis avant toute intervention. Pas de mauvaise surprise : tout est confirmé par écrit avant le démarrage des travaux.' },
    { title: 'Installation professionnelle', text: 'Nos techniciens interviennent avec les équipements de sécurité requis pour le travail en hauteur (harnais, nacelle si nécessaire). Installation propre, rapide et discrète.' },
    { title: 'Garantie & suivi', text: 'Nos installations sont garanties contre les défauts de pose. En cas de contournement par les pigeons, nous revenons pour ajuster et compléter la protection.' },
  ],
  methodes: METHODES_PIGEONS,
  tableau: TABLEAU_PIGEONS,
  chiffres: CHIFFRES_PIGEONS,
  sources: SOURCES_PIGEONS,
  guide: { sections: [...GUIDE_PLUS_PIGEONS, ...GUIDE_PIGEONS.sections] },
  pricing: [
    {
      label: 'Rebord / Corniche',
      price: '150',
      description: 'Pics anti-pigeons inox, pose comprise',
      features: ['Pics inox galvanisé', 'Pose professionnelle', 'Résistant 10+ ans', 'Nettoyage des fientes inclus'],
    },
    {
      label: 'Balcon / Terrasse',
      price: 'Sur devis',
      description: 'Filet sur mesure',
      features: ['Filet sur mesure', 'Fixation discrète', 'Ouverture zippée possible', 'Pose garantie 1 an', 'Esthétique préservée'],
      highlight: true,
    },
    {
      label: 'Façade / Toiture',
      price: 'Sur devis',
      description: 'Grande surface ou accès difficile',
      features: ['Étude technique complète', 'Nacelle si nécessaire', 'Solution sur mesure', 'Pose garantie 1 an', 'Coordination syndic/copro'],
      cta: 'Demander une étude',
    },
  ],
  chantier: {
    photos: MEDIAS_PIGEONS.photos,
    titre: 'Un de nos chantiers : balcon envahi par les pigeons',
    vignettes: 'Notre chantier balcon en photos',
  },
  related: { extra: maillageService('/services/pigeons') },
  faq: [...FAQ_SERVICES['pigeons'], ...FAQ_PLUS_PIGEONS],
  ctaTitle: 'Des pigeons envahissants ?\nOn protège votre bien.',
}

export const metadata = pageMetadata({
  title: 'Dépigeonnage dès 150 € : pics et filets, balcons, IDF',
  description: 'Pics inox, filets sur mesure et dispositifs répulsifs pour protéger toits, rebords, balcons et façades, sans nuire aux oiseaux. Devis gratuit.',
  path: '/services/pigeons',
})

export default function PigeonsPage() {
  return <ServicePageTemplate chemin="/services/pigeons" data={{ ...data, secteur: secteurService('/services/pigeons') }} signature={<SignaturePage chemin="/services/pigeons" nom={data.metaTitle} />} />
}
