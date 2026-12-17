// Dératisation à Villecresnes (17/12/2026) : page écrite à la main pour la commune.
// Sources : Insee (geo.api.gouv.fr et dossier complet, recensement 2023), Wikipédia (Villecresnes, Réveillon, voie verte
// la Végétale), règlement sanitaire départemental du Val-de-Marne. Cinq photos Wikimedia Commons neuves, regardées une à une.
import type { VilleDeratisation } from '@/lib/villes-deratisation'
import type { RefonteDerat, Source } from '@/lib/refonte-deratisation'

const W = 'https://commons.wikimedia.org/wiki/File:'
const RSD_94: Source = { label: 'Ville de Fresnes, arrêté n° 2026-213 sur la lutte contre les rongeurs, visant l’article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral n° 85-115 du 26 février 1985)', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf' }
const VILLECRESNES_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94075, Villecresnes', url: 'https://geo.api.gouv.fr/communes?code=94075&fields=nom,code,codesPostaux,population,surface' }
const VILLECRESNES_LOGEMENT: Source = { label: 'Insee, dossier complet de la commune de Villecresnes (94075) : logements, période d’achèvement, statut d’occupation et équipement des ménages, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94075' }
const VILLECRESNES_WIKI: Source = { label: 'Wikipédia, Villecresnes (plateau briard, relief, Réveillon, occupation des sols, quartiers, Bois d’Auteuil, coulée verte, patrimoine)', url: 'https://fr.wikipedia.org/wiki/Villecresnes' }
const REVEILLON_WIKI: Source = { label: 'Wikipédia, Réveillon (Yerres) (vallée verdoyante à Villecresnes, étang de régulation créé en 1989)', url: 'https://fr.wikipedia.org/wiki/R%C3%A9veillon_(Yerres)' }
const VEGETALE_WIKI: Source = { label: 'Wikipédia, Voie verte la Végétale (coulée verte de 2 km sur le tunnel de Villecresnes, ancienne ligne de Paris-Bastille à Marles-en-Brie)', url: 'https://fr.wikipedia.org/wiki/Voie_verte_la_V%C3%A9g%C3%A9tale' }

export const base: VilleDeratisation = {
  slug: 'villecresnes',
  nom: 'Villecresnes',
  a: 'à Villecresnes',
  code: '94',
  departement: 'Val-de-Marne',
  zoneHref: '/zones/val-de-marne/villecresnes',
  title: 'Dératisation à Villecresnes (94), intervention 7j/7',
  description: 'Dératisation à Villecresnes (94440) : rats et souris en maison ou résidence, intervention 7j/7, dès 120 € TTC, piège Ekomille sans raticide, devis gratuit.',
  contexte: [
    'Villecresnes est une commune du plateau briard traversée par le Réveillon, un affluent de l’Yerres. En 2008, 48,11 % de son territoire était encore un espace rural : vallée, bois et coulée verte ne sont jamais loin des jardins.',
    'Les maisons forment 65,0 % des 4 721 logements (Insee, 2023) et 84,9 % des résidences principales ont un box, un garage ou une place réservée. Garages, sous-sols, vides sanitaires et abris de jardin sont nos premiers points de contrôle.',
  ],
  lieux: ['Garages et sous-sols des pavillons', 'Soupiraux et regards près du Réveillon', 'Talus de la coulée verte et fonds de jardin', 'Vieux murs de Cerçay et du centre'],
  proches: ['Boissy-Saint-Léger', 'Limeil-Brévannes', 'Santeny', 'Marolles-en-Brie', 'Mandres-les-Roses'],
  guides: ['trou-dans-le-jardin', 'rats-dans-les-combles', 'rat-compost'],
  faq: [
    { q: 'Maison près du Réveillon à Villecresnes : comment empêcher les rats d’entrer ?', a: 'En fermant le bas de la maison. Posez des grilles fines sur les soupiraux et les aérations, garnissez de laine métallique les passages de tuyaux et vérifiez que les regards sont bien scellés. Le surmulot nage bien et creuse ses terriers près de l’eau : un trou net au pied d’un mur mérite une photo, que nous examinons pour un devis gratuit.' },
    { q: 'Des rongeurs près de la coulée verte à Villecresnes : faut-il s’inquiéter ?', a: 'Pas de panique, mais surveillez le fond du jardin. La coulée verte forme un long couloir de pelouse et de talus, et les rongeurs longent ensuite clôtures et haies. Tas de bois posé au sol, composteur ouvert et graines sous les mangeoires les retiennent chez vous : rangez, fermez, et appelez-nous dès qu’un terrier apparaît.' },
  ],
}

export const refonte: RefonteDerat = {
  maj: '2026-12-17',
  accroche: 'Dératisation à Villecresnes : entre la vallée du Réveillon, la coulée verte et les jardins du plateau briard, les rongeurs trouvent de l’eau, de la terre meuble et des abris à deux pas des maisons. Nous cherchons d’abord leur chemin d’entrée, puis nous traitons et nous rebouchons.',
  societe: {
    titre: 'Société de dératisation à Villecresnes (94440) : des pavillons entre vallée, bois et coulée verte',
    paras: [
      'Notre société de dératisation intervient à Villecresnes, commune de **11 647 habitants** sur **5,62 km²**, posée sur le **plateau briard** à 21 km du centre de Paris, le long de la **RN 19**. Le terrain s’élève de **50 m**, à la sortie du **Réveillon** vers Yerres, jusqu’à **111 m** au cœur du **bois Prie-Dieu**. En 2008, l’espace rural couvrait encore **48,11 %** du territoire ; il ne reste pourtant que 20 hectares de cultures, contre 300 avant-guerre. Pour un dératiseur, le constat est simple : des rongeurs de vallée, de bois et de talus vivent en lisière des jardins.',
      'Le logement suit cette géographie. Selon l’Insee, **65,0 %** des **4 721 logements** sont des **maisons** (2023) et **84,9 %** des résidences principales disposent d’un box, d’un garage ou d’une place de parking réservée. Un tiers des résidences principales (**33,1 %**) a été achevé entre 1971 et 1990, et près d’un quart (**24,0 %**) entre 2006 et 2020. Garages, sous-sols, vides sanitaires, combles et gaines des constructions récentes : c’est là que nous cherchons les passages, avant les caves des résidences.',
      'Rat dans la cuisine, souris dans une chambre d’enfant, grattements la nuit sous le toit : besoin d’un exterminateur de rats à Villecresnes ? Nous venons en urgence comme pour un simple doute, depuis notre base de **Saint-Maurice (94)**, **7j/7**, en général le jour même, sans majoration le soir, le week-end ni les jours fériés. Nos techniciens sont certifiés **Certibiocide**. Côté prix, un appartement démarre à **120 € TTC** ; pour une maison, le devis est gratuit et donné avant l’intervention, sur photo (voir le [prix d’une dératisation](/tarifs/deratisation)). Même méthode chez vos voisins : [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger), [dératisation à Limeil-Brévannes](/deratisation/limeil-brevannes) et [dératisation à Santeny](/deratisation/santeny).',
      'Nos autres pages pour la ville : [souris à Villecresnes](/souris/villecresnes), [cafards à Villecresnes](/cafards/villecresnes), [punaises de lit à Villecresnes](/punaises-de-lit/villecresnes), [fourmis à Villecresnes](/fourmis/villecresnes), [puces à Villecresnes](/puces/villecresnes), [acariens à Villecresnes](/acariens/villecresnes), [anthrènes à Villecresnes](/anthrenes/villecresnes), [chenilles processionnaires à Villecresnes](/chenilles-processionnaires/villecresnes), [nid de frelons à Villecresnes](/destruction-nid-frelon/villecresnes), [nid de guêpes à Villecresnes](/destruction-nid-guepes/villecresnes) et [toutes nos interventions à Villecresnes](/zones/val-de-marne/villecresnes).',
    ],
  },
  chiffres: [
    { valeur: '11 647', texte: 'habitants (population légale Insee) sur 5,62 km², code postal 94440.', source: VILLECRESNES_INSEE },
    { valeur: '65,0 %', texte: 'des 4 721 logements de la commune sont des maisons (recensement 2023).', source: VILLECRESNES_LOGEMENT },
    { valeur: '84,9 %', texte: 'des résidences principales disposent d’un box, d’un garage ou d’une place de parking réservée (2023).', source: VILLECRESNES_LOGEMENT },
    { valeur: '48,11 %', texte: 'du territoire était un espace rural en 2008, contre 35,00 % d’espace urbain construit.', source: VILLECRESNES_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats et les souris à Villecresnes : du Réveillon au Bois d’Auteuil',
    intro: 'Depuis les années 2000, Villecresnes est découpée en quartiers : **Justice**, **Cerçay**, **Gros Bois**, **Réveillon et Gare** et **Centre**, avec le lieu-dit du **Bois d’Auteuil**. Pour un dératiseur, le découpage utile suit l’eau, les bois et l’âge du bâti. Voici les cinq secteurs où nous cherchons en priorité le passage des rongeurs.',
    zones: [
      {
        nom: 'Le Réveillon et le lieu-dit de Cerçay',
        texte: 'Le **Réveillon**, affluent de l’Yerres, traverse Villecresnes dans une vallée verdoyante ; c’est à sa sortie vers Yerres que la commune atteint son point bas, **50 m**. Un **étang** y a été créé en **1989** pour réguler la rivière pendant les inondations. Sur les bords de cette vallée, le lieu-dit de **Cerçay** garde de son ancien château le **pigeonnier** et les **écuries**. Berges, vieux murs et dépendances : le **surmulot**, bon nageur qui creuse ses terriers près de l’eau, y trouve tout ce qu’il cherche. Les maisons proches de l’eau protègent soupiraux, regards et pied des murs.',
        photo: { src: '/villes/villecresnes/derat-chateau-de-cercay.jpg', alt: 'Vieux mur de pierre couvert de mousse devant le château de Cerçay à Villecresnes', legende: 'Au château de Cerçay, un long mur de pierre moussu et fissuré : chaque cavité de ces vieilles maçonneries peut servir de cache ou de passage aux rongeurs.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Ch%C3%A2teau_Cer%C3%A7ay_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg' },
      },
      {
        nom: 'Le quartier Centre, de la mairie à l’impasse du Village',
        texte: 'Villecresnes garde une **mairie** du XVIIIe siècle et plusieurs demeures anciennes : le **château de Villecresnes**, autrefois Hôtel des Jardins, le **Fief** (1880) et **Château-Gaillard**, qui accueille la bibliothèque. Autour de la mairie, ruelles et impasses passent entre de hauts murs. À l’échelle de la commune, **3,7 %** des résidences principales datent d’avant 1919 et **5,6 %** de 1919 à 1945 : caves, cours et murs mitoyens demandent une inspection soignée. Quant aux **halles du marché**, ouvertes le jeudi et le dimanche matin, elles rappellent qu’un rat suit la nourriture : des déchets fermés et vite évacués sont la première des préventions.',
        photo: { src: '/villes/villecresnes/derat-impasse-du-village.jpg', alt: 'Impasse du Village, passage étroit entre deux hauts murs, à Villecresnes', legende: 'L’impasse du Village, un passage entre deux hauts murs : le rat aime longer ce type de paroi, et ses traces grasses au pied des murs trahissent ses allers-retours.', credit: 'Chabe01 (passant flouté)', licence: 'CC BY-SA 4.0', page: W + 'Impasse_Village_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg' },
      },
      {
        nom: 'Le Bois d’Auteuil',
        texte: 'Lieu-dit qui tient son nom du **bois** voisin, le **Bois d’Auteuil** accueille le projet d’**écoquartier** de la commune, sur un terrain de **24 hectares** dont les équipements sportifs ont été conservés : stade, terrains de football, piscine et tennis. Des maisons neuves n’arrêtent pas une souris : elle passe par un jour de la taille d’un stylo, et les **gaines techniques**, les **vides sanitaires** et les locaux à poubelles sont ses premières portes. En lisière du bois, nous contrôlons aussi les abris de jardin, les tas de bois et le pied des haies.',
        photo: { src: '/villes/villecresnes/derat-rue-du-bois-d-auteuil.jpg', alt: 'Rue du Bois-d’Auteuil, maisons récentes, clôtures et talus enherbé, à Villecresnes', legende: 'Rue du Bois-d’Auteuil : maisons récentes, clôtures et murets au pied d’un talus. Dans un quartier neuf, les rongeurs cherchent les passages de gaines et le dessous des clôtures.', credit: 'Chabe01 (plaque et tags floutés)', licence: 'CC BY-SA 4.0', page: W + 'Rue_Bois_Auteuil_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg' },
      },
      {
        nom: 'La coulée verte, sur le tunnel de la ligne à grande vitesse',
        texte: 'Quand la ligne à grande vitesse a été tracée sur l’ancienne **ligne de Vincennes**, elle a été mise en tunnel à Villecresnes, ce qui a permis de créer une **coulée verte** entre le **bois de la Grange** et le **mont Ézard**. Sur **2 km**, deux allées y encadrent une large pelouse ; elles appartiennent à la voie verte de la **Végétale**, qui se poursuit vers l’ancienne gare de Mandres. Talus enherbés, haies continues, fonds de jardin en contact : ce long couloir permet aux rongeurs de circuler à couvert. Côté maisons, surveillez clôtures, composteurs et abris.',
        photo: { src: '/villes/villecresnes/derat-coulee-verte-lgv.jpg', alt: 'Pelouse, talus et allée de la coulée verte au-dessus du tunnel de la LGV à Villecresnes', legende: 'La coulée verte, au nord-ouest de la commune : pelouse, talus et allée sablée posés sur le tunnel de la ligne à grande vitesse. Terre meuble et haies continues offrent aux rongeurs de quoi creuser et circuler.', credit: 'Benjism89', licence: 'CC BY-SA 3.0', page: W + 'Coul%C3%A9e_verte_LGV_Interconnexion_Est_-_Villecresnes.jpg' },
      },
      {
        nom: 'La rue de la Station, au nord-ouest',
        texte: 'Au nord, Villecresnes touche **Limeil-Brévannes** et **Boissy-Saint-Léger**. De ce côté, non loin de la coulée verte, des rues comme la **rue de la Station** alignent pavillons, haies épaisses, murets de pierre et grands arbres couverts de lierre. Ce couvert continu sert de chemin aux rongeurs : le **rat noir**, bon grimpeur, peut gagner toitures et **combles** par les branches et le lierre, tandis que le surmulot reste au sol, sous les haies et les tas de bois. À lire aussi : [le rat dans les murs](/blog/rat-dans-les-murs-cloisons).',
        photo: { src: '/villes/villecresnes/derat-rue-de-la-station.jpg', alt: 'Rue de la Station bordée de haies, de lierre et de grands arbres à Villecresnes', legende: 'Rue de la Station : haies denses, lierre sur les troncs et feuilles mortes au pied du muret. Ce couvert permet aux rongeurs de passer d’un jardin à l’autre sans se montrer.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rue_Station_-_Villecresnes_(FR94)_-_2022-05-21_-_1.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à Villecresnes (94440) : du premier appel au dernier contrôle',
    etapes: [
      { t: 'Une photo, un prix annoncé', x: 'Une photo des crottes (1 à 2 cm pour un rat, quelques millimètres pour une souris), d’un terrier ou d’un câble rongé suffit à identifier le rongeur. Le prix vous est annoncé avant notre venue : 120 € TTC minimum pour un appartement, devis gratuit pour une maison.' },
      { t: 'Diagnostic : du soupirail aux combles', x: 'Près du Réveillon, nous commençons par les soupiraux, les regards et le pied des murs ; le long de la coulée verte, par les clôtures et le fond du jardin ; dans les maisons anciennes, par les caves. Garage, vide sanitaire et combles sont vérifiés partout.' },
      { t: 'Le traitement adapté au foyer', x: 'Postes d’appâtage verrouillés, pièges mécaniques ou connectés, ou [dératisation écologique](/services/deratisation-ecologique), c’est-à-dire sans biocide ni raticide, avec le piège multicapture Ekomille. Nous privilégions cette solution quand la maison abrite des enfants, un chien, un chat ou un potager.' },
      { t: 'Rebouchage et visites de contrôle', x: 'Laine métallique dans les trous, grilles sur les aérations et les soupiraux, puis visites de contrôle jusqu’à l’arrêt des consommations. Vous recevez une attestation d’intervention, le traitement est garanti 1 an, et nous venons en véhicule discret sur simple demande.' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à Villecresnes (94440) : cinq situations typiques de la commune',
    cas: [
      { t: 'Un terrier au pied d’un mur, côté Réveillon', x: 'Un trou net au pied d’un mur ou d’une terrasse, de la terre rejetée, une coulée dans l’herbe : c’est la signature du surmulot, qui vit près de l’eau. Nous traitons le terrier, protégeons le bas de la maison et vérifions s’il communique avec un regard. Voir [trou dans le jardin](/blog/trou-dans-le-jardin).' },
      { t: 'Des souris et des mulots à l’automne', x: 'Quand le froid arrive, les rongeurs des bois et des talus cherchent la chaleur. Le mulot entre dans les maisons à l’automne ; la souris domestique s’installe dans les cloisons et la cuisine. Nous bouchons chaque jour de la taille d’un stylo. Voir [souris à Villecresnes](/souris/villecresnes).' },
      { t: 'Des grattements la nuit sous le toit', x: 'Dans les pavillons entourés de grands arbres, le rat noir grimpe par le lierre, les branches ou les gouttières jusqu’aux combles. Nous trouvons l’entrée avant de poser quoi que ce soit, puis nous la fermons. À lire : [rats dans les combles](/blog/rats-dans-les-combles), puis [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).' },
      { t: 'Des câbles de voiture rongés au garage', x: 'À Villecresnes, 90,3 % des ménages ont au moins une voiture (Insee, 2023). Un rongeur installé au garage peut s’attaquer aux câbles du moteur : ses incisives poussent en continu, et un faisceau rongé crée un risque électrique. Nous traitons le garage et ses accès. Voir [câbles de voiture rongés](/blog/rongeur-moteur-voiture-cables).' },
      { t: 'Des rats autour du composteur ou du poulailler', x: 'Restes de repas, graines et grain des poules retiennent les rats au jardin. Or une femelle surmulot peut se reproduire dès 8 semaines et avoir 3 à 5 portées par an (Ville de Paris) : une petite famille de rats s’agrandit vite. Fermez le composteur et ramassez la nourriture le soir. Voir [rats dans le compost](/blog/rat-compost).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à Villecresnes',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux propriétaires, syndics, bailleurs et occupants de prévenir l’introduction des rongeurs et, s’ils sont installés, de les faire détruire. À Villecresnes, **73,7 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023) : dans une maison, c’est donc lui qui fait appel à une entreprise de dératisation.',
      'Les parties communes d’une copropriété (caves, parkings, locaux à poubelles) sont l’affaire du **syndic** ; dans les logements sociaux (**10,3 %** des résidences principales en 2023), du **bailleur**. Locataire, rappelez que la loi du 6 juillet 1989 (article 6) oblige le bailleur à louer un logement exempt de toute infestation de nuisibles, et signalez le problème par écrit, avec photos et dates.',
      'Des rats dans la rue, dans un espace public ou le long d’un chemin communal : prévenez la **mairie de Villecresnes**, qui gère la voie publique. Un foyer signalé tôt peut être traité à l’échelle du secteur, ce qui limite le retour des rongeurs depuis un terrain voisin.',
      'Nous intervenons aussi tout autour : [dératisation à Boissy-Saint-Léger](/deratisation/boissy-saint-leger), [dératisation à Limeil-Brévannes](/deratisation/limeil-brevannes), [dératisation à Marolles-en-Brie](/deratisation/marolles-en-brie), [dératisation à Santeny](/deratisation/santeny), [dératisation à Mandres-les-Roses](/deratisation/mandres-les-roses) et [dératisation à Périgny](/deratisation/perigny).',
    ],
  },
  faq: [
    { q: 'Qui appeler pour des rats à Villecresnes ?', a: 'Une entreprise de dératisation certifiée Certibiocide, qui annonce son prix avant de venir. Nous intervenons à Villecresnes 7j/7, urgences comprises, depuis Saint-Maurice (94), en général le jour même, sans majoration le soir ni le week-end. Une photo des crottes ou des dégâts nous suffit pour identifier le rongeur et vous proposer un créneau ([notre service de dératisation](/services/deratisation)).' },
    { q: 'Rats dans le jardin à Villecresnes : que faire ?', a: 'Retirez d’abord ce qui les nourrit : graines, croquettes, composteur ouvert, fruits tombés. Ne mettez pas de raticide en libre accès, il expose chiens et chats ([raticide et animaux](/blog/raticide-chien-chat-risques)). Faites ensuite traiter le terrier avec des postes verrouillés ou le piège Ekomille, puis faites protéger le bas de la maison.' },
    { q: 'La mairie de Villecresnes s’occupe-t-elle des rats ?', a: 'Oui pour la voie publique et les espaces communaux, non pour les propriétés privées. Dans une maison, le traitement revient au propriétaire ; en copropriété, au syndic ; en logement social, au bailleur (article 119 du règlement sanitaire départemental du Val-de-Marne). Un foyer visible dans la rue mérite quand même un signalement en mairie.' },
    { q: 'Le Réveillon attire-t-il les rats à Villecresnes ?', a: 'Oui, comme tout cours d’eau : il leur offre de quoi boire et des berges où creuser. Le surmulot, rat d’égout et bon nageur, vit près de l’eau et installe ses terriers dans les talus. Dans la vallée, protégez surtout soupiraux, regards et aérations par des grilles fines ([le mode de vie du rat](/blog/rat-mode-de-vie)).' },
    { q: 'Quel est le prix d’une dératisation à Villecresnes ?', a: 'Pour un appartement, rats ou souris, le prix commence à 120 € TTC. Pour une maison avec jardin, un garage ou une dépendance, le devis est gratuit et fixé avant l’intervention, sur photo. Le traitement est garanti 1 an, et la désinfection, si besoin, commence à 150 €. Le détail : [prix d’une dératisation](/tarifs/deratisation).' },
    { q: 'Souris dans la maison à Villecresnes : comment s’en débarrasser ?', a: 'En trouvant leur entrée : une souris passe par un trou de la taille d’un stylo, autour d’un tuyau, sous une porte de garage ou par une aération. Nous posons des pièges sur ses trajets, puis nous rebouchons à la laine métallique. Tous nos conseils sont sur la page [souris à Villecresnes](/souris/villecresnes).' },
  ],
  sources: [VILLECRESNES_INSEE, VILLECRESNES_LOGEMENT, VILLECRESNES_WIKI, REVEILLON_WIKI, VEGETALE_WIKI, RSD_94],
}
