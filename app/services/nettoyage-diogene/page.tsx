import { secteurService } from '@/lib/secteurs'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import type { BlocMethodes, GuideService } from '@/components/MethodesService'
import { CHANTIER_DIOGENE } from '@/lib/photos-chantiers'
import { VILLES_DIOGENE } from '@/lib/villes-diogene'

// Nettoyage syndrome de Diogène (créé le 06/12/2026, demande de l'utilisateur). Prix aligné sur Allo Nuisible Express
// (lecture seule) : dès 24 € le m², débarras, nettoyage et désinfection compris, visite et devis gratuits.
// Sources : Wikipédia (syndrome de Diogène), service-public.fr, Légifrance (loi 89-462 art. 7, CSP L1311-4, CCH L511-1).
// Ton : respectueux, sans jugement. Pas de tiret long, pas de chiffre inventé, rien de « naturel » ou « sans danger ».

const METHODES: BlocMethodes = {
  titre: 'Nettoyage Diogène : débarras, désinfection et nuisibles, dans le bon ordre',
  intro: 'Un logement Diogène ne se nettoie pas comme un logement sale. Il faut **trier avant de jeter**, **traiter les nuisibles avant de déplacer les déchets**, puis **nettoyer avant de désinfecter**. Notre équipe enchaîne ces étapes avec un seul interlocuteur.',
  methodes: [
    {
      nom: 'Débarras et tri',
      titre: 'Débarras d’un logement Diogène : trier avant d’évacuer',
      accroche: 'Papiers, photos, bijoux, objets de famille : tout ce qui compte est **mis de côté** avec la personne ou ses proches avant l’évacuation.',
      etapes: [
        'Visite gratuite et inventaire des pièces, des accès et du volume à évacuer.',
        'Tri pièce par pièce : à garder, à donner, à jeter, avec la personne, sa famille ou son tuteur.',
        'Mise en sacs et en bacs fermés, évacuation en déchetterie agréée, véhicule discret sur simple demande.',
      ],
      pourquoi: 'Rien d’important ne part par erreur, et la personne garde la main sur ses affaires.',
      limites: 'Le tri prend du temps : il fixe en partie la durée du chantier.',
      ideal: 'Appartements et maisons encombrés, successions, reprise d’un logement par un bailleur.',
    },
    {
      nom: 'Nuisibles d’abord',
      titre: 'Rats, souris, cafards, punaises : les traiter avant de déplacer les déchets',
      accroche: 'Déplacer les piles sans traitement **disperse les nuisibles** chez les voisins. Nos techniciens **Certibiocide** commencent donc par là quand il le faut.',
      etapes: [
        'Repérage des traces : crottes, trous, odeurs, insectes vivants ou morts.',
        'Dératisation ou désinsectisation adaptée, puis ramassage en bacs fermés.',
        'Rebouchage des passages et contrôle : garantie 1 an sur le traitement des nuisibles.',
      ],
      pourquoi: 'Le chantier reste sain pour l’équipe, et l’immeuble n’hérite pas des nuisibles.',
      limites: 'Une infestation installée peut demander un second passage.',
      ideal: 'Logements où l’on voit des rats, des souris, des cafards ou des punaises de lit.',
    },
    {
      nom: 'Nettoyage et désinfection',
      titre: 'Nettoyage approfondi, désinfection et désodorisation',
      accroche: 'Une fois les pièces vidées, on **nettoie d’abord**, on **désinfecte ensuite** : un désinfectant agit mal sur une surface sale.',
      etapes: [
        'Lessivage des sols, murs, sanitaires et cuisine, décapage des zones souillées.',
        'Désinfection par pulvérisation ou nébulisation avec des produits biocides professionnels, conformes aux normes EN 14476 et EN 1276.',
        'Désodorisation, aération, puis rapport d’intervention remis au client.',
      ],
      pourquoi: 'Le logement redevient habitable ou prêt pour des travaux, avec un document à présenter.',
      limites: 'Les matériaux imprégnés (moquettes, matelas, cloisons) peuvent devoir être déposés.',
      ideal: 'Fin de chantier Diogène, logement après un décès, insalubrité constatée.',
    },
  ],
}

const GUIDE: GuideService = {
  sections: [
    {
      titre: 'Qu’est-ce que le syndrome de Diogène ?',
      texte: [
        'Le **syndrome de Diogène** désigne un trouble du comportement qui associe une **accumulation d’objets ou de déchets**, une **négligence de l’hygiène** du logement et de soi, et un **isolement social**. La personne concernée ne demande en général pas d’aide d’elle-même. Il est décrit en détail sur [Wikipédia](https://fr.wikipedia.org/wiki/Syndrome_de_Diog%C3%A8ne).',
        'Notre métier n’est pas de soigner : c’est de **remettre le logement en état**, avec respect, en lien avec la famille, le médecin, les services sociaux ou le tuteur qui accompagnent la personne.',
      ],
    },
    {
      titre: 'Qui peut faire appel à une entreprise de nettoyage Diogène ?',
      texte: [
        'La personne elle-même, un **proche**, un **tuteur ou curateur**, un **bailleur** social ou privé, un **syndic** de copropriété, un **notaire** pour une succession, ou une **mairie** dans le cadre d’une procédure. Nous établissons le devis au nom de celui qui paie et nous remettons un rapport d’intervention.',
      ],
      liste: [
        'Famille : intervention discrète, tri des souvenirs avec vous.',
        'Bailleur ou syndic : remise en état, traitement des nuisibles qui gagnent l’immeuble.',
        'Tuteur, curateur : devis détaillé et rapport pour le dossier.',
        'Succession : débarras complet et logement prêt à vendre ou à relouer.',
      ],
    },
    {
      titre: 'Ce que dit la loi : obligations du locataire et insalubrité',
      texte: [
        'La **loi du 6 juillet 1989** (article 7) oblige le locataire à **user paisiblement** du logement et à assurer son **entretien courant**. Quand l’état du logement menace la santé des occupants ou des voisins, le maire ou le préfet peuvent engager une **procédure de sécurité et de salubrité** (Code de la construction et de l’habitation, article L511-1).',
        'Le **Code de la santé publique** (article L1311-4) permet aussi au préfet d’ordonner l’exécution immédiate de mesures en cas d’urgence sanitaire.',
      ],
    },
    {
      titre: 'Combien coûte un nettoyage Diogène ?',
      texte: [
        'Chez nous, le prix démarre à **24 € le m²**, débarras, nettoyage et désinfection compris. Il est confirmé par un **devis gratuit** après une visite sans engagement, car le **volume de déchets**, l’état des pièces, les nuisibles et les accès (étage, ascenseur, stationnement) comptent plus que la surface.',
        'Le prix du devis est celui de la facture, sans majoration le soir, le week-end ni les jours fériés.',
      ],
      encadre: { titre: 'Visite et devis gratuits', texte: 'Appelez le **07 68 07 72 19** ou envoyez quelques photos sur WhatsApp : nous fixons une visite discrète.' },
    },
  ],
}

const data: ServiceData = {
  badge: 'Débarras · Nettoyage · Désinfection · Nuisibles · Discrétion',
  devis: 'Devis gratuit nettoyage Diogène',
  heroTitle: 'Nettoyage syndrome de Diogène',
  heroHighlight: 'Paris et Île-de-France',
  heroDescription: 'Logement très encombré, insalubre ou envahi par les nuisibles : notre équipe trie, débarrasse, nettoie, désinfecte et traite les rats, souris, cafards et punaises de lit, avec respect et en toute discrétion.',
  heroPrices: [
    { price: '24', label: 'Le m², logement encombré' },
    { price: 'Sur devis', label: 'Insalubrité sévère' },
    { price: '0', label: 'Visite et devis' },
  ],
  trustBar: ['Visite et devis gratuits', 'Véhicule discret sur simple demande', 'Certibiocide', 'Rapport d’intervention', '7j/7'],
  benefits: [
    { icon: 'search', title: 'Tri respectueux', text: 'Papiers, photos, objets de valeur : rien d’important ne part à la déchetterie sans votre accord ou celui de la famille.' },
    { icon: 'spray', title: 'Nuisibles traités par nos techniciens', text: 'Rats, souris, cafards, punaises de lit : traitement par des techniciens Certibiocide, garantie 1 an.' },
    { icon: 'flask', title: 'Désinfection professionnelle', text: 'Produits biocides professionnels conformes aux normes EN 14476 et EN 1276, puis désodorisation et rapport remis.' },
    { icon: 'health', title: 'Discrétion totale', text: 'Tenue neutre, aucune information donnée aux voisins, véhicule discret sur simple demande.' },
  ],
  process: [
    { title: 'Appel ou photos', text: 'Vous nous décrivez la situation, sans jugement. Quelques photos sur WhatsApp suffisent pour préparer la visite.' },
    { title: 'Visite et devis gratuits', text: 'Nous évaluons le volume, les nuisibles et les accès, puis remettons un devis détaillé : ce prix est celui de la facture.' },
    { title: 'Tri, nuisibles, débarras', text: 'Tri avec vous, traitement des nuisibles si besoin, puis évacuation en déchetterie agréée.' },
    { title: 'Nettoyage, désinfection, rapport', text: 'Nettoyage approfondi, désinfection, désodorisation, puis rapport d’intervention.' },
  ],
  chantier: {
    titre: 'Un vrai chantier Diogène : Maisons-Alfort (94)',
    photos: CHANTIER_DIOGENE.photos,
    videos: CHANTIER_DIOGENE.videos,
    lien: { href: CHANTIER_DIOGENE.article, label: 'Lire le récit complet du chantier' },
  },
  methodes: METHODES,
  guide: GUIDE,
  titres: { pricing: 'Prix d’un nettoyage Diogène', faq: 'Nettoyage Diogène : vos questions' },
  pricing: [
    { label: 'Logement encombré', price: '24', description: 'Le m², débarras, nettoyage et désinfection compris', features: ['Tri avec vous', 'Évacuation en déchetterie', 'Nettoyage et désinfection', 'Rapport d’intervention'] },
    { label: 'Insalubrité sévère', price: 'Sur devis', description: 'Nuisibles, déchets organiques, moisissures', features: ['Traitement des nuisibles', 'Désinfection renforcée', 'Dépose des matériaux imprégnés', 'Garantie 1 an sur les nuisibles'], highlight: true },
    { label: 'Bailleurs, syndics, tuteurs', price: 'Sur devis', description: 'Remise en état, succession, procédure', features: ['Devis au nom du payeur', 'Interlocuteur unique', 'Rapport pour le dossier', 'Intervention planifiée'], cta: 'Demander une visite' },
  ],
  faq: [
    { q: 'Comment se passe un nettoyage Diogène ?', a: 'Visite gratuite, devis détaillé, puis tri avec la personne ou sa famille, traitement des nuisibles si besoin, débarras, nettoyage, désinfection et désodorisation. Un rapport d’intervention est remis à la fin.' },
    { q: 'Combien coûte un nettoyage Diogène ?', a: 'Dès 24 € le m², débarras, nettoyage et désinfection compris. Le prix exact est fixé après une visite gratuite, car le volume de déchets et l’état du logement comptent plus que la surface. Le prix du devis est celui de la facture.' },
    { q: 'La personne doit-elle être présente ?', a: 'Ce n’est pas obligatoire, mais nous le proposons toujours pour le tri. À défaut, un proche, le tuteur ou le bailleur nous indique ce qui doit être conservé.' },
    { q: 'Les voisins seront-ils au courant ?', a: 'Nous ne donnons aucune information aux voisins. Tenue neutre et véhicule discret sur simple demande.' },
    { q: 'Traitez-vous les rats, les cafards et les punaises de lit ?', a: 'Oui, nos techniciens Certibiocide traitent les nuisibles avant de déplacer les déchets, pour éviter qu’ils ne se dispersent dans l’immeuble. Garantie 1 an sur ce traitement.' },
    { q: 'Qui paie le nettoyage d’un logement Diogène ?', a: 'Selon la situation : la personne elle-même, sa famille, son tuteur, le bailleur, la copropriété ou la succession. Nous établissons le devis au nom de celui qui paie.' },
    { q: 'Que deviennent les objets de valeur et les papiers ?', a: 'Ils sont mis de côté pendant le tri et remis à la personne, à sa famille ou à son représentant. Rien d’important ne part sans accord.' },
    { q: 'Intervenez-vous dans toute l’Île-de-France ?', a: 'Oui, depuis notre base de Saint-Maurice (94), à Paris et dans les huit départements, 7j/7.' },
  ],
  related: {
    extra: maillageService('/services/nettoyage-diogene'),
    villes: VILLES_DIOGENE.length ? { title: 'Nettoyage Diogène par ville', links: VILLES_DIOGENE.map((v) => ({ href: `/nettoyage-diogene/${v.slug}`, label: `Nettoyage Diogène ${v.a} (${v.code})` })) } : undefined,
    guides: { title: 'Pour aller plus loin', links: [
      { href: '/blog/deratisation-logement-syndrome-diogene', label: 'Logement Diogène envahi par les rats : notre chantier à Maisons-Alfort' },
      { href: '/services/desinfection', label: 'Désinfection d’un logement' },
      { href: '/services/deratisation', label: 'Dératisation' },
      { href: '/services/punaises-de-lit', label: 'Punaises de lit' },
      { href: '/services/cafards-blattes', label: 'Cafards et blattes' },
    ] },
  },
  ctaTitle: 'Un logement Diogène à remettre en état ?\nParlons-en, sans jugement.',
}

export const metadata = pageMetadata({
  title: 'Nettoyage syndrome de Diogène dès 24 €/m², IDF',
  description: 'Syndrome de Diogène : débarras, nettoyage, désinfection et nuisibles en une intervention discrète. Dès 24 € le m², visite et devis gratuits.',
  path: '/services/nettoyage-diogene',
})

export default function NettoyageDiogenePage() {
  return <ServicePageTemplate data={{ ...data, secteur: secteurService('/services/nettoyage-diogene') }} />
}
