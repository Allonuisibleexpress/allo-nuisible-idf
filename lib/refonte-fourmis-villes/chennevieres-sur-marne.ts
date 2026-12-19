// Fourmis à Chennevières-sur-Marne (94430) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94019 : 18 710 habitants, 5,22 km², 3 586 hab/km²) ; extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/chennevieres-sur-marne.txt (six communes limitrophes, 15 km de Paris, 104 m d’altitude au-dessus
// de la Marne, prolongement de la plaine de la Brie, île des Vignerons et île d’Amour, climat, six quartiers dont le Bois-l’Abbé partagé
// avec Champigny, 7 961 logements et 57,6 % de ménages propriétaires en 2014, gare de La Varenne - Chennevières à Saint-Maur, ancienne
// ligne de Ceinture, routes départementales, lignes de bus, toponymie du chanvre, galeries maçonnées liées aux carrières, bourg de 1709
// (164 habitants), coteaux en site classé, église Saint-Pierre, fort de Champigny, Terrasse de 1883 classée en 1923, dix écoles primaires,
// 1 601 établissements fin 2015, brocante du centre-ville).
// Photos (alt) : sentier des Hélaines « entre pavillons et haies, sur le coteau », cité comme constat du paysage.
// Voisines : rubrique « Localisation » de l’extrait (Saint-Maur-des-Fossés, Champigny-sur-Marne, Le Plessis-Trévise, La Queue-en-Brie,
// Ormesson-sur-Marne, Sucy-en-Brie), toutes avec une page fourmis.
// Photos : cinq secteurs distincts. Escalier de la Croix-Saint-Vincent (une fois sur cafards), fort de Champigny et ferme des Bordes
// (une fois sur puces), église Saint-Pierre (cafards, chenilles) et villa Île-de-France (seule vue du Bois-l’Abbé, déjà sur trois pages).
// Les trois photos jamais utilisées (groupe scolaire, kiosque, square) ne sont rattachées à aucun quartier dans le dossier : écartées.
// Écartés par prudence : superficie de « 5,3 hectares » (erreur manifeste de l’extrait, on garde 5,22 km² de geo.api), « rive gauche »
// (contradiction dans l’extrait), « l’un des plus beaux panoramas » (palmarès), personnes nommées (abbés, seigneurs, peintres,
// personnalités, noms des collèges, du lycée et du théâtre), taux de chômage et d’activité, projet Altival (annoncé, non confirmé).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94019', 'Chennevières-sur-Marne')
const WIKI_CHV = wiki('Chennevières-sur-Marne', 'situation et communes limitrophes, relief et Marne, îles, climat, six quartiers, logement, transports, toponymie, galeries et carrières, bourg, coteaux classés, église Saint-Pierre, fort de Champigny, Terrasse, écoles, établissements, festivités')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Chennevières-sur-Marne se tient en balcon à 104 mètres d’altitude, ses coteaux classés plongent vers la Marne et ses deux îles, et son plateau file vers la Brie. Entre pierres du vieux bourg, talus du fort, immeubles du Bois-l’Abbé et pelouses des Bordes, aucune fourmi ne se combat de la même façon : l’espèce reçoit d’abord un nom, et le traitement part ensuite à la recherche de la reine.',
  societe: {
    titre: 'Fourmis à Chennevières-sur-Marne (94430) : rivière, coteau, plateau, le terrain de notre société de désinsectisation',
    paras: [
      'Selon geo.api.gouv.fr, la commune réunit **18 710 Canavérois** sur **5,22 km²**, pour une densité de **3 586 hab./km²**. Wikipédia la situe à 15 km de Paris, côté sud-est, au bord du plateau briard : elle domine la Marne qui la longe à l’ouest, et deux îles fluviales lui appartiennent, celle des **Vignerons** et celle d’**Amour**. Trois étages se lisent d’un coup d’œil, la rivière, le coteau, le plateau, et chacun héberge ses propres fourmis.',
      'Même le nom évoque un sol mouillé : Wikipédia le fait venir du chanvre, plante cultivée jadis dans des terrains humides. On recensait en 2014 **7 961 logements**, et **57,6 %** des ménages étaient propriétaires de leur résidence principale. Notre **société de désinsectisation** y passe des pavillons accrochés au coteau aux vieilles demeures de pierre du bourg, des résidences du Bois-l’Abbé aux locaux de la zone d’activités. Une seule constante : jamais de traitement avant d’avoir reconnu l’espèce.',
      'Partis de **Saint-Maurice**, un peu plus bas sur la Marne, nos techniciens montent à Chennevières sept jours sur sept, soirées comprises. Dans la commune, nous prenons aussi en charge les [punaises de lit](/punaises-de-lit/chennevieres-sur-marne), les [guêpes](/destruction-nid-guepes/chennevieres-sur-marne), les [acariens](/acariens/chennevieres-sur-marne) et les [chenilles processionnaires](/chenilles-processionnaires/chennevieres-sur-marne) ; pour les rongeurs, rendez-vous sur la page [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '104 mètres', texte: 'd’altitude : la hauteur à laquelle la ville surplombe la Marne, selon Wikipédia. Du bord de l’eau au plateau, le coteau enchaîne jardins pentus, escaliers et sentiers, des sols qui s’égouttent vite et plaisent aux fourmis des pelouses.', source: WIKI_CHV },
    { valeur: '57,6 %', texte: 'des ménages canavérois habitaient un logement leur appartenant (Wikipédia, chiffre de 2014). Le propriétaire d’une maison choisit seul les réparations qui fermeront la porte aux fourmis : un seuil à reprendre, une descente d’eau, une boiserie à changer.', source: WIKI_CHV },
    { valeur: '19 mm', texte: 'environ pour une reine de fourmi charpentière, ses ouvrières variant de 7 à 15 mm. Dans une bâtisse de pierre aux planchers anciens, croiser ces grosses fourmis sombres revient à apprendre qu’un bois prend l’eau quelque part.', source: WIKI_CAMPONOTUS },
    { valeur: '5 000 à 15 000', texte: 'individus forment une colonie de Lasius niger, l’effectif variant avec la saison (Wikipédia). Les quelques fourmis qui défilent sur votre plan de travail ne sont qu’un détachement envoyé par ce nid.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Chennevières-sur-Marne : coteau, bourg, fort, Bois-l’Abbé, Bordes, cinq visites bien différentes',
    intro: 'La commune se répartit en **six quartiers**, dotés chacun de leur comité depuis 2015, rapporte Wikipédia. Une colonie, elle, ne lit pas les plans : ce qui l’oriente, c’est la pente, la pierre, le bois, l’eau et la chaleur des murs. Voici cinq secteurs où le traitement ne se conduit pas de la même manière.',
    zones: [
      {
        nom: 'Le coteau classé, face aux îles',
        texte: 'Inscrits en **site classé**, les coteaux sont réputés très salubres : l’encyclopédie note que les deux vallées voisines y entraînent vents et brouillards vers le nord. En contrebas, le quartier des Bords de Marne fait face aux deux îles de la commune. Sur la pente, des sentiers se faufilent entre haies et pavillons, et les jardins s’étagent en paliers. Ce sol drainé convient aux fourmis des gazons, qui se glissent par une porte de sous-sol ; près de l’eau, c’est le bois humide qui attire la charpentière.',
        photo: photoVille('chennevieres-sur-marne', 'escalier-croix-saint-vincent.jpg', 'Marches reliant le chemin de la Croix-Saint-Vincent au sentier des Hélaines, avec la vallée en arrière-plan', 'Les marches entre la **Croix-Saint-Vincent** et les Hélaines : de part et d’autre, des jardins en paliers où les colonies du sol s’installent sans bruit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Escalier_Liaison_Chemin_Croix_Saint_Vincent_Sentier_H%C3%A9laines_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Le vieux noyau de Saint-Pierre, pierre et sous-sol creusé',
        texte: 'En 1709, le village ne comptait que **164 habitants** ; de cette époque subsiste un noyau resserré près de Saint-Pierre, église protégée au titre des monuments historiques. Sa voûte s’effondra en 1750, raconte Wikipédia, remplacée alors par un berceau de plâtre, et le feu endommagea le clocher en 1790. Sous ces rues, un réseau de galeries maçonnées témoigne sans doute de l’extraction du calcaire. Murs épais, caves, solives d’époque : c’est ici que nous traquons d’abord le bois humide, garde-manger de la charpentière.',
        photo: photoVille('chennevieres-sur-marne', 'eglise-saint-pierre.jpg', 'Portail et tour-clocher de Saint-Pierre, église classée au centre du bourg canavérois', 'Saint-Pierre et son clocher : dans les demeures anciennes alentour, une **poutre humide de cave** devient vite une adresse pour les charpentières.', 'Melusane', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Ss_Pierre_et_Paul_de_Chennevi%C3%A8res.jpg'),
      },
      {
        nom: 'Fort de Champigny, Paris Chennevières et Mon Idée',
        texte: 'Bâti au lendemain de 1870, le **fort de Champigny** est un ouvrage semi-enterré de la première ceinture fortifiée de Paris ; ses carrières servirent d’abri aux soldats et aux réserves, puis la ville en devint propriétaire en **1985**. Le quartier voisin porte son nom avec ceux de Paris Chennevières et de Mon Idée. Talus d’herbe rase et vieilles maçonneries forment un habitat de choix pour les fourmis du sol, qui ne deviennent gênantes qu’une fois passées dans un jardin puis sous une porte.',
        photo: photoVille('chennevieres-sur-marne', 'fort-de-champigny.jpg', 'Maçonneries et pentes gazonnées du fort de Champigny, côté Chennevières-sur-Marne', 'Pentes gazonnées et maçonneries du **fort de Champigny** : les colonies du sol y prospèrent loin des cuisines, jusqu’au jour où elles changent de terrain.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Champigny_Chennevi%C3%A8res_Marne_3.jpg'),
      },
      {
        nom: 'Bois-l’Abbé, un quartier sur deux communes',
        texte: 'Quartier prioritaire, le **Bois-l’Abbé** se partage avec Champigny-sur-Marne ; la ligne 208S le relie à la gare de Saint-Maur - Champigny. Immeubles chauffés, colonnes de ventilation, salles d’eau alignées verticalement : ce type de bâti peut héberger la pharaon, fourmi minuscule et jaune pâle qui ne voit jamais le jour. Si les signalements se multiplient dans une même montée d’escalier, seul un traitement commandé par le bailleur pour tout le bâtiment a des chances d’aboutir. En bas, les pelouses abritent des espèces d’extérieur.',
        photo: photoVille('chennevieres-sur-marne', 'bois-l-abbe-villa-ile-de-france.jpg', 'Façade d’immeuble de la villa Île-de-France, au Bois-l’Abbé', 'La **villa Île-de-France** : une fourmi claire de deux millimètres repérée en étage habite les murs de l’immeuble, pas le gazon du pied de façade.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_%C3%8Ele_France_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Côté plateau, Hauts-de-Chennevières et Bordes',
        texte: 'Le sixième quartier, **Hauts-de-Chennevières, les Bordes**, regarde vers la Brie. Granges de pierre et toits de tuiles rouges de la ferme des Bordes rappellent le passé rural, tandis que la plaine des Bordes étale ses gazons sous de grands arbres. Pelouses, allées dallées, potagers : Lasius et Tetramorium s’y sentent chez eux. Nous ne les combattons que lorsqu’elles se faufilent sous une baie ou colonisent une terrasse ; dans un massif, elles ameublissent la terre.',
        photo: photoVille('chennevieres-sur-marne', 'ferme-des-bordes.jpg', 'Bâtiment agricole en pierre aux tuiles rouges devant une pelouse, ferme des Bordes à Chennevières-sur-Marne', 'Devant la **ferme des Bordes**, le gazon cache des fourmilières paisibles ; elles ne posent problème qu’en traversant un seuil de maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Bordes_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chennevières-sur-Marne : quatre fourmis possibles, quatre traitements distincts',
    intro: 'Goûts alimentaires, emplacement du nid, résistance aux produits : tout diffère d’une espèce à l’autre, et un gel ignoré par l’une fera merveille sur sa voisine. Avant de dépenser un euro en pièges, photographiez votre visiteuse avec une pièce pour l’échelle, puis rapprochez votre image des quatre silhouettes suivantes.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Une fourmi de **3 à 5 mm**, d’un brun tirant sur le noir. Selon la période, la colonie compte de **5 000 à 15 000** membres, et sa reine peut tenir une **vingtaine d’années**. Nid sous un dallage, au bas d’un muret, au cœur d’un massif ; de là, des colonnes tenaces montent vers la confiture et les miettes. On la rencontre dans les maisons du coteau comme dans les pavillons du plateau.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, des paliers fleuris du coteau aux gazons des Hauts-de-Chennevières.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Blonde, presque translucide, l’ouvrière ne dépasse pas **1,5 à 2,5 mm**. Toute son existence se déroule dans des **bâtiments chauffés** : immeubles, hôpitaux, résidences, retirée dans les doublages, derrière les carrelages et près des canalisations. Une bombe la fragmente en plusieurs colonies au lieu de la supprimer ; il faut un appât qui lui convienne, rapporté jusqu’à la reine.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : à l’intérieur d’un immeuble chauffé du Bois-l’Abbé, elle est née dans le bâtiment, et non sur les pelouses.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ouvrières sombres de **7 à 15 mm**, reine d’à peu près **19 mm** : on ne peut pas la rater. Le bois lui sert de logis, pas de repas ; encore faut-il qu’il soit **humide ou déjà altéré**. Les sexués s’envolent principalement en **mai-juin**, avec des retardataires jusqu’en août. À surveiller : un monticule de sciure sous un chambranle, une solive ou une lame.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une demeure du bourg ou une terrasse proche de la Marne, elle révèle une infiltration.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Insecte menu et **brun sombre**, Tetramorium colonise **gazons**, **dallages** et **pavés**. Elle évacue un sable très fin entre les joints, d’où les minuscules cônes qui parsèment allées et terrasses. Elle ne franchit le seuil que si une lézarde le lui permet, en véranda ou dans une pièce de plain-pied.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons**, petite et sombre, sous les allées pavées et les pelouses de la plaine des Bordes.' },
      },
    ],
  },
  local: {
    titre: 'Chennevières-sur-Marne et ses fourmis, de la cave voûtée au coteau venté',
    paras: [
      'Le sous-sol canavérois est parcouru de **galeries maçonnées**, que Wikipédia relie aux carrières médiévales de pierre calcaire. Murs massifs, caves voûtées, soupiraux : dans ces maisons, l’humidité gagne les bois posés contre la maçonnerie, solives, cadres de porte, planchers bas. La charpentière choisit précisément ces pièces. Nous les sondons une à une, puis expliquons lesquelles doivent sécher, recevoir un traitement ou être changées.',
      'Météo-France rattache la ville au climat **océanique altéré** : hiver froid, printemps peu arrosé. Au jardin, l’activité des fourmis s’éteint avec les gelées et reprend aux premiers jours tièdes. Entre avril et août surgissent les ailés, futurs fondateurs de colonies. Une nuée au-dessus d’une haie du coteau ne prouve rien sur votre maison ; des ailés qui s’échappent d’un bas de cloison à l’intérieur, en revanche, signent un nid sous votre toit ([d’où viennent les fourmis volantes](/blog/fourmis-volantes-maison)).',
      'En plein hiver, les espèces du jardin sommeillent. Si des fourmis circulent malgré tout en décembre dans un logement chauffé, il faut soupçonner une colonie logée dans l’immeuble lui-même, à commencer par la pharaon. Au téléphone, nous demandons donc toujours depuis quand vous les voyez : une file hivernale dans un étage du Bois-l’Abbé et une colonne estivale dans une cuisine de pavillon n’appellent ni le même gel ni le même plan.',
      'Au potager, l’université du Kentucky voit dans les fourmis des alliées qui ameublissent la terre et décomposent les débris végétaux, et seule une intrusion ou un dégât justifie d’agir. Pour les maisons en pente du coteau, la précaution essentielle est gratuite : laisser libre une bande de terre contre la façade, sans paillis, sans bac à fleurs plaqué au mur, sans rameau qui touche une fenêtre, comme l’université de Californie le préconise.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Chennevières-sur-Marne (94430) : quatre étapes, du cliché à la garantie',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Une fourmi, une pièce de monnaie pour l’échelle, une photo envoyée sur WhatsApp : la morphologie et le lieu nous orientent vers la noire des jardins, la pharaon, la charpentière ou Tetramorium. Le chiffrage arrive dans la foulée : appartement à partir de **120 € TTC**, devis pour une maison, un terrain ou une boutique ([grille tarifaire](/tarifs/fourmis)).' },
      { t: 'La traque sur place', x: 'Une fois chez vous, notre intervenant suit la colonne jusqu’à l’orifice qu’elle emprunte : jonction de plinthe, traversée de tuyau, boîtier électrique, seuil, tableau de fenêtre. Dans une maison, la recherche se poursuit dehors, au long des fondations, sous le dallage, dans les murets et les plates-bandes.' },
      { t: 'L’appât et le nid', x: 'Il applique alors un **gel appât professionnel**, formulé pour l’espèce en cause, par petites touches sur le passage ; chargé de cette nourriture, chaque ouvrière regagne la fourmilière et la distribue au couvain comme à la reine. Un nid repérable, dans la terre ou dans du bois, reçoit en plus un traitement localisé. L’équipe est titulaire du **Certibiocide**.' },
      { t: 'Fermer et suivre', x: 'Les orifices sont obturés ou signalés au propriétaire. L’effet apparaît en général sous **48 h**, quand la disparition totale de la colonie demande parfois des semaines. Nous revenons contrôler et, si besoin, effectuons un second passage. **Garantie d’un an** ; un justificatif peut être adressé à votre gestionnaire ou à l’inspection sanitaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Chennevières-sur-Marne (94430) : cinq appels typiques',
    cas: [
      { t: 'Coteau : la colonne qui passe sous la porte du sous-sol', x: 'Maison bâtie dans la pente, cuisine de plain-pied avec le jardin, et une procession de fourmis noires qui s’infiltre sous la porte du sous-sol. La fourmilière est sous la terrasse dallée, collée au mur. Gel sur l’itinéraire et au seuil, joint repris, et nous montrons la jardinière qui faisait office de passerelle.' },
      { t: 'Bois-l’Abbé : de minuscules fourmis blondes près du lavabo', x: 'En étage, des fourmis presque transparentes sortent autour du lavabo et d’une prise électrique, sans se soucier des bombes. Profil typique de la pharaon. Notre réponse passe par le gel, sans aucune pulvérisation, et par une lettre modèle à transmettre au bailleur si d’autres logements sont touchés.' },
      { t: 'Bourg : des copeaux sous une solive de cave', x: 'Maison de pierre, cave fraîche, fin tas de copeaux sous une solive, grosses fourmis noires : une colonie de charpentières a élu domicile dans un bois humide. Le traitement vise ses galeries, puis nous cherchons d’où vient l’humidité : soupirail, condensation ou remontée capillaire.' },
      { t: 'Bords de Marne : une terrasse en lames qui s’effrite', x: 'Une terrasse posée au ras du sol, à l’ombre, près de la rivière : le bois ne sèche plus, des fourmis s’y promènent et de la poussière de bois tombe entre les lames. Après confirmation de l’espèce, le nid est traité dans le bois, et nous désignons les lames à remplacer.' },
      { t: 'Les Bordes : des cônes de sable sur l’allée du jardin', x: 'Des tas de sable fin entre les pavés, des files jusqu’au salon de jardin : Tetramorium s’est installée sous l’allée. Dehors, un balai règle la question. Si elle franchit la baie vitrée, l’appât se place au seuil et les joints sont refaits.' },
    ],
  },
  quiPaie: {
    titre: 'Chennevières-sur-Marne : la facture d’un traitement anti-fourmis, à qui revient-elle ?',
    paras: [
      'Un bailleur doit, selon la loi du 6 juillet 1989 (article 6), remettre au locataire un logement **décent** ; service-public.fr précise que cela suppose ni nuisibles ni parasites. Une fourmilière déjà installée à la remise des clés, ou qui profite d’une faiblesse du bâti (seuil fissuré, gaine béante, bois pourri), relève en principe du **propriétaire**. Envoyez-lui un écrit illustré de photos datées.',
      'Une infestation née après la signature du bail et cantonnée à votre appartement est d’ordinaire à vos frais, comme les menues réparations. Au Bois-l’Abbé, ou dans tout immeuble où les fourmis voyagent entre appartements, il revient au **bailleur** ou au **syndic** de déclencher un traitement collectif ; la quote-part des parties communes peut alors figurer dans les charges récupérables.',
      'Si la maison du coteau ou du plateau est à vous, la dépense aussi ; un commerce de bouche, lui, doit démontrer qu’il garde les nuisibles sous contrôle. Notre attestation nomme l’espèce, recense les pièces visitées et liste les orifices bouchés ([qui règle les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À Chennevières-sur-Marne, que coûte le traitement des fourmis dans un appartement ?', a: 'Le tarif débute à **120 € TTC** pour un appartement. Pour une maison avec jardin, une terrasse, copropriété ou local professionnel : nous chiffrons gratuitement sur photos, sans avoir besoin de venir ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Ma maison est sur le coteau et le jardin est en pente : pourquoi les fourmis entrent-elles par le sous-sol ?', a: 'Dans une construction en pente, le sous-sol se trouve de plain-pied avec le terrain : c’est la première ouverture que rencontrent les colonies des pelouses. Bas de porte de garage, soupirail, passage de canalisation : nous suivons la colonne jusqu’à l’accès et vous disons quoi colmater.' },
    { q: 'Dans le vieux bourg, ma cave est voûtée et fraîche : risque-t-elle la fourmi charpentière ?', a: 'La pierre la laisse indifférente ; le bois mouillé, au contraire, l’attire : solives, huisseries, rayonnages ou planchers d’une cave humide peuvent l’accueillir. Guettez de la sciure fine et des fourmis noires de belle taille, 7 à 15 mm, puis transmettez-nous un cliché.' },
    { q: 'Les galeries souterraines de Chennevières attirent-elles les fourmis dans les maisons ?', a: 'Aucune source ne l’établit. Le facteur décisif reste l’humidité qu’une cave transmet aux bois qui s’y trouvent : c’est elle qui fait venir la charpentière. Ventilez, faites sécher, remplacez les pièces pourries, et la fourmi perd sa raison de rester.' },
    { q: 'Au Bois-l’Abbé, de toutes petites fourmis jaunes circulent autour de mon évier : comment agir ?', a: 'Surtout pas d’aérosol : il abat les ouvrières visibles et provoque l’éclatement de la colonie. Informez votre bailleur par courrier et adressez-nous une photo. S’il s’agit de la pharaon, on la traite au gel, idéalement dans chaque logement concerné au cours d’une seule journée.' },
    { q: 'Notre résidence est à cheval sur Chennevières et Champigny : qui commande le traitement ?', a: 'Le bailleur ou le syndic de la résidence, quelle que soit la commune de votre entrée. Nous pouvons intervenir des deux côtés lors d’une même tournée et remettre un justificatif par logement.' },
    { q: 'Ma terrasse en bois près des bords de Marne perd des copeaux : est-ce la charpentière ?', a: 'C’est plausible si de grosses fourmis sombres se promènent entre des lames qui lâchent de la sciure. Elle s’installe dans le bois humide ou abîmé, et une terrasse basse, ombragée, proche de la rivière, lui convient. Nous traitons la colonie et indiquons les lames à changer.' },
    { q: 'Des fourmis sous les dalles de mon jardin aux Hauts-de-Chennevières : faut-il traiter ?', a: 'Non, tant qu’elles restent dehors : l’université du Kentucky souligne leur rôle dans l’aération du sol. Un traitement anti-fourmis devient utile quand elles gagnent la maison, une remise ou une véranda ; l’appât se place alors au seuil, jamais en épandage sur le gazon.' },
    { q: 'J’expose à la brocante du centre-ville : des fourmis ont envahi le garage où je stocke, que faire ?', a: 'Surélevez cartons et objets, éloignez-les des murs humides et retirez toute denrée sucrée. Si une file passe sous la porte du garage, nous remontons la piste, posons l’appât et vous signalons le joint à reprendre.' },
    { q: 'Traitez-vous les commerces et les entreprises de la zone d’activités ?', a: 'Oui. Les exploitants du secteur alimentaire doivent maîtriser les nuisibles en vertu du règlement (CE) 852/2004. Notre exterminateur passe en dehors des heures d’accueil du public, dans un véhicule sans inscription si vous le souhaitez, et vous remet un document pour vos contrôles.' },
    { q: 'Une école ou un équipement de la ville peut-il faire appel à vous ?', a: 'Oui. La ville accueille dix écoles primaires publiques, deux collèges et un lycée ; pour ces établissements, nous venons aux heures fixées avec la direction, uniquement au gel, hors de portée des élèves, et laissons un bilan écrit.' },
    { q: 'Un dimanche ou un soir de semaine, gérez-vous les urgences à Chennevières-sur-Marne ?', a: 'Oui, nous travaillons tous les jours, week-ends compris. Une cuisine professionnelle à la veille d’une inspection ou une chambre de nourrisson envahie passent devant. Une photo sur WhatsApp ou un appel au **07 68 07 72 19** suffit.' },
    { q: 'Pourquoi les fourmis reviennent-elles après une bombe insecticide ?', a: 'Un aérosol ne frappe que les ouvrières à découvert et ignore le nid (université de Californie) ; quant aux diffuseurs automatiques, leur brume ne pénètre pas là où les insectes se cachent (université du Kentucky). La pondeuse continue, et le produit resté sur la piste fait fuir l’appât posé ensuite.' },
    { q: 'En combien de temps les fourmis disparaissent-elles après votre passage ?', a: 'Une baisse se remarque d’ordinaire en **48 h**. L’université de Californie table sur 5 à 10 jours pour un net recul avec un appât, et sur quelques semaines pour venir à bout de toute la colonie. Des ouvrières attroupées autour du gel au début ? Elles l’emportent, c’est le but.' },
    { q: 'Que faut-il éviter pendant que l’appât agit ?', a: 'Essuyer la piste, la vaporiser ou bouger le gel : les ouvrières doivent pouvoir revenir se servir. Mettez en revanche sous clé sucre, miel, fruits et croquettes, pour que le gel reste leur repas principal.' },
    { q: 'Le gel présente-t-il un risque pour mon chat ?', a: 'Nous l’appliquons en microgouttes au fond de fissures, sous des meubles ou dans des boîtiers fermés, hors d’atteinte. Prévenez-nous dès l’appel de la présence d’un animal ou d’un tout-petit : les emplacements sont choisis en conséquence et vous sont montrés avant notre départ.' },
    { q: 'Comment reconnaître une fourmi pharaon d’une fourmi noire des jardins ?', a: 'La pharaon, blonde et minuscule (1,5 à 2,5 mm), ne quitte pas les bâtiments chauffés. Lasius niger, brun-noir, mesure 3 à 5 mm et arrive du jardin. Notre page [les espèces de fourmis](/fourmis) permet de comparer leurs photos.' },
    { q: 'Quelle garantie offrez-vous après le traitement ?', a: 'Un an. Si la même espèce réapparaît dans les pièces traitées, nous revenons faire le point et reprendre le traitement, pour peu que l’appât n’ait pas été aspergé d’insecticide et que vous nous ayez alertés sans tarder.' },
    { q: 'Venez-vous aussi dans les six communes qui bordent Chennevières-sur-Marne ?', a: 'Oui : [Sucy-en-Brie](/fourmis/sucy-en-brie) et [Ormesson-sur-Marne](/fourmis/ormesson-sur-marne) au sud et à l’est, [La Queue-en-Brie](/fourmis/la-queue-en-brie) et [Le Plessis-Trévise](/fourmis/le-plessis-trevise) vers le plateau, [Champigny-sur-Marne](/fourmis/champigny-sur-marne), avec qui la ville partage le Bois-l’Abbé, et [Saint-Maur-des-Fossés](/fourmis/saint-maur-des-fosses), où se trouve la gare de La Varenne - Chennevières.' },
    { q: 'Comment demander un devis pour des fourmis à Chennevières-sur-Marne ?', a: 'Envoyez sur WhatsApp un cliché de la fourmi et de l’endroit où elle circule, ou composez le **07 68 07 72 19**. Nous reconnaissons l’espèce, évaluons la colonie et vous adressons par écrit un prix gratuit, qui ne vous lie pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_CHV,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Chennevières-sur-Marne : l’essentiel en 7 lignes',
      points: [
        '**Tarif** : appartement à partir de 120 € TTC ; maisons, terrains et commerces chiffrés gratuitement sur devis ([tarifs](/tarifs/fourmis)).',
        '**Quatre candidates** : Lasius niger au jardin, pharaon dans les immeubles chauffés, charpentière dans le bois mouillé, Tetramorium sous les pavés.',
        '**La colonne d’abord** : chaque piste est remontée jusqu’à l’orifice qu’elle utilise.',
        '**La reine en ligne de mire** : un gel professionnel retenu pour l’espèce et rapporté au nid.',
        '**Aucun aérosol** d’ici notre visite : la fourmilière n’en souffre pas, le gel si.',
        '**Un an de garantie** et un justificatif écrit pour votre gestionnaire ou l’inspection sanitaire.',
        '**Tous les jours**, y compris en soirée, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Mensurations des ouvrières, longévité des reines, rapidité d’un appât : nous puisons nos données chez des universités et dans des encyclopédies référencées plus bas. Pour aller plus loin sur la vie d’une colonie, voyez [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous ne savez pas exactement quel insecte vous envahit ? Notre [aide à l’identification](/identifier-nuisible) vous guide pas à pas, et la page [traitement des fourmis](/services/fourmis) présente toute notre démarche.',
    methodes: {
      titre: 'Fourmis à Chennevières-sur-Marne : nos méthodes, de l’appât au colmatage',
      intro: 'Procession noire dans une maison du coteau, pharaon nichée au Bois-l’Abbé, charpentières dans une cave du bourg : trois problèmes qui n’appellent pas la même riposte.',
      items: [
        { t: 'Un gel sur mesure', x: 'Certaines fourmis réclament du sucre, d’autres des protéines ou des lipides, et leurs goûts varient au fil des mois. Nous sélectionnons la formule correspondante, la déposons en microgouttes, et la colonie la partage jusqu’à la pondeuse.' },
        { t: 'L’action directe sur le nid', x: 'Sous un dallage, contre un muret ou au cœur d’une boiserie, un nid accessible fait l’objet d’un traitement localisé par notre intervenant **Certibiocide**, en appui du gel. Face à la charpentière, les galeries creusées dans le bois sont la cible principale.' },
        { t: 'Les accès bouchés', x: 'Seuils, appuis de fenêtre, traversées de câbles et de conduites : l’université du Kentucky invite à les fermer après avoir remonté la colonne. Nous en dressons la liste avec vous.' },
        { t: 'L’eau et la végétation', x: 'Un bois sec repousse la charpentière, une façade nue décourage les colonnes. Nous signalons fuites, chéneaux, paillis et arbustes à éloigner, en suivant les conseils de l’université de Californie.' },
        { t: 'Les fausses bonnes idées', x: 'Vaporiser les colonnes pendant que le gel travaille, ou enfumer la pièce avec un diffuseur : le répit est bref, et les fourmis reviennent par un autre chemin.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Chennevières-sur-Marne : pourquoi choisir notre société de désinsectisation',
      items: [
        { t: 'Un chiffrage clair', x: 'Appartement à partir de 120 € TTC, devis écrit et offert dans les autres cas.' },
        { t: 'Un diagnostic d’espèce', x: 'Sans nom précis, pas d’appât efficace : nous identifions avant de traiter.' },
        { t: 'Une cible : la colonie', x: 'Notre travail vise l’élimination de la colonie, et non quelques jours de tranquillité.' },
        { t: 'Des gestes maîtrisés', x: 'Techniciens Certibiocide, produits homologués, quantités minimes posées hors d’atteinte.' },
        { t: 'Une lecture du bâti', x: 'Pierre, boiseries, joints : nous vous expliquons par où la colonie a pu entrer.' },
        { t: 'Un suivi facile', x: 'Saint-Maurice n’est qu’à quelques kilomètres : repasser au bourg ou aux Bordes ne pose aucun problème.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Chennevières-sur-Marne : à faire, à éviter',
      faire: [
        'Mettre sous couvercle **sucre, confiture** et biscuits.',
        'Ne pas laisser la **gamelle** pleine entre deux repas.',
        'Observer la **colonne** et l’endroit où elle disparaît.',
        'Cadrer une ouvrière à côté d’une **pièce** de monnaie.',
        'Repérer d’éventuels **copeaux** ou fourmis à ailes.',
      ],
      eviter: [
        'Vaporiser la piste avec un **insecticide**.',
        'Déclencher un **diffuseur fumigène**.',
        'Récurer le trajet au **vinaigre blanc** la veille.',
        'Multiplier les **boîtes appâts** achetées en magasin.',
        'Combler le **trou d’accès** avant que nous l’ayons localisé.',
      ],
      note: 'Si les fourmis se concentrent dans la cuisine, notre article [fourmis dans la cuisine : comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aidera d’ici notre passage.',
    },
    tarifsIntro: 'À Chennevières-sur-Marne, trois éléments fixent le coût d’un traitement anti-fourmis : l’espèce, la superficie concernée et l’existence d’un jardin ou d’une terrasse. Vos photos suffisent pour établir le prix.',
    garantie: {
      titre: 'Chennevières-sur-Marne : que se passe-t-il si les fourmis reviennent ?',
      paras: [
        'Trois causes ressortent : une fourmilière voisine qui découvre un nouvel accès, une pièce de bois toujours humide où une charpentière se réinstalle, ou une pulvérisation faite trop tôt qui a tué les ouvrières avant qu’elles nourrissent la reine.',
        'Pendant **un an**, la réapparition de la même espèce dans les pièces traitées nous fait revenir pour constater et reprendre le traitement. Si la source se trouve dans les parties communes ou chez un voisin, notre rapport vous aide à faire réagir le syndic ou le bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences et établissements de Chennevières-sur-Marne : un plan anti-fourmis',
      intro: 'Fin 2015, Wikipédia recensait **1 601 établissements actifs** dans la commune, dont 72,0 % rattachés au commerce, aux transports et aux services divers. Chaque intervention professionnelle se conclut par un document écrit.',
      items: [
        { t: 'Cuisines professionnelles et commerces alimentaires', x: 'Passage après fermeture, gel éloigné des aliments, justificatif conforme aux exigences du règlement (CE) 852/2004.' },
        { t: 'Gestionnaires de résidences', x: 'Visite de chaque appartement signalé, puis des circulations communes, sans quoi la pharaon se replie ailleurs.' },
        { t: 'Zone d’activités et ateliers', x: 'Espèce identifiée, gel tenu à l’écart des stocks, travail en dehors des heures de production.' },
        { t: 'Écoles et équipements', x: 'Créneaux concertés, zéro pulvérisation, gel inaccessible, bilan écrit.' },
      ],
    },
    prevention: {
      titre: 'Chennevières-sur-Marne : tenir les fourmis à distance après notre passage',
      items: [
        { t: 'Colmater', x: 'Seuils, plinthes, passages de conduites : bouchez chaque interstice encore ouvert.' },
        { t: 'Dégager', x: 'Pas de paillis ni de jardinière contre les murs, pas de branche contre les vitres.' },
        { t: 'Assécher', x: 'Caves ventilées, chéneaux remis en état, bois pourri changé sans attendre.' },
        { t: 'Nettoyer', x: 'Miettes, fruits trop mûrs, poubelle ouverte : rien ne doit tenter une éclaireuse.' },
        { t: 'Surveiller', x: 'Au retour des beaux jours, un tour des seuils et des terrasses permet de repérer tôt une nouvelle colonne.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Chennevières-sur-Marne (94430) : notre société de désinsectisation en renfort, 7j/7',
      paras: [
        'Restaurant envahi à la veille d’une visite sanitaire, fourmis qui encerclent un berceau, ailés jaillissant d’une cloison : ces **urgences** sont prioritaires, en soirée comme le dimanche.',
        'Photo sur WhatsApp ou appel au **07 68 07 72 19** : un prix et un horaire vous sont donnés sans attendre. Notre **exterminateur** démarre de Saint-Maurice avec des gels pour chacune des quatre espèces décrites plus haut.',
      ],
    },
    mairieNote: 'À Chennevières-sur-Marne, quand des fourmis sortent des caves, des colonnes ou des halls d’une résidence, adressez-vous en premier au syndic ou au bailleur, par écrit. S’il reste silencieux et que l’hygiène de l’immeuble se dégrade, la mairie peut être saisie.',
  },
}

export default fiche
