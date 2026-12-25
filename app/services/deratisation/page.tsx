import { FAQ_SERVICES } from '@/lib/faq-services'
import { SignaturePage } from '@/components/DatesPage'
import { secteurService } from '@/lib/secteurs'
import { DERAT_DEMANDEES } from '@/lib/villes-demandees'
import { pageMetadata } from '@/lib/seo'
import DeratEco from '@/components/DeratEco'
import DeratServiceQuestions from '@/components/DeratServiceQuestions'
import UrgenceDeratisation from '@/components/UrgenceDeratisation'
import { maillageService } from '@/lib/maillage-services'
import { CONTENU_DERATISATION } from '@/lib/contenu-nuisibles/deratisation'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import { CHANTIER_DIOGENE, MEDIAS_DERATISATION } from '@/lib/photos-chantiers'
import { VILLES_DERATISATION, GUIDES_RONGEURS } from '@/lib/villes-deratisation'
import { VILLES_SOURIS } from '@/lib/villes-souris'
import { METHODES_DERATISATION, GUIDE_DERATISATION } from '@/lib/contenu-services/deratisation'
import VideosDetaillees from '@/components/VideosDetaillees'
import { DERAT_VIDEOS, DERAT_VIDEOS_INTRO } from '@/lib/contenu-services/videos-chantiers'

const data: ServiceData = {
  badge: 'Rats · Souris · Ragondins · Particuliers, pros & copropriétés',
  devis: 'Devis gratuit dératisation',
  heroTitle: 'Dératisation rats et souris',
  heroHighlight: 'Paris et Île-de-France, dès 120 €',
  heroDescription: 'Rats, souris ou ragondins : élimination des rongeurs par des techniciens Certibiocide, avec recherche et colmatage des accès. Postes d\'appâtage sécurisés, pièges connectés ou, en méthode alternative, piège multicapture Ekomille sans raticide, attestations pour professionnels, contrats de maintenance.',
  heroPrices: [
    { price: '120', label: 'Particulier' },
    { price: 'Sur devis', label: 'Professionnel' },
    { price: 'Sur devis', label: 'Copropriété' },
  ],
  trustBar: ['Certibiocide', 'Postes sécurisés', 'Attestation HACCP', 'Alternative Ekomille', 'Contrats maintenance', 'RC Pro incluse'],
  benefits: [
    { icon: 'home', title: 'Particuliers : dératisation en urgence', text: 'Notre dératiseur inspecte le logement, identifie les points d\'entrée et installe des postes d\'appâtage sécurisés. En urgence, intervention souvent le jour même, 7j/7, discrète et efficace : l\'exterminateur de rats et de souris qu\'il vous faut.' },
    { icon: 'food', title: 'Professionnels & ERP conformes', text: 'Intervention conforme aux normes HACCP. Fourniture des attestations et rapports d\'intervention obligatoires pour restaurants, hôtels, commerces alimentaires et ERP.' },
    { icon: 'building', title: 'Copropriétés & parties communes', text: 'Traitement anti-rats des caves, locaux poubelles, parkings et parties communes, en lien avec le syndic. Société de dératisation partenaire des copropriétés : contrats pluriannuels, visites régulières et registre de suivi.' },
    { icon: 'shield', title: 'Méthode alternative : Ekomille', text: 'Si vous ne voulez pas de mort-aux-rats (la méthode la plus courante reste les postes avec raticide) : piège multicapture posé sur le passage le plus emprunté, avec des appâts alimentaires. Le rongeur tombe dans une cuve fermée et reste dans l\'appareil, au lieu d\'aller mourir dans la rue ou une cloison, à portée des chiens et des enfants. Version connectée pour suivre les captures.' },
  ],
  process: [
    { title: 'Inspection & cartographie', text: 'Inspection complète des locaux : points d\'entrée, couloirs, zones de nidification et d\'alimentation. Cartographie précise pour un traitement ciblé et efficace.' },
    { title: 'Installation du dispositif', text: 'Pose de boîtiers d\'appâtage sécurisés contenant des raticides homologués, la méthode la plus courante, ou en méthode alternative du piège Ekomille et de pièges mécaniques et connectés selon le lieu. Positionnement stratégique le long des murs et dans les zones de passage.' },
    { title: 'Suivi & relevés réguliers', text: 'Retour sous 1 à 2 semaines pour relever les consommations, recharger les appâts et évaluer l\'efficacité. Ajustement du dispositif si nécessaire.' },
    { title: 'Colmatage & attestation', text: 'Identification et colmatage des points d\'entrée pour une élimination durable des rongeurs. Fourniture de l\'attestation d\'intervention de notre entreprise de dératisation et du rapport de suivi. Désinfection proposée si besoin, et conseils préventifs pour éviter les réinfestations.' },
  ],
  methodes: METHODES_DERATISATION,
  guide: GUIDE_DERATISATION,
  contenu: CONTENU_DERATISATION,
  apresProcess: (
    <>
      <DeratServiceQuestions />
      <UrgenceDeratisation slug="services-deratisation" a="en Île-de-France" />
      <DeratEco />
      <VideosDetaillees
        renvoiHaut
        titre="Notre chantier de dératisation en vidéo : ce que nous avons fait"
        intro={DERAT_VIDEOS_INTRO}
        videos={[...DERAT_VIDEOS.filter((v) => !v.src.includes('avant-apres')), ...DERAT_VIDEOS.filter((v) => v.src.includes('avant-apres'))]} // 20/11 : les vidéos de rats d'abord, l'avant/après du logement en dernier
        photos={MEDIAS_DERATISATION.photos}
      />
    </>
  ),
  pricing: [
    {
      label: 'Particulier',
      price: '120',
      description: 'Appartement',
      features: ['Inspection complète', 'Postes sécurisés', 'Suivi 2 semaines', 'Conseils préventifs'],
    },
    {
      label: 'Professionnel',
      price: 'Sur devis',
      description: 'Restaurant, commerce, bureau',
      features: ['Inspection HACCP', 'Postes certifiés', 'Attestation officielle', 'Rapport d\'intervention', 'Garantie résultat'],
      highlight: true,
    },
    {
      label: 'Copropriété',
      price: 'Sur devis',
      description: 'Parties communes et caves',
      features: ['Audit complet', 'Postes multiples', 'Registre de suivi', 'Contrat annuel dispo', 'Coordination syndic'],
      cta: 'Demander un devis',
    },
  ],
  avis: ['lauren', 'christine', 'lisa'],
  photos: ['ratDiogene'],
  chantier: {
    photos: MEDIAS_DERATISATION.photos,
    videos: DERAT_VIDEOS.filter((v) => !v.src.includes('avant-apres')).map((v) => ({ src: v.src, legende: v.legende, banniere: true, poster: v.poster })),
    titre: 'Nos chantiers de dératisation en images',
    lien: { href: CHANTIER_DIOGENE.article, label: 'Lire le récit d’un chantier : logement très encombré à Maisons-Alfort' },
  },
  galerieDansContenu: true,
  // FAQ optimisée le 16/11/2026 : questions les plus posées en ligne, réponse directe dans la 1re phrase (citable par Google et les IA),
  // faits sourcés : paris.fr « Comment Paris lutte contre les rats » (2026), strasbourg.eu « Les rongeurs », Santé publique France
  // (leptospirose, bilan 2024), loi du 6 juillet 1989 et loi ELAN, règlements sanitaires départementaux (art. 119 à Paris et dans le 94).
  faq: FAQ_SERVICES['deratisation'],
  related: {
    // 22/11/2026 : libellés réduits au nom de la ville (le titre du bloc porte déjà « dératisation » : pas de répétition)
    vedette: { title: 'Dératisation : les villes les plus demandées', links: DERAT_DEMANDEES.map((l) => ({ ...l, label: l.label.replace(/^Dératisation /, '') })) },
    extra: maillageService('/services/deratisation'),
    villes: { title: 'Dératisation par ville', links: VILLES_DERATISATION.map((v) => ({ href: `/deratisation/${v.slug}`, label: `${v.nom} (${v.code})` })) },
    guides: { title: 'Nos guides sur les rongeurs', links: [...Object.entries(GUIDES_RONGEURS).map(([slug, label]) => ({ href: `/blog/${slug}`, label }))] },
    souris: { title: 'Souris par ville', links: VILLES_SOURIS.map((v) => ({ href: `/souris/${v.slug}`, label: `${v.nom} (${v.code})` })) },
  },
  ctaTitle: 'Besoin d\'une dératisation ?\nOn intervient rapidement.',
}

export const metadata = pageMetadata({
  title: 'Dératisation en Île-de-France dès 120 € : rats, souris',
  description: 'Rats ou souris ? Dératisation par des techniciens Certibiocide : postes sécurisés ou pièges connectés, colmatage, attestation pro. Devis gratuit.',
  path: '/services/deratisation',
})

export default function DeratisationPage() {
  return <ServicePageTemplate chemin="/services/deratisation" data={{ ...data, secteur: secteurService('/services/deratisation') }} signature={<SignaturePage chemin="/services/deratisation" nom={data.metaTitle} />} />
}
