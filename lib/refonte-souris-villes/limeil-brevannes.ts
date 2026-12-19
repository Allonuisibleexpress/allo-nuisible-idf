import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Limeil-Brévannes (refonte du 19/12/2026). Faits sur la ville : infos.py, dossier
// maquettes/outils/derat-blocs/dossiers/limeil-brevannes.txt (extrait Wikipédia) et, pour les chiffres laissés en blanc dans
// l’extrait, l’article Wikipédia de la commune (parc Léon-Bernard 2,5 ha, coulée verte 2 km, 1 777 arbustes, forêt de la
// Grange 110 ha soit 18 % du territoire, 16 km de Notre-Dame) ; lac des Grands-Champs, chemin de la Tétière : photos.
// Écartés : entreprises citées par Wikipédia, camp de 1942 et personnalités, quartiers Ballastières et Plage bleue (non décrits).
// Voisines dites limitrophes : Créteil (dossier creteil) et Villecresnes (dossier villecresnes). Boissy-Saint-Léger citée
// comme reliée par la coulée verte ; Valenton et Villeneuve-Saint-Georges comme reliées par le Câble 1 (sans les dire limitrophes).
// Photos : 5 inédites pour la ville (église Saint-Martin 2026, chapelle Émile-Roux, parc de La Végétale, allée de l’écoquartier,
// lac des Grands-Champs) ; aucune déjà prise par les pages cafards et chenilles.
const GEO = geo('94044', 'Limeil-Brévannes')
const WIKI = wiki('Limeil-Brévannes', 'toponymie, histoire, hôpital Émile-Roux, parcs, coulée verte, forêt de la Grange, Câble 1, bus, routes, climat')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Vieilles maisons du plateau autour de l’église Saint-Martin, parc arboré de l’hôpital Émile-Roux dans la plaine, logements neufs des Temps Durables, rues de pavillons qui butent sur la lisière de la Grange : ici, la souris domestique change d’adresse sans changer d’habitudes. Nous retrouvons son nid, la capturons sur son chemin et murons les brèches de 6 mm qu’elle utilise.',
  societe: {
    titre: 'Société de dératisation à Limeil-Brévannes (94450) : un bourg perché, un hameau de plaine et la souris entre les deux',
    paras: [
      'Avec **27 406 habitants** répartis sur **6,95 km²** (Insee), Limeil-Brévannes se trouve à environ 16 km de Notre-Dame de Paris. Son nom raconte déjà sa géographie, d’après Wikipédia : **Limeil**, le « village de l’orme », occupe la hauteur ; **Brévannes**, le « ruisseau du castor », s’étendait dans une plaine autrefois marécageuse. Les deux se sont unis entre 1790 et 1794. La commune associe aujourd’hui un vieux centre, un grand domaine hospitalier, un écoquartier, des immeubles collectifs, des rues de maisons et une forêt qui couvre près d’un cinquième du territoire.',
      'La souris grise s’accommode de chacun de ces décors. Elle se faufile par un jour de **6 mm**, bourre son nid de papier en charpie, de laine minérale ou de vieux textile, et puise l’eau qu’il lui faut dans ce qu’elle grignote, sans chercher de flaque (université de Californie). Comme elle ne s’aventure guère au-delà de **9 mètres** autour de son abri, une souris vue dans votre cellier vit forcément tout près : sous un plan de travail, dans un doublage, au fond du garage. Notre **société de dératisation** commence donc par la recherche du gîte, et le traitement n’est arrêté qu’ensuite.',
      'Partis de **Saint-Maurice**, nos intervenants titulaires du **Certibiocide** se déplacent tous les jours de la semaine, dimanche compris, jusqu’en soirée. Les surmulots des talus et des jardins ont leur page, [dératisation à Limeil-Brévannes](/deratisation/limeil-brevannes) ; les blattes des immeubles, la leur, [cafards à Limeil-Brévannes](/cafards/limeil-brevannes). Dans un logement saturé d’objets où les rongeurs trouvent un abri à chaque recoin, un [nettoyage Diogène à Limeil-Brévannes](/nettoyage-diogene/limeil-brevannes) précède parfois le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '3 945 hab/km²', texte: 'à Limeil-Brévannes selon l’Insee : une densité de ville, mais répartie entre maisons à jardin, petits collectifs et grands espaces verts.', source: GEO },
    { valeur: '110 ha', texte: 'de forêt de la Grange sur la commune, soit 18 % du territoire d’après Wikipédia : une lisière boisée où vivent des souris qui visitent garages et abris de jardin voisins.', source: WIKI },
    { valeur: '800 m', texte: 'à peu près : en deçà de cette distance, une souris remise en liberté sait regagner son point de départ, note l’université de Californie. Inutile de la déposer au bout de la rue.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'de hauteur franchis d’un saut, selon les observations publiées par l’université du Nebraska : perron, bac à compost ou seuil de garage ne l’arrêtent pas.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Limeil-Brévannes : du plateau aux Grands-Champs, cinq secteurs à surveiller',
    intro: 'Le **parc Léon-Bernard**, 2,5 hectares ouverts au public depuis le printemps 2008, fait le lien entre le plateau et la plaine (Wikipédia). Autour de lui, cinq ensembles abritent la souris chacun à sa façon.',
    zones: [
      {
        nom: 'Le plateau et le vieux Limeil',
        texte: 'Sur la hauteur, autour de l’**église Saint-Martin**, dont la tour-clocher a retrouvé sa forme d’origine lors de travaux en 1965 (Wikipédia), le vieux bourg aligne murs de moellons, ruelles et maisons anciennes. Ce bâti a ses faiblesses propres : mortier fatigué au pied des façades, soupiraux sans grille, planchers en bois qui laissent des vides, greniers encombrés. La souris entre par le bas, s’installe dans un mur creux ou sous un plancher, puis descend le soir vers la cuisine. Ici, le traitement passe par un tour complet de la maison, cave comprise, et par un rejointoiement des fissures repérées.',
        photo: photoVille('limeil-brevannes', 'eglise-saint-martin-2026.jpg', 'Le clocher et le chevet de l’église Saint-Martin, sur le plateau de Limeil-Brévannes', 'Le clocher de l’**église Saint-Martin**, sur le plateau : dans les maisons anciennes qui l’entourent, une souris profite du moindre joint de pierre dégradé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Martin_-_Limeil-Br%C3%A9vannes_(FR94)_-_2026-05-08_-_1.jpg'),
      },
      {
        nom: 'Brévannes, la plaine et le domaine Émile-Roux',
        texte: 'Dans la partie basse de la commune, l’**hôpital Émile-Roux**, établissement de l’AP-HP tourné vers la gériatrie, occupe l’ancien domaine du château de Brévannes, acquis par l’Assistance publique en 1883 puis agrandi par étapes, en 1886, 1891 et 1907 ; le château est classé monument historique depuis 1980 (Wikipédia). Le hameau de Brévannes se trouvait au nord-est de l’hôpital. Grands arbres, pelouses, pavillons anciens et cuisines collectives : un tel site attire la souris des deux côtés de ses murs. Pour les maisons qui bordent le parc, le traitement porte sur les grilles de vide sanitaire, les portes de garage et les abris de jardin.',
        photo: photoVille('limeil-brevannes', 'chapelle-emile-roux.jpg', 'La chapelle en pierre du domaine de l’hôpital Émile-Roux', 'La **chapelle de l’hôpital Émile-Roux** : autour du domaine, pelouses et grands arbres hébergent des souris qui testent les seuils des maisons riveraines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chapelle_H%C3%B4pital_%C3%89mile_Roux_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Téléphérique et parc : le secteur de La Végétale',
        texte: 'Le téléphérique **Câble 1** relie Limeil-Brévannes, Valenton et Villeneuve-Saint-Georges à la station Pointe du Lac du métro 8 ; il s’arrête dans la commune à **Limeil-Brévannes Plage Bleue** et à **La Végétale Fontaine Saint-Martin** (Wikipédia). Sous ses câbles, le parc de La Végétale déroule allées plantées et pelouses. Pour une souris, l’intérêt tient moins aux massifs qu’aux immeubles voisins : locaux poubelles, caves, parkings, gaines où elle passe l’hiver au chaud. Une copropriété qui signale des crottes dans un hall a tout intérêt à faire inspecter le sous-sol dans la foulée.',
        photo: photoVille('limeil-brevannes', 'parc-vegetale.jpg', 'Allées plantées et pelouse sous les câbles du téléphérique Câble 1 à La Végétale, Limeil-Brévannes', 'Le parc de **La Végétale**, sous les câbles du téléphérique : les massifs nourrissent la souris, les sous-sols des résidences proches lui servent de quartier d’hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_V%C3%A9g%C3%A9tale_-_Limeil-Br%C3%A9vannes_(FR94)_-_2025-12-18_-_3.jpg'),
      },
      {
        nom: 'Temps Durables, l’écoquartier',
        texte: 'Wikipédia présente les **Temps Durables** comme l’écoquartier de la ville. Des logements récents n’empêchent pas une souris de s’installer : elle y profite de fourreaux électriques non obturés, de bouches de ventilation, de joints de dilatation, de locaux à vélos ou à poubelles où s’entassent cartons et emballages. Dans un appartement neuf, la première trace apparaît en général sous l’évier ou derrière le lave-vaisselle, là où les canalisations traversent la cloison. Le traitement consiste alors à piéger dans le logement et à fermer ces traversées au mortier ou au treillis métallique.',
        photo: photoVille('limeil-brevannes', 'ecoquartier-temps-durables.jpg', 'L’allée Blaise-Cendrars dans l’écoquartier des Temps Durables à Limeil-Brévannes', 'L’allée Blaise-Cendrars, dans l’**écoquartier des Temps Durables** : un bâtiment récent reste ouvert à la souris tant qu’une traversée de gaine n’est pas rebouchée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Blaise_Cendrars_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Pavillons, haies et lac des Grands-Champs',
        texte: 'Autour du **lac des Grands-Champs**, plan d’eau bordé de roseaux, des maisons à toits de tuiles s’alignent avec leurs jardins (photo Wikimedia) ; ailleurs, des chemins comme celui de la **Tétière** filent entre deux haies. C’est le Limeil-Brévannes de la souris des champs devenue souris des maisons : elle passe la belle saison dans les haies et les tas de bois, puis rejoint garage, sous-sol ou vide sanitaire. Nous contrôlons le pied des façades, les bouches d’aération et les traversées de canalisations, puis posons un grillage à maille de 6 mm là où la grille d’origine est trop large.',
        photo: photoVille('limeil-brevannes', 'lac-grands-champs.jpg', 'Plan d’eau bordé de roseaux et maisons à toits de tuiles au lac des Grands-Champs à Limeil-Brévannes', 'Le **lac des Grands-Champs** et ses maisons à toits de tuiles : haies, jardins et garages forment un chemin continu jusqu’aux cuisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_Grands_Champs_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Limeil-Brévannes : quatre images pour lever le doute',
    intro: 'La souris domestique se montre peu le jour : ses pointes d’activité tombent au crépuscule et dans les dernières heures de la nuit, et ses sorties peuvent atteindre la quarantaine quotidienne (université du Nebraska). Que vous habitiez une maison du plateau ou un deux-pièces des Temps Durables, vous la repérerez d’abord à ses indices.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Petite, grise, oreilles larges : de **13 à 18 cm** queue incluse (celle-ci compte pour **7,5 à 10 cm**), et un poids plume de **11 à 30 g**, selon l’université de Californie et Wikipédia. Elle escalade un crépi rugueux, bondit à environ **25 cm** et franchit une brèche de **6 mm**, rapporte l’université du Nebraska. Ne la confondez pas avec un raton : [rat ou souris, faire la différence](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** au sol : c’est elle qui file le long des plinthes, dans un pavillon des Grands-Champs comme dans un logement neuf.' },
      },
      {
        nom: 'Les crottes',
        texte: 'Allongées, noires, de **3 à 6 mm** : chaque souris en laisse entre **50 et 75** au quotidien, indique l’université du Nebraska. On les trouve en chapelet au bas des murs, derrière le four, sur l’étagère du cellier ou sur un carton de cave. Ni balai ni aspirateur : Santé publique France classe la souris parmi les porteurs possibles de la **leptospirose**, et l’université de Californie évoque aussi **salmonellose** et **chorioméningite lymphocytaire** ([les crottes de rongeurs, mode d’emploi](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes de souris** auprès de pièces de 10 et 20 centimes : l’échelle qui nous permet d’identifier le rongeur à distance.' },
      },
      {
        nom: 'Les dégâts au fond des placards',
        texte: 'Sachet de farine troué, boîte de croquettes entamée par un coin, confettis de papier, **odeur musquée** persistante : la souris a trouvé un garde-manger. Son nid, une boule lâche de fibres déchiquetées (papier, laine de verre, tissu), se cache au fond d’un meuble bas, sous une baignoire, dans un carton de garage ou un sac de vêtements oublié.',
        photo: { ...PH_PLACARD, legende: 'Au ras d’une cloison, un fond de placard constellé de **crottes** : chez vous, nous regardons d’abord là, puis derrière le réfrigérateur.' },
      },
      {
        nom: 'Les interstices de façade',
        texte: 'Le moindre jour de **6 mm** lui sert d’entrée : joint de pierre creusé, grille de vide sanitaire abîmée, porte de garage qui ne touche plus le sol, fourreau qui perce un mur, trou laissé par une ancienne évacuation. L’université du Nebraska préconise de les combler avec du **cuivre en treillis**, de l’**inox en fibre**, un **grillage** dont la maille ne dépasse pas 6 mm, ou du **mortier** ([les chemins qu’emprunte une souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Tapie dans l’angle d’un mur et d’un rocher, une **souris** attend la nuit : sur le plateau, chaque fissure de soubassement mérite un coup de lampe.' },
      },
    ],
  },
  local: {
    titre: 'Limeil-Brévannes vue par une souris : lisières, jardins, hiver et circulation',
    paras: [
      'La **forêt de la Grange**, partie du massif de l’Arc Boisé, occupe 110 hectares de la commune et se prolonge par le bois de Granville (Wikipédia). Depuis cette lisière, la **coulée verte** de 2 km, créée en 2000 sur le tracé de l’ancienne ligne ferroviaire reliant Paris-Bastille à Marles-en-Brie, file vers Boissy-Saint-Léger, raccordée à la coulée régionale Tégéval. Ces rubans de végétation sont des couloirs pour la petite faune, souris comprises. Les maisons qui les bordent voient arriver les rongeurs par le jardin : abri à outils, tas de bûches, composteur, puis garage et cave.',
      'Dans les quartiers plus denses, le parc urbain **Saint-Martin**, planté de 1 777 arbustes et 182 arbres avec un belvédère tourné vers Paris et la plaine de Créteil (Wikipédia), voisine avec des immeubles collectifs. Là, la souris vit surtout à l’intérieur : caves, locaux poubelles, gaines techniques. Le traitement d’un appartement isolé tient rarement si le sous-sol reste peuplé ; nous proposons au gestionnaire une inspection des parties communes en même temps que la visite du logement.',
      'Météo-France range la commune, qui accueille d’ailleurs une station météorologique, dans un climat océanique altéré, peu pluvieux, à l’hiver froid (Wikipédia). Le froid pousse la souris vers les murs chauffés. Une fois au sec, rien ne la freine : la femelle porte ses petits **18 à 21 jours**, met bas **5 à 10 fois** dans l’année, cinq ou six souriceaux à chaque fois, et ces jeunes se reproduisent dès **5 ou 6 semaines** (université de Californie). Dehors, sa vie ne dure pas un an ; sous un toit, elle atteint deux à trois ans (Wikipédia). Une souris entrée en novembre par un garage peut donc fonder une colonie avant le retour des beaux jours.',
      'Enfin, la commune est un carrefour routier : routes nationales 19 et 406, départementales 101, 136, 204, 205 et 229, lignes de bus vers la gare RER A de Boissy-Saint-Léger, Créteil-Pompadour et Villeneuve-Saint-Georges (Wikipédia). Livraisons, colis et marchandises circulent jusqu’aux commerces et aux entrepôts. Une palette ou un carton stocké des semaines dans une réserve peut héberger une souris : vérifier les colis à réception et ranger sur étagères en métal limite ce risque, et facilite le traitement s’il devient nécessaire.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Limeil-Brévannes (94450) : de la première photo au dernier trou bouché',
    etapes: [
      { t: 'Un prix avant de bouger', x: 'Une image de crotte ou de paquet grignoté par WhatsApp, ou un appel au **07 68 07 72 19**, et nous identifions le rongeur. Le tarif suit, sans déplacement : le traitement d’un appartement part **dès 120 € TTC**, tandis que maisons, commerces et copropriétés reçoivent un devis gratuit ([la grille](/tarifs/deratisation)).' },
      { t: 'Une visite de fond en comble', x: 'Les crottes servent de fil conducteur jusqu’au nid : dessous des meubles bas, doublages, garage, vide sanitaire, combles, cave. Autour d’une maison, notre dératiseur longe les façades pour repérer soupiraux, grilles et traversées de gaines ; en immeuble, il relève les colonnes et les trappes qui desservent les étages.' },
      { t: 'Pièges, glu et boîtiers', x: 'Les pièges, mécaniques ou connectés, travaillent en binôme et ne sont jamais espacés de plus de 3 mètres (université de Californie). Des plaques engluées s’ajoutent le long des plinthes empruntées ; si le cas l’exige, des **postes d’appâtage sécurisés**, verrouillés, reçoivent un biocide à usage professionnel. Option sans raticide : le [multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Fermer, revenir, attester', x: 'Après les prises, chaque brèche disparaît sous le mortier, le cuivre, l’inox ou un grillage fin. Une visite de contrôle s’assure qu’aucune souris ne se fait plus prendre, puis un second passage a lieu si besoin. Une **attestation** détaillée vous est remise, et nous garantissons le traitement un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Limeil-Brévannes (94450) : les situations que l’on nous décrit',
    cas: [
      { t: 'Le pavillon en bordure de forêt', x: 'D’abord quelques crottes au garage, quinze jours plus tard sur le plan de travail : venue de la haie et du bûcher, la souris passe par un bas de porte usé ou une grille de vide sanitaire. Traitement au garage et en cuisine, grilles doublées, barre de seuil posée sous la porte.' },
      { t: 'La maison ancienne du vieux Limeil', x: 'Grattements dans un plafond en bois, crottes au grenier : la souris a élu domicile dans un plancher ou un mur creux, et descend le soir vers la cuisine. Pièges au grenier et sur les passages, rejointoiement des fissures du soubassement, grille fine posée sur le soupirail.' },
      { t: 'L’appartement neuf des Temps Durables', x: 'Une souris sous l’évier quelques mois après l’emménagement : elle a suivi une traversée de canalisation laissée ouverte. Traitement du logement par piégeage, colmatage des percements, puis signalement au gestionnaire pour vérifier les gaines des parties communes.' },
      { t: 'La résidence près des stations du Câble 1', x: 'Crottes dans le local poubelles et dans les caves : postes verrouillés numérotés dans le sous-sol, relevés à chaque visite, puis fermeture des passages de gaines vers les étages. Des crottes d’un centimètre et plus désignent un rat, à traiter sur notre page [dératisation à Limeil-Brévannes](/deratisation/limeil-brevannes).' },
      { t: 'La cuisine d’un commerce ou d’une restauration collective', x: 'Pour toute entreprise du secteur alimentaire, le règlement (CE) 852/2004 rend obligatoire une lutte organisée contre les nuisibles. Chez vous, cela se traduit par un plan des postes, un cahier de relevés et une attestation pour l’inspecteur, avec des passages calés en dehors du service.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Limeil-Brévannes : propriétaire, locataire ou copropriété, qui règle ?',
    paras: [
      'Le locataire n’a pas à supporter une infestation antérieure à son arrivée : la loi du 6 juillet 1989 (n° 89-462) oblige en son article 6 le bailleur à délivrer un logement sans espèces nuisibles ni parasites, et service-public.fr compte l’absence d’animaux nuisibles parmi les critères du logement décent. Écrivez au propriétaire dès les premières traces, photos datées jointes.',
      'Dans un immeuble, caves, locaux poubelles, parkings et gaines sont des espaces communs : c’est au syndic ou au bailleur d’en commander la dératisation, une dépense que service-public.fr range dans les charges récupérables. Mieux vaut alerter gestionnaire et voisins pour que tout le bâtiment soit traité, et pas un seul logement.',
      'Dans une maison individuelle, la décision vous revient ; dans un commerce de bouche, la preuve écrite des mesures prises est indispensable. Le détail : [nuisibles : ce que paient locataire, bailleur et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour traiter un appartement envahi par les souris à Limeil-Brévannes ?', a: 'Le traitement d’un appartement commence **dès 120 € TTC**, que vous habitiez un studio près du parc Saint-Martin ou un logement des Temps Durables. Pour une maison avec sous-sol, une boutique ou les parties communes d’une résidence, nous établissons un devis gratuit, à partir d’une photo ou d’une visite, et vous le validez avant que nous intervenions ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Un samedi soir, une souris dans la chambre des enfants : venez-vous en urgence à Limeil-Brévannes ?', a: 'Oui, notre équipe tourne tous les jours, soirées et fins de semaine incluses. Chambre d’enfant, cuisine de restaurant à la veille d’un contrôle, fils grignotés près du tableau : un appel ou un message WhatsApp suffit pour obtenir un horaire et un prix.' },
    { q: 'Ma maison longe la forêt de la Grange : les souris viennent-elles du bois ?', a: 'Une partie peut en venir : la lisière abrite des rongeurs qui explorent jardins, abris et garages voisins. Point d’eau inutile pour elle, sa nourriture l’hydrate (université de Californie) : c’est la tiédeur du garage et les provisions de la cuisine qui la retiennent. Éloignez bûches et composteur de la façade et grillagez soupiraux et grilles d’aération.' },
    { q: 'J’habite le long de la coulée verte : faut-il s’attendre à des souris ?', a: 'Ce ruban de végétation sur l’ancienne voie ferrée sert de couloir à la petite faune. Il n’y a pas lieu de s’alarmer, mais de verrouiller la maison : seuil de garage étanche, grilles de vide sanitaire en bon état, graines pour oiseaux rangées le soir.' },
    { q: 'Maison ancienne dans le vieux Limeil : quels sont les points d’entrée des souris ?', a: 'Le soubassement d’abord : joint de moellon creusé, soupirail sans grillage, porte de cave déformée, ancienne évacuation hors d’usage ; le grenier ensuite, si une branche touche le toit. Notre technicien inspecte chaque façade à la torche, puis comble ces brèches au mortier ou avec un treillis de métal.' },
    { q: 'Je vis près du domaine Émile-Roux : le parc attire-t-il les souris ?', a: 'Un grand parc arboré offre couvert et nourriture à la petite faune, et les maisons voisines en sont les premières étapes. Surveillez bas de portes et grilles ; au premier signe dans le garage ou la cuisine, piégeage ciblé et colmatage suffisent.' },
    { q: 'Logement neuf aux Temps Durables et déjà une souris : est-ce possible ?', a: 'Oui, par une traversée laissée ouverte : fourreau électrique, passage de canalisation sous l’évier, bouche de ventilation, joint entre deux matériaux. Un bâtiment récent n’est étanche que si ces percements sont obturés. Nous obturons ceux de votre appartement et transmettons au gestionnaire la liste de ceux qui relèvent des parties communes.' },
    { q: 'Des crottes dans les caves de ma résidence près de La Végétale : qui prévenir ?', a: 'Le syndic ou le bailleur, par écrit, photos jointes : les caves sont des parties communes. De votre côté, surélevez cartons et vêtements stockés et mettez les denrées en boîtes. Si le sous-sol n’est pas traité dans son ensemble, les rongeurs regagnent les étages par les gaines.' },
    { q: 'Mon abri de jardin aux Grands-Champs est rempli de crottes : que faire ?', a: 'Rangez graines, semences et croquettes dans des bidons fermés, surélevez ce qui traîne au sol et bouchez les fentes de plus de 6 mm avec un grillage fin. La paille de fer, elle, s’oxyde vite à l’extérieur. Si les traces gagnent le garage ou la maison, un piégeage s’impose.' },
    { q: 'Commerce de bouche à Limeil-Brévannes : que dit la réglementation sur les souris ?', a: 'Le règlement (CE) 852/2004 demande à chaque professionnel de l’alimentation d’organiser sa lutte contre les nuisibles et d’en conserver la preuve. Postes numérotés, relevés consignés, attestation pour l’inspecteur : nous assurons ce suivi en dehors de vos heures d’ouverture.' },
    { q: 'Peut-on relâcher une souris prise vivante en forêt de la Grange ?', a: 'Ce serait peine perdue : l’université de Californie signale qu’en deçà de 800 mètres environ, une souris libérée peut retrouver son chemin, et la forêt est cernée de maisons. Le piège vivant ne vaut que si les accès sont murés juste derrière.' },
    { q: 'Les petites crottes noires du cellier viennent-elles d’une souris ?', a: 'Une taille de 3 à 6 mm, un alignement au pied des murs ou au fond des étagères, une quantité qui augmente vite (50 à 75 par animal et par jour selon l’université du Nebraska) : tout l’indique. Les crottes de rat dépassent le centimètre. Une photo avec une pièce nous permet de confirmer.' },
    { q: 'Des bruits la nuit dans le plafond ou la cloison : est-ce une souris ?', a: 'Probablement. L’animal bouge surtout en début et en fin de nuit, avec jusqu’à 40 sorties quotidiennes d’après l’université du Nebraska, et la laine isolante d’un faux plafond lui fait un nid douillet. Nous localisons les points où elle émerge et y plaçons les pièges ([une souris dans les murs ou les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Comment nettoyer des crottes de souris sans se mettre en danger ?', a: 'Les centres américains de contrôle des maladies conseillent d’ouvrir les fenêtres une demi-heure, de porter des gants, d’asperger les crottes d’eau de Javel coupée d’eau (un volume de Javel pour neuf d’eau), d’attendre cinq minutes et de ramasser au papier absorbant, jeté ensuite dans un sac noué. Le balai et l’aspirateur sont à proscrire ([se protéger de la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Une souris peut-elle provoquer un incendie dans ma maison ?', a: 'C’est un risque cité par l’université de Californie, car la souris entame la gaine des câbles. Lors de la visite, nous signalons les fils endommagés dans les combles, le garage ou derrière l’électroménager, pour une vérification par un électricien.' },
    { q: 'Les répulsifs à ultrasons fonctionnent-ils contre les souris ?', a: 'Très peu, d’après l’université de Californie ([ultrasons contre rongeurs : notre avis](/blog/ultrasons-anti-rongeurs-efficaces)). Ce qui marche : supprimer la nourriture accessible, piéger sur les trajets et boucher les entrées avec des matériaux qui ne rouillent pas, comme le cuivre, l’inox ou le mortier.' },
    { q: 'Faut-il des semaines pour se débarrasser des souris d’une maison ?', a: 'Pas forcément. Une maison où la souris vient d’entrer se règle plus vite qu’une colonie installée depuis l’automne. Le piège mécanique agit dès qu’une souris s’y présente ; l’appât d’un poste demande plusieurs jours (université de Californie). La visite de contrôle confirme qu’il n’y a plus de prises, un second passage complète si besoin, et les trous bouchés ferment la porte aux suivantes.' },
    { q: 'En attendant le technicien, où placer un piège ?', a: 'Le long d’un mur, à l’endroit où les crottes se concentrent, jamais au centre d’une pièce, et à l’écart des enfants comme des animaux. Notre guide : [bien placer un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Travaillez-vous aussi autour de Limeil-Brévannes ?', a: 'Oui. Limeil-Brévannes touche [Créteil](/souris/creteil) au nord-ouest et [Villecresnes](/souris/villecresnes) au sud ; la coulée verte la relie à [Boissy-Saint-Léger](/souris/boissy-saint-leger) et le Câble 1 à [Valenton](/souris/valenton) et [Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges). Nous couvrons tout le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Garantie et devis : comment cela se passe-t-il ?', a: 'Un an de garantie sur les pièces traitées : si les souris réapparaissent, nouvelle visite et nouveau traitement. Pour le prix, téléphonez au **07 68 07 72 19** ou envoyez une photo sur WhatsApp ; nous venons en voiture banalisée si vous le préférez.' },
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
      titre: 'Souris à Limeil-Brévannes (94450) : le résumé en sept lignes',
      points: [
        '**Le traitement d’un appartement : dès 120 € TTC** ; maisons, boutiques et résidences sur devis gratuit ([tarifs](/tarifs/deratisation)).',
        '**Une brèche de 6 mm** laisse passer une souris : nous murons chacune après les captures.',
        '**Le nid se cache près de vous**, dans un rayon d’environ 9 mètres.',
        '**En lisière de forêt ou de coulée verte** : garage, vide sanitaire, abri de jardin en priorité.',
        '**En résidence** : sous-sols, gaines et locaux poubelles sont l’affaire du syndic ou du bailleur.',
        '**Quatre techniques** : piège, glu, boîtier verrouillé, capture multiple sans raticide.',
        '**Tous les jours**, soirées comprises, avec des techniciens Certibiocide et un an de garantie.',
      ],
    },
    barometre: 'Sur la souris, nos chiffres sortent de publications d’universités américaines (Californie, Nebraska), des centres américains de contrôle des maladies et de Santé publique France ; sur la commune, de l’Insee et de Wikipédia. Méthodes détaillées : [notre service souris](/services/souris).',
    interventionNote: 'Pour voir comment se déroule une capture : [une plaque engluée posée dans un appartement parisien du 11e](/blog/souris-plaque-engluee-paris-11). Vous louez un gîte ? Lisez [souris et glu dans une location de vacances](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Pièges, plaques, postes, multicapture : nos moyens contre les souris à Limeil-Brévannes',
      intro: 'Garage en lisière, cave de résidence, cuisine professionnelle : l’exterminateur adapte son matériel au lieu pour l’élimination des souris.',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'Deux par deux, jamais à plus de 3 mètres l’un de l’autre. La version connectée envoie une alerte à chaque prise, pratique pour un sous-sol ou une réserve où l’on passe peu.' },
        { t: 'Plaques engluées', x: 'Couchées contre la base des murs, là où la souris frôle la paroi ; relevées à chaque visite, toujours hors d’atteinte des enfants et des animaux.' },
        { t: 'Postes d’appâtage sécurisés', x: 'Un boîtier à clé, un biocide à usage professionnel, un technicien **Certibiocide** pour le garnir : effet en plusieurs jours, usage réservé aux caves et aux parkings.' },
        { t: 'Multicapture sans raticide', x: 'Avec le [dispositif Ekomille](/services/deratisation-ecologique), aucune substance : une option près d’un potager, d’une école ou d’animaux de compagnie.' },
        { t: 'Rebouchage', x: 'Cuivre tressé, laine d’inox, grillage à maille de 6 mm, mortier : les matériaux retenus par l’université du Nebraska pour une fermeture qui dure.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi notre société de dératisation pour les souris de Limeil-Brévannes ? Six arguments',
      items: [
        { t: 'Un prix annoncé', x: 'Avant le moindre déplacement, sur simple photo : dès 120 € TTC le traitement d’un appartement.' },
        { t: 'Une recherche avant la pose', x: 'Le traitement se décide une fois le nid, le chemin et la nourriture identifiés.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide, sans lequel aucun biocide professionnel ne peut être employé, est détenu par chaque membre de l’équipe.' },
        { t: 'Des entrées refermées', x: 'Une souris capturée laisse une place libre ; boucher l’accès empêche qu’une autre la prenne.' },
        { t: 'Une attestation', x: 'Un document daté qui liste les accès trouvés, utile face au bailleur, au syndic ou au contrôleur.' },
        { t: 'Une équipe disponible, même en urgence', x: 'Base à Saint-Maurice, interventions tous les jours, voiture sans logo à la demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Limeil-Brévannes : les bons gestes et les erreurs',
      faire: [
        'Transférer céréales, riz, biscuits et croquettes dans des **contenants rigides** qui ferment.',
        'Vider la **poubelle** de la cuisine tous les soirs.',
        'Photographier quelques **crottes** à côté d’une pièce de monnaie.',
        'Repérer **le lieu et l’heure** des apparitions ou des bruits.',
        'Laisser libres l’accès au **garage**, au vide sanitaire, à la cave et sous l’évier.',
      ],
      eviter: [
        'Retirer les crottes **sans protection**, au balai ou à l’aspirateur.',
        'Colmater les trous **avant** notre diagnostic.',
        'Répandre des **appâts achetés en jardinerie** là où jouent les enfants.',
        'Remplir la **gamelle** du chien pour toute la nuit.',
        'Attendre d’un boîtier à **ultrasons** qu’il fasse le travail.',
      ],
      note: 'Une souris vient de traverser la cuisine ? Lisez [les premiers gestes quand une souris s’invite en cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Trois paramètres déterminent le prix à Limeil-Brévannes : la nature des lieux (appartement, maison avec sous-sol, commerce, parties communes), le nombre de pièces atteintes et la quantité de brèches à murer. Un appartement démarre dès 120 € TTC ; pour le reste, le devis est offert.',
    garantie: {
      titre: 'Retour de souris à Limeil-Brévannes : comment joue la garantie',
      paras: [
        'Si une souris réapparaît, un accès a échappé au premier passage : grille de vide sanitaire, gaine partagée, trou derrière un meuble fixe, cave d’un voisin.',
        'Douze mois durant, nous revenons sur place, cherchons la brèche et reprenons le traitement des pièces inscrites au devis. Quand la source est dans les parties communes, notre rapport vous aide à obtenir une action du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Professionnels de Limeil-Brévannes : commerces, établissements et résidences suivis contre les souris',
      intro: 'Denrées à jeter, câbles à remplacer, avis défavorable d’un inspecteur : chez un professionnel, la souris pèse sur les comptes. Nous réglons la fréquence des visites sur l’activité.',
      items: [
        { t: 'Commerces de bouche et restauration', x: 'Plan des postes, cahier de relevés, attestation, passages en dehors du service : le cadre du règlement 852/2004.' },
        { t: 'Établissements et cuisines collectives', x: 'Réserves, cuisines, locaux techniques : interventions planifiées avec la direction.' },
        { t: 'Syndics et bailleurs', x: 'Caves, parkings, locaux poubelles : l’ensemble du sous-sol est traité, avec un bilan zone par zone.' },
        { t: 'Entrepôts et ateliers', x: 'Contrôle des marchandises à réception, pièges connectés, fermeture des quais et des passages.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder sa maison de Limeil-Brévannes sans souris',
      items: [
        { t: 'Les entrées', x: 'Inspectez à chaque saison le bas des façades, les grilles et les traversées de tuyaux ; toute brèche de 6 mm ou plus se bouche.' },
        { t: 'Le jardin', x: 'Bûches et composteur à distance de la façade, graines pour oiseaux rangées le soir.' },
        { t: 'Les réserves', x: 'Boîtes hermétiques, croquettes dans un bidon fermé, sacs jamais posés au sol.' },
        { t: 'Le garage et la cave', x: 'Étagères et bacs fermés plutôt que cartons et textiles à même le sol.' },
        { t: 'La surveillance', x: 'Gardez un piège témoin au garage ou à la cave : au moindre retour, il vous prévient.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Limeil-Brévannes (94450) : l’exterminateur se déplace 7j/7',
      paras: [
        'Souris dans le lit d’un enfant, réserve de boutique souillée à l’approche d’un contrôle, câble électrique mordu derrière le compteur : nous plaçons ces **urgences** en tête de planning, le soir comme le week-end.',
        'Un coup de fil au **07 68 07 72 19**, ou une photo via WhatsApp : horaire et prix vous sont proposés sans attendre. Notre technicien charge pièges, boîtiers fermés et matériaux de colmatage à Saint-Maurice ; l’élimination débute dès sa première venue.',
      ],
    },
    mairieNote: 'Pour des souris dans un immeuble de Limeil-Brévannes, le syndic ou le bailleur est votre premier recours. Si un logement voisin ou une parcelle délaissée entretient l’infestation sans réaction, saisissez la mairie au titre de l’hygiène.',
  },
}
export default fiche
