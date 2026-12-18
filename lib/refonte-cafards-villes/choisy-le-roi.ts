import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

// Choisy-le-Roi (94600) : faits tirés de infos_caf.py (geo.api.gouv.fr) et du dossier
// maquettes/outils/derat-blocs/dossiers/choisy-le-roi.txt (Wikipédia). Rédigé le 18/12/2026.
const GEO = geo('94022', 'Choisy-le-Roi')
const WIKI = wiki('Choisy-le-Roi', 'deux rives de la Seine, tours de la dalle, quartier Barbusse, transports, parcs')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Tours de la dalle, résidences du quartier Barbusse, commerces autour de la gare RER C, maisons et caves des bords de Seine : à Choisy-le-Roi, le cafard ne se cache pas au même endroit selon la rue et l’étage. Nous identifions d’abord la blatte, trouvons son nid, et seulement ensuite choisissons le traitement : appât, insecticide localisé ou vapeur.',
  societe: {
    titre: 'Société de désinsectisation à Choisy-le-Roi (94600) : une ville à cheval sur la Seine',
    paras: [
      'Avec **45 946 habitants** sur **5,42 km²** (Insee), Choisy-le-Roi dépasse les **8 400 habitants au km²**. D’après Wikipédia, c’est, avec Paris, la seule commune de la petite couronne qui s’étend **sur les deux rives de la Seine**. Pour qui chasse les blattes, la ville juxtapose deux mondes : des immeubles collectifs serrés autour de la dalle et de la gare, et des rues de pavillons avec caves, sous-sols et jardins, où les problèmes ne ressemblent pas du tout à ceux des étages.',
      'Sur la « **dalle** », trois tours (de l’Église, de la Seine et du Parc) montent à **88, 81 et 68 mètres**, et huit autres immeubles de la commune dépassent les 50 mètres. Dans ces hauteurs, la **blatte germanique** trouve exactement ce qu’elle aime : des cuisines chauffées toute l’année, alignées les unes sous les autres et reliées par les mêmes **colonnes d’évacuation**. Le petit cafard brun clair qui sort de sous votre évier n’est pas forcément né chez vous ; notre **société de désinsectisation** cherche donc d’abord le chemin qu’il emprunte, avant de choisir un produit.',
      'Depuis **Saint-Maurice**, l’A86 ou les départementales 5 et 86 nous déposent à Choisy-le-Roi en peu de temps, du lundi au dimanche et jusqu’en soirée. Pour les autres indésirables de la commune, voyez aussi nos pages [dératisation à Choisy-le-Roi](/deratisation/choisy-le-roi), [punaises de lit](/punaises-de-lit/choisy-le-roi), [souris](/souris/choisy-le-roi), [puces](/puces/choisy-le-roi) et [nids de guêpes](/destruction-nid-guepes/choisy-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '8 475 hab/km²', texte: 'à Choisy-le-Roi (45 946 habitants sur 5,42 km²). Avec autant de foyers serrés sur un petit territoire, une colonie de blattes passe sans peine d’un logement au suivant par les murs et les tuyaux.', source: GEO },
    { valeur: '88 mètres', texte: 'la hauteur de la tour de l’Église, la plus haute des trois tours de la dalle (d’après Wikipédia). Dans un immeuble de cette taille, la lutte contre les cafards se raisonne par colonne de cuisines, pas seulement par appartement.', source: WIKI },
    { valeur: '18 à 50 œufs', texte: 'tiennent dans l’étui que fabrique une blatte germanique (une trentaine le plus souvent). Elle le promène sous son ventre jusqu’à peu avant la naissance des jeunes, ce qui met les œufs à l’abri de la plupart des produits (université de Californie).', source: UC_IPM },
    { valeur: '30 jours', texte: 'c’est à peu près le temps qui sépare la ponte de l’éclosion chez la blatte germanique. Les jeunes sortent donc bien après le premier passage du technicien, et le traitement doit le prévoir.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Choisy-le-Roi : de la dalle aux quais, secteur par secteur',
    intro: 'Choisy-le-Roi change de visage en quelques rues : tours du centre, résidences du quartier **Barbusse**, commerces autour de la **gare du RER C**, promenades des **Gondoles** au bord de la Seine, pavillons en allant vers **Thiais** et **Orly**. Chaque secteur a ses cachettes à blattes, et donc sa manière de conduire le traitement.',
    zones: [
      {
        nom: 'La dalle et les immeubles de grande hauteur du centre',
        texte: 'Autour de la dalle, les tours de logements empilent des dizaines de cuisines sur la même verticale. Une blatte germanique suit les **tuyauteries** et les **coffrages** qui traversent les planchers ; elle se glisse aussi sous la porte palière et longe les plinthes du couloir. Nous inspectons votre cuisine et votre salle de bains, puis le **palier** et, quand nous y avons accès, la **gaine** de votre colonne. Un nid repéré dans la gaine change toute la stratégie : le gestionnaire de l’immeuble doit alors être prévenu.',
        photo: photoVille('choisy-le-roi', 'cour-square-anatole-france.jpg', 'Une cour de résidence aux volets roulants rouges près du square Anatole-France, une tour en arrière-plan', 'Près du **square Anatole-France**, une tour en fond : au centre-ville, les blattes voyagent d’étage en étage le long des évacuations.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Anatole_France_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_2.jpg'),
      },
      {
        nom: 'La gare du RER C et les commerces de bouche',
        texte: 'Le quartier de la **gare**, où se croisent aussi de nombreuses lignes de bus, rassemble restauration rapide, boulangeries et petites supérettes. Dans ces commerces, la blatte germanique arrive souvent avec les **cartons de livraison**, puis s’installe derrière les vitrines réfrigérées, sous les comptoirs et dans les moteurs des appareils. Nous passons quand le rideau est baissé et laissons au commerçant un plan de lutte, un carnet de suivi des visites et un justificatif pour l’inspection sanitaire.',
        photo: photoVille('choisy-le-roi', 'gare-rer-c.jpg', 'La gare RER C de Choisy-le-Roi', 'La **gare RER C** : tout autour, commerces et restaurants reçoivent chaque jour des livraisons, un moyen de transport idéal pour les blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Choisy_Roi_1.jpg'),
      },
      {
        nom: 'Le quartier Barbusse et ses résidences',
        texte: 'Au nord de l’**avenue Jean-Jaurès**, le secteur **Barbusse** est classé quartier prioritaire (d’après Wikipédia) et compte beaucoup d’immeubles collectifs. Dans une résidence, un appartement traité au milieu de voisins infestés finit presque toujours par être recolonisé. Nous conseillons aux locataires concernés de signaler le problème ensemble, par écrit, au **bailleur**, qui peut alors commander une désinsectisation par cage d’escalier, **local à déchets** compris.',
        photo: photoVille('choisy-le-roi', 'square-salvador-allende-barbusse.jpg', 'Le square Salvador-Allende dans le quartier Barbusse à Choisy-le-Roi', 'Le **square Salvador-Allende**, quartier Barbusse : en résidence, la lutte contre les cafards se coordonne entre voisins et avec le bailleur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Salvador_Allende_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_1.jpg'),
      },
      {
        nom: 'Les Gondoles et les bords de Seine',
        texte: 'Le long du **quai des Gondoles**, autour du parc et de sa **ferme pédagogique**, maisons et petits immeubles proches du fleuve ont souvent des **caves** et des **sous-sols** frais et humides. C’est le territoire de la **blatte orientale**, grosse et sombre, qui remonte des réseaux par un **regard** ou un **siphon** resté à sec. Ici, nous commençons par le bas : canalisations, passages de tuyaux, pied des murs, avant de passer aux pièces d’eau du rez-de-chaussée.',
        photo: photoVille('choisy-le-roi', 'quai-des-gondoles.jpg', 'Le quai des Gondoles à Choisy-le-Roi', 'Le **quai des Gondoles** : près de la Seine, les caves et les regards humides attirent surtout la blatte orientale.', '1quidam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quai_des_Gondoles_de_Choisy-le-Roi.JPG'),
      },
      {
        nom: 'Les rues de pavillons',
        texte: 'Dans les secteurs pavillonnaires, comme en allant vers **Thiais** et **Orly**, les maisons ont un **garage**, parfois un **vide sanitaire**, et une cuisine de plain-pied ouverte sur le jardin. Les cafards y sont moins fréquents qu’en immeuble ; quand ils s’installent, c’est souvent après l’arrivée d’un meuble ou d’un appareil d’occasion, ou par une **évacuation** mal raccordée. Une maison se traite niveau par niveau, du sous-sol à la cuisine, avec un soin particulier pour les siphons des pièces peu utilisées.',
        photo: photoVille('choisy-le-roi', 'pavillons-rue-des-paquerettes.jpg', 'Les pavillons à toits de tuiles de la rue des Pâquerettes à Choisy-le-Roi', 'Les pavillons de la **rue des Pâquerettes** : en maison, on cherche les blattes du sous-sol jusqu’à la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_P%C3%A2querettes_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Choisy-le-Roi ? 4 photos pour l’identifier',
    intro: 'Le choix du traitement dépend de l’insecte. Une blatte aperçue dans la cuisine d’une tour du centre et une autre surprise dans la cave d’une maison des Gondoles n’appartiennent généralement pas à la même espèce. Ces quatre images vous aideront ; en cas de doute, un cliché pris au téléphone et envoyé sur WhatsApp suffit, nous identifions gratuitement.',
    items: [
      {
        nom: 'La blatte germanique, petite et brun clair',
        texte: 'Adulte, elle mesure **13 à 16 mm**. Sa couleur brun clair et ses **deux bandes sombres** juste derrière la tête la distinguent. Elle ne vit jamais dehors : on la trouve près de l’eau et de la chaleur, sous l’évier, derrière le four, dans les moteurs du réfrigérateur ou du lave-linge. C’est elle qui envahit les cuisines de la dalle et de Barbusse ; le **gel appât** est l’arme la plus efficace contre elle.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique**, petit cafard couleur caramel marqué de deux traits noirs.' },
      },
      {
        nom: 'La blatte orientale, grosse et presque noire',
        texte: 'Nettement plus longue (**18 à 29 mm**), d’un brun profond virant au noir, brillante, elle avance sans hâte et reste incapable de voler. Ses repaires : **sous-sols**, **réseaux d’assainissement**, **tuyauteries**. Elle gagne le rez-de-chaussée en remontant un siphon desséché ou en passant par le jour laissé autour d’une conduite. Près des quais et dans les maisons avec sous-sol, c’est elle que l’on rencontre le plus souvent.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, noires une fois adultes et brun-rouge en grandissant : on les croise dans les sous-sols proches de la Seine.' },
      },
      {
        nom: 'L’oothèque, la capsule où grandissent les œufs',
        texte: 'Brune, allongée et finement striée, elle rappelle une petite gélule. Celle de la blatte germanique, longue d’**environ 6 mm**, abrite de **18 à 50 œufs** ; la mère la garde collée à l’arrière de son corps jusqu’aux derniers jours avant l’éclosion. Celle de la blatte orientale, qui contient **12 à 18 œufs**, est déposée près d’une source de nourriture. Tomber sur l’une ou l’autre chez soi, c’est la preuve d’une reproduction sur place ([œufs de cafards : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **blatte germanique** femelle qui transporte sa capsule d’œufs, ou **oothèque**.' },
      },
      {
        nom: 'Les jeunes blattes, sans ailes',
        texte: 'Les jeunes qui sortent de l’oothèque mesurent **environ 3 mm**, sont **sombres** et n’ont **pas d’ailes**. Beaucoup les prennent pour des fourmis, des punaises ou d’autres petits insectes ([les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)). Des jeunes de tailles différentes dans le même placard signifient que plusieurs générations vivent déjà chez vous : il ne faut plus attendre.',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes germaniques** : quelques millimètres, sombres, sans ailes.' },
      },
    ],
  },
  local: {
    titre: 'Choisy-le-Roi au quotidien : hauteurs, fleuve, transports et blattes',
    paras: [
      'Dans les grands immeubles de Choisy-le-Roi, la chaleur ne retombe presque jamais : chauffage l’hiver, appareils électriques et colonnes d’eau chaude le reste de l’année. Or il faut descendre sous **15 °C** pour que la blatte germanique cesse presque de se développer (université Rutgers, détails dans notre [article sur le cycle de vie](/blog/cycle-de-vie-cafard)). Dans un logement tempéré, rien ne la freine : une colonie installée à l’automne continue de grossir tout l’hiver, et attendre le froid ne règle rien.',
      'La **Seine** traverse la commune, et avec elle le réseau d’égouts qui relie les deux rives. C’est par ce réseau que la **blatte orientale** gagne les sous-sols des maisons et des petits immeubles proches des quais. Une salle d’eau de cave rarement utilisée, un siphon de sol qui s’assèche, une grille de regard mal ajustée : voilà ses entrées habituelles. Faire couler de l’eau chaque semaine dans les évacuations inutilisées et garnir de mastic le pourtour des conduites lui ferme souvent la porte.',
      'Choisy-le-Roi est un carrefour de transports du sud-est parisien : **RER C**, **tramway T9** et ses quatre stations sur la commune (Verdun-Hoche, Rouget-de-Lisle, Carle-Darthé et Four-Peary), bus TVM et nombreuses lignes. Les cafards ne s’accrochent pas aux voyageurs, mais ils circulent avec ce que l’on transporte : **cartons de déménagement**, **électroménager** de seconde main, meubles de cuisine démontés. Avant d’installer un appareil récupéré, inspectez l’arrière et la grille du moteur avec une lampe, et ne laissez jamais traîner les cartons vides.',
      'Le centre garde aussi des traces de l’ancien bourg, né au bord du fleuve, et du château royal : une aile des communs subsiste dans la **cité Anatole-France**, et plusieurs maisons anciennes bordent les rues historiques. Dans ce bâti ancien, les canalisations ont été modifiées au fil des décennies, avec des passages de tuyaux mal rebouchés et des coffrages creux. Ce sont des couloirs parfaits pour les blattes : le technicien les note au fil de sa visite et vous dit lesquels reboucher en priorité.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Choisy-le-Roi (94600) : comment se déroule notre passage',
    etapes: [
      { t: 'Le devis sur photo', x: 'Prenez en photo l’insecte, ses crottes (de petits points noirs) ou une capsule d’œufs : cela nous permet de savoir à quelle blatte nous avons affaire et d’annoncer un prix. Pour un studio, un T1 ou un T2, le traitement démarre à **120 € TTC** ; au-delà, nous établissons un devis gratuit ([détail de nos prix](/tarifs/cafards)).' },
      { t: 'L’inspection des cachettes', x: 'Torche en main, le technicien passe en revue l’arrière de l’électroménager, les gonds des placards hauts, le meuble sous évier, le bas des murs et les habillages de tuyaux. En tour, il jette aussi un œil au palier et à la gaine quand elle est accessible ; en maison près du fleuve, il débute au sous-sol.' },
      { t: 'L’application adaptée', x: 'Des micro-gouttes de **gel appât** jalonnent les parcours des blattes, qui l’emportent jusqu’à leurs abris. Sur une infestation installée, un technicien **Certibiocide** complète avec une pulvérisation ciblée d’**insecticide professionnel** dans les fentes et les gaines. Là où l’on préfère éviter tout produit, joints et abords des aliments, la **vapeur sèche** fait le travail.' },
      { t: 'Le suivi et l’attestation', x: 'Une partie des œufs, protégée par l’oothèque, n’éclora qu’après notre départ : le devis précise les modalités du contrôle qui permet de finir le travail. Un document récapitulatif vous est remis pour le bailleur, le syndic ou l’inspection, avec une **garantie d’un an** sur les pièces concernées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Choisy-le-Roi (94600) : les situations les plus fréquentes',
    cas: [
      { t: 'L’appartement en hauteur dans une tour du centre', x: 'Des blattes apparaissent la nuit autour de l’évier, alors que la cuisine est propre. Le plus souvent, elles arrivent par le passage de la colonne d’évacuation, derrière le meuble bas. Après le gel, nous vous montrons l’ouverture à boucher et vous laissons un compte rendu écrit : transmis au gestionnaire, il permet de faire contrôler les étages du dessus et du dessous.' },
      { t: 'Le commerce alimentaire près de la gare', x: 'Snack, boulangerie ou supérette : la chaleur des fours et des vitrines réfrigérées entretient les blattes toute l’année. Nous intervenons boutique fermée, revenons à intervalles fixes et tenons à jour le carnet de suivi, conformément au règlement européen (CE) 852/2004 qui oblige les exploitants à se protéger des nuisibles ([organiser la lutte dans un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le locataire qui vient d’arriver à Barbusse', x: 'Des cafards dès la première semaine dans un logement loué : l’infestation précède presque toujours l’entrée dans les lieux. Photographiez-les avec la date, écrivez au bailleur, et gardez notre attestation : la loi impose de louer un logement exempt de nuisibles ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).' },
      { t: 'La grosse blatte noire dans une cave près des quais', x: 'Un insecte sombre, lent, de plus de deux centimètres, au sous-sol ou dans une salle d’eau du rez-de-chaussée : il s’agit presque à coup sûr d’une **blatte orientale** sortie du réseau d’évacuation. Le sous-sol, le bas des murs et les salles d’eau reçoivent le traitement, puis nous contrôlons chaque siphon et chaque regard ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'Le pavillon après l’achat d’un appareil d’occasion', x: 'Un réfrigérateur ou un lave-vaisselle acheté d’occasion, et quelques semaines plus tard des petites blattes dans la cuisine. La colonie voyageait dans le moteur. Nous traitons l’appareil et la cuisine, inspectons les pièces voisines, et la maison retrouve rapidement le calme si le foyer était encore limité.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Choisy-le-Roi : à qui revient la facture du traitement ?',
    paras: [
      'Le texte de référence est la loi de 1989 sur les baux d’habitation. Son article 6 oblige le propriétaire qui loue à remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des cafards découverts en emménageant, ou dans les toutes premières semaines, engagent donc en principe la responsabilité du **propriétaire**. Le réflexe à avoir : un courrier ou un courriel daté, accompagné de photos.',
      'Pendant le bail, lorsque seul votre logement est touché et que l’origine tient à son occupation, le traitement reste en général à votre charge. Mais dans les tours et les résidences de Choisy-le-Roi, les blattes viennent souvent des **parties communes** ou des logements voisins : gaines, local à poubelles, caves. Dans ce cas, le **bailleur** ou le **syndic** doit organiser une désinsectisation collective ; d’après service-public.fr, cette dépense fait partie des **charges** qu’il peut répercuter sur les locataires.',
      'Sur le terrain, la solution la plus économique pour tout le monde reste le traitement groupé : plusieurs logements d’une même colonie traités le même jour coûtent moins cher que des interventions dispersées, et donnent un résultat durable. Le compte rendu que nous laissons, avec les pièces traitées et les passages repérés, donne du poids à la demande des locataires.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des cafards à Choisy-le-Roi ?', a: 'Un petit logement (T1 ou T2) se traite **dès 120 € TTC**. Au-delà, pavillon, grand appartement ou boutique, nous établissons gratuitement un devis à partir d’une photo ou d’un échange téléphonique, et vous l’avez en main avant notre arrivée ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Pouvez-vous venir en urgence à Choisy-le-Roi, un soir ou un dimanche ?', a: 'Oui, et sans surcoût : nos plannings incluent les soirées, les samedis et les dimanches. Depuis notre base de Saint-Maurice, Choisy-le-Roi est sur nos trajets habituels. Pour un commerce, nous calons le passage hors des heures d’ouverture.' },
    { q: 'J’habite une tour de la dalle : pourquoi les cafards reviennent-ils toujours ?', a: 'Parce que les cuisines d’une tour sont reliées par les mêmes **colonnes** et les mêmes **gaines**. Tant qu’un logement de la colonne reste infesté, les blattes repartent à la conquête des autres. Traitez votre appartement, colmatez le passage des tuyaux sous l’évier, et demandez au gestionnaire un traitement de la colonne entière.' },
    { q: 'Le local à déchets ou le vide-ordures de ma tour attire les cafards : que faire ?', a: 'Signalez-le par écrit au **bailleur** ou au **syndic**, avec photos : ce sont des parties communes, dont l’entretien et la désinsectisation lui reviennent. En attendant, fermez soigneusement vos sacs, ne jetez rien en vrac dans le conduit et sortez vos déchets le soir plutôt que de les garder au chaud dans la cuisine.' },
    { q: 'Je suis locataire dans le quartier Barbusse : à qui dois-je m’adresser ?', a: 'D’abord à votre **bailleur**, par écrit, en joignant des photos datées. Si vos voisins de palier voient aussi des cafards, faites une démarche commune : un signalement groupé pèse davantage et permet d’obtenir un traitement de la cage d’escalier entière, plus efficace qu’une intervention logement par logement.' },
    { q: 'Vous intervenez dans les commerces autour de la gare RER C ?', a: 'Oui : restauration rapide, boulangeries, supérettes, épiceries. Nous venons boutique fermée, rédigeons le plan de lutte, consignons chaque visite et fournissons le justificatif demandé par les inspecteurs. La fréquence des visites dépend de votre activité et du niveau d’infestation de départ.' },
    { q: 'Un gros cafard noir dans la cave de ma maison près des quais : est-ce grave ?', a: 'C’est très probablement une **blatte orientale**, l’espèce des caves et des canalisations. Elle se multiplie moins vite que la blatte germanique mais s’installe durablement dans les sous-sols humides. Le traitement vise le sous-sol et les salles d’eau, mais l’essentiel est de lui barrer la route : siphons secs, regards, trous autour des tuyaux ([le cafard noir dans la maison](/blog/cafard-noir-maison)).' },
    { q: 'Dans mon pavillon, par où les cafards ont-ils pu entrer ?', a: 'Trois portes d’entrée reviennent souvent : un **appareil** ou un **meuble d’occasion** qui transportait une colonie, une **évacuation** mal raccordée ou un siphon sec au sous-sol, et des **cartons** stockés au garage. En maison, une infestation se limite souvent à une ou deux pièces, ce qui facilite le traitement si l’on agit tôt.' },
    { q: 'Les cafards peuvent-ils venir des parcs ou des berges de la Seine ?', a: 'Pas la blatte germanique, qui vit exclusivement à l’intérieur des bâtiments. La blatte orientale, elle, passe par les égouts et les réseaux enterrés, donc parfois à proximité du fleuve, et entre par les sous-sols. Ni le parc des Gondoles ni le parc de la Mairie ne sont à l’origine d’une colonie installée dans votre cuisine.' },
    { q: 'Je déménage à Choisy-le-Roi : comment éviter d’apporter des cafards ?', a: 'Videz vos cartons dès l’arrivée et sortez-les sans attendre, inspectez à la lampe l’arrière du réfrigérateur, du four et du micro-ondes, et ne stockez pas d’électroménager d’occasion sans l’avoir examiné. Si vous découvrez des blattes en entrant dans un logement loué, prévenez le propriétaire par écrit dès les premiers jours.' },
    { q: 'Ces petits insectes sombres dans ma cuisine sont-ils des bébés cafards ?', a: 'Peut-être : les jeunes blattes germaniques mesurent environ 3 mm, sont sombres et n’ont pas d’ailes. Fourmis, poissons d’argent ou petits coléoptères leur ressemblent pourtant beaucoup. Le plus sûr : nous envoyer une photo, ou consulter [bébé cafard : comment l’identifier](/blog/bebe-cafard-reconnaitre).' },
    { q: 'Dois-je sortir de chez moi pendant le traitement ?', a: 'Avec du gel uniquement, inutile de partir. En cas de pulvérisation, prévoyez une sortie de quelques heures puis une bonne aération ; le technicien fixe le délai en fonction du produit, et redouble de précautions s’il y a un tout-petit, une grossesse ou un animal au foyer.' },
    { q: 'Au bout de combien de temps les cafards disparaissent-ils ?', a: 'Patience : l’université de Californie compte **au moins une semaine** avant une diminution franche avec un appât, et plusieurs semaines pour en finir. Les premiers jours, croiser des blattes reste normal, elles se ruent sur le gel puis vont mourir à l’abri.' },
    { q: 'Puis-je utiliser une bombe insecticide en attendant votre passage ?', a: 'Mieux vaut s’en abstenir. Les bombes et les fumigènes chassent les blattes vers les murs et chez les voisins, et un gel touché par l’insecticide n’attire plus les cafards. Résultat : un traitement plus long. Si vous avez déjà pulvérisé quelque chose, signalez-le au technicien ([pourquoi le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Que faire d’une capsule brune trouvée au fond d’un tiroir ?', a: 'C’est sans doute une **oothèque**. Photographiez-la d’abord, puis saisissez-la dans un papier et jetez-la dehors dans un sac fermé : elle confirme que les blattes se reproduisent chez vous. Ne l’écrasez pas sur place, et prévoyez un traitement, car d’autres sont probablement cachées ailleurs.' },
    { q: 'Les cafards représentent-ils un risque pour la santé de mes enfants ?', a: 'Ils transportent des saletés des poubelles et des canalisations vers les surfaces de la cuisine. Leurs crottes et leurs peaux de mue renferment des **allergènes** connus pour aggraver l’asthme des enfants. Il vaut donc mieux réagir sans tarder quand un bébé ou un enfant asthmatique vit dans le logement.' },
    { q: 'Un traitement sans insecticide est-il possible ?', a: 'Oui, en partie : la **vapeur sèche** tue cafards et oothèques dans les joints, les recoins et derrière les appareils, sans aucun produit. Elle montre ses limites quand la colonie s’est réfugiée dans les gaines d’une tour : le technicien vous l’expliquera et complétera par un gel ou une pulvérisation localisée.' },
    { q: 'Quelle garantie offrez-vous après l’intervention ?', a: 'Un an sur les pièces traitées. En cas de retour des blattes, nous revenons, cherchons la faille et retraitons. Votre part : garder les denrées fermées, sortir les déchets, ne vaporiser aucun aérosol sur le gel, et nous appeler vite. Le justificatif d’intervention vous est remis à la fin de la visite.' },
    { q: 'Intervenez-vous aussi autour de Choisy-le-Roi ?', a: 'Oui, dans toutes les communes limitrophes : [Vitry-sur-Seine](/cafards/vitry-sur-seine), [Alfortville](/cafards/alfortville), [Créteil](/cafards/creteil), [Valenton](/cafards/valenton), [Villeneuve-Saint-Georges](/cafards/villeneuve-saint-georges), [Orly](/cafards/orly) et [Thiais](/cafards/thiais), ainsi que dans l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Où obtenir un devis pour des cafards à Choisy-le-Roi ?', a: 'Par téléphone au **07 68 07 72 19**, ou par un message WhatsApp avec une photo (insecte, crottes ou capsule d’œufs). En retour : le nom de l’espèce, une estimation de l’ampleur et un tarif écrit. Gratuit, et vous restez libre de donner suite ou non.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    WIKI,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Choisy-le-Roi (94600) : ce qu’il faut retenir',
      points: [
        '**Combien** : 120 € TTC minimum pour un T1 ou un T2 ; pavillon, grand appartement ou boutique sur devis offert ([nos prix](/tarifs/cafards)).',
        '**Quelle blatte** : la germanique colonise les cuisines des tours et des résidences, l’orientale les sous-sols voisins de la Seine.',
        '**Chercher avant de traiter** : colonne d’évacuation, gaine, arrière des appareils, siphons du sous-sol.',
        '**Trois outils** : l’appât d’abord, l’insecticide localisé quand la colonie est importante, la vapeur quand on veut éviter tout produit.',
        '**Un an de garantie** et un compte rendu écrit à remettre au bailleur, au syndic ou à l’inspecteur.',
        '**En immeuble**, gaines, caves et local à déchets relèvent du gestionnaire : signalez-les par écrit.',
        '**Tous les jours**, y compris en soirée et le dimanche, sans majoration, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Les mesures, les nombres d’œufs et les délais cités sur cette page proviennent de travaux universitaires, de Wikipédia ou de textes réglementaires, jamais d’estimations maison. Pour comprendre d’où viennent les blattes d’un logement, lisez [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions), et pour une vue d’ensemble, notre page [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'En descendant, vous verrez des cuisines photographiées à la fin de nos passages. Un insecte brun clair vous intrigue ? Notre article [petit cafard marron clair](/blog/petit-cafard-marron-clair) vous dira s’il s’agit d’une blatte germanique.',
    methodes: {
      titre: 'Quel traitement contre les cafards à Choisy-le-Roi : gel, insecticide ou vapeur ?',
      intro: 'La cuisine d’un appartement en hauteur, la réserve d’un snack près de la gare et la cave d’une maison des bords de Seine n’appellent pas la même réponse. Le choix de la méthode vous est justifié avant le moindre geste.',
      items: [
        { t: 'Le gel appât', x: 'De petites gouttes posées sur les trajets des blattes, loin des enfants et des animaux. Les blattes s’en nourrissent, regagnent leurs cachettes et y périssent en contaminant les autres. Pour l’université de Californie, l’appât surpasse la pulvérisation.' },
        { t: 'L’insecticide en pulvérisation ciblée', x: 'Réservé aux infestations installées, il est projeté par un technicien **Certibiocide** au fond des fissures, le long des plinthes et dans les gaines, à distance de la vaisselle et des surfaces de préparation. L’appât finit ensuite le travail sur les survivantes.' },
        { t: 'La vapeur sèche', x: 'Brûlante mais presque sans eau, elle tue insectes et capsules d’œufs là où on la dirige (carrelage, dessous d’évier, arrière de cuisinière) sans laisser de résidu. Elle est précieuse près des denrées et pour les personnes qui préfèrent limiter les insecticides.' },
        { t: 'Le colmatage des passages', x: 'Dans les immeubles de Choisy-le-Roi, le trou laissé autour d’une canalisation sous l’évier est la porte d’entrée la plus courante. Nous repérons ces passages, coffrages et fissures, et vous indiquons comment les fermer, ou nous les traitons pendant l’intervention.' },
        { t: 'Les produits à laisser au magasin', x: 'Bombes et fumigènes repoussent les blattes plus loin au lieu de les éliminer, et rendent le gel moins attirant. Les remèdes maison agissent trop lentement sur une colonie installée ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de choisir notre société de désinsectisation à Choisy-le-Roi',
      items: [
        { t: 'Le prix avant le déplacement', x: 'Un studio ou un T2 démarre à 120 € TTC ; pour le reste, un devis gratuit sur photo. Le montant annoncé est celui que vous payez.' },
        { t: 'Une identification sérieuse', x: 'Avant tout produit, nous déterminons l’espèce : on ne cherche pas une blatte de cave là où se cache une blatte de cuisine.' },
        { t: 'Une vraie recherche du nid', x: 'Nous dévissons les caches, éclairons les gaines et sondons les moteurs : c’est là que vivent les colonies, hors d’atteinte des sprays vendus en magasin.' },
        { t: 'Des techniciens certifiés', x: 'Tous titulaires du **Certibiocide**, ils utilisent des spécialités homologuées en France et les posent loin des enfants comme des animaux.' },
        { t: 'Un document qui sert', x: 'Le compte rendu remis en fin de visite recense pièces traitées et accès découverts : un appui concret auprès du bailleur, du syndic ou d’un inspecteur.' },
        { t: 'Une équipe toute proche', x: 'Basés à Saint-Maurice, nous connaissons les tours du centre comme les pavillons, et repasser pour un contrôle ne nous pose aucun problème.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Choisy-le-Roi : quoi faire, quoi éviter',
      faire: [
        'Transvaser **farine, céréales, biscuits et nourriture animale** dans des bocaux qui ferment.',
        'Laisser l’**évier** sec avant d’aller dormir, sans vaisselle qui trempe.',
        'Emporter les **déchets** au local chaque soir dans un sac noué.',
        'Dégager l’accès au **dessous de l’évier** et à l’arrière des appareils.',
        'Garder une **photo** de l’insecte ou de ses traces pour établir le devis.',
      ],
      eviter: [
        'Vider un **aérosol** ou déclencher un **fumigène** dans la cuisine.',
        'Lessiver plinthes et placards à grande eau **la veille** de notre passage.',
        'Écraser une femelle porteuse d’une **oothèque** et laisser la capsule sur place.',
        'Changer de pièce un **appareil** infesté, ce qui disperse la colonie.',
        'Compter sur **l’hiver** : dans un logement chauffé, les blattes continuent de se reproduire.',
      ],
      note: 'Des blattes aussi près de la douche ou du lavabo ? Voyez notre article sur [les cafards de salle de bains et des canalisations](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'À Choisy-le-Roi, quatre éléments font le prix : la surface, les pièces touchées, l’espèce en cause et le degré d’infestation. Vous recevez le montant par écrit avant que nous ne nous déplacions.',
    garantie: {
      titre: 'Les cafards réapparaissent à Choisy-le-Roi ? Notre garantie en pratique',
      paras: [
        'Si des blattes se montrent de nouveau, la première étape est de comprendre pourquoi. Dans les tours et les résidences de la ville, la cause la plus fréquente est une **colonne** ou un **logement voisin** non traité. Dans une maison, il s’agit plutôt d’oothèques écloses après notre passage, de nourriture laissée accessible ou d’un siphon qui s’est asséché.',
        'Douze mois durant, une seule blatte revue dans une pièce traitée suffit à nous faire revenir. Si nous constatons que la source est une gaine, une cave ou un logement mitoyen, nous l’écrivons noir sur blanc : de quoi appuyer une demande d’action collective auprès du **bailleur** ou du **syndic**.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et immeubles de Choisy-le-Roi : un suivi contre les cafards',
      intro: 'Depuis le règlement (CE) 852/2004, tout établissement qui manipule des denrées doit prouver qu’il maîtrise les nuisibles. Nous bâtissons ce dispositif avec vous et le faisons vivre.',
      items: [
        { t: 'Restauration rapide et restaurants', x: 'Interventions entre deux services ou après la fermeture sur la plonge, les fourneaux et les groupes froids, carnet de suivi tenu à jour.' },
        { t: 'Boulangeries et supérettes', x: 'Fours, vitrines et réserves inspectés, contrôle des livraisons, gel dans les zones chaudes et fréquence de visite adaptée.' },
        { t: 'Bailleurs et syndics', x: 'Campagnes organisées par cage d’escalier ou par colonne de cuisines, parties communes incluses, avec un bilan logement par logement.' },
        { t: 'Bureaux et locaux d’activité', x: 'Kitchenettes, machines à café et locaux techniques traités le soir ou le week-end, sans gêner les salariés.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder Choisy-le-Roi à l’abri des cafards',
      items: [
        { t: 'Couper l’eau', x: 'Une fuite sous l’évier abreuve toute une colonie : réparez-la, essuyez les bacs le soir et pensez aux évacuations oubliées du sous-sol.' },
        { t: 'Ranger la nourriture', x: 'Bocaux et boîtes fermées, gamelles des animaux vidées le soir, grille-pain et dessous des plaques nettoyés.' },
        { t: 'Fermer les passages', x: 'Un mastic autour des tuyaux, une plaque sur un coffrage ouvert : vous bloquez la route des blattes venues de la colonne ou de la cave.' },
        { t: 'Se débarrasser des cartons', x: 'Ne les stockez ni dans la cuisine ni au garage : ils retiennent chaleur et humidité, et les oothèques s’y collent.' },
        { t: 'Surveiller', x: 'Placez une plaque engluée dans le meuble sous évier et une autre au pied du frigo : si une blatte s’y colle, appelez-nous avant que la colonie ne se reforme.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Choisy-le-Roi (94600) : notre société de désinsectisation vous répond vite',
      paras: [
        'Blattes qui se montrent à la lumière du jour, snack qui attend la visite d’un inspecteur, bébé de quelques mois dans l’appartement : nous traitons ces cas comme des **urgences** et leur donnons la priorité, week-end compris.',
        'Un message WhatsApp avec une photo, ou un appel au **07 68 07 72 19**, et nous fixons ensemble le tarif et l’horaire. Notre **exterminateur de cafards** quitte Saint-Maurice avec gel, pulvérisateur et générateur de vapeur à bord : le traitement démarre à sa première visite.',
      ],
    },
    mairieNote: 'À Choisy-le-Roi, une gaine, une cave ou un local à déchets envahi par les blattes relève d’abord du **bailleur** ou du **syndic** : écrivez-lui et conservez une copie. Si rien ne bouge et que l’immeuble devient insalubre, les services de la ville peuvent être sollicités, la commune ayant la charge de la salubrité publique.',
  },
}
export default fiche
