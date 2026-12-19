// Chenilles processionnaires à Montigny-le-Bretonneux : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78180 : 32 465 habitants, 10,70 km², 3 034 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/montigny-le-bretonneux.txt (extrait Wikipédia : sud-ouest de Paris, non loin de Versailles,
// communauté d’agglomération de Saint-Quentin-en-Yvelines ; nord autour de la gare de Saint-Quentin-en-Yvelines, sud résidentiel
// fait surtout de maisons individuelles ; continuité du plateau de Saclay ; communes limitrophes Bois-d’Arcy et Saint-Cyr-l’École
// (au nord du Pas du Lac), Trappes (ouest), Guyancourt (est), Voisins-le-Bretonneux (sud-est), Magny-les-Hameaux (sud, au-delà
// du ruisseau de Gironde) ; étang de Saint-Quentin creusé en 1677-1678, partagé avec Trappes, dans l’île de loisirs, réserve
// nationale classée Natura 2000, roselières ; ru de Gironde, amont de la Mérantaise, affluent de l’Yvette ; bassin de la Sourderie ;
// cours amont de la Bièvre évoqué dans le centre urbain de Saint-Quentin (avenue de la source de la Bièvre, canal urbain, église
// Saint-Quentin-des-Sources, parvis des sources) ; quartiers Pas du Lac, Saint-Quentin, les Prés, Plan de Troux, Village (église
// Saint-Martin, ancienne mairie, monument aux morts, château de la Couldre), Sourderie (hôtel de ville, Arcades du Lac), Plan de
// l’Église, Manet (ferme et château du Manet) ; territoire urbanisé à plus de 50 %, espaces ruraux et forestiers au sud vers le
// Manet et au nord dans la base de loisirs ; 29 % de maisons, 69,5 % d’appartements, 58,2 % de propriétaires contre 58,6 % dans
// les Yvelines, 17,8 % de logements sociaux (2018) ; gare RER C, Transilien N et U ; A12, RN 10, RN 12 ; village cité en 1204
// autour d’une église dédiée à saint Martin, 212 habitants en 1709 ; avenue des Quatre-Pavés-du-Roy ; « Bretonneux » rattaché à
// un mot désignant le marécage), OpenStreetMap via infos.py (île de loisirs de Saint-Quentin-en-Yvelines, parc des Sources de la
// Bièvre, squares), IGN BD Forêt V2 (0 ha), arrêté préfectoral des Yvelines n° 2026-044 (exemple départemental), photos (château
// de la Couldre, allée de cèdres près du domaine du Manet, ru de Gironde, bassin de la Sourderie, canal de Saint-Quentin).
// Écartés : noms des entreprises installées au Pas du Lac, personnes nommées (architecte des Arcades du Lac, historien,
// personnalité du Forum des Arts, parc Érasme), palmarès de Wikipédia (« cœur économique », « point culminant », « plus vieux
// quartier », « quartier le plus peuplé », « le plus étendu », plus grande médiathèque), récompense des villes fleuries,
// équipements sportifs nationaux, chiffres et usages tirés du texte de notre page dératisation (55,6 % de propriétaires,
// 15 677 logements, salle de spectacle du Manet), emplacement du parc des Sources de la Bièvre et des squares (non donné),
// fort de Saint-Cyr (quartier non donné). Commune limitrophe avec page chenilles : Trappes. Page département des Yvelines absente.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78423', 'Montigny-le-Bretonneux')
const WIKI_MONTIGNY = wiki('Montigny-le-Bretonneux', 'quartiers, étang de Saint-Quentin, ru de Gironde, Bièvre, logement')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Un étang creusé en 1677, un ruisseau qui trace la limite sud, une allée de grands cèdres près d’une ferme ancienne, la pelouse d’un château, une ville nouvelle bâtie autour d’une source disparue : à Montigny-le-Bretonneux, les processionnaires disposent d’arbres de toutes les époques. Notre méthode : nommer l’espèce sur photo, ôter les nids, les éliminer, protéger les fûts ; un traitement mécanique, sans le moindre pulvérisateur.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Montigny-le-Bretonneux (78180) : entre étang, ville nouvelle et ru de Gironde',
    paras: [
      'Au sud-ouest de Paris, non loin de Versailles, Montigny-le-Bretonneux rassemble **32 465 habitants** sur **10,70 km²**, soit **3 034 habitants au km²** (Insee). Membre de la communauté d’agglomération de Saint-Quentin-en-Yvelines, la commune prolonge le plateau de Saclay. Wikipédia la décrit en deux moitiés : au nord, autour de la gare de Saint-Quentin-en-Yvelines, des bureaux, des commerces et des équipements ; au sud, un tissu résidentiel fait surtout de maisons individuelles.',
      'Plus de la moitié du territoire est urbanisée ; les espaces ruraux et boisés se regroupent au sud, vers le Manet, et au nord, dans l’île de loisirs qui entoure l’étang de Saint-Quentin. Deux bordures, donc, et entre elles des parcs, des bassins, des allées plantées. Les observations du ministère de l’Agriculture montrent que la femelle du pin choisit, pour pondre, des arbres qui se profilent contre un ciel dégagé : orées, alignements, sujets isolés. Côté pins, l’IGN n’enregistre aucune pinède sur la commune : chaque résineux est un arbre de jardin, de parc ou de résidence. Côté feuillus, la processionnaire du chêne reste attachée à son unique hôte.',
      'Depuis ses locaux de **Saint-Maurice** (94), notre **société de lutte contre les chenilles processionnaires** dessert Montigny chaque jour, week-end inclus. Avant tout traitement, nous déterminons l’hôte, car pin et chêne n’ont ni la même saison ni le même protocole. Le prix part de **89 € TTC** pour un nid qui se retire depuis le sol ([présentation du service](/services/chenilles-processionnaires)). Dans les jardins du Manet ou du Plan de l’Église, les mêmes équipes décrochent également les [nids de frelons](/destruction-nid-frelon/montigny-le-bretonneux) et les [nids de guêpes à Montigny-le-Bretonneux](/destruction-nid-guepes/montigny-le-bretonneux) pendus aux branches.',
    ],
  },
  chiffres: [
    { valeur: '0 ha', texte: 'de forêt de résineux d’après la BD Forêt. À Montigny, chaque pin est un arbre planté : au fond d’un jardin, en bordure de parking, au milieu d’une pelouse d’immeuble.', source: IGN_BDFORET },
    { valeur: '29 %', texte: 'des logements sont des maisons individuelles (Wikipédia, 2018). Dans le sud pavillonnaire, l’arbre et son traitement regardent d’abord celui qui possède le terrain.', source: WIKI_MONTIGNY },
    { valeur: '1677-1678', texte: 'années du creusement de l’étang de Saint-Quentin, partagé avec Trappes (Wikipédia). Ses rives, ses roselières et la base de loisirs dessinent au nord une longue lisière.', source: WIKI_MONTIGNY },
    { valeur: 'Fin juin à mi-août', texte: 'c’est quand volent les papillons du pin, d’après la fiche du ministère de l’Agriculture : les pontes de l’été donnent les nids que l’on découvre dans les jardins de la commune l’hiver suivant.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Montigny-le-Bretonneux : du Village au canal de Saint-Quentin, cinq quartiers à la loupe',
    intro: 'Wikipédia découpe la commune en quartiers aux visages tranchés : le Pas du Lac au nord, Saint-Quentin au nord-est, les Prés au centre, le Plan de Troux à l’est, le Village à l’ouest, la Sourderie au sud-est, le Plan de l’Église au sud, le Manet au sud-ouest. Pour décider d’un traitement, on regarde l’arbre, son exposition, et surtout à qui il appartient.',
    zones: [
      {
        nom: 'Le Village, l’église Saint-Martin et le château de la Couldre',
        texte: 'Quartier historique, à l’ouest, le **Village** groupe l’**église Saint-Martin**, l’ancienne mairie, le monument aux morts et le **château de la Couldre**. Un cartulaire de 1204 mentionne déjà un village bâti autour d’une église dédiée à saint Martin ; on n’y comptait que 212 habitants en 1709. Devant le château s’étend une grande pelouse bordée d’arbres : la ligne entre gazon clair et feuillage sombre forme précisément le contour que suit le papillon du pin. Au printemps, un tour des troncs suffit à repérer les toiles du chêne.',
        photo: photoVille('montigny-le-bretonneux', 'couldre.jpg', 'Le château de la Couldre à Montigny-le-Bretonneux, façade claire et toit d’ardoise derrière une grande pelouse bordée d’arbres', 'Le **château de la Couldre** derrière sa pelouse bordée d’arbres : une orée nette, lisible de loin par un papillon du pin en juillet.', 'Egbpl', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montigny_le_Bx_Chateau.jpg'),
      },
      {
        nom: 'Le Manet, sa ferme et son allée de cèdres',
        texte: 'Au sud-ouest, le **Manet**, quartier pavillonnaire pour l’essentiel, garde la **ferme du Manet** et le château du même nom. C’est aussi de ce côté que Wikipédia situe les espaces ruraux et boisés du sud de la commune. Une allée bordée de grands **cèdres** y longe un mur de clôture, près du domaine. Selon l’ARS, la chenille du pin s’installe sur les pins noirs, sylvestres ou maritimes, quelquefois sur les cèdres : on inspecte donc ces arbres l’hiver, à la recherche de boules de soie en bout de branche.',
        photo: photoVille('montigny-le-bretonneux', 'ferme-manet-cedre.jpg', 'Une allée bordée de grands cèdres et d’un mur de clôture près du domaine du Manet à Montigny-le-Bretonneux', 'L’**allée de cèdres** près du domaine du Manet : en décembre, sous une lumière rasante, un nid blanc s’y verrait de loin.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_Ferme_du_Manet_15.jpg'),
      },
      {
        nom: 'Le ru de Gironde, frontière sud de la commune',
        texte: 'Au sud, le **ru de Gironde** sépare Montigny de Magny-les-Hameaux ; ce ruisseau forme l’amont de la Mérantaise, elle-même affluent de l’Yvette. Un fossé ombragé, un muret de pierre, un chemin sous les arbres : la lisière y est continue, sur toute la limite de la commune. Sur ces chemins, un chien en liberté peut flairer une file au pied d’un tronc : de janvier à juillet, on le tient attaché.',
        photo: photoVille('montigny-le-bretonneux', 'ru-gironde.jpg', 'Le ru de Gironde à Montigny-le-Bretonneux, un fossé ombragé bordé d’un muret de pierre et d’un chemin sous les arbres', 'Le **ru de Gironde**, fossé ombragé et chemin sous les arbres : une bordure boisée à parcourir laisse en main au printemps.', 'Bluebird43', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%BB_de_Gironde.JPG'),
      },
      {
        nom: 'La Sourderie et son bassin',
        texte: 'Au sud-est, la **Sourderie** est un quartier résidentiel où se trouvent l’hôtel de ville et l’ensemble des **Arcades du Lac**, dont les immeubles ocre à colonnes plongent dans le **bassin de la Sourderie**. Wikipédia compte ce bassin parmi le patrimoine architectural de la commune. Rangées d’arbres sur la rive, pelouses de copropriété : ici, un arbre de résidence relève du syndic, qui décide du traitement et de sa date.',
        photo: photoVille('montigny-le-bretonneux', 'sourderie-eau.jpg', 'Le plan d’eau du bassin de la Sourderie à Montigny-le-Bretonneux, ridé par le vent, et une rangée d’arbres sur la rive opposée', 'Le **bassin de la Sourderie** et sa rangée d’arbres : par vent d’été, les soies d’un nid de chêne peuvent franchir le plan d’eau.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arcades_du_Lac_20.jpg'),
      },
      {
        nom: 'Saint-Quentin, la gare et le canal',
        texte: 'Au nord-est, **Saint-Quentin** réunit la gare de Saint-Quentin-en-Yvelines (RER C, Transilien N et U), des centres commerciaux, le quartier d’affaires Sud-Gare et le musée de la ville. Aménagé dans les années 1980, ce centre urbain évoque le cours amont disparu de la **Bièvre** : avenue de la source de la Bièvre, **canal urbain**, église Saint-Quentin-des-Sources, parvis des sources. Ici, les arbres poussent dans la pierre : alignements, jardinières, abords de bureaux. Le gestionnaire de l’immeuble commande leur traitement ; le passant, lui, signale.',
        photo: photoVille('montigny-le-bretonneux', 'canal.jpg', 'Le canal du quartier Saint-Quentin à Montigny-le-Bretonneux, ses gradins de pierre, deux grands anneaux d’acier et des immeubles modernes', 'Le **canal de Saint-Quentin**, gradins de pierre et immeubles : même au milieu du béton, un arbre d’alignement isolé peut abriter une colonie.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_Montigny-le-Bretonneux.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Montigny-le-Bretonneux : les reconnaître en quatre images',
    intro: 'Deux espèces urticantes vivent en Île-de-France, et chacune réclame son propre traitement. Commencez par l’arbre : résineux ou feuillu ? Le nid, la couleur et le comportement confirment. Notre guide [identifier un nuisible](/identifier-nuisible) aide à comparer ; une photo de l’arbre fait le reste.',
    items: [
      {
        nom: 'File indienne de la chenille du pin',
        texte: 'Brunâtre, piquetée de rougeâtre, velue, elle plafonne à **40 mm**, d’après l’ARS Île-de-France. Ses colonies comptent en moyenne 200 individus à l’éclosion, selon le ministère de l’Agriculture ; au terme du cinquième stade, elles quittent l’arbre en procession pour s’enterrer dans un sol chaud. Une file croisée sur un trottoir se contourne, sans balai ni tondeuse.',
        photo: { ...PH_PROCESSION, legende: 'Une **file indienne de chenilles du pin** : à Montigny, elle peut longer une bordure du Manet ou une allée de la Sourderie en fin d’hiver.' },
      },
      {
        nom: 'Boule d’hiver en bout de rameau',
        texte: 'Tissé dès les premiers froids, le nid du pin s’accroche à l’extrémité d’une branche exposée au soleil (ARS) et garde la colonie au chaud jusqu’au printemps. Entre l’éclosion et la descente, cinq stades se succèdent sur quatre à huit mois (ministère de l’Agriculture). Pins noirs, sylvestres, maritimes, cèdres à l’occasion : la liste de l’ARS inclut donc des arbres comme ceux de l’allée du Manet. Abandonnée, la boule reste chargée de soies.',
        photo: { ...PH_NID_PIN, legende: 'Une **boule d’hiver au bout d’un rameau** : sur un pin de jardin ou un cèdre de Montigny, elle se compte depuis le sol en décembre.' },
      },
      {
        nom: 'Nappe soyeuse du chêne contre le tronc',
        texte: 'Jaunâtre, marquée d’un trait foncé, la chenille du chêne grandit jusqu’à **50 mm** (ARS) et ne mange que du chêne. Wikipédia décrit des plaques denses sur les charpentières, peuplées chacune de centaines de chenilles ; les œufs, pondus en juillet, n’éclosent qu’au printemps d’après. Le détail de son cycle : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Une **nappe soyeuse du chêne** plaquée sur l’écorce : d’avril à juillet, les chênes des parcs et des résidences de Montigny se contrôlent tronc par tronc.' },
      },
      {
        nom: 'Cortège du chêne sur l’écorce',
        texte: 'Le cortège du chêne grimpe et redescend le long du fût, sans s’enfouir (ARS Auvergne-Rhône-Alpes). Wikipédia mesure ses poils à 200 microns environ, réunis en touffes que le vent arrache. À Paris, la Ville note que ces processions se montrent peu au sol : le risque vient surtout des nids et de l’air.',
        photo: { ...PH_CHENE_TRONC, legende: 'Un **cortège du chêne** sur un fût : près d’un bassin ou d’une aire de jeux, le vent peut porter ses soies jusqu’aux promeneurs.' },
      },
    ],
  },
  local: {
    titre: 'Saisons, écoles, étang et chiens : vivre avec les chenilles processionnaires à Montigny-le-Bretonneux',
    paras: [
      'Le calendrier régional de l’ARS commence en janvier et se termine en juillet : mai clôt la saison des pins, avril ouvre celle des chênes. Entre les deux, l’été appartient aux papillons du pin, qui pondent leurs œufs par paquets ; les jeunes colonies naissent de fin juillet à fin septembre selon le ministère de l’Agriculture, puis tissent leur nid définitif aux premiers froids. Notre traitement se cale sur ce cycle : nids du pin en hiver, écopièges avant les descentes, toiles du chêne d’avril à juillet, pièges à phéromones en juillet-août.',
      'Écoles, crèches, centres de loisirs : quand un arbre de cour porte un nid, l’État admet, dans une réponse écrite à un sénateur, que sa destruction soit exigée si l’impact sanitaire est manifeste. Dans une école publique, la commune s’en charge ; dans un établissement privé, la direction s’adresse à une entreprise spécialisée. Les enfants, eux, apprennent une seule règle : une chenille velue ne se touche pas, ses nids non plus, même tombés à terre.',
      'Autour de l’étang de Saint-Quentin, sur les chemins du ru de Gironde ou du Manet, on se promène avec son chien. L’ARS Île-de-France prévient : un contact avec la langue peut provoquer une nécrose, et chats et chevaux sont exposés aussi. Signes listés par la préfecture des Yvelines : bave abondante, enflure, gêne respiratoire, langue ou yeux atteints. Gants, aucun frottement, vétérinaire ; pour un conseil, un centre antipoison vétérinaire est joignable de 8 h 30 à minuit, tous les jours (04 78 87 10 40, ou à défaut 02 40 68 77 40).',
      'Certaines années, les chenilles explosent. Pour le pin, le ministère de l’Agriculture parle de flambées d’un à trois ans, suivies de cinq à huit ans de répit ; pour le chêne, Wikipédia évoque quatre ou cinq printemps d’affilée. Fin mai 2026, un arrêté préfectoral a ainsi interdit jusqu’au 1er juin une partie de la forêt de Rambouillet, au sud du département, où proliférait la processionnaire du chêne. Montigny n’était pas visée ; l’épisode rappelle seulement que le décret de 2022 donne à l’État les moyens d’agir.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Montigny-le-Bretonneux (78180) : notre protocole en quatre phases',
    etapes: [
      { t: 'Repérage sur photo', x: 'Depuis votre fenêtre ou votre jardin, sans passer sous l’arbre, photographiez la silhouette entière puis le nid ; un message WhatsApp suffit. Ces images révèlent l’espèce, le compte des nids, leur altitude, l’accès au pied. Le montant s’annonce d’avance : **89 € TTC** au moins si l’on atteint le nid sans matériel, **149 € TTC** s’il faut la perche télescopique, devis gratuit dès qu’une nacelle, plusieurs arbres ou un ensemble résidentiel entrent en jeu.' },
      { t: 'Échenillage protégé', x: 'Combinaison fermée, gants, masque, lunettes : notre technicien coupe chaque nid ou le décroche, puis le détruit de façon sécurisée, sans libérer de poils. Pin : en hiver, colonie au nid. Chêne : quand reviennent les beaux jours.' },
      { t: 'Pièges sur le fût et dans le jardin', x: 'Un nid hors d’atteinte ? Un **écopiège** est posé autour du tronc avant la descente pour intercepter la procession. Puis, en juillet et en août, des **pièges à phéromones** retiennent les papillons mâles et freinent les pontes.' },
      { t: 'Calendrier et garantie', x: 'Vous gardez un planning des mois à venir, nos idées de **nichoirs à mésanges** et quelques recommandations sur les essences. Garantie du **traitement** : **1 an**. Un syndic ou un bailleur obtient l’attestation sur simple demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Montigny-le-Bretonneux (78180) : cinq cas de figure dans la commune',
    cas: [
      { t: 'Des boules blanches dans un cèdre de jardin au Manet', x: 'Décembre. Deux nids au bout des branches basses, un troisième à la cime. Les deux premiers se décrochent à la perche ; pour le troisième, un écopiège attendra la colonie au pied du tronc en fin d’hiver. Un nid en hauteur seul revient à **149 € TTC** ; ici, devis global pour trois nids.' },
      { t: 'Une procession sur un trottoir du Plan de l’Église', x: 'Mars, une file traverse le trottoir vers un massif. Petits et animaux à l’intérieur, aucun coup de balai, une photo prise à distance. Si l’arbre d’origine pousse chez vous, notre traitement portera sur lui : nids restants retirés, collier posé pour la saison suivante. S’il s’agit d’un arbre de rue, voyez la mairie.' },
      { t: 'Des toiles sur un chêne de copropriété à la Sourderie', x: 'Mai, au-dessus du local à vélos, l’écorce se couvre de soie. Un copropriétaire prévient le syndic, cliché à l’appui ; à ce dernier de décider l’**élimination des nids**, notre attestation lui sera adressée. Chêne très haut : nacelle, chiffrée à part.' },
      { t: 'Un chien revenu de l’étang de Saint-Quentin avec la langue enflée', x: 'C’est d’abord une **urgence** vétérinaire : gants, pas de frottement, consultation immédiate. Les chenilles de l’île de loisirs se signalent ensuite à son gestionnaire ; celles de votre jardin, à notre exterminateur.' },
      { t: 'Un vieux nid dans le pin d’une école privée', x: 'Le nid est sec, la colonie partie. Pourtant les poils restent irritants plusieurs années, prévient l’ARS, même dans un nid vide. Nous intervenons hors des heures de classe, protégés comme pour un nid habité, et la direction reçoit une attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Montigny-le-Bretonneux : qui décide, qui paie ?',
    paras: [
      'Le cadre national tient en peu de lignes. Avril 2022 : un décret (n° 2022-686, daté du 25) range les processionnaires du pin et du chêne parmi les espèces que vise l’article D. 1338-1 du code de la santé publique, nuisibles à la santé humaine. Dans chaque département où elles vivent, c’est au **préfet** de fixer la lutte par arrêté (R. 1338-4), et au **maire** de la faire respecter dans sa commune (R. 1338-8). Le but affiché par l’ARS : réduire le risque sanitaire, non éradiquer des espèces indigènes.',
      'À Montigny, voirie, écoles publiques et espaces verts municipaux sont l’affaire de la commune ; l’île de loisirs, celle de son gestionnaire. Un arbre privé se confie à une entreprise spécialisée, conseille l’ARS. Les propriétaires occupants représentent 58,2 % des habitants (58,6 % dans les Yvelines), selon Wikipédia : dans le sud pavillonnaire, c’est le propriétaire qui fait intervenir sur son arbre.',
      'Dans les résidences de la Sourderie, des Prés ou du Plan de Troux, c’est le **syndic** ou le **bailleur** qui commande le traitement des arbres communs et reçoit l’attestation. Le locataire signale par écrit, avec une photo datée. Un arrêté municipal sur ces chenilles existe-t-il à Montigny ? Nous l’ignorons : la mairie vous répondra.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un nid de chenilles à Montigny-le-Bretonneux ?', a: 'Un nid qui se retire depuis le sol : **89 € TTC** minimum. Un nid perché, cueilli à la perche télescopique : **149 € TTC**. Nacelle, série d’arbres, résidence : devis gratuit sur photo ([nos tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'J’ai des cèdres dans mon jardin du Manet : risquent-ils quelque chose ?', a: 'Ils peuvent porter des nids : l’ARS cite les cèdres parmi les arbres de la processionnaire du pin, et le ministère de l’Agriculture les range après les pins dans l’ordre de ponte. Inspectez-les en décembre, quand les boules blanches sont formées. À Versailles, notre chantier filmé a d’ailleurs porté en partie sur des cèdres.' },
    { q: 'Un nid au bord de l’étang de Saint-Quentin : à qui le signaler ?', a: 'L’étang fait partie de l’île de loisirs de Saint-Quentin-en-Yvelines et se partage avec Trappes : prévenez son gestionnaire et la mairie, cliché et emplacement précis à l’appui. N’approchez pas de la file.' },
    { q: 'Les chemins du ru de Gironde sont-ils à éviter au printemps ?', a: 'Pas à éviter, mais à parcourir attentif : regardez le pied des troncs et les écorces, gardez le chien en laisse, ne vous asseyez pas sous un arbre tapissé de soie. De l’autre côté du ruisseau, c’est Magny-les-Hameaux : signalez le nid à la mairie concernée.' },
    { q: 'Notre copropriété de la Sourderie a un chêne couvert de toiles : qui paie ?', a: 'Le syndicat des copropriétaires, représenté par le **syndic** : l’arbre pousse sur les parties communes. Nous chiffrons chaque arbre, procédons au **retrait des nids** et remettons une attestation pour le dossier de la copropriété.' },
    { q: 'Je loue un appartement aux Prés : que faire si un pin de la résidence a des nids ?', a: 'Écrivez au bailleur ou au gestionnaire, photo datée à l’appui : la décision d’intervenir lui revient. Si rien ne se passe, la mairie fait appliquer les règles sanitaires sur la commune.' },
    { q: 'Le canal et le bassin de la Sourderie favorisent-ils les chenilles ?', a: 'L’eau n’attire pas les chenilles ; les arbres alignés au bord, isolés et bien éclairés, qui attirent les papillons. Par vent fort, les soies d’un nid de chêne peuvent toutefois traverser un plan d’eau.' },
    { q: 'Les abords du château de la Couldre sont-ils concernés ?', a: 'Une pelouse bordée d’arbres forme une lisière, du type que recherchent les papillons du pin. Si vous remarquez un nid dans un espace public, prévenez la mairie ; dans un jardin privé, envoyez-nous une photo.' },
    { q: 'Des chenilles repérées près d’une école publique de Montigny : qui agit ?', a: 'La commune, propriétaire de l’arbre, qui le fait traiter. Les textes permettent même d’exiger la destruction des nids dans une cour d’école. Prévenez la direction puis la mairie, cliché à l’appui.' },
    { q: 'Des arbres de la zone d’activités du Pas du Lac portent des nids : qui prévenir ?', a: 'Les entreprises propriétaires ou leur gestionnaire de site. Prévenez-les directement, photo à l’appui, et alertez la mairie si rien ne bouge. Chez vous, surveillez vos propres arbres de décembre à juillet.' },
    { q: 'Pourquoi aucune pinède à Montigny dans les relevés de l’IGN ?', a: 'La BD Forêt inventorie des formations forestières, pas des arbres isolés. Les pins de Montigny sont plantés un par un, dans les jardins et les résidences ; or le ministère de l’Agriculture constate que les chenilles se concentrent justement sur les sujets isolés.' },
    { q: 'Une procession traverse mon allée : puis-je l’écraser ou la brûler ?', a: 'Non. Toute manipulation libère des poils ; l’ARS Auvergne-Rhône-Alpes conseille de ne pas balayer, tondre ni déplacer la file. Laissez-la s’enterrer, notez l’endroit, et lavez vos vêtements à plus de 60 °C si vous vous êtes approché.' },
    { q: 'Passer à côté d’un arbre colonisé, sans rien toucher, expose-t-il ?', a: 'Oui, car le vent transporte les soies : Santé.fr décrit des effets possibles hors de tout contact. La peau réagit en moins de 8 heures ; une conjonctivite peut se déclarer en 1 à 4 heures.' },
    { q: 'À quoi sert exactement le collier posé sur le tronc ?', a: 'Il arrête les chenilles du pin au moment où elles descendent pour s’enterrer. Il ne touche pas aux nids restés dans les branches, qui gardent leurs soies : on le combine donc avec l’échenillage.' },
    { q: 'Pourquoi n’utilisez-vous pas de Bacillus thuringiensis ?', a: 'Ce bacille, classé produit phytosanitaire, se pulvérise sur les très jeunes chenilles avant qu’elles ne processionnent ; il ne fait pas partie de notre offre. Notre traitement reste mécanique : nids, colliers, phéromones, nichoirs.' },
    { q: 'Un gîte à chauves-souris sert-il à quelque chose ?', a: 'Oui : ces chasseuses s’attaquent aux papillons, et Wikipédia range leurs gîtes parmi les moyens de lutte. Les mésanges, elles, avalent les chenilles âgées. Ni les unes ni les autres ne dispensent du retrait des nids.' },
    { q: 'Je suis resté un moment sous un pin colonisé : et mes habits ?', a: 'On les retire et on les lave aussitôt, au-dessus de 60 °C selon l’ARS Auvergne-Rhône-Alpes, puis se doucher en rinçant bien les cheveux (Santé.fr). Un ruban adhésif aide à décoller les poils restés sur la peau.' },
    { q: 'Dépouillé de ses aiguilles par les chenilles, mon pin est-il condamné ?', a: 'Non : un pin entièrement défolié survit, assure le ministère de l’Agriculture. L’enjeu est sanitaire, pour vous et vos animaux ; c’est pourquoi on retire les nids chaque hiver.' },
    { q: 'Intervenez-vous dans les communes voisines de Montigny-le-Bretonneux ?', a: 'Oui. Parmi les communes limitrophes, [Trappes](/chenilles-processionnaires/trappes), à l’ouest, partage avec Montigny l’étang de Saint-Quentin ; Guyancourt à l’est, Voisins-le-Bretonneux au sud-est, Magny-les-Hameaux au-delà du ru de Gironde, Bois-d’Arcy et Saint-Cyr-l’École au nord du Pas du Lac complètent le voisinage. Non loin, nous avons aussi une page pour [Versailles](/chenilles-processionnaires/versailles), ville de notre chantier filmé.' },
    { q: 'Venez-vous en urgence à Montigny-le-Bretonneux le dimanche ?', a: 'Oui, le dimanche comme en semaine, et jusqu’en soirée. Chenilles devant l’entrée d’une crèche, colonie au-dessus d’un toboggan : on parle d’**urgence**. Écrivez-nous sur WhatsApp ou composez le 07 68 07 72 19, et le prix vous est confirmé avant que nous partions.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_MONTIGNY,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
    PREF78_RAMBOUILLET,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Montigny-le-Bretonneux (78180) : 7 points clés',
      points: [
        '**Deux espèces**, deux calendriers : pour l’ARS Île-de-France, les pins posent problème de janvier à mai et les chênes d’avril à juillet.',
        '**Aucune forêt de pins** selon l’IGN : la chenille du pin colonise des arbres plantés isolément, cèdres compris.',
        '**Lisières à suivre** : étang de Saint-Quentin, ru de Gironde, allées du Manet, pelouses de la Couldre, bassin de la Sourderie.',
        '**Prix repères** : 89 € TTC minimum, 149 € TTC à la perche, le reste sur devis ([tarifs](/tarifs/chenilles-processionnaires)).',
        '**Traitement mécanique** : nids décrochés, colliers au tronc, leurres pour papillons, nichoirs.',
        '**Arbres publics** : commune ou gestionnaire de l’île de loisirs ; **arbres privés** : propriétaire, syndic ou bailleur.',
        '**Un an de garantie**, une attestation, une équipe mobilisable 7j/7.',
      ],
    },
    barometre: 'Tous les chiffres cités (tailles, mois, durée de nocivité des poils, numéros d’urgence) proviennent de sources publiques, référencées en fin de page. Pour suivre l’insecte de l’œuf au papillon : [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Notre chantier chenilles filmé se trouve non loin, à Versailles : la vidéo montre le décrochage des nids d’un pin, puis de cèdres, à la perche télescopique et sans nacelle. Pour la variante feuillue, lisez [comment se décroche un nid du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Nos méthodes contre les chenilles processionnaires à Montigny-le-Bretonneux : échenillage, écopièges, phéromones',
      intro: 'Le cèdre d’un jardin du Manet, le chêne d’une copropriété de la Sourderie et l’arbre d’alignement du centre exigent chacun leur traitement : l’espèce, le mois et la hauteur dictent la méthode.',
      items: [
        { t: 'Le retrait et l’élimination des nids', x: 'Gants aux mains ou perche levée, le technicien sépare chaque nid de sa branche, puis le détruit, soies comprises. Pour le pin, l’hiver, et mieux encore au matin d’une nuit froide ; pour le chêne, la charnière entre printemps et été, que la Ville de Paris retient pour ses espaces ouverts au public.' },
        { t: 'L’écopiège', x: 'Une collerette serre le tronc et guide les chenilles qui descendent vers un piège où elles restent captives. On l’installe quand l’hiver s’achève, sur un pin dont une partie des nids échappe à la perche.' },
        { t: 'Les pièges à phéromones', x: 'Installés en été autour des arbres touchés, ils capturent les papillons mâles et diminuent les pontes.' },
        { t: 'Nichoirs et gîtes', x: 'Mésanges et chauves-souris prennent le relais : les unes mangent les chenilles âgées, les autres les papillons. Un complément durable à l’échenillage.' },
        { t: 'Ce que nous écartons', x: 'Pas de Bacillus thuringiensis chez nous (c’est un produit phytosanitaire), et jamais de nid abandonné dans l’herbe.' },
      ],
    },
    pourquoi: {
      titre: 'Montigny-le-Bretonneux : les engagements de notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Un devis avant de venir', x: 'Le tarif (89 € TTC minimum, 149 € TTC à la perche, devis offert sinon) est connu avant le trajet.' },
        { t: 'Une identification sûre', x: 'Une image suffit à distinguer pin et chêne ; le calendrier en découle.' },
        { t: 'Des nids neutralisés', x: 'Détruits de façon sécurisée, sans semer de soies dans le jardin.' },
        { t: 'Des techniciens équipés', x: 'La combinaison, le masque, les gants et les lunettes ne quittent pas le chantier.' },
        { t: 'Une prévention sur un an', x: 'Écopièges, phéromones, nichoirs et calendrier pour la saison suivante.' },
        { t: 'Une équipe réactive', x: 'Basés à Saint-Maurice, nous venons à Montigny tous les jours, week-end compris.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Montigny-le-Bretonneux : réflexes utiles face aux chenilles',
      faire: [
        'Photographier l’arbre **sans passer dessous**.',
        'Garder **enfants, chiens et chats** à l’intérieur ou à distance.',
        'Garder le **linge** à l’intérieur tant que dure la saison.',
        'Laver ce qui pousse au **potager** voisin.',
        'Se doucher et **laver ses vêtements** après exposition.',
      ],
      eviter: [
        'Balayer, tondre ou **déplacer** une procession.',
        'Grimper pour **arracher** un nid soi-même.',
        'Toucher un nid ou une chenille, **même morts**.',
        'Se frotter **les yeux**.',
        'Laisser l’animal **renifler** le pied de l’arbre.',
      ],
      note: 'Nos conseils de prévention détaillés : [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Montigny-le-Bretonneux, trois paramètres pèsent sur le traitement, l’espèce, le compte des nids et l’altitude : un nid bas sur un pin de jardin du Plan de l’Église et une colonie au sommet d’un grand cèdre ne demandent pas le même matériel. Le prix est donné sur photo, avant le déplacement.',
    garantie: {
      titre: 'Garantie chenilles à Montigny-le-Bretonneux : un an de suivi',
      paras: [
        'Un nid neuf dans un arbre traité n’est pas nécessairement un échec : une femelle du pin voyage au besoin sur quelques kilomètres, et l’étang comme le ru de Gironde lui offrent des lisières. Nous identifions d’abord la provenance.',
        'Douze mois durant, tout nouveau nid sur un arbre traité nous fait revenir pour constater puis agir, conformément au devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, entreprises : planifier le traitement des chenilles processionnaires à Montigny-le-Bretonneux',
      intro: '69,5 % des logements sont des appartements (Wikipédia, 2018), et le nord de la ville réunit bureaux et zones d’activités. Pour les gestionnaires de ces espaces verts, nous bâtissons un programme annuel.',
      items: [
        { t: 'Syndics de copropriété', x: 'Inventaire des sujets touchés, chiffrage individuel, décrochage et attestation à présenter en assemblée.' },
        { t: 'Bailleurs sociaux', x: 'Interventions groupées sur les résidences, compte rendu et attestation remis au bailleur.' },
        { t: 'Entreprises du Pas du Lac et de Saint-Quentin', x: 'Abords de bureaux, parkings plantés : écopièges, phéromones et passages hors des heures d’ouverture.' },
        { t: 'Écoles privées, crèches, centres de loisirs', x: 'Passage dès l’hiver, avant l’arrivée des beaux jours, cours et aires de jeux d’abord.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : protéger ses arbres des chenilles processionnaires à Montigny-le-Bretonneux',
      items: [
        { t: 'Regarder ses arbres en décembre', x: 'Feuillus dénudés, nids du pin formés : le moment de compter et de photographier.' },
        { t: 'Poser l’écopiège avant février', x: 'Il retient les chenilles qui descendent des nids restés trop hauts.' },
        { t: 'Piéger les papillons en été', x: 'Les phéromones capturent les mâles au moment des vols.' },
        { t: 'Installer des nichoirs', x: 'À l’automne, pour accueillir les mésanges dès le printemps.' },
        { t: 'Demander conseil avant de planter', x: 'Un projet de haie ou d’arbre au bord d’un bac à sable ? Nous en parlons avec vous avant de choisir.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Montigny-le-Bretonneux (78180) : intervention rapide 7j/7',
      paras: [
        'Une colonne de chenilles contre la clôture d’une école, une colonie suspendue sur une aire de jeux, un chien qui en a mordillé une : ce sont des **urgences**. Pour un humain en détresse respiratoire ou en pleine crise allergique, faites le **15** ou le **112** (le **114** pour les personnes sourdes et malentendantes) ; boutons ou yeux qui brûlent : médecin, ou antipoison au **01 40 05 48 48**.',
        'L’arbre vient ensuite : une image sur WhatsApp, un appel au **07 68 07 72 19**. Notre **société de lutte contre les chenilles processionnaires** fixe d’abord le coût du traitement, puis notre **exterminateur de chenilles processionnaires** part de Saint-Maurice, perche et combinaison dans le véhicule.',
      ],
    },
    mairieNote: 'Voirie, cour d’école communale, espace vert de la ville : à Montigny-le-Bretonneux, tout nid repéré sur ces arbres se déclare en **mairie**, qui veille au respect de la réglementation. Étang de Saint-Quentin et île de loisirs : avertissez aussi leur gestionnaire. Il existe enfin un dispositif national de signalement, que mentionne l’ARS Île-de-France.',
  },
}
export default fiche
