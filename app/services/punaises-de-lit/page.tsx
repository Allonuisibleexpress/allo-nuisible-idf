import { FAQ_SERVICES } from '@/lib/faq-services'
import { SignaturePage } from '@/components/DatesPage'
import { secteurService } from '@/lib/secteurs'
import { PUNAISES_DEMANDEES } from '@/lib/villes-demandees'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import { METHODES_PUNAISES, GUIDE_PUNAISES } from '@/lib/contenu-services/punaises'
import { CONTENU_PUNAISES } from '@/lib/contenu-nuisibles/punaises'
import { TABLEAU_PUNAISES, CHIFFRES_PUNAISES, SOURCES_PUNAISES_SERVICE } from '@/lib/service-plus/punaises'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import CyclePunaises from '@/components/CyclePunaises'
import VideosDetaillees from '@/components/VideosDetaillees'
import { PUNAISES_VIDEOS, PUNAISES_VIDEOS_INTRO } from '@/lib/contenu-services/videos-chantiers'
import { VILLES_PUNAISES, GUIDES_PUNAISES } from '@/lib/villes-punaises'

const data: ServiceData = {
  badge: 'Urgence 7j/7 · Cryogénie · Vapeur sèche · Insecticide',
  devis: 'Devis gratuit punaises de lit',
  heroTitle: 'Traitement punaises de lit',
  heroHighlight: 'Paris et Île-de-France, dès 290 €',
  heroDescription: 'Deux approches professionnelles, choisies selon votre logement : cryogénie ou vapeur sèche, sans produit, et insecticide rémanent longue durée. Les deux se combinent selon les cas.',
  urgence: {
    titre: 'Urgence punaises de lit : intervention possible le jour même, 7j/7',
    texte: 'Appelez-nous dès les premières piqûres : selon les disponibilités, un technicien passe dans la journée, week-end compris, partout en Île-de-France.',
  },
  heroPrices: [
    { price: '290', label: 'Studio' },
    { price: 'Sur devis', label: 'T2 ou T3' },
    { price: 'Sur devis', label: 'Maison' },
  ],
  // 16/12/2026 : sous-titres « traitement » (la page tarifs ressortait à sa place sur « traitement punaises de lit », Search Console).
  // 17/12/2026 : guides « comment savoir », « où se cachent », « voiture », « fumigène », « housse », « répulsif » ajoutés à la liste des guides (articles du 17/12).
  // 17/12/2026 : « Entreprise de… » ajouté (recherches « entreprise punaises de lit », « entreprise punaise de lit tarif » : position 38 à 43, aucune page ne les visait).
  titres: { benefits: 'Entreprise de traitement des punaises de lit : nos méthodes et nos garanties', process: 'Traitement punaises de lit : comment se passe l’intervention ?' },
  trustBar: ['Certibiocide', 'Résultat garanti', 'Devis gratuit', '2 passages inclus', 'Garantie 1 an'],
  benefits: [
    { icon: 'microscope', title: 'Insecticides professionnels', text: 'Les punaises de lit ont développé des résistances aux produits grand public. Nos biocides professionnels agissent sur le système nerveux et restent actifs plusieurs semaines après le passage.' },
    { icon: 'thermo', title: 'Cryogénie et vapeur sèche', text: 'La neige carbonique (environ −78 °C) ou la vapeur sèche à très haute température tuent les punaises et leurs œufs au contact, sans produit chimique. Idéal pour matelas, sommiers, canapés et plinthes : le logement reste utilisable juste après.' },
    { icon: 'search', title: 'Inspection complète du logement', text: 'Matelas, sommier, cadre de lit, plinthes, prises électriques, meubles proches du lit : nos techniciens inspectent chaque recoin pour ne laisser aucun foyer sans traitement.' },
    { icon: 'shield', title: 'Protocole complet, toutes les pièces', text: 'Notre protocole s\'appuie sur les recommandations officielles (ANSES, ministère de la Santé). Traitement de toutes les zones de vie, pas seulement le lit.' },
  ],
  process: [
    { title: 'Diagnostic téléphonique', text: 'Vous décrivez les symptômes (piqûres, taches, observations). Nous évaluons le niveau d\'infestation et confirmons le tarif. Devis gratuit, sans engagement.' },
    { title: 'Inspection sur place', text: 'Le technicien inspecte l\'ensemble du logement avec une lampe UV. Identification de tous les foyers et cartographie complète avant traitement. Le déplacement est gratuit : si aucune punaise n’est trouvée, vous ne payez rien.' },
    { title: 'Traitement adapté à votre logement', text: 'Cryogénie ou vapeur sèche sur la literie, les meubles et les recoins, et insecticide rémanent de 4e génération sur les surfaces infestées et adjacentes. Après un traitement insecticide, vous quittez le logement 4 heures en moyenne.' },
    { title: 'Suivi & garantie', text: 'Retour sous 15 jours pour contrôle. En cas de réapparition dans le délai de garantie, intervention gratuite. Vous dormez tranquille.' },
  ],
  apresProcess: (
    <>
      <CyclePunaises />
      <VideosDetaillees
        renvoiHaut
        titre="Nos chantiers de punaises de lit en vidéo : ce que nous avons fait"
        intro={PUNAISES_VIDEOS_INTRO}
        videos={PUNAISES_VIDEOS}
        photos={['creteilLattes1', 'cryoFoyer', 'litEnfant']}
      />
    </>
  ),
  methodes: METHODES_PUNAISES,
  guide: GUIDE_PUNAISES,
  tableau: TABLEAU_PUNAISES,
  chiffres: CHIFFRES_PUNAISES,
  sources: SOURCES_PUNAISES_SERVICE,
  contenu: CONTENU_PUNAISES,
  pricing: [
    {
      label: 'Studio',
      price: '290',
      description: 'Une pièce principale',
      features: ['2 passages inclus', 'Insecticide professionnel', 'Zones à risque traitées', 'Garantie 1 an'],
    },
    {
      label: 'T2 ou T3',
      price: 'Sur devis',
      description: 'Appartement de 2 à 3 pièces',
      features: ['2 passages inclus', 'Toutes pièces traitées', 'Produit rémanent longue durée', 'Cryogénie ou vapeur sèche possible', 'Garantie 1 an'],
      highlight: true,
    },
    {
      label: 'Maison / Grande surface',
      price: 'Sur devis',
      description: 'T4, maison ou forte infestation',
      features: ['2 passages inclus', 'Traitement thermique en option', 'Toutes pièces + mobilier', 'Garantie 1 an'],
      cta: 'Obtenir un devis gratuit',
    },
  ],
  // FAQ optimisée le 16/11/2026 : questions les plus posées en ligne, réponse directe dans la 1re phrase (citable par Google et les IA),
  // faits sourcés : ANSES « Les punaises de lit en 13 questions » (2023), stop-punaises.gouv.fr, loi n° 2018-1021 (ELAN).
  faq: FAQ_SERVICES['punaises-de-lit'],
  avis: ['jo', 'lina', 'christine'],
  photos: ['cryoFoyer', 'cryoSalle', 'litCryo', 'litEnfant'],
  chantier: {
    photos: ['creteilLattes1', 'cryoFoyer'],
    videos: PUNAISES_VIDEOS.slice(0, 5).map((v) => ({ src: v.src, legende: v.legende, banniere: true, poster: v.poster })),
    titre: 'Nos chantiers de punaises de lit en images',
    vignettes: 'Nos interventions en vidéo',
  },
  galerieDansContenu: true,
  related: {
    vedette: { title: 'Punaises de lit : les villes les plus demandées', links: PUNAISES_DEMANDEES },
    extra: maillageService('/services/punaises-de-lit'),
    villes: { title: 'Punaises de lit par ville', links: VILLES_PUNAISES.map((v) => ({ href: `/punaises-de-lit/${v.slug}`, label: `Punaises de lit ${v.a} (${v.code})` })) },
    guides: { title: 'Nos guides sur les punaises de lit', links: [{ href: '/services/cryogenie-punaises-de-lit', label: 'Traitement écologique par cryogénie, sans biocide, en vidéos' }, { href: '/blog/punaises-de-lit-creteil-sommier-lattes', label: 'Chantier à Créteil : punaises dans les sommiers' }, { href: '/blog/punaises-de-lit-paris-12-grosse-infestation', label: 'Chantier à Paris 12e : résultat du premier passage' }, { href: '/blog/cryogenie-punaises-de-lit-sommier', label: 'Chantier à L’Haÿ-les-Roses : cryogénie sur un sommier' }, { href: '/blog/comment-savoir-si-on-a-des-punaises-de-lit', label: 'Comment savoir si on a des punaises de lit : les 7 signes' }, { href: '/blog/ou-se-cachent-les-punaises-de-lit', label: 'Où se cachent les punaises de lit : les 15 cachettes' }, { href: '/blog/punaises-de-lit-voiture', label: 'Punaises de lit dans la voiture : les 7 bons gestes' }, { href: '/blog/fumigene-punaises-de-lit', label: 'Fumigène contre les punaises de lit : pourquoi il échoue' }, { href: '/blog/housse-anti-punaises-de-lit', label: 'Housse anti-punaises de lit : 7 critères pour la choisir' }, { href: '/blog/repulsif-punaises-de-lit', label: 'Répulsif contre les punaises de lit : ce qui marche vraiment' }, ...Object.entries(GUIDES_PUNAISES).map(([slug, label]) => ({ href: `/blog/${slug}`, label }))] },
  },
  ctaTitle: 'Des punaises de lit ?\nOn intervient dès aujourd\'hui.',
}

export const metadata = pageMetadata({
  title: 'Punaises de lit : traitement dès 290 €, 2 passages inclus',
  description: 'Cryogénie, vapeur sèche ou insecticide rémanent selon votre logement, par des techniciens certifiés. Résultat garanti, 7j/7, devis gratuit.',
  path: '/services/punaises-de-lit',
})

export default function PunaisesPage() {
  return <ServicePageTemplate chemin="/services/punaises-de-lit" data={{ ...data, urgenceSection: 'punaises', secteur: secteurService('/services/punaises-de-lit') }} signature={<SignaturePage chemin="/services/punaises-de-lit" nom={data.metaTitle} />} />
}
