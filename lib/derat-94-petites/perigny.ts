// Dératisation à Périgny (17/12/2026) : page écrite à la main pour la commune (aussi appelée Périgny-sur-Yerres).
// Sources : Insee (geo.api.gouv.fr et dossier complet, recensements 1968 à 2023), Wikipédia (Périgny), règlement sanitaire
// départemental du Val-de-Marne. Cinq photos Wikimedia Commons neuves, regardées une à une.
import type { VilleDeratisation } from '@/lib/villes-deratisation'
import type { RefonteDerat, Source } from '@/lib/refonte-deratisation'

const W = 'https://commons.wikimedia.org/wiki/File:'
const RSD_94: Source = { label: 'Ville de Fresnes, arrêté n° 2026-213 sur la lutte contre les rongeurs, visant l’article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral n° 85-115 du 26 février 1985)', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf' }
const PERIGNY_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94056, Périgny', url: 'https://geo.api.gouv.fr/communes?code=94056&fields=nom,code,codesPostaux,population,surface' }
const PERIGNY_LOGEMENT: Source = { label: 'Insee, dossier complet de la commune de Périgny (94056) : logements depuis 1968, période d’achèvement, statut d’occupation et équipement des ménages, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94056' }
const PERIGNY_WIKI: Source = { label: 'Wikipédia, Périgny (Val-de-Marne) (boucle de l’Yerres, Rigaude, plateau de Brie, habitat pavillonnaire, fiefs, moulin, château de Périgny-le-Petit)', url: 'https://fr.wikipedia.org/wiki/P%C3%A9rigny_(Val-de-Marne)' }

export const base: VilleDeratisation = {
  slug: 'perigny',
  nom: 'Périgny',
  a: 'à Périgny',
  code: '94',
  departement: 'Val-de-Marne',
  zoneHref: '/zones/val-de-marne/perigny',
  title: 'Dératisation à Périgny (94), intervention 7j/7',
  description: 'Dératisation à Périgny (94520) : rats et souris en pavillon, grange ou jardin, intervention 7j/7, dès 120 € TTC, piège Ekomille sans raticide, devis gratuit.',
  contexte: [
    'Périgny, aussi appelée Périgny-sur-Yerres, domine une boucle de l’Yerres et s’étend modestement sur le plateau de Brie, entre l’Essonne au sud et la Seine-et-Marne à l’est. Drainée par la Rigaude, la commune a gardé un cadre champêtre.',
    'Le parc est passé de 171 logements en 1968 à 1 134 en 2023, dont 76,1 % de maisons (Insee). Garages, vides sanitaires et jardins des pavillons sont nos premiers points de contrôle, avec les murs anciens du vieux village.',
  ],
  lieux: ['Garages et vides sanitaires des pavillons', 'Jardins et haies en bordure de champs', 'Murs anciens et puits du vieux village', 'Abords de la Rigaude et pentes vers l’Yerres'],
  proches: ['Mandres-les-Roses', 'Brie-Comte-Robert', 'Santeny', 'Villecresnes', 'Marolles-en-Brie'],
  guides: ['rat-vide-sanitaire', 'rongeur-moteur-voiture-cables', 'trou-dans-le-jardin'],
  faq: [
    { q: 'Souris dans une maison récente à Périgny : par où entrent-elles ?', a: 'Par les passages de gaines et de tuyaux, les entrées d’air, le bas des portes de garage et les vides sanitaires mal grillagés. Il leur suffit d’un jour de la taille d’un stylo, si bien qu’une construction neuve n’en est pas protégée. Nous repérons ces entrées, posons des pièges, puis rebouchons à la laine métallique.' },
    { q: 'Rats près de la Rigaude à Périgny : comment réagir ?', a: 'En fermant avant tout les accès bas de la maison : grilles fines sur soupiraux et aérations, regards scellés, pied des murs dégagé. Bon nageur, le surmulot suit les cours d’eau et creuse ses terriers dans les talus. Un trou net apparaît dans le jardin ? Envoyez-nous une photo : nous identifions le rongeur avant de proposer un traitement.' },
  ],
}

export const refonte: RefonteDerat = {
  maj: '2026-12-17',
  accroche: 'Dératisation à Périgny : un village posé au-dessus d’une boucle de l’Yerres, des pavillons récents, des champs et la Rigaude qui draine la commune. Ici, les rongeurs arrivent par le jardin bien avant la rue. Notre travail consiste à comprendre ce chemin, à traiter, puis à le couper.',
  societe: {
    titre: 'Société de dératisation à Périgny (94520) : un village de pavillons au-dessus de l’Yerres',
    paras: [
      'Notre entreprise de dératisation intervient à Périgny, que l’on appelle aussi Périgny-sur-Yerres : **2 724 habitants** sur **2,76 km²**, à environ 30 km au sud-est de Paris. La commune **domine une boucle de l’Yerres** et s’étend modestement sur le **plateau de Brie** ; drainée par la **Rigaude**, elle touche l’**Essonne** au sud et la **Seine-et-Marne** à l’est. Son altitude va de **42 à 97 m**. Pour un dératiseur, c’est un territoire de pentes, de jardins et de champs, où les rongeurs passent d’un milieu à l’autre sans obstacle.',
      'Le bâti a changé de visage en un demi-siècle. Selon l’Insee, Périgny comptait **171 logements en 1968** et **1 134 en 2023**, dont **76,1 %** de **maisons**. Les résidences principales datent pour **41,0 %** de 1971 à 1990 et pour **24,5 %** de 1991 à 2005. Ces pavillons ont des **garages**, des **vides sanitaires**, des **combles** et des **gaines techniques** : nous les inspectons en premier. Autour de l’église **Saint-Leu-et-Saint-Gilles**, le vieux village garde ses murs anciens et ses **puits**.',
      'Que vous cherchiez un dératiseur ou un exterminateur, pour une urgence ou un simple doute, nous venons de **Saint-Maurice (94)**, **7j/7**, en général le jour même, sans majoration le soir, le week-end ni les jours fériés. Nos techniciens sont certifiés **Certibiocide**. Comptez **120 € TTC** minimum pour un appartement ; pour une maison, le devis est gratuit, établi sur photo avant l’intervention (voir le [prix d’une dératisation](/tarifs/deratisation)). Chez nos voisins, la méthode est la même : [dératisation à Mandres-les-Roses](/deratisation/mandres-les-roses), [dératisation à Brie-Comte-Robert](/deratisation/brie-comte-robert) et [dératisation à Santeny](/deratisation/santeny).',
      'Nos autres pages pour la ville : [souris à Périgny](/souris/perigny), [punaises de lit à Périgny](/punaises-de-lit/perigny), [fourmis à Périgny](/fourmis/perigny), [puces à Périgny](/puces/perigny), [acariens à Périgny](/acariens/perigny), [anthrènes à Périgny](/anthrenes/perigny), [chenilles processionnaires à Périgny](/chenilles-processionnaires/perigny), [nid de frelons à Périgny](/destruction-nid-frelon/perigny), [nid de guêpes à Périgny](/destruction-nid-guepes/perigny) et [toutes nos interventions à Périgny](/zones/val-de-marne/perigny).',
    ],
  },
  chiffres: [
    { valeur: '2 724', texte: 'habitants (population légale Insee) sur 2,76 km², code postal 94520.', source: PERIGNY_INSEE },
    { valeur: '76,1 %', texte: 'des 1 134 logements de la commune sont des maisons (recensement 2023).', source: PERIGNY_LOGEMENT },
    { valeur: '171', texte: 'logements recensés en 1968, contre 1 134 en 2023.', source: PERIGNY_LOGEMENT },
    { valeur: '42 à 97 m', texte: 'd’altitude : la commune domine une boucle de l’Yerres et s’étend sur le plateau de Brie.', source: PERIGNY_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats et les souris à Périgny : du lavoir du Moulin au plateau',
    intro: 'Périgny tient en peu de place : un vieux village né de trois petits fiefs groupés autour de l’**église Saint-Leu-et-Saint-Gilles**, des quartiers de **pavillons**, puis les champs du **plateau de Brie** et les pentes qui descendent vers l’**Yerres**. Le dératiseur y suit l’eau, les murs anciens et les lisières : voici les cinq secteurs à surveiller.',
    zones: [
      {
        nom: 'Le lavoir du Moulin, rue de la Fontaine',
        texte: 'Sous le village, le terrain descend vers une **boucle de l’Yerres**, où un **moulin** est attesté à l’époque moderne. Rue de la Fontaine, le **lavoir du Moulin** garde un bassin d’eau dormante entre de vieux murs de pierre. Eau accessible, maçonneries anciennes et végétation : le **surmulot**, qui vit près de l’eau et nage bien, y trouve de quoi boire et s’abriter. Autour, les maisons surveillent soupiraux, regards et pied des murs, et ne laissent dehors aucune nourriture pour une colonie.',
        photo: { src: '/villes/perigny/derat-bassin-lavoir-du-moulin.jpg', alt: 'Bassin du lavoir du Moulin couvert d’algues, entre de vieux murs, à Périgny', legende: 'Le bassin du lavoir du Moulin : une eau stagnante entre des murs de pierre. Un point d’eau permanent suffit à fixer des rats dans un quartier, pour peu qu’ils trouvent aussi à manger.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Lavoir_Moulin_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_3.jpg' },
      },
      {
        nom: 'Le vieux village, autour de l’église Saint-Leu-et-Saint-Gilles',
        texte: 'Trois petits fiefs se sont groupés autour de l’église : **Périgny-le-Grand**, **Montigny** et **Périgny-le-Petit**. Le vieux village en garde des murs de pierre, des maisons anciennes et des **puits**, comme celui de la **ruelle des Clos**. À l’échelle de la commune, **6,6 %** des résidences principales datent d’avant 1919 (Insee, 2023). Maçonneries fissurées, caves, anciens puits : ces cavités offrent aux rongeurs des abris et des passages. Un puits mal fermé ou une cave sans grille au soupirail suffit à leur ouvrir la maison.',
        photo: { src: '/villes/perigny/derat-puits-ruelle-des-clos.jpg', alt: 'Ancien puits de pierre fermé par une porte de bois, ruelle des Clos à Périgny', legende: 'Le puits de la ruelle des Clos : maçonnerie fissurée, porte de bois et herbes hautes à son pied. Les recoins des vieux ouvrages servent d’abri aux rongeurs.', credit: 'Chabe01 (tag flouté)', licence: 'CC BY-SA 4.0', page: W + 'Puits_Ruelle_Clos_-_P%C3%A9rigny_(FR94)_-_2022-05-22_-_1.jpg' },
      },
      {
        nom: 'Périgny-le-Petit et son château',
        texte: 'Seul des trois fiefs à apparaître, semble-t-il, dans des documents médiévaux, **Périgny-le-Petit** a conservé son **château du XVIIe siècle**, et des **canalisations anciennes** sont mentionnées dans son domaine. Façades couvertes de vigne vierge, toitures à lucarnes, murs de clôture : dans ce type de propriété, le **rat noir**, bon grimpeur, peut gagner les **combles** par la végétation, tandis que les souris visent les dépendances. Nous inspectons du sol à la toiture avant de reboucher.',
        photo: { src: '/villes/perigny/derat-chateau-perigny-le-petit.jpg', alt: 'Façade du château de Périgny-le-Petit couverte de vigne vierge, à Périgny', legende: 'Le château de Périgny-le-Petit : vigne vierge jusqu’aux lucarnes. Une végétation grimpante sert d’échelle au rat noir pour atteindre la toiture.', credit: 'Racinaire', licence: 'CC BY-SA 3.0', page: W + 'Fa%C3%A7ade_du_ch%C3%A2teau_de_P%C3%A9rigny-le-Petit.JPG' },
      },
      {
        nom: 'Les pavillons de l’allée du Clos-de-la-Roseraie',
        texte: 'Le parc de logements, principalement **pavillonnaire**, a augmenté d’un quart entre 2007 et 2017. Des voies comme l’**allée du Clos-de-la-Roseraie** alignent maisons récentes, clôtures, haies fleuries et pelouses. Une maison neuve n’arrête pas une souris : un jour de la taille d’un stylo autour d’une gaine, sous une porte de garage ou dans la grille d’un vide sanitaire lui suffit. Et avec **93,5 %** des ménages équipés d’au moins une voiture (Insee, 2023), le garage sert aussi de refuge aux rongeurs, qui peuvent s’attaquer aux câbles des voitures.',
        photo: { src: '/villes/perigny/derat-allee-du-clos-de-la-roseraie.jpg', alt: 'Allée du Clos-de-la-Roseraie entre maisons récentes et haies fleuries à Périgny', legende: 'Allée du Clos-de-la-Roseraie : clôtures, haies denses et bandes d’herbe le long des murets. Les souris longent ces bordures pour passer d’un jardin à l’autre.', credit: 'Chabe01 (plaque floutée)', licence: 'CC BY-SA 4.0', page: W + 'All%C3%A9e_Clos_Roseraie_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg' },
      },
      {
        nom: 'La route de Varennes-Jarcy, sur le plateau de Brie',
        texte: 'Sur le **plateau de Brie**, la route de Varennes-Jarcy file vers l’**Essonne**, que la commune touche au sud. De hautes herbes bordent la chaussée jusqu’aux dernières maisons. Après les moissons et à l’arrivée du froid, souris et mulots quittent ces espaces pour les garages et les abris de jardin ; le surmulot, lui, creuse ses terriers en lisière. Composteur fermé, bois rangé au-dessus du sol et grilles sur les aérations font la différence.',
        photo: { src: '/villes/perigny/derat-route-de-varennes-jarcy.jpg', alt: 'Route de Varennes-Jarcy bordée de hautes herbes à Périgny', legende: 'La route de Varennes-Jarcy : de hautes herbes de part et d’autre de la chaussée. Ces bandes non fauchées abritent mulots et souris jusqu’aux premières maisons.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Route_Varennes_Jarcy_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_5.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Périgny (94520) : comment se déroule notre dératisation',
    etapes: [
      { t: 'Un premier avis sur photo', x: 'Crottes, trous, câbles ou sacs rongés : une photo suffit pour distinguer le rat de la souris ou du mulot. Nous annonçons le prix avant de nous déplacer, dès 120 € TTC pour un appartement et sur devis gratuit pour une maison.' },
      { t: 'L’inspection de la maison et du terrain', x: 'Garage, vide sanitaire, combles, aérations et passages de gaines, puis jardin, haies, composteur et abris. Dans le vieux village, nous ajoutons les caves, les murs anciens et les puits ; près de la Rigaude, les regards et les soupiraux.' },
      { t: 'Un dispositif adapté à votre foyer', x: 'Selon la maison et ses occupants : postes d’appâtage fermés à clé, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique), menée sans biocide ni raticide grâce au piège multicapture Ekomille. Nous privilégions les solutions sans poison quand un chien, un chat ou de jeunes enfants vivent à la maison.' },
      { t: 'Rebouchage, contrôle, garantie', x: 'Laine métallique, grilles et joints ferment chaque passage trouvé, puis nos visites de contrôle se poursuivent jusqu’à l’arrêt des consommations. Une attestation d’intervention vous est remise et le traitement est garanti 1 an. Véhicule discret possible sur simple demande.' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Périgny (94520) : cinq cas typiques d’une commune pavillonnaire',
    cas: [
      { t: 'Des souris dans un pavillon récent', x: 'Crottes de quelques millimètres dans un placard, sachets percés, grattements dans une cloison : la souris domestique est entrée par une gaine, une aération ou le bas d’une porte de garage. Nous posons des pièges sur ses trajets et refermons les jours un par un. Voir [souris à Périgny](/souris/perigny).' },
      { t: 'Un rat dans le vide sanitaire', x: 'Grattements sous le plancher, odeur, crottes de 1 à 2 cm près d’une trappe : le vide sanitaire sert de couloir aux rats entre le jardin et la maison. Après le traitement, des grilles ferment ses aérations. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
      { t: 'Des câbles rongés dans la voiture', x: 'Voyant allumé, câble sectionné, isolant grignoté : un rongeur s’est abrité au chaud sous le capot ou dans le garage. Ses incisives poussent en continu, et un faisceau rongé fait courir un risque électrique. Le traitement couvre le garage et tous ses accès. Voir [câbles de voiture rongés](/blog/rongeur-moteur-voiture-cables).' },
      { t: 'Des terriers au jardin, côté champs ou côté Rigaude', x: 'Un trou net au pied d’un abri ou d’une terrasse, une coulée dans l’herbe : le surmulot creuse près de l’eau comme en bordure de culture. Nous traitons les terriers et protégeons le bas de la maison. Voir [trou dans le jardin](/blog/trou-dans-le-jardin) et [le mode de vie du rat](/blog/rat-mode-de-vie).' },
      { t: 'Des rongeurs dans une dépendance du vieux village', x: 'Remise, cave ou atelier aux murs anciens : les maçonneries offrent des cavités où les rats s’installent. Une femelle surmulot peut mettre bas 3 à 5 fois par an (Ville de Paris), et l’espèce se reproduit en toute saison : nous traitons et rebouchons sans attendre. Voir [la reproduction des rats](/blog/reproduction-des-rats).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Périgny',
    paras: [
      'Pour les rongeurs, le Val-de-Marne applique l’**article 119** de son **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) : propriétaires, syndics, bailleurs et occupants doivent empêcher leur introduction et les faire détruire lorsqu’ils sont installés. Avec **76,9 %** des résidences principales occupées par leur propriétaire (Insee, 2023), c’est à Périgny le propriétaire de la maison qui fait venir l’entreprise de dératisation.',
      'Les résidences collectives relèvent du **syndic** pour leurs parties communes, et les logements sociaux (**8,3 %** des résidences principales en 2023) du **bailleur**. Un locataire peut rappeler que la loi du 6 juillet 1989 (article 6) impose au bailleur un logement exempt de nuisibles ; le plus sûr est de le prévenir par écrit, photos et dates à l’appui.',
      'Rats dans la rue, sur un chemin communal ou autour d’un équipement public : prévenez la **mairie de Périgny**, chargée de la voie publique. Plus le signalement est rapide, plus la réponse peut couvrir le quartier entier, au lieu d’une seule propriété.',
      'Nous intervenons aussi tout autour : [dératisation à Mandres-les-Roses](/deratisation/mandres-les-roses), [dératisation à Brie-Comte-Robert](/deratisation/brie-comte-robert), [dératisation à Santeny](/deratisation/santeny), [dératisation à Villecresnes](/deratisation/villecresnes) et [dératisation à Marolles-en-Brie](/deratisation/marolles-en-brie).',
    ],
  },
  faq: [
    { q: 'Qui appeler pour des rats à Périgny ?', a: 'Une entreprise de dératisation certifiée Certibiocide, qui fixe son prix avant de venir et remet une attestation. Basés à Saint-Maurice (94), nous intervenons à Périgny 7j/7, même en urgence, en général le jour même, sans majoration le soir, le week-end ni les jours fériés. Une photo des dégâts nous suffit pour vous répondre ([notre service de dératisation](/services/deratisation)).' },
    { q: 'Rats dans le jardin à Périgny : que faire ?', a: 'Coupez-leur les vivres : composteur fermé, graines et croquettes rentrées, fruits ramassés. Évitez le raticide en libre accès, qui menace chiens et chats ([les risques du raticide](/blog/raticide-chien-chat-risques)). Repérez ensuite les terriers et faites traiter avec des postes verrouillés ou le piège Ekomille, avant de protéger le bas de la maison.' },
    { q: 'La mairie de Périgny s’occupe-t-elle des rats ?', a: 'Elle agit sur l’espace public, pas chez les particuliers. Dans une maison, la dératisation revient au propriétaire ; dans une résidence, au syndic ; dans un logement social, au bailleur, comme le prévoit l’article 119 du règlement sanitaire départemental du Val-de-Marne. Pour des rats visibles dans la rue, un signalement en mairie reste utile.' },
    { q: 'Dératisation à Périgny-sur-Yerres : intervenez-vous dans toute la commune ?', a: 'Oui : Périgny et Périgny-sur-Yerres désignent la même commune. Nous intervenons partout, du vieux village aux pavillons, des abords de la Rigaude à la route de Varennes-Jarcy, pour les particuliers comme pour les professionnels ([dératisation des professionnels](/professionnels)), 7j/7 et en général le jour même.' },
    { q: 'Quel est le prix d’une dératisation à Périgny ?', a: 'La dératisation d’un appartement, rats ou souris, démarre à 120 € TTC. Une maison, une dépendance ou un commerce fait l’objet d’un devis gratuit, donné sur photo avant l’intervention. La garantie est de 1 an, et une désinfection peut suivre, dès 150 €. Voir le [prix d’une dératisation](/tarifs/deratisation).' },
    { q: 'Souris dans la maison à Périgny : comment s’en débarrasser ?', a: 'Il faut trouver leur porte d’entrée : un jour de la taille d’un stylo, autour d’une gaine, d’un tuyau ou sous une porte. Nous plaçons des pièges sur les trajets, puis rebouchons à la laine métallique pour éviter le retour. Tous nos conseils sont réunis sur la page [souris à Périgny](/souris/perigny).' },
  ],
  sources: [PERIGNY_INSEE, PERIGNY_LOGEMENT, PERIGNY_WIKI, RSD_94],
}
