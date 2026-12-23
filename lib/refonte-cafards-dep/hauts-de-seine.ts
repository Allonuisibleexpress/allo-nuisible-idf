// Cafards dans les Hauts-de-Seine (92) : page département écrite le 23/12/2026. Aucune ville du 92 n’a de page cafards : la page se suffit à elle-même.
// Fil conducteur : la cuisine a six côtés (plafond, plancher, quatre murs) et, dans le 92, presque chacun touche quelqu’un d’autre.
// Faits : Insee RP 2023 et hôtels (département et 36 communes), dossiers hauts-de-seine.txt et la-defense.txt (géographie, dalle).
// Écartés par prudence : nombre de gares (donnée ancienne), souterrains et anciennes carrières (aucun lien établi avec les blattes).
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, RUTGERS_1322, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('92', 'Hauts-de-Seine')
const GEO = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : département 92, communes et populations', url: 'https://geo.api.gouv.fr/departements/92/communes?fields=nom,code,population' }
const COMMUNES = { label: 'Insee, dossiers complets des 36 communes des Hauts-de-Seine (RP 2023, hôtels au 1er janvier 2026)', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const WIKI_92 = wiki('Hauts-de-Seine', 'situation, boucles de la Seine, communes riveraines')
const WIKI_DEFENSE = wiki('La Défense', 'communes, dalle, livraisons et parkings')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un plafond, un plancher, quatre murs : votre cuisine a six côtés, et dans les Hauts-de-Seine il est rare qu’aucun d’eux ne touche un autre logement. Près de neuf logements sur dix y sont des appartements (88,1 %). Pour en finir avec les cafards, il faut donc savoir par quel côté ils arrivent. Cette page vous l’explique, avec un repère pour chacune des 36 communes.',
  societe: {
    titre: 'Société de désinsectisation dans les Hauts-de-Seine (92) : les cafards se cherchent aussi derrière la cloison',
    paras: [
      'Un appartement traité seul peut redevenir calme pour de bon. Il peut aussi se repeupler par un trou de la taille d’une pièce de monnaie, autour d’un tuyau. Toute la différence tient à ce que l’on a regardé au-delà du logement. Notre **société de désinsectisation** examine donc les six faces de la pièce atteinte avant de choisir un produit : sol, plafond, mur de l’évier, mur du palier, et ainsi de suite.',
      'Nous partons de **Saint-Maurice**, dans le Val-de-Marne, tous les jours de la semaine, le soir et le week-end au tarif habituel. Les **36 communes** du département sont desservies, de Villeneuve-la-Garenne à Antony et de Vaucresson à Montrouge. Aucune n’a encore sa page consacrée aux cafards : vous trouverez ici tout ce qu’il faut pour reconnaître l’insecte, prévenir la bonne personne, préparer la visite et comprendre le devis.',
      'Un autre nuisible vous préoccupe ? Le 92 a ses pages sur les [punaises de lit](/punaises-de-lit/hauts-de-seine), les [souris](/souris/hauts-de-seine), les [rats](/deratisation/hauts-de-seine), les [puces](/puces/hauts-de-seine), les [frelons](/destruction-nid-frelon/hauts-de-seine) et les [guêpes](/destruction-nid-guepes/hauts-de-seine). Pour une vue complète, passez par [nos services dans les Hauts-de-Seine](/zones/hauts-de-seine).',
    ],
  },
  chiffres: [
    { valeur: '745 678', texte: 'appartements dans les Hauts-de-Seine, contre 89 701 maisons (10,6 %). La mitoyenneté est la règle, l’isolement l’exception : cela oriente nos inspections, sans rien dire du nombre d’insectes.', source: INSEE },
    { valeur: '0,8 % et 57,6 %', texte: 'la part des maisons à Levallois-Perret, puis à Marnes-la-Coquette. Entre ces deux extrêmes se rangent les 34 autres communes du département.', source: COMMUNES },
    { valeur: '319 657', texte: 'personnes vivent seules dans leur logement (42,2 % des ménages). Un piège daté remplace alors le second regard qui manque.', source: INSEE },
    { valeur: '17 532', texte: 'chambres dans 192 hôtels au 1er janvier 2026, dont 2 465 à Courbevoie. Une chambre d’hôtel aussi a un dessus, un dessous et deux voisines.', source: INSEE },
  ],
  quartiers: {
    titre: 'Les 36 communes des Hauts-de-Seine, en huit familles : par quel côté les cafards peuvent-ils entrer ?',
    intro: 'Trouvez votre commune, elle figure forcément dans l’une des huit familles. Pour chacune, nous donnons le trait de l’habitat relevé par l’Insee, ce que nous contrôlons en premier et la personne à prévenir. Ce sont des repères de méthode : aucun ne mesure un risque.',
    zones: [
      {
        nom: 'Gennevilliers et Villeneuve-la-Garenne : un bailleur pour tout l’immeuble',
        texte: 'Les logements HLM loués vides forment **55,8 %** des résidences principales de Villeneuve-la-Garenne et **52,4 %** de celles de Gennevilliers. L’avantage est réel : un seul organisme peut autoriser l’accès à tous les étages. Signalez par écrit, avec le bâtiment, la cage et la position de la cuisine, à gauche ou à droite de l’escalier. À Villeneuve, **58,6 %** des ménages sont là depuis dix ans ou plus ; interrogez vos voisins les plus anciens, ils se rappellent peut-être quand un tuyau a été changé.',
        photo: photoVille('villeneuve-la-garenne', 'caravelle.jpg', 'Barres d’immeubles blanches et pelouse au cœur du quartier de La Caravelle, à Villeneuve-la-Garenne', 'Le quartier de **La Caravelle** à Villeneuve-la-Garenne : dans un bâtiment long, la position de la cuisine compte autant que l’étage.', 'Mike Clarens', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Quartier_de_La_Caravelle_-_Villeneuve-La-Garenne.jpg'),
      },
      {
        nom: 'Asnières-sur-Seine, Bois-Colombes, Colombes, La Garenne-Colombes : les immeubles d’entre-deux-guerres',
        texte: 'La période 1919-1945 a laissé **25,4 %** des résidences principales à Bois-Colombes, **21,4 %** à La Garenne-Colombes, **21,1 %** à Colombes et **18,6 %** à Asnières. Dans un bâtiment de cet âge, des tuyauteries ont pu être refaites plusieurs fois : nous cherchons les anciens passages restés ouverts, derrière un coffrage ou un meuble bas. Colombes garde aussi **9 312 maisons**, le total le plus élevé du département. Le syndic est l’interlocuteur des parties communes, le bailleur celui du logement loué.',
        photo: photoVille('asnieres-sur-seine', 'boulevard-voltaire.jpg', 'Immeubles et commerces le long du boulevard Voltaire à Asnières-sur-Seine', 'Le **boulevard Voltaire** à Asnières-sur-Seine : quand un commerce occupe le rez-de-chaussée, le plancher du premier étage mérite un contrôle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Voltaire_-_Asni%C3%A8res-sur-Seine_(FR92)_-_2024-04-06_-_1.jpg'),
      },
      {
        nom: 'Clichy, Levallois-Perret, Neuilly-sur-Seine : petites surfaces et murs serrés',
        texte: 'À Clichy, **19,0 %** des logements occupés n’ont qu’une pièce, le taux le plus haut du 92. À Levallois, **97,9 %** des logements sont des appartements et **16,0 %** des ménages y sont depuis moins de deux ans, un autre record. Neuilly se signale par son bâti ancien : **18,1 %** du parc précède 1919. Dans un studio, le lit et l’évier partagent la même pièce, ce qui impose un traitement précis, point par point. À chaque arrivée, demandez si le logement a déjà été traité et par quel côté le problème venait.',
        photo: photoVille('clichy', 'facade-art-deco.jpg', 'Haut de façade Art déco d’un immeuble ancien à Clichy', 'Une **façade ancienne à Clichy** : derrière un décor de caractère, un studio se contrôle en suivant ses arrivées d’eau.', 'Lolo92110', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_art_d%C3%A9co_-_Clichy.jpg'),
      },
      {
        nom: 'Courbevoie, Puteaux, Nanterre : vivre et travailler autour de La Défense',
        texte: 'Le quartier d’affaires s’étend sur ces trois communes et sur une partie de La Garenne-Colombes. Sa dalle piétonne passe au-dessus des livraisons et des parkings : pour un restaurant ou un hôtel, la face à surveiller est donc celle du dessous. Les trois villes réunissent **38 hôtels et 5 061 chambres**. Côté logement, Nanterre compte **69,4 %** de locataires, Puteaux **59,6 %**, Courbevoie **55,2 %**. Un immeuble qui superpose bureaux, commerces et appartements a parfois plusieurs gestionnaires : dressez-en la liste avant de lancer un traitement.',
        photo: photoVille('puteaux', 'cours-michelet-la-defense.jpg', 'Le cours Michelet bordé de grands immeubles, sur la partie putéolienne de La Défense', 'Le **cours Michelet**, côté Puteaux : ici, un cafard aperçu en salle de pause peut concerner deux ou trois gestionnaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cours_Michelet_-_Puteaux_(FR92)_-_2023-09-16_-_1.jpg'),
      },
      {
        nom: 'Suresnes, Rueil-Malmaison, Saint-Cloud, Garches, Vaucresson, Marnes-la-Coquette : l’ouest qui monte vers les maisons',
        texte: 'La part des maisons grimpe d’une commune à l’autre : **10,9 %** à Suresnes, **12,4 %** à Saint-Cloud, **20,8 %** à Rueil-Malmaison, **22,5 %** à Garches, **30,5 %** à Vaucresson, **57,6 %** à Marnes-la-Coquette. Un pavillon n’a pas de voisin de plafond, mais il a un sous-sol. Nous y regardons la chaufferie, la buanderie et le réfrigérateur d’appoint. En résidence, à Suresnes ou à Saint-Cloud, retour à la méthode verticale : dessus, dessous, puis côtés.',
        photo: photoVille('rueil-malmaison', 'boulevard-leon-louesse.jpg', 'Le boulevard Léon-Louesse bordé de pavillons et d’arbres à Rueil-Malmaison', 'Des **pavillons à Rueil-Malmaison** : la face exposée est celle du bas, garage, buanderie et évacuations.', 'Bretwa', 'CC0', 'https://commons.wikimedia.org/wiki/File:L%C3%A9on_Louesse_Boulevard_in_Rueil-Malmaison_-_2025-12-31.jpg'),
      },
      {
        nom: 'Boulogne-Billancourt, Issy-les-Moulineaux, Meudon, Sèvres, Chaville, Ville-d’Avray : de la plus grande ville aux coteaux',
        texte: 'Boulogne-Billancourt a le plus grand parc du département : **68 389 logements**, 10 204 résidences principales d’une seule pièce et près d’un ménage sur deux composé d’une personne (**48,2 %**). Issy a construit plus tard, avec **22,7 %** du parc achevé entre 1991 et 2005. Meudon et Ville-d’Avray portent la marque de l’après-guerre : **49,4 %** et **49,9 %** des résidences principales datent de 1946 à 1970. À Sèvres et Chaville, les maisons représentent 18,5 % et 21,1 % des logements. Avant un traitement, annoncez-nous l’année de l’immeuble si vous la connaissez, elle nous dit quelles trappes demander.',
        photo: photoVille('issy-les-moulineaux', 'ecoquartier-fort-d-issy.jpg', 'Les immeubles résidentiels de l’écoquartier du Fort d’Issy', 'Les immeubles du **Fort d’Issy** : un bâtiment récent se contrôle comme un autre, par ses trappes d’accès quand il y en a.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Fort_d%27Issy-les-Moulineaux_(34984409671).jpg'),
      },
      {
        nom: 'Montrouge, Malakoff, Vanves, Châtillon, Bagneux : la bande sud, aux statuts mêlés',
        texte: 'Cinq villes voisines, cinq équilibres. Bagneux est la commune du 92 où l’on loue le plus (**75,5 %** des ménages), Malakoff réunit **41,3 %** de logements HLM loués vides, à Montrouge près d’un ménage sur deux se compose d’une seule personne (**48,8 %**), Vanves affiche **17,0 %** de studios et Châtillon a bâti **28,2 %** de son parc entre 1991 et 2005. Dans une même rue, le propriétaire occupant, le bailleur social et l’investisseur peuvent se côtoyer. Avant de chercher l’insecte, cherchez donc qui répond de chaque mur.',
        photo: photoVille('malakoff', 'avenue-pierre-larousse.jpg', 'L’avenue Pierre-Larousse à Malakoff, avec ses commerces et ses immeubles', 'L’**avenue Pierre-Larousse** à Malakoff : au-dessus des boutiques, copropriétaires, locataires et bailleurs peuvent dépendre des mêmes conduits.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Pierre_Larousse_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Clamart, Fontenay-aux-Roses, Sceaux, Bourg-la-Reine, Antony, Châtenay-Malabry, Le Plessis-Robinson : le sud plus dégagé',
        texte: 'On y trouve des jardins, sans quitter la vie en résidence. Les maisons pèsent **29,2 %** à Antony et **25,5 %** à Clamart, puis 20,2 % à Sceaux, 18,6 % à Bourg-la-Reine, 14,9 % à Fontenay-aux-Roses, 10,1 % au Plessis-Robinson et 9,9 % à Châtenay-Malabry. Dans une maison mitoyenne, le mur partagé reçoit le premier piège. Le Plessis-Robinson a vu **26,5 %** de ses résidences principales achevées entre 1991 et 2005. Antony touche Massy : la page [cafards à Massy](/cafards/massy) complétera votre lecture si vous vivez près de la limite.',
        photo: photoVille('antony', 'castors-maison-mitoyenne.jpg', 'Maison mitoyenne de la cité des Castors à Antony', 'Une **maison mitoyenne de la cité des Castors**, à Antony : un mur commun, donc un côté à surveiller en priorité.', 'Arn', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_mitoyenne_de_Castors.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître un cafard dans le 92 : ce que sa position dans la pièce révèle déjà',
    intro: 'La taille et la couleur donnent l’espèce. L’endroit où vous l’avez surpris donne une direction. Notez les deux avant de l’écraser : au ras du sol, sur le mur de l’évier ou en haut d’un placard, l’information n’est pas la même.',
    items: [
      {
        nom: 'La petite brune, à hauteur de plan de travail',
        texte: 'La **blatte germanique** atteint **13 à 16 mm**. Fauve, marquée de deux bandes noires derrière la tête, elle vit à l’intérieur, près de la chaleur et de l’eau. Un joint de réfrigérateur ou l’envers d’un tiroir lui suffisent. C’est l’espèce à envisager d’abord dans un appartement. Plusieurs insectes le long du même mur font penser à un conduit situé derrière. Notre page sur le [petit cafard marron clair](/blog/petit-cafard-marron-clair) détaille les confusions possibles.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : relevez sur quel mur vous l’avez vue, cette précision oriente la visite.' },
      },
      {
        nom: 'La grosse noire, au sol, près d’une évacuation',
        texte: 'La **blatte orientale** mesure **18 à 29 mm**. Brun très sombre, brillante, plutôt lente, elle ne prend jamais son envol. Son domaine se trouve en bas : caves, égouts, canalisations. Un rez-de-chaussée, une loge ou un parking la rencontrent plus logiquement qu’un huitième étage. Si vous la croisez en hauteur, dites-le-nous, car cela conduit à examiner une descente d’eau. Pour vos siphons, voyez [cafards, salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, avec ses jeunes : elle signale le plancher et ce qui se trouve dessous.' },
      },
      {
        nom: 'La capsule d’œufs, dans un angle abrité',
        texte: 'On dirait un haricot minuscule, strié, brun. L’**oothèque** de la germanique fait environ **6 mm** ; elle abrite 18 à 50 œufs, une trentaine en général, et l’incubation prend à peu près **trente jours**. La femelle ne la lâche que peu avant la naissance. Une capsule trouvée dans un placard indique donc un lieu de ponte proche. Celle de l’orientale renferme 12 à 18 œufs. Ne l’aspirez pas : collez-la sur un ruban adhésif et photographiez-la.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** encore portée par la femelle : une capsule isolée se montre au technicien, vide ou pleine.' },
      },
      {
        nom: 'La nymphe, tout près de son abri',
        texte: 'Née à **3 mm** environ, sombre et sans ailes, elle ressemble peu à ses parents. Elle grandit par mues successives, dont les peaux vides se ramassent derrière les plinthes et sous les appareils. Des nymphes de tailles différentes au même endroit signifient que plusieurs pontes se sont suivies. Cherchez alors dans le mètre qui entoure la trouvaille, sans tout démonter. Un doute sur la capsule d’à côté ? Comparez avec [les œufs de cafards en photos](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : leur petite taille leur ouvre des fentes que l’adulte n’emprunte plus.' },
      },
    ],
  },
  local: {
    titre: 'Plafond, plancher, murs, tuyaux : l’immeuble des Hauts-de-Seine vu par un cafard',
    paras: [
      '**Au-dessus et au-dessous.** Les cuisines d’un immeuble sont parfois superposées, et leurs tuyaux traversent les planchers. Autour de chaque traversée peut subsister un vide. Une colonie peut changer d’étage par là, sans jamais croiser personne dans l’escalier. Le traitement d’un appartement commence donc par une question posée à deux voisins, celui du dessus et celui du dessous. Le département compte **745 678 appartements** : la scène n’a donc rien d’une curiosité.',
      '**De part et d’autre.** Une cloison peut cacher un second évier, celui du logement mitoyen. Tapotez le mur : s’il sonne creux derrière la crédence, dites-le au technicien, sans rien percer. Le mur du palier compte lui aussi, car certaines gaines se visitent depuis le couloir. La clé se demande au gardien ou au syndic. L’avoir en main le jour de la visite évite un second déplacement dans une résidence de Boulogne comme dans un petit immeuble de Vanves.',
      '**Le voisin que l’on ne voit pas.** L’Insee relève **57 829 logements vacants** dans le département et **33 970** résidences secondaires ou logements occasionnels. Neuilly-sur-Seine ou Courbevoie en ont leur part. Vide ne signifie pas infesté. En revanche, personne n’y signalera une blatte à votre place. Si vos pièges se remplissent toujours du même côté et que nul ne répond à la porte, écrivez au gestionnaire : lui seul peut joindre le propriétaire et organiser l’accès.',
      '**Les gens qui changent d’adresse.** **94 637 ménages** ont emménagé depuis moins de deux ans, soit 12,5 %. L’écart est grand entre Levallois-Perret (16,0 %) et Villeneuve-la-Garenne (4,6 %). Un déménagement n’a rien de suspect, mais c’est le seul moment où tous les meubles sont écartés des murs. Profitez-en : une lampe derrière l’emplacement du réfrigérateur, un piège sous l’évier, une photo des trous autour des tuyaux. Joignez-les à l’état des lieux si vous êtes locataire.',
      '**La chaleur, enfin.** Un appartement chauffé convient toute l’année aux blattes germaniques. Sous **15 °C**, leurs nymphes ne deviennent plus adultes, selon l’université Rutgers ; nul ne chauffe si peu sa cuisine. N’espérez donc pas que l’hiver fasse le travail. À l’inverse, une cave froide ralentit cette espèce sans gêner autant l’orientale, plus à son aise dans les sous-sols. Notre article [d’où viennent les cafards d’un appartement](/blog/cafards-appartement-causes-solutions) prolonge ce tour d’horizon.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards dans les Hauts-de-Seine (92) : quatre temps, six faces inspectées',
    etapes: [
      { t: 'Décrire la pièce et ses voisins', x: 'Quel étage ? Qui habite dessus, dessous ? Y a-t-il un commerce au rez-de-chaussée ? Une photo complète le tableau. Pour un T1 ou un T2, le prix part de **120 € TTC** ; un appartement familial, une maison ou un local font l’objet d’un devis gratuit ([ce qui compose le prix](/tarifs/cafards)).' },
      { t: 'Inspecter face par face', x: 'Le technicien commence par le mur de l’eau, poursuit par le sol, les cloisons et le haut des meubles, puis ouvre la gaine si l’accès est possible. Il place des pièges collants numérotés. Le premier rempli désigne le côté où insister.' },
      { t: 'Traiter le refuge et sa sortie', x: 'Du **gel appât** en petites touches, de la **vapeur sèche** dans les joints habités, une pulvérisation d’**insecticide professionnel** réservée aux cavités. Le passage par lequel les insectes circulent est noté, puis colmaté dès que l’activité retombe.' },
      { t: 'Relire les pièges, conclure', x: 'Les captures d’avant et d’après sont comparées. S’il reste une face active, le voisin ou le gestionnaire concerné reçoit une information précise, avec votre accord. Vous conservez l’attestation et une **garantie d’un an** ; les visites de contrôle suivent le devis.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards dans les Hauts-de-Seine (92) : six cas imaginés, un par face de la cuisine',
    cas: [
      { t: 'Le plafond (exemple type)', x: 'Dans un trois-pièces, on ne voit d’insectes qu’en haut des placards. L’occupante du dessus, prévenue avec tact, en a aussi, sous sa machine à laver. Les deux cuisines reçoivent un traitement et le pourtour du tuyau commun est refermé. Un seul appartement traité aurait laissé la moitié du problème en place.' },
      { t: 'Le plancher (exemple type)', x: 'Un couple habite au premier, au-dessus d’un restaurant. Des blattes brunes sortent près de la plinthe. Le syndic met les deux parties en relation. Le commerce est inspecté après la fermeture, l’appartement en début de soirée, et le conduit qui les relie reçoit un bouchage durable.' },
      { t: 'Le mur de l’évier (exemple type)', x: 'Une étudiante trouve des nymphes dans un studio dont l’évier s’adosse à celui du voisin. Deux pièges de chaque côté tranchent : tout vient de chez elle, d’une plaque d’occasion. Elle remplace l’appareil, le gel règle le reste, et le voisin n’a jamais eu à ouvrir ses placards.' },
      { t: 'Le mur du palier (exemple type)', x: 'Un retraité remarque des points noirs autour de sa porte. La gaine technique s’ouvre depuis le couloir. Le gardien prête la clé : des mues s’y accumulent au pied d’une colonne. L’intervention devient celle de l’immeuble, décidée avec le syndic, avec un affichage neutre dans le hall.' },
      { t: 'Le mur extérieur (exemple type)', x: 'Dans une maison, un insecte brun entre par la baie vitrée en été. La famille redoute une infestation. La photo montre une blatte de plein air, sans bandes sombres derrière la tête. Aucun traitement n’est nécessaire : une moustiquaire et un éclairage de terrasse éteint plus tôt suffisent.' },
      { t: 'Le mur du local voisin (exemple type)', x: 'Une loge en rez-de-chaussée reçoit la visite de blattes noires le soir. De l’autre côté du mur, la grille d’évacuation d’un local est cassée. Elle est remplacée, le bas des murs est traité, un piège surveille le passage. Trois relevés vides plus tard, le gardien peut ranger sa lampe.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards dans un immeuble du 92 : à chaque côté du mur son responsable',
    paras: [
      'Avec **54,4 %** de ménages locataires (410 907), le département loue plus qu’il ne possède. Le bailleur doit délivrer un logement exempt de toute infestation d’espèces nuisibles et parasites, selon l’article 6 de la loi du 6 juillet 1989. Le locataire, lui, l’entretient et signale ce qu’il constate. Un courriel daté, deux photos et le nom des pièces touchées forment un bon début. Laissez le propriétaire répondre avant de choisir une entreprise, et gardez chaque échange.',
      'Le dessus, le dessous et les côtés appartiennent à d’autres. En copropriété, le **syndic** répond des gaines, caves et couloirs ; chaque copropriétaire de son lot. La désinsectisation des parties communes peut figurer parmi les charges que le bailleur récupère, d’après service-public.fr. Si plusieurs lots sont touchés, demandez que le sujet soit traité à l’échelle de la colonne : un devis unique se lit mieux que six factures sans lien entre elles.',
      'Pour les **179 997 ménages en logement HLM loué vide**, la voie normale est le service de signalement de l’organisme, puis le courrier. Notez le numéro de dossier. Un désaccord sur l’origine ou sur la dépense ? L’**ADIL** explique les textes, le **conciliateur de justice** aide les parties à s’entendre ; seul un juge peut trancher. Le propriétaire occupant décide seul pour ses propres murs. Tous les cas de figure sont repris dans [nuisibles et logement : qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Dans quelles villes des Hauts-de-Seine traitez-vous les cafards ?', a: 'Dans toutes, soit 36 communes et 1 654 712 habitants. Elles sont classées plus haut en huit familles, avec un conseil pour chacune. Boulogne-Billancourt, Nanterre, Asnières, Colombes ou Courbevoie sont concernées au même titre que Marnes-la-Coquette. Un appel au **07 68 07 72 19** suffit pour savoir quand nous pouvons venir.' },
    { q: 'Je déménage de Nanterre à Courbevoie : comment ne pas emporter mes cafards ?', a: 'Traitez avant de partir, pas après. Laissez les pièges en place jusqu’au jour du camion, car un appareil déplacé trop tôt voyage avec ses occupants. Videz le four à micro-ondes, la cafetière et le grille-pain au-dessus d’un sac, retournez-les, inspectez les fentes à la lampe. Remplacez les cartons restés sous l’évier par des bacs fermés. À l’arrivée, posez deux pièges dans la nouvelle cuisine avant de remplir les placards : vous saurez vite si quelqu’un a fait le trajet.' },
    { q: 'Comment savoir si les cafards viennent du dessus, du dessous ou d’à côté ?', a: 'Placez un piège contre chaque mur de la cuisine, un sous l’évier et un en haut d’un placard. Écrivez l’emplacement et la date. Au bout de quelques nuits, le plus rempli indique une direction. Ce n’est pas une preuve contre un voisin, seulement un point de départ pour l’inspection.' },
    { q: 'Faut-il traiter tout l’immeuble quand un seul appartement est touché ?', a: 'Pas systématiquement. On inspecte d’abord les logements qui touchent celui-ci : dessus, dessous, côtés. S’ils sont indemnes, un traitement limité peut convenir, avec des pièges de contrôle. Si plusieurs étages d’une même colonne présentent des traces, une action groupée devient plus logique et évite les allers-retours d’insectes.' },
    { q: 'Mon voisin refuse d’ouvrir sa porte au technicien : que puis-je faire ?', a: 'Restez cordial et passez par le gestionnaire. Le syndic ou le bailleur peut lui écrire et expliquer l’intérêt d’une simple inspection. De votre côté, avec l’accord du bailleur si vous êtes locataire, faites traiter votre logement et refermer les passages visibles. Conservez les relevés de pièges, ils aideront si une discussion doit avoir lieu devant un conciliateur.' },
    { q: 'Un cafard peut-il monter jusqu’au quinzième étage d’une tour ?', a: 'Oui, de deux façons. Transporté dans un sac ou un appareil, il arrive par l’ascenseur avec vous. Installé dans l’immeuble, il progresse d’un étage à l’autre le long des tuyaux. La hauteur ne protège donc pas à elle seule. Elle rend en revanche la blatte orientale moins probable, puisque celle-ci vit surtout dans le bas des bâtiments.' },
    { q: 'Les cafards de La Défense concernent-ils les tours, les commerces ou les logements ?', a: 'Potentiellement les trois, dès qu’il y a de la nourriture, de l’eau et de la chaleur. Une cuisine de restaurant, une salle de pause et un appartement ne se traitent pas avec le même planning. Indiquez le nom du bâtiment, le niveau et le gestionnaire du site. Nous préparons ensuite l’accès, les horaires et les documents demandés.' },
    { q: 'Quel est le prix d’un traitement contre les cafards dans le 92 ?', a: 'Pour un studio, un T1 ou un T2, le traitement démarre à **120 € TTC**, que vous soyez à Neuilly ou à Gennevilliers. La commune n’entre pas dans le calcul. Pour les logements plus grands, les immeubles et les professionnels, nous remettons un devis gratuit. Les facteurs qui font varier la somme sont expliqués sur [la page des tarifs cafards](/tarifs/cafards).' },
    { q: 'Je loue un studio meublé à Clichy ou à Levallois : que vérifier à l’entrée ?', a: 'Quatre endroits : charnières du placard, joint du réfrigérateur, dessous de l’évier, arrière de la plaque. Des grains noirs ou une petite capsule méritent une photo immédiate et une mention à l’état des lieux. Prévenez le bailleur par écrit le jour où vous découvrez les traces, même si elles vous semblent anciennes.' },
    { q: 'Le gardien peut-il poser lui-même des pièges dans les parties communes ?', a: 'Oui, si le syndic ou le bailleur le lui demande. Un piège collant sert à observer. Il l’installe hors de portée des enfants et des animaux, note la date et transmet une photo. Les produits professionnels, en revanche, sont réservés à des personnes certifiées. Une fiche simple dans la loge évite les oublis.' },
    { q: 'Que dire aux habitants d’une résidence sans créer d’inquiétude ?', a: 'Des faits et des consignes. « Une inspection contre les insectes aura lieu mardi dans la cage B ; merci de dégager le dessous de l’évier. » Ne citez ni étage ni nom. Donnez un contact pour ceux qui ont vu quelque chose et préfèrent le dire en privé. Une seconde note annoncera la fin du suivi.' },
    { q: 'Les immeubles neufs d’Issy ou de Gennevilliers peuvent-ils avoir des cafards ?', a: 'Oui. Un bâtiment récent reçoit des meubles, des cartons et des appareils comme un autre. Ses gaines sont normalement mieux repérées, ce qui simplifie l’inspection. À Gennevilliers, **24,3 %** des résidences principales ont été achevées entre 2006 et 2020 : la question de l’état neuf se pose, mais elle ne règle rien d’avance.' },
    { q: 'Une maison de Vaucresson, d’Antony ou de Colombes se traite-t-elle autrement ?', a: 'Oui, surtout pendant l’inspection. Il faut parcourir garage, sous-sol, buanderie et cuisine, puis comprendre comment l’insecte est arrivé. Le traitement est ensuite très localisé. Une maison mitoyenne demande un contrôle du mur partagé. Le devis s’appuie sur vos photos et sur le nombre de pièces où il y a de l’eau.' },
    { q: 'Combien de temps avant de ne plus voir de cafards ?', a: 'La baisse devient nette après une semaine ou davantage avec un appât, selon l’université de Californie. Il faut aussi compter avec les œufs, dont l’incubation dure environ un mois. Quelques jeunes peuvent donc apparaître alors que les adultes ont disparu. Envoyez-nous une photo de vos pièges plutôt que d’ajouter un produit.' },
    { q: 'Pourquoi voit-on des cafards en plein jour ?', a: 'Ils préfèrent l’obscurité. En apercevoir en journée peut signifier que les cachettes sont encombrées, qu’un meuble vient d’être déplacé ou qu’un aérosol les a chassés. Dans tous les cas, regardez d’où ils sortent avant d’intervenir. C’est l’un des signes qui justifient de nous appeler sans attendre le week-end.' },
    { q: 'J’ai trouvé un cafard dans la chambre, pas dans la cuisine : est-ce plus grave ?', a: 'Pas nécessairement. L’insecte peut suivre un tuyau de chauffage, chercher de l’eau ou être tombé d’un sac. Dans un studio, la distance est si courte que cela ne surprend pas. Vérifiez les miettes, les verres et l’appareil électrique le plus proche. Notre article [un cafard dans la chambre](/blog/cafard-dans-la-chambre) propose une marche à suivre.' },
    { q: 'Le gel appât convient-il quand on a un chat, un chien ou un tout-petit ?', a: 'Il s’emploie avec des précautions, car c’est un biocide. Nous le déposons dans des fentes, derrière des appareils fixes ou à l’intérieur de boîtes fermées. Montrez-nous où dort l’animal et ce que l’enfant peut ouvrir. Chaque point figure sur le compte rendu, et vous savez ainsi quoi ne pas toucher.' },
    { q: 'Un bureau doit-il fermer pendant un traitement contre les cafards ?', a: 'Rarement en entier. La cuisine d’étage ou la salle de pause se traite avant l’arrivée des équipes ou après leur départ. En cas de pulvérisation, le local concerné reste fermé le temps prescrit. L’entreprise reçoit une attestation et une consigne à transmettre au prestataire de ménage, pour que l’appât ne soit pas essuyé.' },
    { q: 'Quel suivi pour un restaurant des Hauts-de-Seine après une première infestation ?', a: 'Un calendrier de contrôles, un plan des pièges et un registre où figure chaque traitement. Le règlement européen 852/2004 demande aux exploitants alimentaires des procédures adaptées contre les nuisibles. Nous fixons le rythme après inspection. Si la cuisine se trouve sous des logements, le plafond et les gaines entrent dans la surveillance.' },
    { q: 'Le bicarbonate ou l’acide borique peuvent-ils suffire dans un petit appartement ?', a: 'Nous ne le conseillons pas. Une poudre dispersée dans une cuisine se retrouve vite là où l’on prépare le repas, et une colonie installée derrière une cloison n’y touche guère. Les pièges collants donnent une information utile, les poudres non. Lisez [notre avis sur les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
    { q: 'J’habite à la limite de Paris ou d’un autre département : quelle page consulter ?', a: 'Côté est, voyez [cafards à Paris](/cafards/paris). Au nord, la [Seine-Saint-Denis](/cafards/seine-saint-denis) et le [Val-d’Oise](/cafards/val-d-oise) ; à l’ouest, les [Yvelines](/cafards/yvelines) ; au sud, l’[Essonne](/cafards/essonne), et le [Val-de-Marne](/cafards/val-de-marne) au sud-est. L’équipe et le premier tarif ne changent pas d’une page à l’autre.' },
    { q: 'Puis-je obtenir un avis sans faire venir quelqu’un ?', a: 'Oui, par WhatsApp. Envoyez une photo de l’insecte, une autre de la pièce, et dites sur quelle face vous l’avez vu : mur, sol ou plafond. Nous vous répondons sur l’espèce et sur l’utilité d’un passage. Cet échange n’engage à rien. Si une visite s’impose, le devis gratuit vous parvient avant.' },
  ],
  faqComplete: true,
  sources: [
    INSEE,
    COMMUNES,
    GEO,
    WIKI_92,
    WIKI_DEFENSE,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards dans les Hauts-de-Seine (92) : si vous ne lisez que sept phrases',
      points: [
        '**Regardez les six côtés** de la cuisine, pas uniquement le sol.',
        '**Interrogez deux voisins** : celui du dessus et celui du dessous.',
        '**Datez vos pièges** et notez le mur contre lequel ils sont posés.',
        '**Écrivez au bailleur ou au syndic** avant d’engager une dépense à leur place.',
        '**Laissez les bombes au magasin** : elles éparpillent les blattes et gâchent l’appât.',
        '**Retenez un prix** : dès 120 € TTC en T1 ou T2, devis gratuit au-delà, dans les 36 communes.',
        '**Exigez un papier** : nous remettons une attestation et garantissons le traitement un an.',
      ],
    },
    barometre: 'Clichy, Nanterre ou Sceaux ont-elles davantage de cafards que leurs voisines ? Personne ne peut vous le dire sérieusement : à notre connaissance, aucun organisme ne les compte. Les données de l’Insee reproduites ici décrivent des logements et des ménages. Elles servent à préparer une visite, jamais à classer des habitants.',
    interventionNote: 'Tiroirs, plinthes, arrière de meubles : les photos de chantier affichées sur cette page montrent des infestations réelles, traitées par notre équipe en Île-de-France. Produits et déroulé sont décrits en détail sur la page du service [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Désinsectisation en appartement : cinq outils contre les cafards, et la face où chacun travaille',
      intro: 'Dans un immeuble, un produit mal choisi pousse les insectes chez le voisin. Nous partons donc de l’emplacement : ce qui est accessible, ce qui est derrière, ce qui relie deux logements.',
      items: [
        { t: 'Le gel, pour ce que l’on ne peut pas démonter', x: 'Les blattes le consomment et regagnent leur cachette, derrière un four encastré ou une crédence. L’université de Californie le juge plus efficace que les pulvérisations. Il se remplace lorsqu’il a séché, et ne supporte pas la proximité d’un aérosol.' },
        { t: 'La vapeur sèche, pour ce que l’on peut ouvrir', x: 'Rails de tiroirs, joints, dessous de plan de travail : la chaleur agit sur les insectes et les capsules qu’elle atteint, sans laisser de produit. Son effet s’arrête avec le jet. Nous l’associons donc à un appât.' },
        { t: 'La pulvérisation, pour les vides techniques', x: 'Une gaine ou un coffrage occupés peuvent recevoir un insecticide professionnel. Le technicien évite les pièces de vie quand une autre solution existe et précise à partir de quand le local redevient accessible.' },
        { t: 'Les pièges, pour trouver le bon côté', x: 'Ils ne vident pas une cuisine infestée. Ils indiquent où traiter, puis si le traitement a fonctionné. Dans une cage d’escalier, une série de pièges identiques permet de comparer les étages.' },
        { t: 'Le colmatage, pour séparer deux cuisines', x: 'Mastic, grille fine ou plaque : le choix dépend du trou et du tuyau. Nous fermons une fois la colonie réduite, pour ne pas enfermer des survivants dans la cloison. Une gaine commune ne se modifie qu’avec l’accord du syndic.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses cafards à une équipe rompue à l’immeuble : ce que cela change dans le 92',
      items: [
        { t: 'On vous écoute avant de vous chiffrer', x: 'Étage, voisins, gardien, commerce en bas : ces questions prennent quelques minutes et évitent un devis fantaisiste.' },
        { t: 'On respecte vos règles d’accès', x: 'Badge, créneau d’ascenseur, passage par la loge : prévenez-nous, nous suivons les consignes de la résidence.' },
        { t: 'On sait se taire', x: 'Le sujet reste entre vous et nous. Aucun voisin n’est contacté sans votre feu vert, aucun nom n’apparaît sur un affichage.' },
        { t: 'On emploie des gens certifiés', x: 'Le **Certibiocide** autorise l’usage des produits professionnels. Chaque technicien envoyé chez vous le possède.' },
        { t: 'On vient quand vous êtes là', x: 'Le soir, le samedi ou le dimanche, sans supplément. Personne ne devrait poser un congé pour un cafard.' },
        { t: 'On vous laisse des preuves', x: 'Photos, emplacement des pièges, attestation : ces éléments se transmettent tels quels au bailleur ou au conseil syndical.' },
      ],
    },
    attente: {
      titre: 'Visite programmée dans votre appartement des Hauts-de-Seine : préparer les six côtés de la cuisine',
      faire: [
        'Vider le **placard sous l’évier** et laisser sa porte ouverte.',
        'Coller un **piège daté** contre chaque mur, sans le déplacer ensuite.',
        'Photographier les **trous autour des tuyaux**, même minuscules.',
        'Réserver la **clé de la gaine** palière auprès du gardien.',
        'Demander à l’étage du dessus et du dessous s’ils ont **vu quelque chose**.',
      ],
      eviter: [
        'Injecter de la **mousse expansive** dans une gaine commune.',
        'Accrocher un mot avec un **numéro d’appartement** dans l’ascenseur.',
        'Descendre un **meuble infesté** dans le hall ou sur le trottoir sans prévenir.',
        'Laver au **détergent puissant** les fentes où sera posé le gel.',
        'Prêter votre **micro-ondes** en attendant de savoir s’il est touché.',
      ],
      note: 'Vous avez déjà mis un gel du commerce et rien ne bouge ? Consultez [pourquoi un gel anti-cafard échoue](/blog/gel-anti-cafard-ne-marche-pas) et gardez l’emballage : le nom du produit nous intéresse.',
    },
    tarifsIntro: 'Un appartement d’une ou deux pièces se traite dès 120 € TTC. Le devis des autres logements dépend du nombre de faces concernées : une cuisine isolée n’est pas une colonne de six étages. Il est gratuit, écrit, et détaille ce qui relève de votre lot et ce qui revient au syndic.',
    garantie: {
      titre: 'Si les cafards repassent par le mur : ce que couvre notre garantie d’un an dans le 92',
      paras: [
        'Vivre entouré de voisins ne vous prive pas de garantie. Elle dure douze mois et porte sur les pièces que nous avons traitées chez vous. Une blatte y reparaît ? Photographiez-la, notez la face et la date, appelez. Nous revenons, relisons les premiers relevés et reprenons le traitement si l’activité a redémarré.',
        'Reste la question de l’immeuble. Quand les nouveaux insectes sortent d’un conduit partagé, un second traitement de votre cuisine ne suffira pas longtemps. Notre constat décrit alors le passage et vous l’adressez au gestionnaire, qui peut agir sur la partie commune ou joindre le logement voisin. Vous n’avez pas à démontrer l’origine tout seul.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels, restaurants, résidences du 92 : lutter contre les cafards quand on partage un bâtiment',
      intro: 'Courbevoie propose **2 465 chambres d’hôtel** dans 13 établissements, Nanterre 1 436, Issy-les-Moulineaux 1 285, Boulogne-Billancourt 1 233 ; six communes du département n’ont aucun hôtel. Quelle que soit votre activité, vous dépendez en partie de ce qui se passe à l’étage voisin.',
      items: [
        { t: 'Bureaux et cuisines d’entreprise', x: 'Distributeur, machine à café, office d’étage : trois sources de chaleur à inspecter. Nous convenons des horaires avec les services généraux et fournissons l’attestation à joindre au dossier du site.' },
        { t: 'Hôtels et résidences hôtelières', x: 'Pour une chambre signalée, nous contrôlons aussi celles du dessus, du dessous et des côtés. Le relevé suit le plan des étages, ce qui permet de rouvrir les autres chambres sans hésitation.' },
        { t: 'Restaurants et commerces en pied d’immeuble', x: 'Un traitement hors service, un registre tenu à jour, une attention particulière au plafond et aux conduits. Pour bâtir vos procédures, suivez [ce guide destiné aux restaurateurs](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Syndics, bailleurs, foyers et Ehpad', x: 'Inspection et traitement par colonne, information des occupants, compte rendu par lot. Pour les publics fragiles, la direction valide les produits, les pièces et les horaires avant toute application.' },
      ],
    },
    prevention: {
      titre: 'Garder les cafards à la porte : cinq réflexes pour un appartement entouré de voisins',
      items: [
        { t: 'Un joint autour de chaque tuyau', x: 'Regardez sous l’évier, derrière la cuvette et près du radiateur. Un cordon de mastic propre coûte peu et ferme la route la plus directe.' },
        { t: 'Une étape au seuil pour les colis', x: 'Ouvrez les cartons dans l’entrée, sortez-les le soir. Ceux qui ont contenu de la nourriture ne passent pas la nuit dans la cuisine.' },
        { t: 'Un appareil d’occasion, une lampe', x: 'Éclairez les grilles d’aération avant de payer. Des points noirs ou une odeur grasse et lourde doivent vous faire renoncer.' },
        { t: 'De l’eau dans les siphons oubliés', x: 'Une douche de service ou un lave-mains inutilisé se rincent chaque mois. Le bouchon d’eau joue son rôle seulement s’il existe.' },
        { t: 'Un mot échangé avec le palier', x: 'Convenez d’une règle simple : le premier qui voit un cafard le dit aux autres. Dans un immeuble, une semaine gagnée peut épargner un étage.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards dans les Hauts-de-Seine (92) : appeler, isoler, ne pas pousser le problème chez le voisin',
      paras: [
        'Des insectes courent sur le lit d’un studio, une cuisine de restaurant ouvre dans quelques heures, un nourrisson dort près du plan de travail : ce sont de vraies **urgences**. Composez le **07 68 07 72 19** et donnez l’adresse, l’étage et le code d’accès. Couvrez les aliments, rangez vaisselle et biberons, puis fermez la porte de la pièce.',
        'Le réflexe de la bombe est le pire en immeuble : les blattes fuient vers les gaines et ressortent ailleurs. Mieux vaut patienter avec deux pièges et une photo. L’**exterminateur** s’occupe d’abord de l’endroit où l’on dort ou mange, et recherche ensuite la face d’entrée. En cas d’**urgence** dans une partie commune, prévenez le syndic en même temps que nous.',
      ],
    },
    mairieNote: 'La mairie ne se charge pas, en principe, de désinsectiser un appartement privé. Commencez par le **bailleur**, l’organisme HLM ou le **syndic**. Si un immeuble entier se dégrade et que vos courriers restent sans réponse, vous pouvez alerter par écrit le service d’hygiène de votre commune, dates et photos à l’appui.',
  },
}

export default fiche
