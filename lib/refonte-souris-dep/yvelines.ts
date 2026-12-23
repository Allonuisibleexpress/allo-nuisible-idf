// Souris dans les Yvelines (78) : page département écrite le 23/12/2026. Fil conducteur : ce que l’on voit de sa fenêtre (cour, arbres, jardin
// voisin, fleuve, champs) indique par quel côté du logement commencer la recherche.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 30 communes), Wikipédia (Yvelines et communes), dossiers derat-blocs.
// L’Insee mesure des logements, jamais des souris : la page le rappelle. Aucun délai ni temps de trajet annoncé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('78', 'Yvelines')
const INSEE_DEUX = { label: 'Insee, dossiers complets, Versailles (78646) et Conflans-Sainte-Honorine (78172) : types de logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78172' }
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements des autres villes des Yvelines comparées ici, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const WIKI_78 = wiki('Yvelines', 'forêts, surfaces agricoles, étang de Saint-Quentin, départements voisins')
const WIKI_COMMUNES = wiki('Liste des communes des Yvelines', 'et articles des villes citées')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Ouvrez les volets et regardez : une cour pavée, une rangée d’arbres, le jardin du voisin, la Seine, un champ ? Dans les Yvelines, cette vue nous dit de quel côté du logement chercher la souris en premier. Repérez la vôtre, puis suivez-la jusqu’à la page de votre ville ou jusqu’à notre téléphone.',
  societe: {
    titre: 'Société de dératisation dans les Yvelines (78) : partir du paysage pour trouver la souris',
    paras: [
      'Le département s’étend sur **259 communes** et réunit **1 485 086 habitants** (Insee, 2023). Wikipédia le présente comme le plus boisé d’Île-de-France, avec environ **30 %** de forêts, et près de la moitié de sa surface revient à l’agriculture. S’y ajoutent des centres anciens, des quais, des rues de maisons et une ville nouvelle. D’une commune à la suivante, le décor change, et les points d’entrée aussi.',
      'Notre **société de dératisation** tire de ce décor une question très concrète : quelle façade regarder d’abord ? Une cuisine sur cour, un garage contre un bois et une cave près d’un quai n’ont pas les mêmes ouvertures à vérifier. Le rongeur, lui, demande partout la même chose : un passage d’environ **6 mm**, un coin tranquille et de quoi grignoter. Le **traitement** consiste à lui retirer les trois.',
      'Nos techniciens, titulaires du **Certibiocide**, partent de **Saint-Maurice**, dans le Val-de-Marne, chaque jour de la semaine, soirées et week-ends compris. Si l’animal est plus gros qu’une souris, prenez la page des [rats dans les Yvelines](/deratisation/yvelines). Pour un insecte, voyez les [cafards](/cafards/yvelines), les [punaises de lit](/punaises-de-lit/yvelines) ou [tous nos services dans le 78](/zones/yvelines).',
    ],
  },
  chiffres: [
    { valeur: '274 240 maisons', texte: 'dans les Yvelines, soit 40,4 % des logements. Quand on a un extérieur, on inspecte quatre façades ; en étage, on suit plutôt les gaines et les tuyaux.', source: INSEE },
    { valeur: '10,1 % ou 52,1 %', texte: 'de maisons selon que l’on habite Versailles ou Conflans-Sainte-Honorine. Deux villes du même département, deux tournées d’inspection opposées.', source: INSEE_DEUX },
    { valeur: '48,4 %', texte: 'des ménages yvelinois occupent leur logement depuis dix ans ou plus. On finit par ne plus voir la grille cassée devant laquelle on passe chaque matin.', source: INSEE },
    { valeur: '9 mètres', texte: 'environ : la souris s’éloigne rarement davantage de son nid. Le paysage indique le côté, les crottes indiquent la pièce.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris dans les Yvelines : huit vues de fenêtre pour trouver votre secteur',
    intro: 'Nous avons rangé les principales villes du 78 selon ce que l’on y aperçoit depuis chez soi. Le classement simplifie, bien sûr : une même commune peut offrir trois vues différentes. Dix villes ont leur propre page, avec le traitement expliqué quartier par quartier. Pour les autres, le secteur vous donne le bon point de départ.',
    zones: [
      {
        nom: 'La vue sur cour : Versailles, Viroflay, Le Chesnay-Rocquencourt et Vélizy',
        texte: 'À [Versailles](/souris/versailles), **88,7 %** des logements sont des appartements et près d’une résidence principale sur quatre existait avant 1919. Quand la fenêtre donne sur une cour, c’est par elle que nous commençons : pied de mur, local à poubelles, descente d’eau, porte de cave. Au Chesnay-Rocquencourt (85,3 % d’appartements) et à Vélizy-Villacoublay (84,0 %), la cour laisse plutôt place à un parking ou à une pelouse. Viroflay ajoute un tiers de maisons, entre ses gares et ses bois. Le réflexe commun : descendre au rez-de-chaussée avant de démonter la cuisine.',
        photo: photoVille('versailles', 'avenue-paris.jpg', 'Le terre-plein central de l’avenue de Paris à Versailles, avec ses arbres d’alignement et sa piste cyclable', 'L’**avenue de Paris** à Versailles : côté rue, tout est ouvert ; la souris, elle, se cherche plutôt côté cour.', 'Cadouf', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Versailles_avenue_de_Paris_terre-plein.jpg'),
      },
      {
        nom: 'La vue sur les arbres : Saint-Germain-en-Laye, Marly-le-Roi, La Celle-Saint-Cloud, Maisons-Laffitte',
        texte: 'Forêt de Saint-Germain, parc royal de Marly, bois autour de La Celle : la verdure n’est jamais bien loin. Cela n’envoie pas une colonie dans chaque salon, mais cela impose d’identifier l’animal, car un mulot peut aussi se glisser sous la porte d’un garage. [Saint-Germain-en-Laye](/souris/saint-germain-en-laye) mêle 78,5 % d’appartements et des maisons de lisière. À La Celle-Saint-Cloud, **67,4 %** des résidences principales datent de 1946 à 1970. Nous regardons les combles et la façade tournée vers les arbres, puis nous comparons les traces.',
        photo: photoVille('saint-germain-en-laye', 'avenue-loges.jpg', 'Avenue rectiligne entre deux rangées d’arbres et deux pelouses, avec le château au loin, à Saint-Germain-en-Laye', 'L’**avenue des Loges** à Saint-Germain-en-Laye : près des arbres, on met un nom sur le rongeur avant de choisir le piège.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Loges_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'La vue sur le jardin d’à côté : Sartrouville, Houilles et Chatou',
        texte: 'Ici, la fenêtre s’ouvre sur une haie, un abri, puis une autre maison. Wikipédia attribue à [Sartrouville](/souris/sartrouville) le plus grand ensemble pavillonnaire du département ; l’Insee y compte **8 105 maisons**. [Houilles](/souris/houilles) en a 6 615, avec 42,1 % du parc, et Chatou 4 045. Une clôture n’arrête pas une souris. Le point à examiner est l’endroit où votre maison touche la parcelle voisine : garage accolé, mur commun, tas de bois partagé, appentis. En parler par-dessus la haie fait gagner du temps à tout le monde.',
        photo: photoVille('sartrouville', 'avenue-plantee.jpg', 'Avenue bordée d’arbres taillés en boule, de pelouses et de barrières en bois, devant des pavillons, à Sartrouville', 'Une **avenue de Sartrouville** : là où deux jardins se touchent, la recherche suit la limite de parcelle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Roger_Salengro_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'La vue sur le fleuve : Conflans, Poissy, Achères et Carrières-sous-Poissy',
        texte: 'La Seine et l’Oise se rejoignent à [Conflans-Sainte-Honorine](/souris/conflans-sainte-honorine), où les maisons devancent de peu les appartements. [Poissy](/souris/poissy) penche de l’autre côté, avec 82,4 % d’appartements. Carrières-sous-Poissy est la plus récente : **40,2 %** de ses résidences principales ont été achevées entre 2006 et 2020. Achères compte 71,6 % d’appartements et garde de grandes cultures au nord. Près de l’eau, le rat vient vite à l’esprit. Une crotte mesurée sur une photo suffit pourtant à lever le doute, et la souris se cherche dans le bâtiment plutôt que sur la berge.',
        photo: photoVille('conflans-sainte-honorine', 'centre-historique.jpg', 'Le centre historique de Conflans-Sainte-Honorine vu de la Seine, péniches à quai, maisons étagées, tour Montjoie et clocher', 'Le **vieux Conflans** au-dessus des péniches : que l’on vive à quai ou sur le coteau, c’est l’intérieur que l’on inspecte.', 'Alexandrin', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Centre_historique_de_Conflans-Sainte-Honorine.Yvelines.France.jpg'),
      },
      {
        nom: 'La vue qui hésite entre eau et champs : Les Mureaux et Verneuil-sur-Seine',
        texte: 'Aux [Mureaux](/souris/les-mureaux), deux logements sur trois sont des appartements et **39,8 %** des ménages louent un HLM. À Verneuil-sur-Seine, l’espace construit ne couvre qu’un tiers de la commune (Wikipédia), le reste allant aux cultures, à la forêt et aux plans d’eau. Selon l’étage et la rue, on voit donc un immeuble, la Seine ou une parcelle labourée. Dans le premier cas, nous parlons au gardien et suivons la colonne ; dans les deux autres, nous partons de la buanderie, du garage et du bas des portes.',
        photo: photoVille('les-mureaux', 'chemin-pylones.jpg', 'Chemin de terre entre un champ labouré et des buissons, sous une ligne à haute tension, aux Mureaux', 'Un **chemin des Mureaux** entre labours et buissons : face à un tel décor, on commence l’inspection par le garage.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_de_La_Haye_entre_les_bords_de_Seine_aux_Mureaux_et_le_chemin_de_l%27eau_%C3%A0_Flins.jpg'),
      },
      {
        nom: 'La vue d’en haut ou du coteau : Mantes-la-Jolie, Mantes-la-Ville et Limay',
        texte: 'Trois communes qui se font face et qui n’habitent pas de la même façon. [Mantes-la-Jolie](/souris/mantes-la-jolie) compte 81,2 % d’appartements et **67,5 %** de locataires. Mantes-la-Ville est plus partagée, avec 41,7 % de maisons. Limay, sur l’autre rive, en a 46,0 %, entre le fleuve et le plateau du Vexin. Dans une tour, la vue porte loin et l’animal reste près : il suit une gaine. Sur un coteau, c’est le mur enterré, à l’arrière, qui mérite la lampe torche. Un traitement se décide donc avec le bailleur ici, avec le propriétaire là.',
        photo: photoVille('limay', 'maison.jpg', 'Une maison de pierre à volets bleus à Limay', 'Une **maison de pierre à Limay** : dans une façade de ce type, les joints et les seuils se contrôlent un par un.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Limay_(78)_Maison_844.jpg'),
      },
      {
        nom: 'La vue sur l’immeuble d’en face ou sur une pelouse : Saint-Quentin-en-Yvelines et la plaine de Versailles',
        texte: 'La ville nouvelle s’est construite par morceaux. À [Montigny-le-Bretonneux](/souris/montigny-le-bretonneux), 67,0 % des résidences principales datent de 1971 à 1990 ; à Maurepas, 60,7 % ; à Élancourt, 55,3 %. [Trappes](/souris/trappes) a **22,8 %** de résidences principales achevées entre 2006 et 2020, Guyancourt garde des terres agricoles. Plus au nord, Plaisir, Les Clayes-sous-Bois, Bois-d’Arcy et Saint-Cyr-l’École peuvent passer du lotissement au champ en quelques rues. Peu importe le panorama : dans ces bâtiments, le point faible est la traversée d’un réseau, un fourreau, une trappe ou un joint de garage durci.',
        photo: photoVille('maurepas', 'donjon-eglise.jpg', 'Vue du vieux village de Maurepas depuis les champs', 'Le **vieux village de Maurepas** vu des champs : quand la fenêtre donne sur une culture, le bas des portes se vérifie en fin d’été.', 'Johann.d', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maurepas_78_Donjon_et_Eglise.jpg'),
      },
      {
        nom: 'La vue dégagée : Rambouillet, les villages du sud et de l’ouest',
        texte: 'Rambouillet forme une clairière dans un massif de plus de **20 000 hectares** (Wikipédia). La ville compte pourtant 64,4 % d’appartements, preuve qu’un paysage ne résume pas un logement. Autour, bourgs, fermes et maisons isolées peuvent avoir plusieurs annexes : grange, bûcher, cellier, cave. Notre conseil est de les compter avant de nous appeler, car chacune modifie le devis. Et si les traces ressemblent à celles d’un rat, la page [dératisation à Rambouillet](/deratisation/rambouillet) prend la suite.',
        photo: photoVille('rambouillet', 'bergerie.jpg', 'La cour royale de la Bergerie nationale de Rambouillet et ses moutons', 'La **Bergerie nationale** de Rambouillet : au sud du département, une propriété peut réunir plusieurs bâtiments autour d’une cour.', 'Xenophôn', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Royale_de_la_Bergerie_nationale_de_Rambouillet.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris des Yvelines ou visiteur des bois ? Quatre observations qui font la différence',
    intro: 'Dans un département aussi boisé, le petit rongeur du garage n’est pas toujours une souris domestique. Avant tout traitement, confrontez ce que vous avez vu, ou seulement trouvé, à ces quatre fiches. Une image nette envoyée sur WhatsApp nous aide à trancher.',
    items: [
      {
        nom: 'La silhouette : légère, grise, prolongée par une longue queue',
        texte: 'La souris domestique mesure de **13 à 18 cm** si l’on inclut la queue, longue à elle seule de 7,5 à 10 cm (université de Californie). Elle pèse entre **11 et 30 g** d’après Wikipédia. Des yeux très saillants et un ventre bien blanc évoquent plutôt un mulot. Une bête massive au museau arrondi oriente vers le rat ([comparer les deux](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : dans les Yvelines, c’est elle que l’on compare au mulot aperçu près d’un bois.' },
      },
      {
        nom: 'La trace : de petits grains foncés, déposés chaque nuit',
        texte: 'Entre **50 et 75 crottes** par animal et par jour, longues de 3 à 6 mm : l’université du Nebraska donne là un moyen simple de vérifier. Balisez une zone propre avec une feuille de papier et regardez le lendemain. Si de nouveaux grains apparaissent, le passage est actif. Au-delà d’un centimètre, changez de piste et lisez [notre comparatif des crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : photographiez les vôtres avec un objet connu, nous jugerons la taille.' },
      },
      {
        nom: 'Le placard : une odeur et des emballages ouverts',
        texte: 'Un paquet percé au coin, de la semoule répandue, un parfum musqué quand on ouvre la porte. Le nid peut être tout proche, fait de papier, de tissu ou d’isolant réduits en filaments. Ne remettez rien en place avant d’avoir pris une photo du fond du meuble. Ces quelques centimètres montrent en général le tuyau ou la fente par où elle arrive ([souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard** souillé : que la fenêtre donne sur un parc ou sur un parking, l’indice reste le même.' },
      },
      {
        nom: 'Le passage : une ouverture que l’on jugeait trop petite',
        texte: 'Six millimètres suffisent. Vérifiez le contour des tuyaux, l’angle bas du garage, l’aération de la cave, la jonction entre deux murs. L’université du Nebraska recommande de garnir ces trous de **treillis de cuivre** ou de **fibre d’inox**, ou de les fermer au mortier ou avec un grillage à mailles de 6 mm. La paille de fer rouille, elle ne convient donc pas dehors ([les entrées à contrôler](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **petite souris dans une fente** : c’est ce type d’interstice que nous cherchons sur la façade désignée par le paysage.' },
      },
    ],
  },
  local: {
    titre: 'Forêt, plaine, Seine : ce que le paysage des Yvelines explique, et ce qu’il n’explique pas',
    paras: [
      'Commençons par l’idée reçue. Vivre près d’un bois ne condamne personne à héberger des souris, et vivre au cinquième étage n’en protège pas. À notre connaissance, aucun organisme ne recense ces rongeurs commune par commune. Le paysage ne nous sert donc jamais à prédire une invasion. Il répond à une question plus modeste : si une souris est entrée, par quelle face du bâtiment avait-elle le plus d’abris ?',
      'Prenons la plaine. D’après Wikipédia, les surfaces agricoles couvrent environ **47 %** du département, principalement des céréales et d’autres grandes cultures. Une parcelle récoltée perd en peu de temps son couvert, et les petits rongeurs se déplacent vers les haies, les talus, parfois les bâtiments. Une maison dont le garage regarde un champ mérite un contrôle à la fin de l’été. Une autre, à deux rues, le mérite aussi dès qu’un emballage y a été rongé.',
      'Prenons ensuite l’immeuble. Le 78 compte **394 443 appartements**, soit 58,2 % de ses logements (Insee, 2023). L’animal y vit à l’abri, là où sa vie peut durer deux à trois ans, contre moins d’une année dehors (Wikipédia). Il ne voit ni la forêt ni le fleuve : il suit une colonne d’eau chaude, une gaine ou un faux plafond. La vue utile devient alors celle du sous-sol, et nous demandons à visiter la cave.',
      'Reste l’absence. Les Yvelines totalisent **40 022 logements vacants** et 18 096 résidences secondaires ou occasionnelles. Derrière des volets fermés, personne ne remarque une crotte sur le plan de travail. Or une femelle peut mener 5 à 10 portées par an, de cinq ou six petits chacune, selon l’université de Californie. Une visite de temps en temps, placards ouverts, vaut mieux que la plus belle clôture.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris dans les Yvelines (78) : de la fenêtre à la fente, en quatre temps',
    etapes: [
      { t: 'Vous décrivez ce que vous voyez', x: 'Dehors : cour, arbres, voisin, eau ou champ. Dedans : traces, bruit, emballage rongé. Ajoutez deux photos et appelez le **07 68 07 72 19**. Un appartement est traité **dès 120 € TTC** ; une maison, un commerce ou une copropriété reçoit un devis gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'Nous partons de la bonne façade', x: 'Le technicien inspecte d’abord la face la plus exposée, puis les pièces qui la touchent. Il relève les ouvertures de plus de 6 mm, les crottes récentes et les coins où un nid tiendrait. En immeuble, cette étape inclut la gaine et, si le gestionnaire l’ouvre, la cave.' },
      { t: 'Nous installons le matériel sur le trajet', x: 'Pièges mécaniques ou connectés, posés par paires le long des murs et espacés de 3 mètres au maximum. Plaques engluées dans les endroits étroits et propres. Postes fermés à clé si un produit réservé aux professionnels se justifie : il agit en plusieurs jours, jamais en une nuit.' },
      { t: 'Nous fermons le paysage derrière elle', x: 'Une fois les captures terminées, les passages repérés sont rebouchés avec des matériaux résistants aux dents. Un nouveau contrôle a lieu si besoin, selon ce que prévoit le devis. Vous recevez une attestation et la **garantie d’un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris dans les Yvelines (78) : cinq situations types, une par paysage',
    cas: [
      { t: 'Situation type : l’appartement sur cour', x: 'Des crottes apparaissent sous l’évier, au deuxième étage. La cuisine partage un tuyau avec le local du rez-de-chaussée. Nous traitons le logement, puis proposons au syndic de contrôler ce local. Sans son accord, nous fermons au moins le passage du côté de l’occupant.' },
      { t: 'Situation type : la maison contre un bois', x: 'Un petit rongeur file derrière le congélateur du garage. La photo montre un mulot, pas une souris domestique. Le piégeage reste possible, mais l’essentiel du travail se fait au bas de la porte basculante et autour des grilles, avant de regarder les combles.' },
      { t: 'Situation type : deux jardins mitoyens', x: 'Les traces changent de côté chaque semaine. Les deux foyers acceptent une visite commune : un abri adossé à la clôture sert de refuge. On le vide, on place les pièges chez l’un et chez l’autre, et chaque maison voit ses propres accès rebouchés.' },
      { t: 'Situation type : le logement au bord de l’eau', x: 'L’occupant craint des rats parce qu’il vit près de la Seine. Les crottes font 5 mm : ce sont des souris. Elles longent la plinthe d’une cave aménagée. Le traitement se concentre sur cette pièce, sans dispositif sur la berge, et le mur est rejointoyé.' },
      { t: 'Situation type : la longère au milieu des terres', x: 'Trois bâtiments, un seul habité. La souris est vue dans la cuisine, mais les graines sont dans le bûcher. Le devis chiffre le traitement de chaque construction, pour que le propriétaire puisse tout confier ou commencer par la maison.' },
    ],
  },
  quiPaie: {
    titre: 'Souris dans un logement des Yvelines : propriétaire, locataire ou syndic, qui règle ?',
    paras: [
      'Près de six ménages sur dix possèdent leur logement dans le 78 : **58,1 %**, soit 360 498 foyers (Insee, 2023). En maison individuelle, la décision et la dépense leur reviennent entièrement. En appartement, il faut distinguer ce qui se passe derrière la porte et ce qui vient d’une partie commune, d’où l’intérêt d’un diagnostic écrit.',
      'Les **246 543 ménages locataires** peuvent s’appuyer sur l’article 6 de la loi du 6 juillet 1989 : le bailleur doit remettre un logement décent, exempt d’espèces nuisibles et de parasites. Écrivez-lui dès la première trace, avec la date, une photo et la pièce concernée. Près de la moitié de ces locataires, 116 828 ménages, vivent en HLM ; le gardien peut alors relayer le signalement.',
      'La cave, la gaine et le local à déchets d’une copropriété dépendent du **syndic**. Leur dératisation figure parmi les charges que le propriétaire peut répercuter sur l’occupant, indique service-public.fr. En cas de désaccord, l’**ADIL** renseigne gratuitement et le **conciliateur de justice** peut rapprocher les parties. Notre article [qui paie en cas de nuisibles](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque configuration.',
    ],
  },
  faq: [
    { q: 'Quelles villes des Yvelines ont leur propre page consacrée aux souris ?', a: 'Ces dix-là : [Versailles](/souris/versailles), [Sartrouville](/souris/sartrouville), [Saint-Germain-en-Laye](/souris/saint-germain-en-laye), [Mantes-la-Jolie](/souris/mantes-la-jolie), [Poissy](/souris/poissy), [Conflans-Sainte-Honorine](/souris/conflans-sainte-honorine), [Trappes](/souris/trappes), [Les Mureaux](/souris/les-mureaux), [Houilles](/souris/houilles) et [Montigny-le-Bretonneux](/souris/montigny-le-bretonneux). Elles détaillent les quartiers ; ici, nous comparons les secteurs.' },
    { q: 'Vous déplacez-vous aussi dans les petites communes du 78 ?', a: 'Oui, tout le département est desservi, y compris les villages proches de Rambouillet, de la vallée de Chevreuse ou du Vexin. Précisez le nom de la commune, le nombre de bâtiments et la facilité d’accès. Ces trois informations nous servent à préparer le matériel.' },
    { q: 'Le tarif augmente-t-il quand on s’éloigne de Paris ?', a: 'Non, le prix de départ ne varie pas d’une ville à l’autre : dès 120 € TTC pour un appartement, à Chatou comme à Rambouillet. Pour une maison ou un local professionnel, le traitement est chiffré selon la surface, les annexes et les ouvertures à fermer. Le devis est gratuit.' },
    { q: 'Quand pouvez-vous passer dans l’ouest ou le sud des Yvelines ?', a: 'Nous vous le disons à l’appel, d’après les tournées en cours, sans promettre une heure que nous ne pourrions pas tenir. L’équipe travaille sept jours sur sept, soirs et week-ends compris. Signalez tout de suite un nourrisson, un fil rongé ou une cuisine professionnelle.' },
    { q: 'Le département est très boisé : a-t-il plus de souris que ses voisins ?', a: 'Rien ne permet de le dire. Nous ne connaissons aucun comptage des souris par département. La forêt abrite divers petits rongeurs, mais la souris domestique vit d’abord là où l’humain stocke sa nourriture. Une cuisine d’immeuble peut lui convenir autant qu’un cabanon.' },
    { q: 'Comment savoir si j’ai affaire à un mulot plutôt qu’à une souris ?', a: 'Envoyez une photo, même imparfaite. Le mulot a de grands yeux, un pelage plus roux et un ventre clair bien délimité ; la souris domestique est d’un gris plus uniforme. Si vous n’avez que des crottes, le doute peut subsister : le technicien le lèvera sur place, avant tout traitement.' },
    { q: 'Puis-je relâcher une souris capturée dans la forêt de Saint-Germain ou de Rambouillet ?', a: 'Cela ne règle pas le problème chez vous. L’université de Californie signale qu’une souris libérée jusqu’à 800 mètres environ peut retrouver son chemin. Plus loin, elle ne reviendra peut-être pas, mais le trou qui l’a laissée entrer, lui, reste ouvert pour la suivante.' },
    { q: 'Ma maison regarde un champ : à quel moment vérifier les ouvertures ?', a: 'À la fin de l’été, puis une seconde fois quand vous rallumez le chauffage. Passez un crayon sous la porte du garage, autour des tuyaux et dans les grilles. S’il entre, l’ouverture est à fermer. Dégagez aussi ce qui est appuyé contre le mur, côté parcelle.' },
    { q: 'Au cinquième étage, sans balcon ni jardin, d’où peut venir une souris ?', a: 'De l’intérieur du bâtiment, probablement, et c’est là que le traitement se joue. Gaine technique, colonne d’eau, faux plafond ou vide derrière une cloison relient les niveaux entre eux. Notre article sur les [souris dans les murs](/blog/souris-dans-les-murs-cloisons) explique ces trajets. Demandez à vos voisins de palier s’ils ont trouvé des traces.' },
    { q: 'Traitez-vous les souris dans une péniche habitée ?', a: 'Oui, les péniches qui servent de logement font partie de nos interventions, sur la Seine comme sur l’Oise. Indiquez le quai, l’accès à pied et les espaces fermés sous le plancher. Les réserves de nourriture et les passages de câbles sont examinés avec le reste.' },
    { q: 'J’ai des poules et un sac de grain au fond du jardin : que changer ?', a: 'Le stockage, avant tout. Mettez le grain dans un bidon métallique à couvercle, retirez la mangeoire le soir et surélevez les sacs. Placez ensuite les pièges hors de portée des volailles. Si vous refusez tout raticide, dites-le : une [méthode par piégeage seul](/services/deratisation-ecologique) peut être étudiée.' },
    { q: 'Je gère des immeubles à Versailles, Trappes et Mantes-la-Jolie : comment organiser le traitement ?', a: 'Adressez-nous une liste unique : adresse, étage signalé, nom du gardien, accès à la cave. Nous établissons un devis par site, avec la même présentation, pour que vous puissiez les comparer. Chaque immeuble garde son attestation, utile en assemblée comme en cas de contrôle.' },
    { q: 'Je loue un logement à des visiteurs du château de Versailles : que faire entre deux séjours ?', a: 'Inspectez l’évier, le dessous du lit et la poubelle au départ des voyageurs, puis bloquez les réservations si vous trouvez des crottes. Nous pouvons chercher l’accès pendant la vacance. Un cas proche est raconté dans [souris et location de courte durée](/blog/souris-airbnb-saint-maur-des-fosses).' },
    { q: 'Ma résidence secondaire des Yvelines reste fermée l’hiver : comment la protéger ?', a: 'Avant le départ, emportez toutes les denrées ouvertes, videz les poubelles et laissez les portes de placards entrouvertes. Demandez à quelqu’un de regarder l’évier et le garage de temps à autre. Un piège connecté peut aussi signaler une capture en votre absence.' },
    { q: 'Vaut-il mieux traiter la maison entière ou seulement la pièce touchée ?', a: 'La pièce d’abord, puis celles qui se trouvent sur le trajet. Comme une souris reste d’ordinaire à moins de 9 mètres de son nid, tout équiper n’a pas grand sens. En revanche, le contrôle des ouvertures, lui, porte sur l’ensemble des façades.' },
    { q: 'Je n’en ai vu qu’une : faut-il déjà appeler ?', a: 'Un appel ne vous engage à rien, et une photo aide à y voir clair. Une souris seule existe, mais deux ou trois jours d’observation avec une feuille blanche sous l’évier renseignent mieux qu’une supposition. Si des grains reviennent chaque matin, ne tardez pas.' },
    { q: 'Comment protégez-vous un enfant ou un animal pendant le traitement ?', a: 'Nous choisissons l’emplacement et le type de dispositif après vous avoir écouté. Les produits professionnels restent dans des postes verrouillés, les pièges passent derrière un meuble fixe ou dans une pièce fermée. Signalez aussi un chat qui sort, un chien curieux ou un rongeur domestique.' },
    { q: 'Les ultrasons sont-ils utiles dans un grand garage ?', a: 'Nous vous les déconseillons. L’université de Californie juge leur utilité très limitée, et un garage encombré n’arrange rien. Un joint de porte en bon état, des sacs fermés et deux pièges bien orientés rendent plus de services ([notre analyse](/blog/ultrasons-anti-rongeurs-efficaces)).' },
    { q: 'Au bout de combien de temps une maison retrouve-t-elle le calme ?', a: 'La durée du traitement dépend du nombre d’animaux et d’accès. Un piège peut fonctionner dès la première nuit ; un appât professionnel demande plusieurs jours. Nous considérons le problème réglé quand les captures s’arrêtent, que plus aucune crotte fraîche n’apparaît et que les trous sont fermés.' },
    { q: 'Mon entreprise a des bureaux à Vélizy et un entrepôt près de Poissy : un seul interlocuteur ?', a: 'Oui, un seul numéro suffit. Les deux sites n’auront pas le même plan : cuisine partagée et faux plafonds d’un côté, quais et stockage de l’autre. Vous pouvez demander un véhicule banalisé et un passage en dehors des heures d’ouverture ([nos services aux professionnels](/professionnels)).' },
    { q: 'J’habite en bordure des Yvelines : quelles pages consulter de l’autre côté ?', a: 'Vers l’est, les [souris dans les Hauts-de-Seine](/souris/hauts-de-seine) ; au nord, celles du [Val-d’Oise](/souris/val-d-oise) ; au sud-est, celles de l’[Essonne](/souris/essonne). Pour comprendre la méthode sans entrer dans une ville, lisez la page [service souris](/services/souris).' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_DEUX, COMMUNES, WIKI_78, WIKI_COMMUNES, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris dans les Yvelines (78) : la page en un coup d’œil',
      points: [
        '**Votre vue** : cour, arbres, jardin, fleuve ou champ, elle désigne la façade à inspecter.',
        '**Votre ville** : dix pages détaillées, et un déplacement possible dans les 259 communes.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit pour le reste ([grille](/tarifs/deratisation)).',
        '**L’indice à photographier** : une crotte de 3 à 6 mm, à côté d’une pièce de monnaie.',
        '**Le trou à chercher** : 6 mm, le diamètre d’un crayon.',
        '**Le traitement** : pièges, plaques, postes verrouillés, puis rebouchage.',
        '**Après** : attestation et garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'L’Insee compte ici des maisons, des appartements et des ménages. Wikipédia décrit des forêts et des champs. Ni l’un ni l’autre ne mesure la présence de souris : nous utilisons ces données pour orienter une inspection, pas pour classer les villes des Yvelines.',
    interventionNote: 'Envie de voir à quoi ressemble une capture réelle ? Nous en montrons une dans [une souris prise sur plaque à Paris 11e](/blog/souris-plaque-engluee-paris-11), avec l’emplacement choisi et la raison de ce choix.',
    methodes: {
      titre: 'Pièges, plaques, postes : quel traitement anti-souris pour quel décor des Yvelines ?',
      intro: 'Nous n’arrivons pas avec un seul outil. Le lieu, la poussière, les enfants, les animaux et le temps que vous passez sur place décident du dispositif. Voici nos associations les plus courantes.',
      items: [
        { t: 'Cuisine sur cour : la plaque discrète', x: 'Elle se glisse derrière une plinthe de meuble, à plat contre le mur, dans un endroit propre et inaccessible. Elle confirme en peu de temps le côté par lequel l’animal circule.' },
        { t: 'Garage côté bois : le piège mécanique', x: 'Il supporte le froid et la poussière. Deux pièges voisins, tournés vers le mur, couvrent mieux un passage qu’un seul posé au milieu de la pièce ([où les placer](/blog/ou-poser-piege-a-souris)).' },
        { t: 'Maison rarement ouverte : le piège connecté', x: 'Il transmet l’information d’une capture. On évite ainsi de découvrir l’animal des semaines plus tard, et l’on sait que quelque chose bouge avant de revenir.' },
        { t: 'Foyer installé : le poste d’appâtage fermé', x: 'Le produit est réservé aux professionnels, enfermé dans un boîtier. Le technicien vérifie ce qui a été consommé avant de décider de la suite.' },
        { t: 'Poulailler, potager, refus du raticide : le multicapture', x: 'Le piège **Ekomille** capture plusieurs rongeurs sans appât empoisonné. Il convient aux propriétés où l’on tient à écarter tout produit ([la dératisation sans raticide](/services/deratisation-ecologique)).' },
      ],
    },
    pourquoi: {
      titre: 'Six engagements pour les habitants des Yvelines aux prises avec des souris',
      items: [
        { t: 'Regarder dehors et dedans', x: 'L’inspection comprend la façade, les annexes accessibles et les pièces, pas seulement l’évier.' },
        { t: 'Nommer l’animal', x: 'Souris, mulot ou rat : dans un département de bois et de champs, cette étape évite un traitement mal choisi.' },
        { t: 'Employer des personnes formées', x: 'Chaque technicien qui manipule un biocide professionnel possède le Certibiocide.' },
        { t: 'Refermer ce qui était ouvert', x: 'Capturer sans reboucher laisse la voie libre. Les accès repérés figurent dans la proposition.' },
        { t: 'Chiffrer avant de commencer', x: 'Vous connaissez le coût du traitement avant l’intervention, et le devis est gratuit.' },
        { t: 'Rester discrets', x: 'Un véhicule sans marquage est possible sur demande, pour un commerce comme pour une rue calme.' },
      ],
    },
    attente: {
      titre: 'Vous attendez le technicien dans les Yvelines ? Préparez la visite souris en dix gestes',
      faire: [
        'Prendre une photo de la **vue extérieure** depuis la pièce touchée.',
        'Poser une **feuille blanche** sous l’évier pour voir si des crottes reviennent.',
        'Transvaser **pâtes, riz et croquettes** dans des boîtes rigides.',
        'Libérer un passage vers le **compteur**, la cave et le garage.',
        'Noter l’**heure des bruits** et la pièce où ils sont les plus nets.',
      ],
      eviter: [
        'Balayer des crottes sèches : **aérez 30 minutes**, mettez des gants et mouillez-les.',
        'Verser du **raticide en vrac** au jardin ou dans la cave.',
        'Boucher tous les trous **avant les captures** : l’animal peut rester enfermé.',
        'Changer les **pièges de place** chaque matin.',
        'Conclure au **rat** parce que l’on vit près de la Seine.',
      ],
      note: 'Pour nettoyer, les centres américains de contrôle des maladies conseillent un volume d’eau de Javel pour neuf volumes d’eau, laissé cinq minutes. La souris compte parmi les réservoirs de la leptospirose selon Santé publique France ([les précautions utiles](/blog/leptospirose-ile-de-france-risques-prevention)).',
    },
    tarifsIntro: 'Dans les Yvelines, un tiers des résidences principales ont cinq pièces ou plus, et ces logements ont en général davantage de recoins à vérifier. Le tarif de départ, 120 € TTC, concerne l’appartement. Pour une maison, dites-nous ce que l’on voit des fenêtres et ce qui touche les murs : garage, abri, bûcher. Le devis est gratuit.',
    garantie: {
      titre: 'Une souris revient dans les Yvelines ? Un an de garantie sur les zones traitées',
      paras: [
        'Durant les douze mois qui suivent, si une souris reparaît dans une zone que nous avons traitée, vous nous écrivez et nous revenons. Le technicien reprend le relevé des ouvertures et cherche ce qui a bougé : un joint arraché, une grille tordue, un câble passé par un artisan.',
        'Le paysage, lui, ne se garantit pas. Un champ sera récolté, une haie poussera, un voisin fera des travaux. C’est pourquoi le devis nomme les zones couvertes : cuisine, garage, cave. Si l’animal apparaît ailleurs, prévenez-nous aussi, nous vous dirons franchement si cela relève de la garantie.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, bureaux et résidences des Yvelines : une réponse aux souris site par site',
      intro: 'Un professionnel gère rarement un seul type de bâtiment. Nous établissons donc un devis pour chaque adresse, présenté de la même façon, afin que vos équipes s’y retrouvent.',
      items: [
        { t: 'Hôtels et hébergements', x: 'Le département compte **123 hôtels** et 7 637 chambres (Insee, 2026). Nous partons de la salle des petits déjeuners et de la réserve, puis de la chambre signalée.' },
        { t: 'Restaurants et métiers de bouche', x: 'Le règlement (CE) 852/2004 exige des exploitants des procédures de lutte contre les nuisibles. L’attestation remise après notre passage aide à montrer ce qui a été fait.' },
        { t: 'Bureaux et sites d’activité', x: 'Tisanerie, distributeur, faux plafond : la nourriture d’appoint suffit à fixer une souris. Le traitement peut être calé hors présence des salariés.' },
        { t: 'Copropriétés, foyers et Ehpad', x: 'Cuisine collective, local à déchets, gaines : nous convenons d’un circuit avec la direction ou le syndic, et les dispositifs restent fermés ou hors d’atteinte des résidents.' },
      ],
    },
    prevention: {
      titre: 'Garder la vue, pas la souris : cinq habitudes pour les maisons et appartements du 78',
      items: [
        { t: 'Dégager le pied des murs', x: 'Une bande libre, sans feuilles ni planches, rend visible la moindre ouverture et retire un couvert à l’animal.' },
        { t: 'Éloigner le bois et le compost', x: 'Un tas appuyé contre la façade crée un abri à deux pas de la porte. Quelques mètres de distance changent la donne.' },
        { t: 'Fermer les portes au bon niveau', x: 'Regardez le jour sous la porte du garage depuis l’intérieur, lumière éteinte. Si la rue apparaît, le joint est à remplacer.' },
        { t: 'Surveiller les travaux', x: 'Fibre, chauffage, cuisine : faites reboucher le percement avant que l’artisan ne range ses outils.' },
        { t: 'Partager l’information', x: 'Dans une résidence ou une allée, un message aux voisins dès les premières traces permet de comparer les pièces touchées.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris dans les Yvelines (78) : quand la fenêtre n’a plus d’importance',
      paras: [
        'Une souris dans une chambre d’enfant, une gaine électrique mordue, un restaurant qui ouvre bientôt : oubliez le paysage et mettez la pièce à l’abri. Fermez la porte, calfeutrez le bas avec un linge, rangez la nourriture. Si un fil est à nu, coupez le circuit : l’université de Californie rappelle que ces dégâts peuvent provoquer un incendie.',
        'Appelez ensuite le **07 68 07 72 19** en prononçant le mot **urgence** et le nom de votre commune. Notre **exterminateur** vous dira ce qui est possible et à quel prix, y compris un dimanche. Ces **urgences** se préparent mieux avec une photo : envoyez-la par WhatsApp pendant que nous parlons.',
      ],
    },
    mairieNote: 'Une mairie des Yvelines s’occupe de ses bâtiments, de ses rues et de ses parcs, pas des souris d’un logement privé. Si elles semblent venir d’un terrain communal ou d’un immeuble à l’abandon, signalez-le par écrit, avec l’adresse et une photo. Pour le reste, adressez-vous au bailleur, au syndic ou à une entreprise certifiée.',
  },
}

export default fiche
