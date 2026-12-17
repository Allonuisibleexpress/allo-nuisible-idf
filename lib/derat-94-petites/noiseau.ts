// Dératisation à Noiseau (94880) : page écrite à la main le 17/12/2026.
// Faits : Insee (geo.api.gouv.fr ; dossier complet de la commune, recensement 2023), Wikipédia (Noiseau, Forêt de Notre-Dame,
// Morbras, église Saint-Jacques-le-Mineur-et Saint-Philippe), article 119 du règlement sanitaire départemental du Val-de-Marne. Photos Wikimedia Commons neuves pour la ville,
// regardées une à une (aucune personne reconnaissable, aucune plaque lisible, aucune enseigne).
import type { VilleDeratisation } from '@/lib/villes-deratisation'
import type { RefonteDerat, Source } from '@/lib/refonte-deratisation'

const W = 'https://commons.wikimedia.org/wiki/File:'
const RSD_94: Source = { label: 'Ville de Fresnes, arrêté n° 2026-213 sur la lutte contre les rongeurs, visant l’article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral n° 85-115 du 26 février 1985)', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf' }
const NOISEAU_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94053, Noiseau', url: 'https://geo.api.gouv.fr/communes?code=94053&fields=nom,code,codesPostaux,population,surface' }
const NOISEAU_LOGEMENT: Source = { label: 'Insee, dossier complet de la commune de Noiseau (94053) : types de logements et période d’achèvement des résidences principales, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94053' }
const NOISEAU_WIKI: Source = { label: 'Wikipédia, Noiseau (plateau briard, relief, ru de la Fontaine de Villiers, lotissements des années 1920, vieux village, patrimoine)', url: 'https://fr.wikipedia.org/wiki/Noiseau' }
const FORET_ND_WIKI: Source = { label: 'Wikipédia, Forêt de Notre-Dame (forêt domaniale, 122 ha à Noiseau, mares, lisières protégées)', url: 'https://fr.wikipedia.org/wiki/For%C3%AAt_de_Notre-Dame' }
const MORBRAS_WIKI: Source = { label: 'Wikipédia, Morbras (plaine agricole, communes traversées, ruisseau des Nageoires, ru de la Fontaine de Villiers)', url: 'https://fr.wikipedia.org/wiki/Morbras' }
const EGLISE_WIKI: Source = { label: 'Wikipédia, Église Saint-Jacques-le-Mineur-et Saint-Philippe de Noiseau (édifiée vers 1840 sur les mêmes fondations)', url: 'https://fr.wikipedia.org/wiki/%C3%89glise_Saint-Jacques-le-Mineur-et_Saint-Philippe_de_Noiseau' }

export const base: VilleDeratisation = {
  slug: 'noiseau',
  nom: 'Noiseau',
  a: 'à Noiseau',
  code: '94',
  departement: 'Val-de-Marne',
  zoneHref: '/zones/val-de-marne/noiseau',
  title: 'Dératisation à Noiseau (94), intervention 7j/7',
  description: 'Dératisation à Noiseau (94880) : rats et souris, intervention 7j/7 dès 120 € TTC. Postes verrouillés, piège Ekomille sans raticide, devis gratuit.',
  contexte: [
    'Noiseau est une petite ville du plateau briard, bordée au sud par le bois Notre-Dame et limitée au nord par le Morbras, avec des champs le long de la route de La Queue-en-Brie. Près des deux tiers des logements sont des maisons : jardins, garages, abris et vides sanitaires sont les premiers lieux où les rongeurs s’installent.',
    'Les lotissements nés dans les années 1920 le long de l’actuelle avenue Pierre-Mendès-France ont façonné la ville, mais un peu plus d’un tiers des logements sont des appartements, dont les caves et les locaux à poubelles demandent un suivi.',
  ],
  lieux: ['Garages, abris de jardin et vides sanitaires', 'Maisons proches du bois Notre-Dame', 'Caves et locaux à poubelles des résidences', 'Bords du Morbras et des rus'],
  proches: ['Sucy-en-Brie', 'Ormesson-sur-Marne', 'La Queue-en-Brie', 'Chennevières-sur-Marne', 'Pontault-Combault'],
  guides: ['trou-dans-le-jardin', 'souris-par-ou-entrent-elles', 'rat-compost'],
  faq: [
    { q: 'Rats près du Morbras ou d’un ru à Noiseau : que faire ?', a: 'Contrôlez d’abord les entrées côté eau : regards, soupiraux, pied des murs et grilles d’évacuation. Le surmulot est bon nageur et suit berges et réseaux, surtout après de fortes pluies. Nous traitons avec des postes verrouillés ou des pièges, puis nous posons des grilles sur les accès.' },
    { q: 'Des rats dans les caves d’une résidence à Noiseau : qui prévenir ?', a: 'Le syndic ou le bailleur, par écrit et avec des photos : caves, locaux à poubelles et parkings sont des parties communes. Le traitement doit couvrir tout le sous-sol, avec des postes verrouillés et un suivi jusqu’à l’arrêt des consommations, sinon les rats reviennent vers les logements.' },
  ],
}

export const refonte: RefonteDerat = {
  maj: '2026-12-17',
  accroche: 'Dératisation à Noiseau : entre le bois Notre-Dame, les champs du plateau briard et les rus qui rejoignent le Morbras, rats, souris et mulots vivent aux portes des maisons. Nous trouvons leurs entrées, nous traitons, puis nous refermons chaque passage.',
  societe: {
    titre: 'Société de dératisation à Noiseau (94880) : entre bois, champs et pavillons',
    paras: [
      'Notre société de dératisation intervient à Noiseau, commune de **4 628 habitants** sur **4,59 km²** posée sur le **plateau briard**. Sa bordure sud est le **bois Notre-Dame**, des **champs** longent la route de La Queue-en-Brie et, au nord, le **Morbras** marque sa limite. Les quartiers habités occupent le haut du plateau, entre **100 et 113 mètres** d’altitude, tandis qu’à l’ouest le **ru de la Fontaine de Villiers** coule vers 70 mètres et sépare Noiseau de Sucy-en-Brie.',
      'Longtemps, Noiseau a vécu de l’agriculture, du **blé** et de la **betterave**. Dans les années 1920 sont nés, le long du chemin départemental 136, les lotissements de **la Fontaine de Villiers**, de **la Haute Borne** et des **Jardins de Noiseau** ; la population est ensuite passée de **1 169 habitants en 1962 à 2 479 en 1976**. En 2023, **65,7 %** des logements sont des maisons et **34,1 %** des appartements, et **72,1 %** des résidences principales ont été achevées entre 1971 et 2005 (Insee).',
      'Pour un dératiseur, Noiseau, ce sont donc des **maisons avec jardin**, des **garages**, des **abris**, des **sous-sols** et des **vides sanitaires**, mais aussi des résidences dont les **caves** et les **locaux à poubelles** sont partagés. Basés à **Saint-Maurice (94)**, nous venons 7 jours sur 7, en général le jour même, en urgence comme pour un traitement programmé, sans majoration le soir, le week-end ni les jours fériés, et avec un **véhicule discret** si vous le demandez. Les [prix d’une dératisation](/tarifs/deratisation) commencent à 120 € TTC pour un appartement ; pour une maison, le devis est gratuit et donné avant l’intervention. Nous assurons aussi la [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie), la [dératisation à Ormesson-sur-Marne](/deratisation/ormesson-sur-marne) et la [dératisation à La Queue-en-Brie](/deratisation/la-queue-en-brie), les trois communes qui touchent Noiseau.',
      'Nos autres pages pour la ville : [souris à Noiseau](/souris/noiseau), [punaises de lit à Noiseau](/punaises-de-lit/noiseau), [fourmis à Noiseau](/fourmis/noiseau), [puces à Noiseau](/puces/noiseau), [acariens à Noiseau](/acariens/noiseau), [anthrènes à Noiseau](/anthrenes/noiseau), [chenilles processionnaires à Noiseau](/chenilles-processionnaires/noiseau), [nid de frelons à Noiseau](/destruction-nid-frelon/noiseau) et [nid de guêpes à Noiseau](/destruction-nid-guepes/noiseau).',
    ],
  },
  chiffres: [
    { valeur: '4 628', texte: 'habitants (population légale Insee) sur 4,59 km², code postal 94880.', source: NOISEAU_INSEE },
    { valeur: '65,7 %', texte: 'des logements sont des maisons et 34,1 % des appartements (recensement 2023).', source: NOISEAU_LOGEMENT },
    { valeur: '122 ha', texte: 'de la forêt domaniale de Notre-Dame sont sur le territoire de Noiseau, dont le bois forme la bordure sud.', source: FORET_ND_WIKI },
    { valeur: '100 à 113 m', texte: 'd’altitude pour les quartiers habités, sur le plateau ; le ru de la Fontaine de Villiers coule vers 70 m.', source: NOISEAU_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats et les souris à Noiseau : du bois Notre-Dame aux bords du Morbras',
    intro: 'Noiseau tient sur un plateau : le **bois Notre-Dame** au sud, les **champs** de la route de La Queue-en-Brie, les **lotissements** de l’**avenue Pierre-Mendès-France**, le **vieux village** sur la route d’Ormesson-sur-Marne et, à l’ouest, la descente de la **rue du Général-de-Gaulle** vers le Morbras et les rus. Voici ce que chaque secteur demande à un dératiseur.',
    zones: [
      {
        nom: 'Le bois Notre-Dame, au sud de la commune',
        texte: 'La bordure sud de Noiseau, c’est le **bois Notre-Dame** : **122 hectares** de cette forêt domaniale sont sur la commune, et le massif compte plus de **trois cents mares**. Le **ruisseau des Nageoires** y prend sa source avant de couler vers La Queue-en-Brie et le Morbras. Le schéma directeur régional de 1994 a interdit de construire à moins de 50 mètres des lisières, mais les maisons les plus proches restent sur le chemin des **souris** et des **mulots**, qui gagnent **garages**, **abris** et **tas de bois** aux premiers froids. Nous traitons côté maison : passages repérés, pièges ou postes verrouillés, puis rebouchage.',
        photo: { src: '/villes/noiseau/derat-bois-notre-dame.jpg', alt: 'L’allée Dauphine dans le bois Notre-Dame, à Noiseau', legende: 'L’allée Dauphine, dans la partie du bois Notre-Dame située à Noiseau : sous ces arbres, souris et mulots trouvent abri et nourriture avant de chercher la chaleur des maisons à l’automne.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'All%C3%A9e_Dauphine_-_Noiseau_(FR94)_-_2022-05-02_-_1.jpg' },
      },
      {
        nom: 'La route de La Queue-en-Brie et les champs du plateau',
        texte: 'La **route de La Queue-en-Brie** part vers l’est entre les cultures. Le blé et la betterave ont longtemps fait vivre le village, et le **Morbras**, qui marque la limite nord de Noiseau, traverse lui aussi une **plaine agricole** entre Roissy-en-Brie et Noiseau. Quand les récoltes laissent les champs à nu et que le froid arrive, les rongeurs qui y vivaient se rapprochent des maisons. Grilles sur les **soupiraux** et les **aérations**, joints autour des passages de câbles, bas des portes de garage : nous fermons ces entrées en même temps que nous traitons.',
        photo: { src: '/villes/noiseau/derat-route-de-la-queue-en-brie.jpg', alt: 'Champs cultivés le long de la route de La Queue-en-Brie, à Noiseau', legende: 'La route de La Queue-en-Brie, à Noiseau, entre deux champs : une fois les cultures récoltées, les rongeurs qui y vivaient se rapprochent des premières maisons.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Route_Queue_Brie_-_Noiseau_(FR94)_-_2022-04-10_-_2.jpg' },
      },
      {
        nom: 'L’avenue Pierre-Mendès-France et les lotissements des années 1920',
        texte: 'La **D136**, l’avenue Pierre-Mendès-France, traverse Noiseau. C’est le long de cette route que sont apparus, dans les années 1920, les lotissements de **la Fontaine de Villiers**, de **la Haute Borne** et des **Jardins de Noiseau**, dont les acquéreurs étaient en partie des provinciaux attachés à la campagne et au **jardinage**, qui y ont fait construire de modestes pied-à-terre. Haies, murets, potagers, composteurs et abris permettent au rat de passer à couvert d’un jardin à l’autre. Un **terrier** au pied d’un mur ou sous une dalle, une coulée dans la pelouse : nous traitons le terrier, protégeons le compost et refermons l’accès au sous-sol (voir [rat dans le compost](/blog/rat-compost)).',
        photo: { src: '/villes/noiseau/derat-avenue-mendes-france.jpg', alt: 'L’avenue Pierre-Mendès-France bordée de maisons, de murets et de haies, à Noiseau', legende: 'L’avenue Pierre-Mendès-France (D136), à Noiseau : haies épaisses, murets et jardins offrent aux rongeurs des couloirs abrités d’une propriété à l’autre.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Avenue_Pierre_Mend%C3%A8s_France_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg' },
      },
      {
        nom: 'Le vieux village de la rue Léon-Bresset et la ferme du château',
        texte: 'Le **vieux village** s’est organisé le long de la **rue Léon-Bresset**, sur la route d’Ormesson-sur-Marne. Il garde les témoins du Noiseau rural : l’**église Saint-Jacques-le-Mineur-et-Saint-Philippe**, rebâtie vers 1840 sur les fondations de la précédente, et l’ancienne **mairie-école**. La commune compte aussi une **ferme briarde** toujours en activité, et la **ferme du château** aligne ses longs bâtiments de pierre. Dans ce bâti ancien, les rongeurs trouvent **granges**, **caves**, hangars et murs de pierre aux joints creusés, ainsi que du grain ou des aliments pour animaux là où il en est stocké. Nous inspectons chaque dépendance, plaçons les postes hors de portée des animaux et rebouchons après le traitement.',
        photo: { src: '/villes/noiseau/derat-ferme-du-chateau.jpg', alt: 'Les bâtiments en pierre de la ferme du château, à Noiseau', legende: 'La ferme du château de Noiseau : longs murs de pierre et hangar agricole, le type de bâti où rats et souris s’abritent dans les dépendances et les réserves.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ferme_Ch%C3%A2teau_-_Noiseau_(FR94)_-_2022-04-10_-_2.jpg' },
      },
      {
        nom: 'La rue du Général-de-Gaulle, le Morbras et le ru de la Fontaine de Villiers',
        texte: 'La **rue du Général-de-Gaulle** descend vers le point bas, à l’ouest, où se touchent Noiseau, Sucy-en-Brie et Ormesson-sur-Marne. C’est le côté de l’eau : le **Morbras** délimite la commune au nord, et le **ru de la Fontaine de Villiers**, né dans le bois Notre-Dame, marque la limite avec Sucy-en-Brie avant de rejoindre le Morbras. Le **surmulot**, bon nageur, suit berges et réseaux : dans le bas de la commune, regards, soupiraux et pied des murs sont à contrôler en priorité, surtout après de fortes pluies.',
        photo: { src: '/villes/noiseau/derat-rue-du-general-de-gaulle.jpg', alt: 'La rue du Général-de-Gaulle bordée d’arbres et de haies, à Noiseau', legende: 'La rue du Général-de-Gaulle, à Noiseau, descend vers le point bas partagé avec Sucy-en-Brie et Ormesson-sur-Marne : la végétation des bas-côtés abrite les rongeurs, et les regards de la chaussée ouvrent sur le réseau qu’emprunte le surmulot.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rue_G%C3%A9n%C3%A9ral_Gaulle_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Noiseau (94880) : le traitement en quatre temps',
    etapes: [
      { t: 'Une photo pour identifier le rongeur', x: 'Crottes, trou dans la pelouse, sac de graines percé : une photo suffit en général pour distinguer un rat, une souris ou un mulot ([comment les reconnaître](/blog/rat-ou-souris-comment-reconnaitre)). Vous connaissez le prix avant notre venue : dès 120 € TTC pour un appartement, sur devis gratuit pour une maison.' },
      { t: 'Le tour complet de la propriété', x: 'À Noiseau, le diagnostic commence dehors : pied des murs, abri de jardin, composteur, tas de bois, haies mitoyennes. Viennent ensuite le garage, le sous-sol, le vide sanitaire et les combles. En résidence, nous ajoutons les caves, le local à poubelles et les gaines techniques.' },
      { t: 'Un traitement adapté à la maison', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou piège multicapture Ekomille sans raticide si vous avez des enfants, un chien, un chat ou un potager : c’est notre [dératisation écologique](/services/deratisation-ecologique), sans biocide ni raticide. Nos techniciens sont certifiés Certibiocide.' },
      { t: 'Rebouchage, contrôles et garantie', x: 'Laine métallique dans les trous, grilles sur les soupiraux et les aérations : sans rebouchage, d’autres rongeurs prendraient la place. Nous revenons contrôler les postes jusqu’à l’arrêt des consommations, vous remettons une attestation d’intervention, et le traitement est garanti 1 an.' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Noiseau (94880) : cinq situations typiques de la commune',
    cas: [
      { t: 'Des souris dans la maison quand le froid arrive', x: 'Entre le bois Notre-Dame et les champs, c’est la demande type de l’automne. Une souris passe par un jour de la taille d’un stylo : nous cherchons ces passages autour des tuyaux, des portes et des aérations. Voir [souris à Noiseau](/souris/noiseau) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Un terrier au fond du jardin', x: 'Trou net au pied d’un mur, d’une terrasse ou d’un abri, coulée dans l’herbe : c’est le surmulot, qui creuse. Un monticule de terre fait plutôt penser à une taupe ([trou dans le jardin : rat, campagnol ou taupe ?](/blog/trou-dans-le-jardin)). Nous traitons le terrier et fermons l’accès à la maison.' },
      { t: 'Des grattements sous le toit ou dans le vide sanitaire', x: 'Bruits la nuit dans les combles, odeur dans le sous-sol : le rongeur a trouvé un passage. Nous le localisons avant de traiter, pour éviter qu’un animal meure dans une cloison ([rats dans les combles](/blog/rats-dans-les-combles), [rat dans le vide sanitaire](/blog/rat-vide-sanitaire)).' },
      { t: 'Des rats attirés par le poulailler, le compost ou les mangeoires', x: 'Graines au sol, restes jetés au compost, croquettes laissées dehors : dans un quartier de jardins, c’est ce qui retient une colonie. Rangez les graines en bacs fermés, ramassez les restes le soir et grillagez le bas du poulailler ([nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats)).' },
      { t: 'Des rats dans les caves ou le local à poubelles d’une résidence', x: 'Un peu plus d’un tiers des logements de Noiseau sont des appartements. Un rat vu près des conteneurs signale des parties communes à traiter en entier, à la demande du syndic ou du bailleur, avec des postes verrouillés et un suivi ([rats dans le local à poubelles](/blog/rats-local-poubelles)).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Noiseau',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) oblige **propriétaires**, **syndics**, **bailleurs** et **occupants** à prendre les mesures qui empêchent l’installation des rongeurs. À Noiseau, où près des deux tiers des logements sont des maisons, c’est en général au **propriétaire** de la maison de faire appel à une entreprise de dératisation.',
      'En location, la loi du 6 juillet 1989 (article 6) impose au **bailleur** de fournir un logement exempt de nuisibles : locataire, prévenez-le **par écrit**, photos et dates à l’appui. Dans une résidence, les **caves**, les **locaux à poubelles** et les **parkings** se traitent à la demande du **syndic** ou du bailleur, sur l’ensemble des parties communes.',
      'Sur la **voie publique** ou dans un espace communal, signalez les rats à la **mairie de Noiseau**. Le **bois Notre-Dame** est une forêt domaniale, qui appartient à l’État : ce n’est pas aux riverains d’y intervenir, mais un dispositif posé autour de la maison les protège des rongeurs qui en sortent.',
      'Nous intervenons aussi tout autour : [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie), [dératisation à Ormesson-sur-Marne](/deratisation/ormesson-sur-marne), [dératisation à La Queue-en-Brie](/deratisation/la-queue-en-brie), [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne), [dératisation à Pontault-Combault](/deratisation/pontault-combault) et [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger).',
    ],
  },
  faq: [
    { q: 'Qui appeler pour des rats à Noiseau ?', a: 'Un dératiseur certifié Certibiocide (on dit aussi exterminateur), comme nos techniciens basés à Saint-Maurice : nous intervenons à Noiseau 7j/7, en général le jour même. Envoyez une photo des crottes ou des dégâts, nous identifions le rongeur et annonçons le prix avant de venir ([prix d’une dératisation](/tarifs/deratisation)).' },
    { q: 'Rats dans le jardin à Noiseau : que faire ?', a: 'Repérez le terrier (trou net au pied d’un mur ou d’un abri, coulée dans l’herbe) et retirez ce qui nourrit les rats : graines, restes au compost, croquettes. Faites ensuite traiter avec des postes verrouillés, ou avec le piège Ekomille sans raticide si vous avez des animaux ([dératisation écologique](/services/deratisation-ecologique)).' },
    { q: 'La mairie de Noiseau s’occupe-t-elle des rats ?', a: 'Pour la voie publique et les espaces communaux, signalez-les à la mairie. Dans une maison, un jardin ou une résidence, la dératisation revient au propriétaire, au syndic ou au bailleur, selon l’article 119 du règlement sanitaire départemental du Val-de-Marne ([l’obligation de dératiser](/blog/deratisation-obligatoire-reglement-sanitaire)).' },
    { q: 'Le bois Notre-Dame fait-il venir les souris à Noiseau ?', a: 'Il y contribue : 122 hectares de ce massif sont sur la commune, et les souris et mulots qui y vivent cherchent des abris chauffés quand le froid arrive. Les maisons les plus proches ont intérêt à protéger garage, abri et tas de bois, et à boucher les passages ([souris à Noiseau](/souris/noiseau)).' },
    { q: 'Quel est le prix d’une dératisation de maison à Noiseau ?', a: 'Pour un appartement, c’est dès 120 € TTC, rats ou souris. Pour une maison avec jardin, garage ou sous-sol, nous établissons un devis gratuit, sur photo, avant l’intervention, et le traitement est garanti 1 an. Le détail est sur notre page [prix d’une dératisation](/tarifs/deratisation).' },
    { q: 'Souris dans le garage à Noiseau : comment les empêcher d’entrer ?', a: 'Bouchez les jours sous la porte, autour des tuyaux et des câbles : une souris passe par un trou de la taille d’un stylo. Rangez graines et croquettes en bacs fermés. Si les crottes continuent, posez des pièges le long des murs ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)) ou faites-nous venir.' },
  ],
  sources: [NOISEAU_INSEE, NOISEAU_LOGEMENT, NOISEAU_WIKI, FORET_ND_WIKI, MORBRAS_WIKI, EGLISE_WIKI, RSD_94],
}
