import { secteurService } from '@/lib/secteurs'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import { METHODES_CAFARDS, GUIDE_CAFARDS } from '@/lib/contenu-services/cafards'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import { VILLES_CAFARDS, GUIDES_CAFARDS } from '@/lib/villes-cafards'

const data: ServiceData = {
  badge: '2 passages inclus · Oothèques éliminées · HACCP',
  devis: 'Devis gratuit cafards',
  heroTitle: 'Traitement cafards et blattes',
  heroHighlight: 'Éradication définitive',
  heroDescription: 'Protocole en 2 passages pour éliminer adultes ET oothèques (cocons d\'œufs). Gel et insecticide professionnels, vapeur sèche ou cryogénie selon les pièces.',
  heroPrices: [
    { price: '120', label: 'T1 ou T2' },
    { price: 'Sur devis', label: 'Grand logement' },
    { price: 'Sur devis', label: 'Local pro' },
  ],
  trustBar: ['2 passages inclus', 'Gel HACCP', 'Oothèques traitées', 'Normes ERP', 'Résultat garanti'],
  benefits: [
    { icon: 'flask', title: 'Gel appât haute performance', text: 'Application de gel insecticide attractif dans les zones de vie des blattes. Les cafards ingèrent le produit et le transmettent à toute la colonie via leurs excréments et cadavres. Effet domino.' },
    { icon: 'repeat', title: '2e passage obligatoire', text: 'Un 2e passage 2 à 3 semaines plus tard détruit les jeunes issus des oothèques qui n\'étaient pas encore éclos lors du 1er traitement. C\'est la seule façon d\'éradiquer définitivement une infestation.' },
    { icon: 'store', title: 'Conformité restaurateurs & ERP', text: 'Nos produits respectent les normes HACCP. Nous fournissons les attestations d\'intervention requises pour les restaurants, hôtels, épiceries et tous établissements alimentaires.' },
  ],
  process: [
    { title: 'Diagnostic & devis', text: 'Identification de l\'espèce (blatte germanique, orientale, américaine) et du niveau d\'infestation par téléphone ou sur place. Devis gratuit, intervention possible le jour même.' },
    { title: '1er passage : traitement principal', text: 'Application de gel appât dans les zones clés (derrière les appareils électroménagers, sous les éviers, dans les fissures) + pulvérisation insecticide sur les surfaces. Vapeur sèche ou cryogénie dans les joints et recoins selon les cas.' },
    { title: '2e passage : élimination des oothèques', text: 'Retour 2 à 3 semaines plus tard pour éliminer les jeunes blattes issues des cocons qui n\'avaient pas encore éclos. Cette étape est indispensable pour une éradication totale.' },
    { title: 'Attestation et garantie', text: 'Fourniture d\'une attestation d\'intervention pour vos obligations réglementaires. Garantie re-intervention si réapparition dans l\'année suivante.' },
  ],
  methodes: METHODES_CAFARDS,
  guide: GUIDE_CAFARDS,
  pricing: [
    {
      label: 'T1 ou T2',
      price: '120',
      description: 'Petit logement, gel professionnel',
      features: ['2 passages inclus', 'Gel appât professionnel', 'Traitement toutes pièces', 'Garantie 1 an'],
    },
    {
      label: 'Maison / Grand logement',
      price: 'Sur devis',
      description: 'Grand logement ou infestation marquée',
      features: ['2 passages inclus', 'Gel + pulvérisation rémanente', 'Traitement intérieur complet', 'Garantie 1 an', 'Conseils préventifs'],
      highlight: true,
    },
    {
      label: 'Local professionnel',
      price: 'Sur devis',
      description: 'Restaurant, commerce, hôtel',
      features: ['2 passages inclus', 'Produits HACCP homologués', 'Attestation officielle fournie', 'Rapport d\'intervention', 'Contrat annuel disponible'],
      cta: 'Obtenir un devis pro',
    },
  ],
  avis: ['gaetan', 'christine', 'lisa'],
  photos: ['cafardsSol', 'cafardsTiroir', 'cafardsTiroir2', 'cafardsMeuble'],
  faq: [
    { q: 'Pourquoi y a-t-il des cafards chez moi ?', a: 'Les blattes sont attirées par la chaleur, l\'humidité et les sources alimentaires. Elles s\'introduisent via les canalisations, fissures, cartons et livraisons. Leur présence n\'est pas liée à la propreté du logement.' },
    { q: 'Les cafards sont-ils dangereux pour la santé ?', a: 'Oui. Les blattes transportent salmonelles, E. coli et autres agents pathogènes. Elles peuvent déclencher des allergies respiratoires, notamment chez les enfants asthmatiques. Leur présence dans une cuisine est un risque sanitaire sérieux.' },
    { q: 'Pourquoi faut-il obligatoirement 2 passages ?', a: 'Les oothèques (cocons d\'œufs) sont résistantes aux insecticides. Lors du 1er passage, seuls les adultes et larves sont éliminés. Les œufs éclosent 2 à 3 semaines plus tard : le 2e passage les détruit avant qu\'ils ne se reproduisent.' },
    { q: 'Existe-t-il un traitement sans insecticide ?', a: 'Oui. La vapeur sèche et la cryogénie détruisent les cafards dans les joints, derrière l\'électroménager et dans les recoins, sans produit. Elles se combinent souvent avec le gel appât, qui atteint toute la colonie.' },
    { q: 'Combien de temps après le traitement peut-on cuisiner ?', a: 'Généralement 2 à 4 heures après l\'intervention. Le gel appât est appliqué en petites quantités aux endroits ciblés et ne nécessite pas de nettoyage de toute la cuisine. Votre technicien vous donnera les instructions précises.' },
    { q: 'Êtes-vous conformes aux normes HACCP pour les restaurants ?', a: 'Oui. Nos techniciens sont formés aux exigences HACCP et utilisent des produits homologués pour les locaux alimentaires. Nous fournissons les attestations et rapports d\'intervention requis pour vos contrôles sanitaires.' },
  ],
  related: {
    extra: maillageService('/services/cafards-blattes'),
    villes: { title: 'Cafards par ville', links: VILLES_CAFARDS.map((v) => ({ href: `/cafards/${v.slug}`, label: `Cafards ${v.a} (${v.code})` })) },
    guides: { title: 'Nos guides', links: Object.entries(GUIDES_CAFARDS).map(([slug, label]) => ({ href: `/blog/${slug}`, label })) },
  },
  ctaTitle: 'Des cafards chez vous ?\nOn intervient rapidement.',
}

export const metadata = pageMetadata({
  title: 'Cafards et blattes : traitement dès 120 €, 2 passages',
  description: 'Protocole en 2 passages : gel et insecticide professionnels, vapeur sèche ou cryogénie selon les pièces. Adapté aux cuisines et locaux pros.',
  path: '/services/cafards-blattes',
})

export default function CafardsPage() {
  return <ServicePageTemplate data={{ ...data, urgenceSection: 'cafards', secteur: secteurService('/services/cafards-blattes') }} />
}
