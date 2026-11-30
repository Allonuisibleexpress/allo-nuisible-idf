import { secteurService } from '@/lib/secteurs'
// Dératisation écologique, sans raticide (12/11/2026, demande de l'utilisateur).
// « Écologique » est toujours défini sur la page : aucun raticide ni poison (pièges mécaniques, piège Ekomille, colmatage).
// Ekomille reste présenté honnêtement : la méthode la plus courante en dératisation reste les postes avec raticide.
// Mot-clé visé : « dératisation écologique / sans raticide » (l'article blog vise « dératisation sans mort-aux-rats »).
import { pageMetadata } from '@/lib/seo'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import ArticleService from '@/components/ArticleService'
import DeratEco from '@/components/DeratEco'
import ReponseEcologique from '@/components/ReponseEcologique'
import { VILLES_DERATISATION } from '@/lib/villes-deratisation'
import { POLE } from '@/lib/pole-saint-maurice'
import { ETAPES_DERAT_ECO } from '@/lib/intervention-derat-eco'

const ARTICLE = [
  { h: 'Dératisation écologique : ce que cela veut dire chez nous', p: [
    'Par **dératisation écologique**, nous entendons une dératisation **sans raticide ni poison** : aucun produit toxique n’est déposé chez vous, dans votre jardin ou dans vos caves. Les rats et les souris sont capturés par des **pièges**, et surtout, nous **bouchons leurs accès** pour qu’ils ne reviennent pas.',
    'La méthode la plus courante en dératisation reste les postes d’appâtage avec raticide. Cette page présente notre offre **sans raticide**, pour les familles avec enfants ou animaux, les jardins, les potagers, les écoles et les crèches, et toutes les personnes qui ne veulent pas de poison.',
  ] },
  { h: 'Pourquoi choisir une dératisation sans raticide ?', p: [
    '- **Pas de poison** à portée des enfants, des chiens, des chats ou de la faune du jardin.',
    '- **Pas de rat qui meurt dans une cloison** : avec un raticide, l’animal empoisonné peut mourir dans un mur ou un faux plafond et provoquer une forte odeur pendant des semaines.',
    '- **Pas d’empoisonnement en chaîne** : un rongeur affaibli par le raticide est une proie facile pour une fouine, un chat ou un rapace, qui peut s’empoisonner à son tour.',
    '- **Une solution durable** : le colmatage des accès règle la cause, pas seulement les rongeurs présents.',
  ] },
  { h: 'Le piège Ekomille : capturer les rats sans raticide', p: [
    'Le **piège Ekomille** est un appareil de capture multiple et continue, posé sur le passage le plus fréquenté. Attirés par des appâts alimentaires, les rats basculent dans une cuve où ils meurent ; le cadavre reste dans l’appareil, sans se décomposer. Le rat ne va donc pas mourir dans la rue, dans une cloison ou à portée d’un chien. Il fonctionne aussi contre les souris. Voir notre article [dératisation sans mort-aux-rats](/blog/deratisation-sans-mort-aux-rats).',
  ] },
  { h: 'Pièges mécaniques professionnels', p: [
    'Pour les souris et les petites infestations, nous posons des **pièges mécaniques professionnels** dans des boîtes sécurisées, sur les passages repérés : le long des murs, derrière l’électroménager, dans les combles ou les caves. Ils sont contrôlés et relevés lors de nos passages.',
  ] },
  { h: 'Le colmatage : la base d’une dératisation écologique', p: [
    'Un rat passe par une ouverture à peine plus grande qu’une pièce de monnaie, une souris par un trou encore plus petit. Nous bouchons les passages de canalisations, les bas de portes, les soupiraux et les grilles abîmées avec des matériaux que les rongeurs ne peuvent pas ronger : **grillage métallique fin**, **laine d’acier**, **mortier**. Sans colmatage, d’autres rongeurs reviennent, quel que soit le traitement.',
  ] },
  { h: 'Urgence : un exterminateur de rats sans raticide, 7j/7', p: [
    'Un rat dans la cuisine ou des souris dans une chambre d’enfant ne peuvent pas attendre. Notre **société de dératisation** intervient **en urgence**, souvent **le jour même**, 7 jours sur 7 et sans majoration le soir ni le week-end, y compris pour un **traitement sans raticide** : le **dératiseur** pose les pièges dès la première visite, sur les passages actifs.',
    'On nous appelle souvent **exterminateur de rats**, mais notre travail consiste surtout à **trouver les accès** et à assurer l’**élimination des rongeurs** sans laisser de poison chez vous. Après la capture, nous proposons la **désinfection** des zones souillées. Voir aussi notre [dératisation classique](/services/deratisation) et [le prix d’une dératisation](/tarifs/deratisation).',
  ] },
  { h: 'Piège à rat sans poison : quel dispositif selon le lieu ?', p: [
    '- **Appartement, cuisine, placards** : pièges mécaniques type tapette et pièges électriques en boîtes fermées, le long des murs et derrière l’électroménager.',
    '- **Cave, jardin, cour, local poubelles** : le **piège Ekomille** sur le passage principal des surmulots, souvent près d’une canalisation ou d’un terrier.',
    '- **Faux plafonds, gaines, locaux techniques** : plaques de glu dans des endroits fermés et contrôlés, qui servent aussi à repérer les passages.',
    '- **Restaurant, commerce, copropriété, entrepôt** : **pièges connectés**, qui signalent chaque capture à distance et permettent un suivi précis, utile pour vos registres.',
  ] },
  { h: 'Dératisation sans raticide pour crèches, écoles, restaurants et copropriétés', p: [
    'Dans les lieux qui accueillent des enfants, du public ou des denrées alimentaires, un poste de raticide demande des précautions strictes. Sans raticide, il n’y a aucun appât toxique à surveiller : les pièges sont fermés, posés hors de portée et relevés lors de passages programmés, avec un compte rendu à la direction ou au syndic. Voir aussi notre page [professionnels](/professionnels).',
  ] },
  { h: 'Une dératisation sans raticide est-elle aussi rapide ?', p: [
    'Pour une **petite ou moyenne infestation**, oui, surtout quand le colmatage est bien fait. Pour une **infestation importante**, la capture prend plus de temps qu’un raticide et demande des passages de suivi. Après le diagnostic, nous vous disons honnêtement si une dératisation sans raticide suffit dans votre cas.',
  ] },
  { h: 'Rats et souris : les signes à repérer', p: [
    'Crottes de 3 à 6 mm (souris) ou d’environ 2 cm (surmulot), bruits la nuit dans les cloisons, emballages rongés, traînées sombres au bas des murs : voir notre [guide des rongeurs](/blog/guide-des-rongeurs). Les rongeurs transportent aussi des puces : si vous êtes piqué, voir [nos pages puces](/services/puces).',
  ] },
  { h: 'Dératisation écologique près de chez vous', p: [
    'Nous intervenons 7j/7 en Île-de-France depuis Saint-Maurice : [dératisation à Paris](/deratisation/paris), [dans le Val-de-Marne](/deratisation/val-de-marne), [dans les Hauts-de-Seine](/deratisation/hauts-de-seine), [en Essonne](/deratisation/essonne), [dans les Yvelines](/deratisation/yvelines) et [en Seine-et-Marne](/deratisation/seine-et-marne). Par exemple : [Créteil](/deratisation/creteil), [Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses), [Vincennes](/deratisation/vincennes), [Montreuil](/deratisation/montreuil), [Boulogne-Billancourt](/deratisation/boulogne-billancourt). Uniquement des souris ? Voir [souris à Créteil](/souris/creteil) ou [souris dans le Val-de-Marne](/souris/val-de-marne).',
  ] },
]

const data: ServiceData = {
  badge: 'Écologique · Sans raticide · Piège Ekomille · Colmatage · Garantie 1 an',
  devis: 'Devis gratuit dératisation sans raticide',
  heroTitle: 'Dératisation',
  heroHighlight: 'Écologique, sans raticide',
  heroDescription: 'Une dératisation écologique, c’est-à-dire sans raticide ni poison déposé chez vous : inspection, accès rebouchés, puis piège Ekomille, pièges connectés, électriques ou mécaniques et plaques de glu, et fermeture des derniers accès à la fin. Devis gratuit, garantie 1 an.',
  trustBar: ['Sans biocide', 'Sans raticide ni poison', 'Ekomille, pièges connectés et électriques', 'Accès rebouchés', 'Garantie 1 an'],
  benefits: [
    { icon: 'health', title: 'Aucun poison chez vous', text: 'Rien de toxique à portée des enfants, des chiens et des chats, ni dans le jardin ou le potager.' },
    { icon: 'shield', title: 'Pas de rat mort dans les murs', text: 'Avec le piège Ekomille, le rongeur reste dans l’appareil : pas d’odeur de cadavre dans une cloison.' },
    { icon: 'lock', title: 'Les accès bouchés', text: 'Grillage métallique, laine d’acier, mortier : nous fermons les passages, la vraie clé d’une dératisation durable.' },
    { icon: 'search', title: 'Un diagnostic honnête', text: 'Nous vous disons si une dératisation sans raticide suffit dans votre cas, selon l’espèce et l’ampleur.' },
  ],
  process: ETAPES_DERAT_ECO.slice(0, 4).map((e) => ({ title: e.titre, text: e.texte.split(/(?<=[.!?])\s/)[0] })),
  tableau: {
    titre: 'Dératisation écologique ou classique : le comparatif',
    intro: 'Les deux méthodes commencent par la même inspection et le même rebouchage des accès. Ce qui change, c’est le moyen d’éliminer les rongeurs.',
    head: ['', 'Dératisation écologique', 'Dératisation classique'],
    rows: [
      ['Produit utilisé', 'Aucun raticide ni poison', 'Raticide en postes d’appâtage sécurisés'],
      ['Dispositifs', 'Ekomille, pièges connectés, électriques, tapettes, plaques de glu', 'Postes d’appâtage, parfois complétés par des pièges'],
      ['Rongeur mort dans une cloison', 'Non, il reste dans le piège', 'Possible, avec une odeur pendant plusieurs semaines'],
      ['Enfants et animaux', 'Aucun appât toxique', 'Postes fermés, précautions à respecter'],
      ['Infestation importante', 'Plus long, suivi renforcé', 'Souvent plus rapide'],
      ['Garantie', '1 an', '1 an'],
    ],
  },
  apresHero: <ReponseEcologique type="derat" />,
  apresProcess: <><DeratEco complet /><ArticleService blocs={ARTICLE} /></>,
  pricing: [
    { label: 'Appartement', price: 'Sur devis', description: 'Souris ou rats, petite surface', features: ['Pièges mécaniques', 'Colmatage des accès', 'Sans raticide', 'Garantie 1 an'] },
    { label: 'Maison et jardin', price: 'Sur devis', description: 'Rats au jardin, caves, combles', features: ['Piège Ekomille', 'Colmatage des accès', 'Suivi jusqu’à la fin', 'Garantie 1 an'], highlight: true },
    { label: 'Établissement', price: 'Sur devis', description: 'École, crèche, restaurant, copropriété', features: ['Plan de lutte sans raticide', 'Registre et attestation', 'Passages programmés', 'Garantie 1 an'], cta: 'Demander un devis' },
  ],
  photos: ['ratPiege', 'trouRat1', 'trouRat2', 'trouRat3'],
  faq: [
    { q: 'Intervenez-vous en urgence pour une dératisation sans raticide ?', a: 'Oui : notre dératiseur intervient en urgence, souvent le jour même, 7j/7, et pose des pièges dès la première visite. Aucune majoration le soir, le week-end ni les jours fériés.' },
    { q: 'Existe-t-il une dératisation écologique ?', a: 'Oui : lors d’une dératisation, il est possible de ne pas utiliser de biocide. On inspecte le lieu, on rebouche les accès, on installe des dispositifs sans biocide (piège Ekomille, pièges connectés, électriques, mécaniques type tapette, plaques de glu), puis on ferme les derniers accès à la fin de l’intervention.' },
    { q: 'Quels pièges utilisez-vous sans raticide ?', a: 'Le piège Ekomille, des pièges connectés qui signalent les captures, des pièges électriques, des pièges mécaniques type tapette en boîtes sécurisées, et des plaques de glu posées dans des endroits fermés et contrôlés.' },
    { q: 'Le piège Ekomille fonctionne-t-il contre les souris ?', a: 'Oui, il fonctionne contre les rats et contre les souris. Pour les souris, nous utilisons aussi des pièges mécaniques professionnels.' },
    { q: 'Une dératisation sans raticide est-elle efficace ?', a: 'Oui pour les petites et moyennes infestations, surtout avec un bon colmatage. Pour une infestation importante, la capture prend plus de temps et demande un suivi : nous vous le disons après le diagnostic.' },
    { q: 'Pourquoi éviter le raticide avec des animaux ?', a: 'Un chien ou un chat peut consommer un rongeur empoisonné. La faune du jardin (fouines, rapaces) aussi. Sans raticide, ce risque disparaît.' },
    { q: 'Combien coûte une dératisation écologique ?', a: 'Le prix dépend du lieu, de l’espèce et de l’ampleur. Le devis est gratuit et donné avant l’intervention ; garantie 1 an.' },
    { q: 'Quel piège à rat sans poison est le plus efficace ?', a: 'Cela dépend du lieu : le piège Ekomille pour les surmulots en cave ou au jardin, les tapettes et pièges électriques en boîtes pour les souris dans un appartement, les pièges connectés pour un suivi à distance dans un commerce ou une copropriété. Le colmatage des accès reste indispensable dans tous les cas.' },
    { q: 'Faut-il quitter le logement ?', a: 'Non. Les pièges ne diffusent aucun produit ; ils sont placés hors de portée des enfants et des animaux.' },
  ],
  related: {
    villes: { title: 'Dératisation sans raticide : nos départements', links: [['paris', 'Paris'], ['val-de-marne', 'Val-de-Marne (94)'], ['hauts-de-seine', 'Hauts-de-Seine (92)'], ['essonne', 'Essonne (91)'], ['yvelines', 'Yvelines (78)'], ['seine-et-marne', 'Seine-et-Marne (77)'], ['val-d-oise', 'Val-d’Oise (95)']].map(([d, n]) => ({ href: `/deratisation/${d}`, label: `Dératisation : ${n}` })) },
    guides: { title: 'Pour aller plus loin', links: [
      { href: '/services/traitements-sans-produit-chimique', label: 'Tous nos traitements sans produit chimique' },
      { href: '/services/deratisation', label: 'Dératisation : toutes nos méthodes' },
      { href: '/blog/deratisation-sans-mort-aux-rats', label: 'Dératisation sans mort-aux-rats : méthodes alternatives' },
      { href: '/blog/rat-ou-souris-comment-reconnaitre', label: 'Rat ou souris ? Comment les reconnaître' },
      { href: '/blog/guide-des-rongeurs', label: 'Le guide des rongeurs' },
      { href: '/blog/souris-par-ou-entrent-elles', label: 'Souris : par où entrent-elles ?' },
      { href: '/blog/rat-mode-de-vie', label: 'Le rat : mode de vie et comportement' },
      { href: '/blog/rat-compost', label: 'Rats et compost : les éviter sans poison' },
      { href: '/blog/nourrir-oiseaux-pigeons-attire-rats', label: 'Nourrir les oiseaux sans attirer les rats' },
    ] },
    // Maillage vers les pages ville (18/11/2026) : villes autour de Saint-Maurice, puis Paris et Hauts-de-Seine
    vedette: { title: 'Dératisation sans raticide autour de Saint-Maurice', links: POLE.filter((v) => v.pages.includes('deratisation')).map((v) => ({ href: `/deratisation/${v.slug}`, label: `Dératisation ${v.nom} (${v.km === 0 ? 'notre base' : `${String(v.km).replace('.', ',')} km`})` })) },
    extra: [
      { title: 'Dératisation à Paris', links: VILLES_DERATISATION.filter((v) => v.code === '75').map((v) => ({ href: `/deratisation/${v.slug}`, label: `Dératisation ${v.nom}` })) },
      { title: 'Dératisation dans les Hauts-de-Seine', links: VILLES_DERATISATION.filter((v) => v.code === '92').map((v) => ({ href: `/deratisation/${v.slug}`, label: `Dératisation ${v.nom}` })) },
      { title: 'Dératisation dans le Val-de-Marne', links: VILLES_DERATISATION.filter((v) => v.code === '94' && !POLE.some((p) => p.slug === v.slug)).map((v) => ({ href: `/deratisation/${v.slug}`, label: `Dératisation ${v.nom}` })) },
    ],
  },
  ctaTitle: 'Des rats ou des souris, sans raticide ?\nOn intervient rapidement.',
}

export const metadata = pageMetadata({
  title: 'Dératisation écologique sans raticide ni poison, IDF',
  description: 'Dératisation écologique en Île-de-France : sans raticide ni poison, piège Ekomille, pièges professionnels et colmatage des accès. Devis gratuit, garantie 1 an.',
  path: '/services/deratisation-ecologique',
})

export default function DeratisationEcologiquePage() {
  return <ServicePageTemplate data={{ ...data, secteur: secteurService('/services/deratisation-ecologique') }} />
}
