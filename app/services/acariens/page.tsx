import { FAQ_SERVICES } from '@/lib/faq-services'
import { SignaturePage } from '@/components/DatesPage'
import { secteurService } from '@/lib/secteurs'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import { METHODES_ACARIENS, GUIDE_ACARIENS } from '@/lib/contenu-services/acariens-puces'
import { CONTENU_ACARIENS } from '@/lib/contenu-nuisibles/acariens'
import { FAQ_PLUS_ACARIENS, GUIDE_PLUS_ACARIENS, CHIFFRES_ACARIENS, SOURCES_ACARIENS } from '@/lib/service-plus/acariens'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import { VILLES_ACARIENS } from '@/lib/villes-acariens'

// Traitement anti-acariens : vapeur sèche, cryogénie, pulvérisation acaricide (méthodes confirmées par l'utilisateur le 31/10/2026).
// Aucune promesse médicale : on réduit les acariens et leurs allergènes, on ne soigne pas une allergie.
// Conseils de prévention repris d'ameli.fr (humidité 40 à 60 %, literie à 60 °C, housses intégrales, aspirateur HEPA).
const data: ServiceData = {
  badge: 'Literie · Canapés · Tapis · Textiles',
  devis: 'Devis gratuit acariens',
  heroTitle: 'Traitement anti-acariens',
  heroHighlight: 'Literie et textiles assainis',
  heroDescription: 'Vapeur sèche, cryogénie ou pulvérisation acaricide sur les matelas, sommiers, oreillers, canapés, tapis et rideaux, par des techniciens certifiés Certibiocide.',
  heroPrices: [
    { price: '120', label: 'Une chambre' },
    { price: 'Sur devis', label: 'Logement complet' },
    { price: 'Sur devis', label: 'Professionnels' },
  ],
  trustBar: ['Vapeur sèche', 'Cryogénie', 'Pulvérisation acaricide', 'Certibiocide', 'Garantie 1 an'],
  benefits: [
    { icon: 'thermo', title: 'Vapeur sèche', text: 'Vapeur à haute température appliquée en profondeur sur le matelas, le sommier, les oreillers, les canapés et les tapis. Aucun produit : la chambre est utilisable dès le passage terminé.' },
    { icon: 'wind', title: 'Cryogénie', text: 'Projection de neige carbonique, très froide, sur les textiles et les recoins. Sans produit et sans humidité, elle convient aux matières qui supportent mal la vapeur.' },
    { icon: 'spray', title: 'Pulvérisation acaricide', text: 'Produit acaricide professionnel pulvérisé sur les textiles et les surfaces quand la population est importante ou que plusieurs pièces sont touchées. Appliqué par un technicien Certibiocide.' },
    { icon: 'clipboard', title: 'Conseils pour durer', text: 'Les acariens vivent dans tous les logements : sans prévention, ils reviennent. Nous vous laissons un plan simple (humidité, aération, literie, housses) pour garder le résultat.' },
  ],
  process: [
    { title: 'Diagnostic', text: 'Repérage des zones à traiter (literie, canapés, tapis, moquettes, rideaux, peluches), de l\'humidité et de l\'aération du logement. Devis gratuit.' },
    { title: 'Préparation', text: 'Nous vous indiquons quoi faire avant notre passage : laver le linge de lit à 60 °C si l\'étiquette le permet, dégager l\'accès au lit et aux textiles à traiter.' },
    { title: 'Traitement', text: 'Vapeur sèche, cryogénie ou pulvérisation acaricide selon les textiles, l\'importance du problème et vos préférences, pièce par pièce.' },
    { title: 'Conseils et suivi', text: 'Aération, taux d\'humidité, housses anti-acariens, entretien de la literie : nous vous expliquons comment éviter que la population ne se reforme.' },
  ],
  methodes: METHODES_ACARIENS,
  guide: { sections: [...GUIDE_ACARIENS.sections, ...GUIDE_PLUS_ACARIENS] },
  // 18/12/2026 : contenu approfondi (remplace l'affichage de METHODES_ACARIENS), chiffres clés et sources
  contenu: CONTENU_ACARIENS,
  chiffres: CHIFFRES_ACARIENS,
  sources: SOURCES_ACARIENS,
  pricing: [
    { label: 'Une chambre', price: '120', description: 'Matelas, sommier, oreillers, à la vapeur sèche', features: ['Diagnostic', 'Vapeur sèche en profondeur', 'Conseils de prévention', 'Garantie 1 an'] },
    { label: 'Logement complet', price: 'Sur devis', description: 'Literie, canapés, tapis, rideaux', features: ['Toutes les pièces', 'Vapeur, cryogénie ou acaricide', 'Plan de prévention', 'Garantie 1 an'], highlight: true },
    { label: 'Professionnels', price: 'Sur devis', description: 'Hôtels, crèches, locations meublées', features: ['Intervention planifiée', 'Literie et textiles', 'Attestation d\'intervention', 'Contrat possible'], cta: 'Demander un devis' },
  ],
  avis: ['lisa', 'christine', 'jo'],
  faq: [...FAQ_SERVICES['acariens'], ...FAQ_PLUS_ACARIENS],
  related: {
    extra: maillageService('/services/acariens'),
    villes: { title: 'Traitement des acariens par ville', links: VILLES_ACARIENS.map((v) => ({ href: `/acariens/${v.slug}`, label: `Acariens ${v.a} (${v.code})` })) },
    guides: { title: 'Nos guides sur les acariens', links: [
      { href: '/blog/acariens-matelas', label: 'Acariens dans le matelas : 7 gestes' },
      { href: '/blog/acariens-ou-punaises-de-lit', label: 'Acariens ou punaises de lit ?' },
      { href: '/blog/acariens-humidite-maison', label: 'Acariens et humidité : le bon taux' },
      { href: '/blog/vapeur-seche-punaises-de-lit', label: 'La vapeur sèche : principe et limites' },
      { href: '/blog/cryogenie-punaises-de-lit', label: 'La cryogénie : comment ça marche' },
    ] },
  },
  ctaTitle: 'Des acariens dans la literie ?\nOn s\'en occupe.',
}

export const metadata = pageMetadata({
  title: 'Traitement anti-acariens dès 120 € : vapeur, cryogénie',
  description: 'Acariens dans la literie, le canapé ou les tapis : vapeur sèche, cryogénie ou acaricide par des techniciens Certibiocide. Dès 120 € TTC, devis gratuit.',
  path: '/services/acariens',
})

export default function AcariensPage() {
  return <ServicePageTemplate chemin="/services/acariens" data={{ ...data, urgenceSection: 'acariens', secteur: secteurService('/services/acariens') }} signature={<SignaturePage chemin="/services/acariens" nom={data.metaTitle} />} />
}
