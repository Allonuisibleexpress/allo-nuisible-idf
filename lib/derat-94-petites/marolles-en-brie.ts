// Dératisation à Marolles-en-Brie (17/12/2026) : page écrite à la main pour la ville.
// Faits : Insee (geo.api.gouv.fr et dossier complet, recensement 2023), Wikipédia (commune et forêt de Notre-Dame),
// règlement sanitaire départemental du Val-de-Marne. Photos Wikimedia Commons neuves, vérifiées une à une.
import type { VilleDeratisation } from '@/lib/villes-deratisation'
import type { RefonteDerat, Source } from '@/lib/refonte-deratisation'

const W = 'https://commons.wikimedia.org/wiki/File:'
const RSD_94: Source = { label: 'Ville de Fresnes, arrêté n° 2026-213 sur la lutte contre les rongeurs, visant l’article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral n° 85-115 du 26 février 1985)', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf' }
const MAROLLES_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94048, Marolles-en-Brie', url: 'https://geo.api.gouv.fr/communes?code=94048&fields=nom,code,codesPostaux,population,surface' }
const MAROLLES_LOGEMENT: Source = { label: 'Insee, dossier complet de la commune de Marolles-en-Brie (94048) : logements, recensement 2023 (types de logements, période d’achèvement, statut d’occupation)', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94048' }
const MAROLLES_WIKI: Source = { label: 'Wikipédia, Marolles-en-Brie (Val-de-Marne) (forêt de Notre-Dame, domaine de Grosbois, vallée du Réveillon, RN 19, patrimoine)', url: 'https://fr.wikipedia.org/wiki/Marolles-en-Brie_(Val-de-Marne)' }
const FORET_ND: Source = { label: 'Wikipédia, Forêt de Notre-Dame (2 200 hectares, forêt domaniale, chênes et bouleaux, plus de trois cents mares)', url: 'https://fr.wikipedia.org/wiki/For%C3%AAt_de_Notre-Dame' }

export const base: VilleDeratisation = {
  slug: 'marolles-en-brie',
  nom: 'Marolles-en-Brie',
  a: 'à Marolles-en-Brie',
  code: '94',
  departement: 'Val-de-Marne',
  zoneHref: '/zones/val-de-marne/marolles-en-brie',
  title: 'Dératisation à Marolles-en-Brie (94), intervention 7j/7',
  description: 'Dératisation à Marolles-en-Brie (94440) : rats et souris, intervention 7j/7, dès 120 € TTC, postes verrouillés ou piège Ekomille sans raticide, devis gratuit.',
  contexte: [
    'Marolles-en-Brie est une commune de maisons posée entre deux massifs boisés, le domaine de Grosbois à l’ouest et la forêt de Notre-Dame au nord et à l’est, avec la vallée du Réveillon au sud. Rongeurs des bois et rats des berges y vivent à quelques pas des jardins.',
    'Sur 1 871 logements, 87,5 % sont des maisons (Insee, 2023) : garages, sous-sols, vides sanitaires et abris de jardin sont les premiers points que nous contrôlons, avant de reboucher chaque passage trouvé.',
  ],
  lieux: ['Garages et sous-sols des pavillons', 'Vides sanitaires et grilles d’aération', 'Granges et dépendances du vieux village', 'Jardins en lisière de forêt et bords du Réveillon'],
  proches: ['Sucy-en-Brie', 'Boissy-Saint-Léger', 'Santeny', 'Villecresnes', 'Mandres-les-Roses'],
  guides: ['souris-par-ou-entrent-elles', 'rat-vide-sanitaire', 'trou-dans-le-jardin'],
  faq: [
    { q: 'Rongeurs dans une grange ou une écurie à Marolles-en-Brie : que faire ?', a: 'Rangez le grain, les granulés et les croquettes dans des contenants fermés, puis faites poser des pièges ou des postes verrouillés le long des murs, hors de portée des chevaux et des chiens. Marolles garde un centre équestre et d’anciens bâtiments de ferme : ces lieux demandent un suivi dans le temps.' },
    { q: 'Souris au garage à Marolles-en-Brie : comment les empêcher d’entrer ?', a: 'Une souris passe par un jour de la taille d’un stylo. Faites remplacer le joint du bas de la porte basculante, garnissez de laine métallique les passages de tuyaux et posez une grille fine sur les aérations. Si des crottes apparaissent malgré tout, envoyez-nous une photo.' },
  ],
}

export const refonte: RefonteDerat = {
  maj: '2026-12-17',
  accroche: 'Dératisation à Marolles-en-Brie : entre la forêt de Notre-Dame, le domaine de Grosbois et la vallée du Réveillon, les rongeurs n’ont que quelques mètres à franchir pour atteindre un garage. Nous trouvons leur passage, nous traitons, puis nous refermons.',
  societe: {
    titre: 'Société de dératisation à Marolles-en-Brie (94440) : des maisons entre deux forêts et une rivière',
    paras: [
      'À Marolles-en-Brie, une société de dératisation travaille au contact des bois et de l’eau. La commune compte **4 781 habitants** sur **4,6 km²**, à une vingtaine de kilomètres au sud-est de Paris, sur le **Plateau briard**. Sa partie urbaine est **enserrée dans un espace forestier** : le **domaine de Grosbois** à l’ouest, la **forêt de Notre-Dame** au nord et à l’est. Au sud, la **vallée du Réveillon** ferme le territoire, et la **ligne TGV** le borde. La **RN 19**, qui relie Paris à Troyes, est la grande route de la commune.',
      'Côté logement, les chiffres de l’Insee sont nets : en 2023, **87,5 %** des **1 871 logements** étaient des **maisons**, et **69,1 %** des résidences principales avaient été achevées **entre 1971 et 1990**. Un dératiseur passe donc ici par des **garages**, des **sous-sols**, des **vides sanitaires** et des **combles** bien plus que par des caves d’immeuble. Le **vieux village** ajoute ses bâtiments anciens : un prieuré devenu château, un presbytère de 1771, la ferme de Combault, dont la grange et l’étable datent d’avant 1770.',
      'Pour une urgence comme pour un simple doute, nous intervenons à Marolles depuis notre base de **Saint-Maurice (94)**, **7j/7**, en général le jour même, sans majoration le soir, le week-end ni les jours fériés. Le tarif démarre à **120 € TTC** pour un appartement ; pour une maison, le devis est gratuit et donné avant l’intervention (voir le [prix d’une dératisation](/tarifs/deratisation)). Même méthode chez nos voisins : [dératisation à Santeny](/deratisation/santeny), [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger) et [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie).',
      'Nos autres pages pour la ville : [souris à Marolles-en-Brie](/souris/marolles-en-brie), [punaises de lit à Marolles-en-Brie](/punaises-de-lit/marolles-en-brie), [fourmis à Marolles-en-Brie](/fourmis/marolles-en-brie), [puces à Marolles-en-Brie](/puces/marolles-en-brie), [nid de frelons à Marolles-en-Brie](/destruction-nid-frelon/marolles-en-brie), [nid de guêpes à Marolles-en-Brie](/destruction-nid-guepes/marolles-en-brie), [chenilles processionnaires à Marolles-en-Brie](/chenilles-processionnaires/marolles-en-brie), [acariens à Marolles-en-Brie](/acariens/marolles-en-brie) et [anthrènes à Marolles-en-Brie](/anthrenes/marolles-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '4 781', texte: 'habitants (population légale Insee) sur 4,6 km², code postal 94440.', source: MAROLLES_INSEE },
    { valeur: '87,5 %', texte: 'des 1 871 logements de la commune sont des maisons (recensement 2023).', source: MAROLLES_LOGEMENT },
    { valeur: '69,1 %', texte: 'des résidences principales ont été achevées entre 1971 et 1990.', source: MAROLLES_LOGEMENT },
    { valeur: '57 à 102 m', texte: 'd’altitude sur le territoire communal, qui fait partie du Plateau briard.', source: MAROLLES_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats et les souris à Marolles-en-Brie : la commune secteur par secteur',
    intro: 'Marolles tient dans un cadre boisé : la **forêt de Notre-Dame** au nord et à l’est, le **domaine de Grosbois** à l’ouest, la **vallée du Réveillon** au sud. Au centre, le **vieux village** et des quartiers de **pavillons** construits pour l’essentiel entre 1971 et 1990. Voici, secteur par secteur, où le dératiseur cherche les passages des rongeurs.',
    zones: [
      {
        nom: 'La vallée du Réveillon, sous la RN 19',
        texte: 'Au sud, la commune est drainée par le **Réveillon**, rivière qui rejoint l’Yerres puis la Seine. Sa vallée accueille un golf, passé à 18 trous en 2015 ; la **ligne TGV** borde aussi ce côté du territoire, et la **RN 19** y franchit le cours d’eau. Pour le **surmulot**, bon nageur qui creuse ses terriers près de l’eau, berges, talus et ouvrages forment un couloir continu. Les maisons proches de la rivière surveillent leurs **regards**, leurs **soupiraux** et le pied des murs, et font poser des grilles sur les aérations.',
        photo: { src: '/villes/marolles-en-brie/derat-pont-de-brie-reveillon.jpg', alt: 'Le Réveillon sous le pont de la RN 19 à Marolles-en-Brie', legende: 'Le Réveillon passe sous la RN 19 au pont de Brie, longé par une passerelle : voûtes, berges et végétation dense composent un couloir où le surmulot circule à l’abri des regards.', credit: 'VVVCFFrance (tags floutés)', licence: 'CC BY-SA 4.0', page: W + 'Pont_de_Brie_du_18%C3%A8_si%C3%A8cle_de_la_RN_19_sur_le_R%C3%A9veillon.jpg' },
      },
      {
        nom: 'La forêt de Notre-Dame et l’allée du Renard',
        texte: 'Au nord et à l’est, la **forêt de Notre-Dame**, massif domanial de **2 200 hectares** partagé entre le Val-de-Marne et la Seine-et-Marne, enserre la partie bâtie de la commune. Sous les chênes et les bouleaux, avec plus de trois cents mares dans le massif, la petite faune trouve abri et nourriture. À l’automne, **souris** et **mulots** quittent le sous-bois pour les **garages**, les **abris de jardin** et les **tas de bois** des maisons en lisière. Le traitement commence par la fermeture des entrées de la maison ; les pièges viennent ensuite.',
        photo: { src: '/villes/marolles-en-brie/derat-allee-du-renard.jpg', alt: 'Allée du Renard, chemin de la forêt de Notre-Dame à Marolles-en-Brie', legende: 'L’allée du Renard, en forêt de Notre-Dame, au nord de Marolles : fougères, taillis et herbes hautes abritent souris et mulots jusqu’aux premiers froids, avant leur départ vers les maisons.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'All%C3%A9e_Renard_-_Marolles-en-Brie_(FR94)_-_2022-05-22_-_1.jpg' },
      },
      {
        nom: 'Le vieux village et la rue Pierre-Bezançon',
        texte: 'Au cœur de la commune, l’**église Saint-Julien-de-Brioude**, bâtie dans la première moitié du XIIe siècle et classée monument historique en 1909, voisine avec l’ancien **prieuré**, devenu château avec un canal et un abreuvoir aménagés avant 1810. Rue Pierre-Bezançon, on trouve aussi le **presbytère** de 1771, la **ferme de Combault** et un **puits**. Dans un bâti de cet âge, **granges**, **greniers**, dépendances et vieux murs offrent des cachettes aux souris comme aux rats. Nous inspectons chaque bâtiment avant le traitement, puis nous rebouchons à la **laine métallique** et posons des **grilles** sur les soupiraux.',
        photo: { src: '/villes/marolles-en-brie/derat-chevet-eglise.jpg', alt: 'Chevet de l’église Saint-Julien-de-Brioude dans le vieux village de Marolles-en-Brie', legende: 'Le chevet de l’église Saint-Julien-de-Brioude, au cœur du vieux village : autour, maisons anciennes, dépendances et vieux murs offrent aux souris et aux rats des passages qu’il faut reboucher un à un.', credit: 'Racinaire', licence: 'CC BY-SA 3.0', page: W + 'Chevet_de_l%27%C3%A9glise_Saint-Julien-de-Brioude_%C3%A0_Marolles-en-Brie.JPG' },
      },
      {
        nom: 'Le domaine de Grosbois, à l’ouest',
        texte: 'À l’ouest, le **domaine de Grosbois** forme l’autre bord boisé de Marolles ; en 1813, la demeure de la **Belle Image**, rue du Pressoir, lui avait d’ailleurs été annexée. Comme toute grande emprise arborée, ses lisières abritent des rongeurs qui s’approchent des jardins voisins à la mauvaise saison. Les maisons de ce côté surveillent les **soupiraux**, les **grilles d’aération** et le bas des portes de garage : une souris s’y glisse par un jour de la taille d’un stylo. Voir [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { src: '/villes/marolles-en-brie/derat-cerf-portail-grosbois.jpg', alt: 'Sculpture de cerf sur le portail d’accès au domaine de Grosbois à Marolles-en-Brie', legende: 'Un cerf sculpté coiffe le portail d’accès au domaine de Grosbois, le grand espace arboré qui borde Marolles à l’ouest. Ses lisières abritent les rongeurs qui visitent ensuite les jardins voisins.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Sculpture_Cerf_Portail_Acc%C3%A8s_Domaine_Grosbois_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg' },
      },
      {
        nom: 'Le square Lucien-Toulouse et les quartiers pavillonnaires',
        texte: 'Les quartiers de maisons, comme ici près du **square Lucien-Toulouse**, rassemblent l’essentiel des logements, et **69,1 %** des résidences principales ont été achevées entre 1971 et 1990. Quelques décennies plus tard, une grille de **vide sanitaire** cassée, une porte de garage qui ne joint plus ou un passage de canalisation mal rebouché suffisent : la souris se faufile, le **rat** creuse sous une dalle. Composteurs, mangeoires et croquettes laissées dehors font le reste. Voir [rat dans le vide sanitaire](/blog/rat-vide-sanitaire) et [rat dans le compost](/blog/rat-compost).',
        photo: { src: '/villes/marolles-en-brie/derat-square-lucien-toulouse.jpg', alt: 'Pavillon, haies et terrain du square Lucien-Toulouse à Marolles-en-Brie', legende: 'Le square Lucien-Toulouse, entre pavillons, haies et route : dans ces quartiers de maisons, garages, vides sanitaires et composteurs sont les premiers points que nous contrôlons.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Square_Lucien_Toulouse_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Marolles-en-Brie (94440) : notre traitement en quatre temps',
    etapes: [
      { t: 'La photo et le prix', x: 'Envoyez une photo des crottes, d’un terrier ou d’un câble rongé : nous distinguons rat, souris ou mulot et vous annonçons le prix avant de venir. Dès 120 € TTC pour un appartement, devis gratuit pour une maison avec jardin.' },
      { t: 'Le tour complet de la maison', x: 'Le technicien commence par l’extérieur : lisière du jardin, abri, tas de bois, composteur, poulailler. Il passe ensuite au garage, au sous-sol, au vide sanitaire et aux combles. Le but : trouver par où le rongeur entre, et pas seulement l’endroit où il a été vu.' },
      { t: 'Un dispositif adapté au foyer', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou piège multicapture Ekomille sans raticide : c’est notre [dératisation écologique](/services/deratisation-ecologique), sans biocide, que nous privilégions quand un chien, un chat, des poules ou un potager partagent le jardin.' },
      { t: 'Rebouchage, contrôles et garantie', x: 'Laine métallique dans les passages de tuyaux, grilles sur les soupiraux et les aérations, puis visites de contrôle jusqu’à l’arrêt des consommations. Attestation d’intervention, garantie 1 an, et véhicule discret sur simple demande.' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Marolles-en-Brie (94440) : cinq situations typiques de la commune',
    cas: [
      { t: 'Des souris au garage à l’automne', x: 'Entre la forêt de Notre-Dame et le domaine de Grosbois, le froid pousse les petits rongeurs vers les maisons. Le garage, avec ses cartons et ses sacs de graines, leur sert de première étape. Voir [souris à Marolles-en-Brie](/souris/marolles-en-brie) et [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
      { t: 'Un terrier près du Réveillon ou d’un talus', x: 'Trou net au pied d’un mur, coulée dans l’herbe, terre fraîche : le surmulot creuse. Nous traitons le terrier, protégeons le composteur et rebouchons les accès de la maison. Voir [trou dans le jardin : rat, campagnol ou taupe ?](/blog/trou-dans-le-jardin).' },
      { t: 'Des rongeurs dans une grange, une écurie ou une sellerie', x: 'Marolles garde un centre équestre et d’anciens bâtiments de ferme. Grain, granulés et foin attirent rats et souris : rangement en bacs fermés, pièges et postes verrouillés hors de portée des chevaux, puis visites de contrôle jusqu’à l’arrêt des consommations.' },
      { t: 'Des grattements dans les combles ou sous le plancher', x: 'Bruits la nuit au-dessus du plafond ou dans le vide sanitaire : nous cherchons l’entrée avant de traiter, pour qu’aucun rongeur ne meure dans une cloison. Voir [rats dans les combles](/blog/rats-dans-les-combles) et [rat dans les murs ou les cloisons](/blog/rat-dans-les-murs-cloisons).' },
      { t: 'Un rat au local à poubelles d’une résidence', x: 'Marolles compte aussi des appartements : 12,4 % des logements (Insee, 2023). Dans une résidence, le traitement couvre le local à poubelles, les caves et les parkings, à la demande du syndic ou du bailleur. Voir [rats au local poubelles](/blog/rats-local-poubelles).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Marolles-en-Brie',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** de prendre les mesures nécessaires contre l’installation des rongeurs. À Marolles, **80,6 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023) : pour une maison, c’est donc en général à lui de faire appel à une entreprise de dératisation.',
      'Dans une résidence, les **parties communes** (local à poubelles, caves, parkings) relèvent du **syndic** en copropriété et du **bailleur** dans un logement social ; **11,9 %** des résidences principales de la commune sont louées en HLM. Locataire, prévenez votre propriétaire **par écrit**, photos à l’appui : la loi du 6 juillet 1989 (article 6) l’oblige à louer un logement exempt de nuisibles.',
      'Sur la **voie publique**, dans la rue ou dans un espace communal, signalez les rats à la **mairie de Marolles-en-Brie**. Face à la forêt de Notre-Dame, forêt domaniale, la protection se joue sur la maison elle-même : grilles, bas de porte, passages de tuyaux rebouchés.',
      'Nous intervenons aussi tout autour : [dératisation à Villecresnes](/deratisation/villecresnes), [dératisation à Mandres-les-Roses](/deratisation/mandres-les-roses), [dératisation à Santeny](/deratisation/santeny), [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie) et [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger).',
    ],
  },
  faq: [
    { q: 'Qui appeler pour des rats à Marolles-en-Brie ?', a: 'Un dératiseur, ou exterminateur, certifié Certibiocide, qui annonce son prix avant de venir. Basés à Saint-Maurice (94), nous intervenons à Marolles-en-Brie 7j/7, en général le jour même, sans majoration le soir ni le week-end. Une photo des traces suffit pour commencer ([notre service de dératisation](/services/deratisation)).' },
    { q: 'Combien coûte une dératisation pour une maison à Marolles-en-Brie ?', a: 'Le tarif démarre [à 120 € TTC](/tarifs/deratisation) pour un appartement. À Marolles, où 87,5 % des logements sont des maisons, le prix se fixe sur devis gratuit, donné avant l’intervention d’après vos photos : garage, sous-sol, combles et jardin ne demandent pas le même travail. Garantie 1 an.' },
    { q: 'Rats au bord du Réveillon à Marolles-en-Brie : que faire ?', a: 'Faites inspecter la maison sans attendre : le surmulot nage, longe les berges et entre par un soupirail, un regard ou un passage de canalisation. Nous traitons les terriers, posons des grilles sur les aérations et rebouchons les accès. Des rats sur la voie publique se signalent aussi à la mairie.' },
    { q: 'Souris dans la maison à Marolles-en-Brie en automne : pourquoi ?', a: 'Parce que la commune est cernée par les bois : forêt de Notre-Dame au nord et à l’est, domaine de Grosbois à l’ouest. Quand le froid arrive, souris et mulots quittent les sous-bois pour les garages et les sous-sols. Nous bouchons leurs entrées et posons des pièges ([souris à Marolles-en-Brie](/souris/marolles-en-brie)).' },
    { q: 'Rats dans le jardin à Marolles-en-Brie : que faire ?', a: 'Cherchez un trou net au pied d’un mur, d’une terrasse ou d’un abri, avec une coulée dans l’herbe : c’est le signe d’un terrier de rat. Fermez le composteur, ramassez les fruits tombés et les graines des mangeoires, puis envoyez-nous une photo ([trou dans le jardin](/blog/trou-dans-le-jardin)).' },
    { q: 'La mairie de Marolles-en-Brie s’occupe-t-elle des rats ?', a: 'Pour la voie publique, c’est à elle qu’il faut s’adresser : rue, square, espace communal. Dans une maison, un jardin ou une résidence, la lutte revient au propriétaire, au syndic ou au bailleur, selon l’article 119 du [règlement sanitaire départemental](/blog/deratisation-obligatoire-reglement-sanitaire) du Val-de-Marne.' },
  ],
  sources: [MAROLLES_INSEE, MAROLLES_LOGEMENT, MAROLLES_WIKI, FORET_ND, RSD_94],
}
