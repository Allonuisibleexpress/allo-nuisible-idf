import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Gentilly (refonte du 19/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/gentilly.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94037', 'Gentilly')
const WIKI = wiki('Gentilly', 'Bièvre couverte et rouverte, quartiers, logement, voies rapides, transports, histoire industrielle, écoles, patrimoine')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Tours de la cité Frileuse, cités le long de l’A6b, maisons du Plateau, immeubles bâtis sur le lit couvert de la Bièvre : à Gentilly, la souris domestique ne manque pas d’adresses sur 1,18 km². Nous la traquons jusqu’à son nid, la capturons sur ses passages et bouchons chaque brèche de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Gentilly (94250) : entre périphérique, A6a et A6b, une petite commune où la souris vit sous les immeubles',
    paras: [
      'Gentilly réunit **19 963 habitants** sur **1,18 km²**, soit **16 906 habitants au km²** d’après l’Insee. Mitoyenne de Paris, la commune est enserrée par le **boulevard périphérique** au nord, l’**A6b** à l’est et, en partie, l’**A6a** à l’ouest (Wikipédia). Dans ce périmètre, **90,6 %** des logements sont des appartements. Pour une souris, peu importe le quartier : partout une cave, une gaine technique ou une colonne d’eau relie les étages, avec une cuisine au bout du trajet.',
      'Ce petit rongeur s’accommode d’un trou de **6 mm**, d’un reste de pain et d’un bout de carton à réduire en charpie. Il ne cherche pas de point d’eau, l’humidité de ce qu’il mange couvrant ses besoins, note l’université de Californie, et il s’écarte rarement de plus de **9 mètres** de son nid. Notre **société de dératisation** part de ce constat : si la souris se montre dans votre cuisine, son refuge est dans le mur, le meuble ou la gaine d’à côté. Le traitement vise ce refuge et ses accès, pas l’appartement entier au hasard.',
      'Nos équipes **Certibiocide** rejoignent Gentilly depuis **Saint-Maurice**, du lundi au dimanche, y compris après les heures de bureau. Quand l’animal emprunte les ouvrages souterrains de la Bièvre, c’est en général un rat : voyez alors la [dératisation à Gentilly](/deratisation/gentilly). Pour des insectes dans les gaines, consultez les [cafards à Gentilly](/cafards/gentilly) ; un logement encombré jusqu’au plafond relève d’abord d’un [nettoyage Diogène à Gentilly](/nettoyage-diogene/gentilly).',
    ],
  },
  chiffres: [
    { valeur: '16 906 hab/km²', texte: 'à Gentilly selon l’Insee : des immeubles serrés dont les caves, les colonnes et les gaines forment un réseau continu, que la souris parcourt sans jamais sortir à l’air libre.', source: GEO },
    { valeur: '90,6 %', texte: 'des logements gentilléens sont des appartements, pour 8,3 % de maisons (Wikipédia, 2020) : le traitement d’un logement isolé laisse en place les souris du sous-sol commun.', source: WIKI },
    { valeur: '6 mm', texte: 'd’ouverture suffisent à une souris domestique selon l’université de Californie, soit l’espace qui reste autour d’un tube de radiateur mal jointé, d’une prise descellée ou sous un bas de porte usé.', source: UC_IPM_SOURIS },
    { valeur: '2 à 3 ans', texte: 'C’est ce que peut vivre une souris logée dans un bâtiment ; en extérieur, elle passe rarement une année (Wikipédia). Un immeuble chauffé lui laisse le temps d’enchaîner les portées.', source: WIKI_HOUSE_MOUSE },
  ],
  quartiers: {
    titre: 'Souris à Gentilly : de la Bièvre rouverte au Plateau, cinq visages de la ville',
    intro: 'Wikipédia découpe Gentilly en huit quartiers : le centre-ville, la cité **Frileuse**, **Victor-Hugo**, **Reine-Blanche**, **Gabriel-Péri**, le **Chaperon-Vert**, puis deux secteurs pavillonnaires, le **Plateau** et le **Val-de-Bièvre**. Pour comprendre où vit la souris, nous retenons cinq paysages : la rivière rouverte, le cœur ancien sur la Bièvre couverte, les abords de la mairie, les cités au bord des voies rapides, les rues de maisons.',
    zones: [
      {
        nom: 'La Bièvre rouverte et le parc du Coteau',
        texte: 'Couverte sur toute la commune pendant des décennies, la **Bièvre** retrouve le jour sur un tronçon rouvert en **2022**, partagé avec Arcueil (Wikipédia), et le **parc du Coteau** l’accueille. En aval, son ancien lit passe sous la rue Gandilhon, l’avenue Raspail et le parc Picasso, dont les pelouses recouvrent la rivière. Berges et ouvrages enterrés relèvent plutôt du surmulot ; la souris domestique préfère les bâtiments riverains, chauffés et pleins de recoins. Face à des crottes, nous mesurons d’abord leur taille pour savoir lequel des deux rongeurs traiter.',
        photo: photoVille('gentilly', 'bievre.jpg', 'Le lit de la Bièvre, à l’air libre, au parc du Coteau de Gentilly', 'La **Bièvre rouverte** au parc du Coteau : le cours d’eau attire plutôt le rat, tandis que la souris s’installe dans les sous-sols tièdes des immeubles proches.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Bi%C3%A8vre_Parc_Coteau_Bi%C3%A8vre_-_Gentilly_(FR94)_-_2026-11-01_-_1.jpg'),
      },
      {
        nom: 'Saint-Saturnin et l’allée René-Cassin, le cœur ancien',
        texte: 'La rivière longeait l’**église Saint-Saturnin**, monument historique classé en 1989. De l’ancien pont de l’avenue Jean-Jaurès à la rue de la République, son lit couvert est devenu une promenade piétonne, l’**allée René-Cassin** ; des parapets de ponts subsistent rue de la Division-du-Général-Leclerc et rue de Verdun, et un dallage marque son tracé à l’arrière de maisons de l’avenue Raspail (Wikipédia). Dans ce vieux Gentilly, murs anciens, caves et soupiraux offrent des interstices au rongeur. Nous inspectons les soubassements à la lampe, puis colmatons au mortier les joints dégradés.',
        photo: photoVille('gentilly', 'allee-rene-cassin-promenade.jpg', 'Allée sablée entre une haie, une bande d’herbe et un mur de brique, avec un clocher au fond, allée René-Cassin à Gentilly', 'L’**allée René-Cassin**, tracée sur la Bièvre couverte : le long des vieux murs de brique, un joint creusé au ras du sol ouvre un chemin vers les caves.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gentilly_all%C3%A9e_Ren%C3%A9_Cassin_3.jpg'),
      },
      {
        nom: 'Autour de la mairie : gare RER et cité Frileuse',
        texte: 'Près de la **mairie** et de son campanile, le centre réunit services, commerces et la gare **Gentilly** du **RER B**. Tout près se dresse la **cité Frileuse**, surnommée cité des **4-Tours**, dont la rénovation urbaine, comme celle de son **marché**, figure parmi les projets étudiés à l’horizon 2030 (Wikipédia). Dans une tour, la souris emprunte les colonnes techniques d’un étage à l’autre et débouche dans les cuisines par les passages de tuyaux. Autour d’un marché, cageots et déchets alimentaires la nourrissent. Le traitement d’une tour se coordonne avec le gestionnaire, colonne par colonne.',
        photo: photoVille('gentilly', 'mairie.jpg', 'La mairie de Gentilly et son campanile', 'La **mairie de Gentilly** et son campanile : dans le centre, ce sont les colonnes techniques des tours qui servent d’escalier à la souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Gentilly_Val_Marne_8.jpg'),
      },
      {
        nom: 'Les cités au bord des voies rapides : Victor-Hugo, Reine-Blanche, Gabriel-Péri',
        texte: 'Le quartier **Victor-Hugo** occupe le nord-est ; la cité **Reine-Blanche** borde l’A6b côté est, et la cité **Gabriel-Péri**, le 162, la longe au sud-est. Cette autoroute a été recouverte par des travaux achevés en 2012. Le clocher de l’**église du Sacré-Cœur**, bâtie de 1933 à 1936 et ornée de quatre anges de bronze, surplombe le périphérique (Wikipédia). À partir des années 1950, les logements sociaux ont fait grandir la ville en hauteur. Dans ces résidences, la souris occupe caves, locaux à ordures et gaines, puis visite les logements d’une même cage. Bailleur ou syndic commandent un traitement de l’ensemble des parties communes, cage après cage.',
        photo: photoVille('gentilly', 'sacre-coeur.jpg', 'Le clocher de l’église du Sacré-Cœur de Gentilly au loin', 'Le **clocher du Sacré-Cœur**, au-dessus du périphérique : dans les grands ensembles voisins des voies rapides, le rongeur s’abrite au sous-sol et dans les locaux à ordures.', 'Jean-François Gornet from Paris, France', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:L%27%C3%A9glise_du_sacr%C3%A9_coeur_de_Gentilly,_Paris_2014.jpg'),
      },
      {
        nom: 'Maisons du Plateau et du Val-de-Bièvre',
        texte: 'La densification des années 1950 a épargné un secteur, le **plateau Mazagran**, quartier pavillonnaire à la limite de Montrouge, occupé plus tardivement que le reste de la ville (Wikipédia). Le **Plateau** et le **Val-de-Bièvre** restent essentiellement pavillonnaires, même si les maisons ne forment que **8,3 %** des logements. La souris y arrive au ras du sol : soupirail ouvert, garage dont la porte bâille, ventilation de vide sanitaire cassée, tuyau qui traverse un mur enterré. Graines pour oiseaux, composteur ou croquettes laissées dehors la fixent près de la façade. Chaque niveau est examiné avant toute pose, et le prix d’une maison s’établit sur devis.',
        photo: photoVille('gentilly', 'maisons-rue-champs-elysees.jpg', 'Façades de brique rose et toits de tuiles de deux maisons, rue des Champs-Élysées à Gentilly', 'Deux **maisons de brique rose** rue des Champs-Élysées : soupiraux, seuils de garage et grilles de ventilation sont les entrées que nous contrôlons sur ce type de façade.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_4-6_Rue_Champs_%C3%89lys%C3%A9es_-_Gentilly_(FR94)_-_2026-10-04_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Gentilly : quatre images pour la reconnaître, elle et ses traces',
    intro: 'Discrète, la souris domestique se déplace surtout après la tombée de la nuit et peu avant le lever du jour, avec une quarantaine de sorties quotidiennes au maximum (université du Nebraska). Il faut donc savoir lire ses indices. Ces quatre photos vous y aident ; pour un avis, envoyez-nous la vôtre sur WhatsApp.',
    items: [
      {
        nom: 'Un rongeur de poche, à longue queue',
        texte: 'Comptez **13 à 18 cm** du museau au bout de la queue, celle-ci mesurant à elle seule **7,5 à 10 cm** ; sur la balance, **11 à 30 grammes** (université de Californie, Wikipédia). Son saut atteint environ **25 cm** (université du Nebraska), assez pour gagner une étagère basse. Le doute est permis avec un jeune rat ; une photo nette le lève ([rat ou souris : les signes qui ne trompent pas](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : à Gentilly, on l’aperçoit surtout le soir, qui file le long d’une plinthe vers le dessous de l’évier.' },
      },
      {
        nom: 'Des crottes semées le long des murs',
        texte: 'Allongées, sombres, de **3 à 6 mm** : chaque animal en produit **50 à 75** en une journée, d’après l’université du Nebraska. En quelques nuits, un tiroir ou le dessus d’un placard en est parsemé. La leptospirose figure parmi les risques, Santé publique France comptant la souris au nombre de ses réservoirs ; l’université de Californie mentionne en plus **salmonellose** et **chorioméningite lymphocytaire**. Ces déjections se nettoient donc humides, jamais à sec.',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes de souris** et des pièces pour l’échelle : un cliché de ce type, envoyé depuis Gentilly, nous permet de confirmer le rongeur avant de venir.' },
      },
      {
        nom: 'Sachets entamés et nid de bourre',
        texte: 'Coin de paquet de riz grignoté, sac de croquettes percé, papier de cuisine effiloché, meuble fermé qui sent le musc : signe que la souris y fait ses provisions. Elle bâtit son nid de lambeaux de papier, d’isolant ou de tissu, derrière un tiroir, sous une baignoire, dans un carton de cave. Que faire tout de suite : [une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Le **fond d’un placard** parsemé de crottes : dans une cuisine gentilléenne, nous regardons aussi derrière le lave-linge et dans les coffrages.' },
      },
      {
        nom: 'Les interstices de façade et de cloison',
        texte: 'Une ouverture de **6 mm** lui suffit : traversée de canalisation sous l’évier, gaine électrique, grille de soupirail, porte de cave qui ne joint plus, mur de brique fissuré à sa base. Pour boucher, l’université du Nebraska conseille du **mortier**, un **treillis de cuivre**, de la **fibre d’acier inoxydable** ou une **grille aux mailles de 6 mm** ; l’université de Californie écarte la paille de fer, qui rouille ([les entrées des souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris blottie dans un interstice** : au Plateau comme au pied des tours, chaque fente de soubassement mérite un contrôle.' },
      },
    ],
  },
  local: {
    titre: 'Gentilly côté souris : passé ouvrier, ville de locataires, autoroutes et chantiers à venir',
    paras: [
      'Gentilly s’est industrialisée au XIXe siècle le long de la Bièvre : blanchisseries jusque vers 1930, tanneries jusque vers 1970, puis métallurgie, alimentation, imprimerie et fabrication de médicaments au milieu du XXe siècle (Wikipédia). L’habitat construit à la hâte était de piètre qualité, au point que les trois quarts de la population vivaient dans des logements insalubres jusqu’à la Seconde Guerre mondiale. De cette histoire restent des bâtiments d’âges mêlés, des caves anciennes et des réseaux remaniés : pour la souris, des recoins à foison. Le traitement commence donc toujours par un repérage des passages entre sous-sol et étages.',
      'La commune compte peu de propriétaires occupants : **22,3 %** en 2020 (24,1 % en 2015), quand le département en compte 44,8 %, et **6,6 %** de logements vacants (Wikipédia). La lutte contre la souris passe donc par les bailleurs, les syndics et les gestionnaires de résidences, qui décident du traitement des caves et des gaines. Côté locataire, le bon réflexe consiste à signaler tôt, par écrit, plutôt qu’à multiplier les granulés du commerce dans les placards.',
      'Les voies rapides façonnent la ville : sortie 1 de l’A6b, porte d’Italie, porte de Gentilly et poterne des Peupliers pour y entrer depuis Paris ; gare RER B au centre, ligne 14 qui s’arrête à Hôpital Bicêtre, à la frontière avec le Kremlin-Bicêtre, cinq lignes RATP et une navette Valouette (Wikipédia). Plusieurs chantiers sont étudiés pour 2030 : couverture des voies du RER, couverture de l’A6a, rénovation de Frileuse et de Reine-Blanche. Pour un commerce, évacuer chaque soir cartons et emballages retire au rongeur ses cachettes.',
      'Le climat, océanique altéré à l’hiver froid selon Météo-France, pousse à rechercher la chaleur d’un sous-sol ou d’une chaufferie. À l’abri, ses portées se succèdent : **5 à 10 par an**, chacune de cinq ou six souriceaux, après une gestation de **18 à 21 jours**, avec une maturité sexuelle vers **5 ou 6 semaines** (université de Californie). Deux souris installées dans une cave à l’automne peuvent ainsi former une colonie au printemps, faute de traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Gentilly (94250) : quatre temps, du message au rebouchage',
    etapes: [
      { t: 'Le chiffrage à distance', x: 'Par WhatsApp, une photo de crottes près d’une pièce, d’un sachet percé ou de l’animal ; par téléphone, le **07 68 07 72 19**. À partir de là, nous savons s’il s’agit d’une souris et chiffrons le traitement sans nous déplacer : **dès 120 € TTC** en appartement, devis gratuit pour une maison, un commerce ou des parties communes ([nos prix](/tarifs/deratisation)).' },
      { t: 'La traque du nid', x: 'À la torche, notre dératiseur remonte la traînée de crottes vers le refuge : socles de cuisine, dessous de baignoire, plinthes, coffrages de colonnes, faux plafonds, puis cave, local à ordures ou garage. Chaque brèche de 6 mm et plus est repérée et notée pour la suite.' },
      { t: 'Pièges et postes, là où elle passe', x: 'Sur chaque couloir repéré, des pièges à ressort ou connectés vont par paires, une paire tous les 3 mètres au maximum selon l’université de Californie. S’y ajoutent des plaques de glu contre les plinthes et des **postes d’appâtage sécurisés** sous clé, chargés d’un biocide professionnel lent. Pour éviter tout raticide, nous installons le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Boucher, vérifier, attester', x: 'Les brèches sont ensuite comblées : mortier, inox, cuivre ou grillage fin. Lors du contrôle, nous vérifions que plus aucune trace n’apparaît, et un second passage est programmé si besoin. Le traitement est garanti **un an** et donne lieu à une attestation utile au bailleur, au syndic ou aux services d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Gentilly (94250) : cinq cas tirés du terrain gentilléen',
    cas: [
      { t: 'Un appartement dans une tour de Frileuse', x: 'Crottes derrière le réfrigérateur en haut de la tour, grattements dans la gaine : la souris circule par la colonne technique. Nous traitons le logement, colmatons les traversées de tuyaux et transmettons un constat au gestionnaire pour que la colonne et la cave soient prises en charge.' },
      { t: 'La cave d’une résidence le long de l’A6b', x: 'Boxes encombrés de cartons, local à ordures mal fermé, crottes dans le couloir du sous-sol : postes numérotés sous clé, relevés à chaque passage, trappes et portes ajustées. Des crottes bien plus grosses désignent un rat : voyez la [dératisation à Gentilly](/deratisation/gentilly).' },
      { t: 'La maison du Plateau, du garage à la cuisine', x: 'Des crottes près du congélateur du garage, puis sur le plan de travail : la souris est passée par un soupirail ou sous la porte basculante, attirée par un sac de graines. Inspection du sous-sol aux combles, pièges sur ses trajets, aérations protégées par une grille fine, seuil de garage refait.' },
      { t: 'Une épicerie ou une boulangerie du centre', x: 'Sac de farine éventré, traces sur les étagères de la réserve : pour tout commerce qui manipule des denrées, le règlement européen 852/2004 exige un dispositif de lutte contre les nuisibles. Nous fournissons le plan, numérotons chaque poste, tenons le registre et délivrons l’attestation demandée lors d’un contrôle, en passant avant l’ouverture.' },
      { t: 'Le meublé loué à la nuitée', x: 'Un voyageur découvre une souris à son arrivée : elle s’est installée pendant que le logement était vide. Le traitement se cale entre deux réservations, les accès sont fermés et le propriétaire reçoit une attestation. Retour d’expérience : [une souris dans une location de courte durée](/blog/souris-airbnb-saint-maur-des-fosses).' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Gentilly : locataire, bailleur ou syndic, à qui revient la facture ?',
    paras: [
      'Avec **22,3 %** seulement de propriétaires occupants (Wikipédia), Gentilly est une ville de locataires. Leur protection repose sur la loi du 6 juillet 1989, dont l’article 6 interdit de louer un logement infesté de nuisibles ou de parasites ; selon service-public.fr, la décence d’un logement suppose l’absence d’animaux nuisibles. Si des souris sont là dès la remise des clés, écrivez au bailleur en joignant des photos datées.',
      'Caves, locaux à ordures, gaines techniques et parkings forment les parties communes. Leur dératisation est commandée par le bailleur ou le syndic, puis répercutée dans les charges locatives, ce que service-public.fr autorise.',
      'Propriétaire d’une maison du Plateau ou du Val-de-Bièvre, vous commandez et réglez seul ; commerçant, l’hygiène alimentaire vous oblige à documenter votre lutte contre les nuisibles. L’attestation que nous remettons décrit les accès trouvés, les pièces traitées et les dates. Les règles en détail : [qui paie les nuisibles, du locataire au syndic](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les souris à Gentilly ?', a: 'Pour un appartement, le traitement démarre **dès 120 € TTC**. Maison du Plateau, commerce ou sous-sol de résidence : nous chiffrons gratuitement, d’après vos photos ou sur place, et vous connaissez le prix avant que nous commencions ([nos prix](/tarifs/deratisation)).' },
    { q: 'Une souris aperçue en rentrant du travail : intervenez-vous en urgence à Gentilly ?', a: 'Oui : sept jours sur sept, en soirée comme le samedi et le dimanche. Dites-nous ce que vous avez vu, un nourrisson dans la pièce, des fils abîmés, un contrôle d’hygiène imminent, et nous vous proposons un horaire et un tarif.' },
    { q: 'Mon immeuble est posé sur le lit couvert de la Bièvre : faut-il craindre les souris de la rivière ?', a: 'La souris domestique ne dépend pas d’un cours d’eau : ses aliments lui apportent l’humidité nécessaire, selon l’université de Californie. Elle s’établit dans le bâti, caves, gaines, coffrages de cuisine. Les ouvrages souterrains de la Bièvre concernent davantage le rat, qui appelle un autre traitement.' },
    { q: 'Je vis au Chaperon-Vert : qui doit traiter les souris de nos caves ?', a: 'Le gestionnaire de votre résidence, que vous saisissez par écrit, photos à l’appui. Ce grand ensemble est partagé entre Arcueil et Gentilly (Wikipédia), mais ses caves restent des parties communes : leur traitement revient au bailleur ou au syndic, qu’on habite côté Arcueil ou côté Gentilly.' },
    { q: 'En haut d’une tour de Frileuse, d’où peut venir une souris ?', a: 'D’en bas, par l’intérieur de l’immeuble : elle grimpe à l’abri, dans les colonnes techniques et les gaines qui traversent la tour, depuis la cave ou le local à ordures. Elle entre dans l’appartement par un passage de canalisation mal calfeutré. Nous refermons ces points chez vous et alertons le gestionnaire pour la colonne.' },
    { q: 'Je tiens un stand ou une boutique près du marché de Frileuse : quelles précautions prendre ?', a: 'Évacuer cageots, épluchures et cartons dès la fin du marché, ne rien stocker à même le sol, fermer les conteneurs. Pour un commerce alimentaire s’ajoute l’obligation européenne (règlement 852/2004) d’organiser la lutte contre les nuisibles : nous posons et relevons les postes avant l’ouverture, et tenons le registre.' },
    { q: 'Ma maison du Plateau a un sous-sol et un jardin : où chercher les entrées ?', a: 'Commencez par le niveau le plus bas : soupiraux, garage, vide sanitaire, tuyaux traversant les fondations. Au jardin, la végétation plaquée contre la façade lui sert de couverture, de même qu’un tas de bois. Nous faisons le tour complet, puis fermons au grillage fin et au mortier.' },
    { q: 'Quels points vérifier dans une maison ancienne de l’avenue Raspail ?', a: 'Les joints des murs au ras du sol, les soupiraux, le seuil des portes de cave et les traversées de canalisations. Dans un bâti ancien, ces points s’usent et finissent par dépasser 6 mm : au-delà, un rongeur de cette taille passe (université de Californie). Nous les relevons un par un avant de les reboucher.' },
    { q: 'Je loue près de la gare RER de Gentilly : le propriétaire doit-il payer le traitement ?', a: 'Oui si les souris précèdent votre arrivée ou proviennent de l’immeuble : un bailleur doit louer un logement décent, sans nuisibles (loi de 1989, service-public.fr). Envoyez-lui un courrier avec photos. Quand l’origine est dans la cave ou les gaines, c’est à lui de mobiliser le syndic.' },
    { q: 'Une école ou une crèche de Gentilly signale des souris : comment intervenez-vous ?', a: 'La commune compte neuf écoles maternelles et élémentaires (Wikipédia, 2024). Pour un établissement accueillant des enfants, nous posons des postes verrouillés hors de portée ou un piège multicapture sans raticide, intervenons en dehors des heures d’accueil et remettons un rapport écrit après chaque passage.' },
    { q: 'Les voies rapides autour de Gentilly amènent-elles des souris ?', a: 'Pas directement : une souris s’éloigne rarement de plus de 9 mètres de son nid (université de Californie), elle ne voyage pas le long d’une autoroute. Celle de votre cuisine loge dans votre bâtiment, au sous-sol ou dans une gaine. C’est donc là que porte le traitement.' },
    { q: 'Comment reconnaître des crottes de souris ?', a: 'Fines, noires, longues de 3 à 6 mm, elles s’accumulent vite, à raison de 50 à 75 par animal et par jour selon l’université du Nebraska : bord des plinthes, tiroirs, arrière des appareils. Un rat laisse des crottes nettement plus volumineuses. Photographiez-en une à côté d’une pièce, nous identifions le rongeur à distance.' },
    { q: 'Faut-il désinfecter après le passage des souris, et comment ?', a: 'Oui, avec méthode. Ouvrez les fenêtres une demi-heure avant de commencer, enfilez des gants, mouillez crottes et urine avec une solution de Javel (1 part pour 9 parts d’eau) et patientez cinq minutes avant d’essuyer ; le papier part dans un sac fermé. C’est la marche à suivre des CDC américains, qui excluent aspirateur et balai ([leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Une souris peut-elle rendre malade ?', a: 'Le risque existe : Santé publique France la classe parmi les rongeurs qui hébergent la leptospirose, et l’université de Californie ajoute deux autres maladies à la liste. Ne touchez donc ni crottes ni cadavres sans gants.' },
    { q: 'Pourquoi ne pas simplement disperser des granulés achetés en magasin ?', a: 'Dispersés dans un placard, ils restent à portée des enfants et des animaux, et ne ferment aucun passage. Nos appâts sont enfermés dans des postes verrouillés, posés par des techniciens Certibiocide, et intégrés à un traitement complet, piégeage et rebouchage compris, sans quoi la place libérée est vite reprise.' },
    { q: 'Un répulsif électronique peut-il éloigner les souris de mon appartement ?', a: 'Pas de façon fiable : l’université de Californie juge les appareils à ultrasons peu utiles ([ce que valent les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)). Mieux vaut consacrer cet argent au rebouchage des accès.' },
    { q: 'Combien de passages pour se débarrasser des souris à Gentilly ?', a: 'Au minimum deux : la visite d’installation, où nous posons le matériel et commençons à boucher, puis un contrôle. Un piège peut fonctionner dès la première nuit, alors qu’un appât de poste demande plusieurs jours (université de Californie). Si l’activité persiste, un second passage est organisé si besoin.' },
    { q: 'Que faire d’une souris capturée vivante ?', a: 'Pas la peine de la relâcher au square : l’université de Californie indique qu’une souris lâchée à 800 mètres ou moins retrouve parfois sa route. À Gentilly, 800 mètres couvrent une bonne partie de la commune. Si vous choisissez un piège vivant, bouchez les entrées sans attendre.' },
    { q: 'Vos techniciens couvrent-ils les villes limitrophes de Gentilly ?', a: 'Oui : [Le Kremlin-Bicêtre](/souris/le-kremlin-bicetre), [Arcueil](/souris/arcueil), [Paris](/souris/paris), au nord du périphérique, et Montrouge, du côté du plateau Mazagran, dans les [Hauts-de-Seine](/souris/hauts-de-seine). Nous intervenons aussi dans tout le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Quelle garantie après votre passage, et comment demander un prix ?', a: 'Les lieux traités sont garantis **un an** : en cas de retour des souris, nous revenons constater et traiter. Pour un devis gratuit : WhatsApp avec une photo, ou le **07 68 07 72 19**. Un véhicule banalisé est possible sur demande, pour plus de discrétion.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Gentilly (94250) : les 7 points à connaître',
      points: [
        'Tarif appartement **dès 120 € TTC** ; devis gratuit pour une maison, une boutique ou une résidence ([nos prix](/tarifs/deratisation)).',
        '**9 logements sur 10** sont des appartements : le sous-sol commun pèse autant que la cuisine.',
        'Une **brèche de 6 mm** laisse passer une souris ; chacune est fermée une fois les captures obtenues.',
        'Le **nid se cache tout près**, 9 mètres au plus en général.',
        '**Caves et gaines** : au bailleur ou au syndic d’agir ; logement loué déjà infesté : au propriétaire.',
        '**Pièges, glu, postes sous clé** ou multicapture Ekomille sans raticide.',
        'Intervention **7j/7**, soirs et week-ends, Certibiocide, garantie d’un an, attestation.',
      ],
    },
    barometre: 'Dimensions, cycle de reproduction, crottes, rayon de déplacement : chaque donnée sur la souris citée ici est publiée par un organisme public ou universitaire (Nebraska, Californie, Santé publique France, CDC), les chiffres de la ville par l’Insee et Wikipédia. Méthodes : [lutte contre les souris en Île-de-France](/services/souris).',
    interventionNote: 'Notre intervention à la plaque engluée, photos à l’appui : [un appartement du 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Pour savoir où poser un piège de contrôle chez vous : [les bons emplacements](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Comment nous éliminons les souris à Gentilly : cinq outils complémentaires',
      intro: 'Une tour, une cave de résidence, une maison du Plateau et une boutique du centre ne réclament pas le même dispositif. Voici ce que nos dératiseurs combinent pour l’élimination des souris.',
      items: [
        { t: 'Le piégeage mécanique, classique ou connecté', x: 'Deux pièges côte à côte sur chaque trajet, une paire tous les trois mètres au plus. La version connectée prévient à chaque capture, ce qui évite de descendre au sous-sol pour rien.' },
        { t: 'La glu, en des points choisis', x: 'Des plaques couchées contre la paroi, sur le trajet exact du rongeur, contrôlées à chaque passage et toujours à l’écart des enfants et des animaux.' },
        { t: 'L’appât sous clé', x: 'Un poste verrouillé, que remplit un technicien **Certibiocide**, contient un biocide professionnel qui agit en différé : la solution des grands sous-sols et des locaux à ordures.' },
        { t: 'La capture multiple sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) attrape plusieurs rongeurs sans produit : utile près d’une école, d’un potager ou d’animaux domestiques.' },
        { t: 'La fermeture des accès', x: 'Grillage à mailles de 6 mm, mortier, fibre d’inox ou treillis de cuivre (université du Nebraska) : ce qui empêche la colonie suivante de s’installer.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de dératisation apporte à Gentilly : six engagements',
      items: [
        { t: 'Un devis avant de venir', x: 'Sur simple photo : dès 120 € TTC en appartement ; maisons, boutiques et copropriétés chiffrées sans frais.' },
        { t: 'Une méthode avant les produits', x: 'Nid, trajets, sources de nourriture : le traitement découle de ce que l’inspection a montré.' },
        { t: 'Une habilitation reconnue', x: 'Tous nos techniciens détiennent le Certibiocide, requis pour les biocides professionnels.' },
        { t: 'Des accès bouchés', x: 'Sans rebouchage, la place libérée attire d’autres souris : nous fermons ce que nous trouvons.' },
        { t: 'Un compte rendu écrit', x: 'Il liste zones traitées et brèches fermées, à remettre au bailleur, au syndic ou à un inspecteur.' },
        { t: 'Une équipe proche, même en urgence', x: 'Départ de Saint-Maurice, disponibilité 7j/7, véhicule banalisé à la demande.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Gentilly : à faire, à éviter',
      faire: [
        'Ranger les denrées sèches et les croquettes dans des **contenants rigides et fermés**.',
        'Sortir les **déchets** chaque soir et fermer la poubelle.',
        'Photographier **deux ou trois crottes** près d’une pièce de monnaie.',
        'Noter **dans quelle pièce et à quelle heure** vous l’entendez.',
        'Vider le meuble sous l’évier et dégager l’accès aux **coffrages** et à la cave.',
      ],
      eviter: [
        'Passer l’aspirateur sur des **crottes sèches**.',
        'Colmater les trous **trop tôt** : ils indiquent au technicien où passe la souris.',
        'Disperser des **granulés** dans les placards ou sous les meubles.',
        'Laisser **pain, fruits ou gamelles** à disposition pendant la nuit.',
        'Se reposer sur un **répulsif à ultrasons**.',
      ],
      note: 'Pour comprendre par où elle est arrivée : [les points d’entrée des souris](/blog/souris-par-ou-entrent-elles).',
    },
    tarifsIntro: 'À Gentilly, trois éléments font le prix : le lieu (tour, maison, boutique, sous-sol de résidence), le nombre de pièces touchées et la quantité de brèches à boucher. En appartement, dès 120 € TTC ; ailleurs, sur devis gratuit.',
    garantie: {
      titre: 'Les souris reviennent à Gentilly ? Notre garantie d’un an',
      paras: [
        'Un retour signale presque à chaque fois un passage resté ouvert : fente derrière un meuble encastré, gaine collective, cave voisine non traitée, soupirail oublié.',
        'Pendant un an après notre passage, tout retour sur les lieux couverts par le devis entraîne une nouvelle visite : recherche de l’entrée, reprise du traitement. Lorsque l’origine est collective, cave ou gaine, notre compte rendu appuie votre réclamation auprès du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles et résidences de Gentilly : un suivi souris sur mesure',
      intro: 'Chez un professionnel, la souris abîme stocks et câbles et met en jeu les contrôles d’hygiène.',
      items: [
        { t: 'Commerces de bouche et restaurants', x: 'Plan de lutte, postes numérotés, registre, attestation et visites en dehors du service, comme l’exige l’hygiène alimentaire.' },
        { t: 'Écoles, crèches et équipements', x: 'Dispositifs inaccessibles aux enfants, passages hors des heures d’accueil, rapport après chaque visite.' },
        { t: 'Bailleurs et syndics', x: 'Caves, locaux à ordures et colonnes techniques traités ensemble, compte rendu par cage d’escalier.' },
        { t: 'Bureaux et activités tertiaires', x: 'Dessus de faux plafonds, chemins de câbles et kitchenettes d’étage, traités le soir ou le week-end.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : comment éviter le retour des souris à Gentilly',
      items: [
        { t: 'Surveiller les ouvertures', x: 'Pied des murs, traversées de tuyaux, grilles de ventilation : toute brèche de 6 mm ou plus se rebouche aussitôt.' },
        { t: 'Ne rien laisser à grignoter', x: 'Boîtes fermées, miettes ramassées, gamelles rangées le soir, graines pour oiseaux loin de la façade.' },
        { t: 'Soigner les déchets', x: 'Sacs fermés, poubelle descendue chaque jour, local à ordures signalé au gestionnaire s’il déborde.' },
        { t: 'Alléger la cave', x: 'Cartons réduits au minimum, textiles rangés en caisses hermétiques sur rayonnages.' },
        { t: 'Garder un œil', x: 'Un piège de contrôle derrière l’électroménager ou au sous-sol signale tout retour dès les premières nuits.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Gentilly (94250) : un exterminateur 7j/7, soirs compris',
      paras: [
        'Bébé qui dort dans la pièce où la souris est passée, réserve de boutique souillée avant une inspection, gaine électrique entamée : nous traitons ces **urgences** avant le reste, en soirée et le week-end compris.',
        'Un appel au **07 68 07 72 19**, ou une photo sur WhatsApp, et nous fixons ensemble le créneau et le prix. Le technicien quitte Saint-Maurice avec de quoi piéger, appâter sous clé et colmater, pour que l’élimination démarre au premier rendez-vous.',
      ],
    },
    mairieNote: 'À Gentilly, le premier recours face aux souris d’un immeuble reste son gestionnaire, syndic ou bailleur. Si un logement voisin ou une parcelle délaissée entretient durablement le problème, les services d’hygiène de la ville peuvent être informés.',
  },
}
export default fiche
