// Chenilles processionnaires à Mantes-la-Jolie : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78200 : 43 526 habitants, 9,43 km², 4 613 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/mantes-la-jolie.txt (extrait Wikipédia : chef-lieu d’arrondissement, nord des Yvelines,
// méandre de la rive gauche de la Seine ; communes limitrophes Rosny-sur-Seine, Buchelay, Mantes-la-Ville, et Guernes,
// Follainville-Dennemont, Limay de l’autre côté de la Seine ; île l’Aumône et partie de l’île aux Dames (île de Limay) traversée
// par le pont vers Limay ; lac des Pêcheurs, lac de Gassicourt, stade nautique relié au fleuve par un bassin de sablière ; PPRI :
// lacs, stade nautique et berges en zone verte ; un tiers du territoire non bâti autour de la Seine, des lacs et des îles ; ville
// contrainte par le fleuve au nord et les voies ferrées au sud, développée d’est en ouest ; quatre secteurs : centre dense et
// commerçant, Gassicourt résidentiel et pavillonnaire (église Sainte-Anne, annexé en 1930, maisons bourgeoises près du centre,
// immeubles d’environ quatre étages près des axes), Val Fourré (terrains d’un ancien aéroclub, construit à partir de 1963,
// secteurs Peintres, Médecins, Explorateurs, Aviateurs, Musiciens, Inventeurs, Écrivains, Physiciens, démolitions de tours depuis
// 1992, square des Peintres à la place des tours Millet), Hautes Garennes (plus d’une centaine d’hectares jusqu’à Rosny-sur-Seine,
// ancienne extraction de sable, nouvel hôpital en lisière du Val Fourré, bois de la Butte-Verte au sud, Seine et stade nautique au
// nord, écoquartier fluvial en projet) ; rue Royale percée sur la route de Paris à Rouen ; démolition des « bas-quartiers » au début
// des années 1960 ; 80,9 % d’appartements et 16,8 % de maisons en 2021), OpenStreetMap via infos.py (bois de la Butte Verte,
// squares, parc du château, esplanade Vaucouleurs), IGN BD Forêt V2 (0 ha), arrêté préfectoral des Yvelines n° 2026-044
// (exemple départemental), photos (collégiale vue du nord, église Sainte-Anne de Gassicourt, immeubles du Val Fourré, lac de
// Gassicourt, Hautes Garennes).
// Écartés : Seconde Guerre mondiale et reconstruction, émeutes de 1991, origines des habitants, zone de sécurité prioritaire,
// architectes, maires et personnes nommées, nom du centre commercial et du pôle nautique, projet de transport en commun,
// pont Perronet (nom de personne évité), chiffres et placements tirés du texte de notre page dératisation, emplacement du parc du
// château et des squares nommés par OpenStreetMap (non donné), rue Castor et rue Baudin (quartier non donné). Aucune commune
// limitrophe n’a de page chenilles ; page département des Yvelines absente : aucun lien département.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78361', 'Mantes-la-Jolie')
const WIKI_MANTES = wiki('Mantes-la-Jolie', 'méandre de la Seine, îles, lacs, quartiers, Hautes Garennes, logement')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Une collégiale qui domine la Seine, deux lacs nés des sablières, des îles boisées, un grand ensemble aux secteurs baptisés Peintres ou Aviateurs, et à l’ouest d’anciennes carrières de sable bordées par le bois de la Butte-Verte : Mantes-la-Jolie offre aux processionnaires une mosaïque de lisières. Sur photo, nous désignons l’espèce en cause ; sur place, notre traitement consiste à décrocher et détruire les nids, puis à ceinturer les troncs, sans le moindre insecticide pulvérisé.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Mantes-la-Jolie (78200) : un méandre, deux lacs, deux îles',
    paras: [
      '**43 526 habitants**, **9,43 km²**, **4 613 habitants au km²** (Insee) : chef-lieu d’arrondissement du nord des Yvelines, Mantes-la-Jolie occupe un méandre de la rive gauche de la Seine. Le fleuve la borne au nord, les voies ferrées au sud ; entre les deux, Wikipédia décrit une ville qui s’est étirée d’est en ouest, du centre jusqu’au Val Fourré. Environ un tiers du territoire reste non bâti, essentiellement autour de la Seine, des deux lacs et des deux îles.',
      'Les spécialistes forestiers du ministère de l’Agriculture l’ont noté : la processionnaire du pin pond sur des arbres qui se détachent nettement sur un fond clair, si bien que ses chenilles se regroupent en lisière et sur les sujets isolés. À Mantes, ces lisières suivent les berges, entourent les lacs des Pêcheurs et de Gassicourt, couvrent l’île l’Aumône et ferment l’ouest de la commune avec le bois de la Butte-Verte. L’IGN, lui, ne relève aucune forêt de pins sur la commune : un pin mantais est un arbre de jardin, de square ou de résidence. La processionnaire du chêne, pour sa part, ne quitte jamais son arbre nourricier, dont elle tapisse l’écorce de toiles.',
      'Installée à **Saint-Maurice** (94), notre **société de lutte contre les chenilles processionnaires** se déplace à Mantes-la-Jolie tous les jours de la semaine. Premier examen : l’hôte. Résineux et chêne ne se soignent ni à la même date ni avec le même traitement ; le tarif commence à **89 € TTC** pour un nid qu’un technicien atteint sans grimper ([le service chenilles](/services/chenilles-processionnaires)). Au passage, nos techniciens retirent également les [nids de guêpes à Mantes-la-Jolie](/destruction-nid-guepes/mantes-la-jolie) et les [nids de frelons](/destruction-nid-frelon/mantes-la-jolie) logés dans les arbres et les haies.',
    ],
  },
  chiffres: [
    { valeur: '0 ha', texte: 'de forêt de pins dans les relevés de l’IGN pour Mantes-la-Jolie. Les nids du pin y naissent sur des arbres plantés par l’homme : square, cour, jardin de pavillon.', source: IGN_BDFORET },
    { valeur: 'Un tiers', texte: 'du territoire communal échappe à l’urbanisation, selon Wikipédia : berges, deux lacs, deux îles. Ce chapelet de rives boisées dessine les lisières que cherchent les papillons.', source: WIKI_MANTES },
    { valeur: '80,9 %', texte: 'des logements sont des appartements (Wikipédia, 2021). Les arbres de pied d’immeuble dépendent donc d’un bailleur ou d’un syndic, qui en commande le traitement.', source: WIKI_MANTES },
    { valeur: '5 à 6 km', texte: 'peut franchir la processionnaire du pin depuis l’arbre où elle est née, en terrain dégagé (Wikipédia). Un jardin mantais n’est pas à l’abri des papillons nés sur l’autre rive.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Mantes-la-Jolie : de la collégiale aux Hautes Garennes, cinq territoires passés en revue',
    intro: 'Wikipédia distingue quatre secteurs, reflets d’une urbanisation menée d’est en ouest : le centre, dense et commerçant ; Gassicourt, résidentiel et pavillonnaire ; le Val Fourré, grand ensemble ; les Hautes Garennes, encore non urbanisées. Ajoutons la Seine, ses îles et ses lacs. À chacun ses arbres et son responsable : c’est par là que commence tout traitement.',
    zones: [
      {
        nom: 'Le centre et la collégiale Notre-Dame',
        texte: 'Autour de la **collégiale Notre-Dame**, le centre reste le quartier dense et commerçant de la ville. Wikipédia y rappelle le percement de la rue Royale, tronçon intra-muros de la grande route de Paris à Rouen, puis, au début des années 1960, la démolition des « bas-quartiers » insalubres du bord de Seine, remplacés par des barres et des plots. Dans ce tissu serré, les arbres se comptent : cours, squares, alignements. Un pin isolé au milieu des toits, en plein soleil, découpe pourtant une silhouette que la femelle repère en été.',
        photo: photoVille('mantes-la-jolie', 'collegiale.jpg', 'La collégiale Notre-Dame de Mantes-la-Jolie vue depuis le nord', 'La **collégiale Notre-Dame**, vue du nord : autour d’elle, rares sont les grands arbres, mais un résineux de cour peut abriter une colonie tout l’hiver.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_(78),_coll%C3%A9giale_Notre-Dame,_vue_g%C3%A9n%C3%A9rale_depuis_le_nord_7.jpg'),
      },
      {
        nom: 'Gassicourt, ses maisons bourgeoises et ses pavillons',
        texte: 'Ancien village rural à l’ouest du centre historique, **Gassicourt** s’est formé autour de l’**église Sainte-Anne** et a été rattaché à Mantes en 1930. Wikipédia le décrit comme un quartier résidentiel de maisons bourgeoises, côté centre, et de pavillons ; près des grands axes, des immeubles d’environ quatre étages remplacent parfois un bâti peu dense. Jardins, haies, arbres de fond de parcelle : la processionnaire du pin y trouve des sujets isolés au soleil, et c’est au propriétaire du pavillon d’agir.',
        photo: photoVille('mantes-la-jolie', 'sainte-anne.jpg', 'L’église romane Sainte-Anne de Gassicourt à Mantes-la-Jolie et son clocher', 'L’**église Sainte-Anne**, cœur de l’ancien village de Gassicourt : alentour, chaque maison a ses arbres, et chaque jardin se surveille pour son compte.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gassicourt_Sainte-Anne_319.JPG'),
      },
      {
        nom: 'Le Val Fourré et le square des Peintres',
        texte: 'Bâti à partir de 1963 sur les terrains d’un ancien aéroclub, le **Val Fourré** est un grand ensemble découpé en secteurs : Peintres, Médecins, Explorateurs, Aviateurs, Musiciens, Inventeurs, Écrivains, Physiciens. Depuis 1992, des tours ont été démolies ; à la place des tours Millet a été aménagé le **square des Peintres**. Pelouses entre les immeubles, alignements, aires de jeux : selon le terrain, c’est le bailleur, la copropriété ou la commune qui commande le traitement de ses arbres.',
        photo: photoVille('mantes-la-jolie', 'val-fourre.jpg', 'Des immeubles du quartier du Val Fourré à Mantes-la-Jolie', 'Des **immeubles du Val Fourré** : depuis les étages, un habitant repère parfois une toile soyeuse sur un arbre de la résidence avant le gardien.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_Val_Fourre01.jpg'),
      },
      {
        nom: 'La Seine, l’île l’Aumône et les lacs',
        texte: 'La Seine longe Mantes sur sa partie nord. La commune englobe l’**île l’Aumône** et une partie de l’**île aux Dames**, dite île de Limay, que traverse le pont vers Limay. Au bord du fleuve s’étendent aussi le **lac des Pêcheurs**, le **lac de Gassicourt** et le bassin du stade nautique, relié à la Seine par un ancien bassin de sablière. Le plan de prévention des inondations classe lacs, stade et berges en zone verte, où l’on ne construit plus. Rives boisées et vent du fleuve : sous un chêne colonisé, les soies atteignent pêcheurs et promeneurs.',
        photo: photoVille('mantes-la-jolie', 'lac-gassicourt.jpg', 'Le lac de Gassicourt à Mantes-la-Jolie et ses rives boisées', 'Le **lac de Gassicourt** et ses rives boisées : au printemps, avant de s’installer pour pêcher sous un arbre, on jette un œil à son écorce.', 'Kilyann Le Hen', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lac_de_Gassicourt.jpg'),
      },
      {
        nom: 'Les Hautes Garennes et le bois de la Butte-Verte',
        texte: 'À l’ouest du Val Fourré, le site des **Hautes Garennes** s’étend jusqu’à Rosny-sur-Seine sur plus d’une centaine d’hectares, longtemps exploités pour leur sable. Le nouvel hôpital y a été construit à la fin des années 1990, en lisière du Val Fourré. Le secteur est bordé au sud par le **bois de la Butte-Verte**, au nord par la Seine et le stade nautique ; un écoquartier fluvial y est projeté avec Rosny. Lisière de bois, terrains ouverts : la femelle du pin recherche justement les arbres de bordure, et ses chenilles une terre meuble pour s’enterrer.',
        photo: photoVille('mantes-la-jolie', 'hautes-garennes.jpg', 'Le secteur des Hautes Garennes à Mantes-la-Jolie', 'Le **secteur des Hautes Garennes**, entre le Val Fourré et Rosny-sur-Seine : à la lisière du bois de la Butte-Verte, chaque arbre isolé mérite un regard en hiver.', 'Tomtom24', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hautes_garennes_mantes.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Mantes-la-Jolie : quatre clichés, deux arbres hôtes',
    intro: 'Avant de comparer les chenilles, comparez les arbres : des aiguilles orientent vers la processionnaire du pin, des feuilles vers celle du chêne. Ensuite seulement, la forme du nid et la couleur de l’insecte lèvent le doute. Notre page [identifier un nuisible](/identifier-nuisible) vous guide ; une photo envoyée suffit pour décider du traitement.',
    items: [
      {
        nom: 'Une colonne du pin à la fin de l’hiver',
        texte: 'Taille : **40 mm** au plus ; teinte : brun foncé tacheté de rouge ; corps hérissé (ARS Île-de-France). Au sortir de l’hiver, la colonie se met en file, chaque chenille collée à la précédente, et cherche un sol meuble pour s’enterrer ; ces chenilles se montrent au sol de février à avril, note l’ARS Auvergne-Rhône-Alpes. Regardez-la passer, mais de loin.',
        photo: { ...PH_PROCESSION, legende: 'Une **colonne de chenilles du pin** : à Mantes, elle peut traverser une pelouse de Gassicourt ou une allée du Val Fourré entre février et avril.' },
      },
      {
        nom: 'Le globe soyeux du pin, tourné vers le sud',
        texte: 'Ce nid blanc, accroché au bout d’une branche exposée (ARS), abrite la colonie dès novembre, d’après Wikipédia. Le ministère de l’Agriculture le qualifie de « véritable radiateur solaire », car il capte la chaleur. Pins noirs, sylvestres, maritimes, cèdres parfois : voilà les arbres que cite l’ARS. Vide, le globe reste dangereux à manipuler, souligne Wikipédia.',
        photo: { ...PH_NID_PIN, legende: 'Un **globe soyeux de processionnaire du pin** : dans un square ou un jardin de pavillon mantais, il se repère en hiver depuis le trottoir.' },
      },
      {
        nom: 'Le tapis de chenilles du chêne',
        texte: 'Robe jaunâtre, trait sombre sur le dos, jusqu’à **50 mm** selon l’ARS : la chenille du chêne ne vit que sur cet arbre. Elle forme des colonies de plusieurs centaines d’individus sous une toile collée au fût ou aux grosses branches (Wikipédia), et s’y transforme en juin. Son portrait complet : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Ce **tapis jaunâtre de chenilles du chêne** se cherche, au printemps, sur les fûts des berges et des parcs mantais, jusqu’aux grosses branches.' },
      },
      {
        nom: 'Le défilé du chêne sur l’écorce',
        texte: 'Ces colonnes circulent sur le tronc et ne vont pas s’enfouir au sol, à l’inverse de celles du pin (ARS Auvergne-Rhône-Alpes). Leur danger voyage avec l’air : selon Wikipédia, les poils du chêne parcourent plusieurs dizaines à centaines de mètres. Près d’un lac ou sur un quai, une brise suffit.',
        photo: { ...PH_CHENE_TRONC, legende: 'Ce **défilé du chêne**, collé à l’écorce : au bord du lac des Pêcheurs comme le long des berges, la brise disperse leurs soies.' },
      },
    ],
  },
  local: {
    titre: 'Mantes-la-Jolie et les chenilles processionnaires : lacs, écoles, hôpital et chiens en promenade',
    paras: [
      'L’ARS Île-de-France ouvre deux fenêtres de vigilance : **janvier-mai** côté pins, **avril-juillet** côté chênes, soit sept mois d’attention. Le pin pond en été ; ses œufs éclosent trente à quarante-cinq jours plus tard et la jeune chenille s’arme de poils six semaines environ après sa naissance, à son troisième stade (Wikipédia). Nos passages de traitement s’alignent : l’hiver pour décrocher les nids du pin, la fin de l’hiver pour cercler les troncs, d’avril à l’été pour les toiles du chêne, l’été pour les phéromones.',
      'Écoles, crèches, terrains de sport, abords de l’hôpital des Hautes Garennes : un nid au-dessus d’un lieu d’accueil n’attend pas. Interrogé par un sénateur, le ministère de la Santé a indiqué qu’un impact sanitaire manifeste permet d’exiger la destruction, exemples de la cour d’école et du parc municipal à l’appui, voire de fermer un temps un lieu très infesté. Les arbres des écoles publiques regardent la commune ; ceux d’un établissement privé ou de l’hôpital, leur gestionnaire.',
      'Autour des lacs et le long des berges, on promène son chien. Une procession reniflée, et la langue de l’animal peut se nécroser (ARS). La préfecture des Yvelines recommande la laisse près des zones infestées et décrit les symptômes : salivation intense, gonflement, difficulté à respirer, atteinte de la langue ou des yeux. Prenez l’animal avec des gants, sans frotter, et filez chez le vétérinaire ; un centre antipoison vétérinaire répond aussi, de 8 h 30 à minuit (**04 78 87 10 40**, sinon **02 40 68 77 40**).',
      'Les effectifs fluctuent : chez le pin, le ministère de l’Agriculture observe des pics d’un à trois ans, puis des accalmies de cinq à huit ans ; chez le chêne, Wikipédia admet des pullulations quatre ou cinq années de suite. En 2026, à l’autre bout du département, la préfecture des Yvelines a interdit jusqu’au 1er juin l’accès d’un secteur du massif de Rambouillet, que la processionnaire du chêne avait envahi (arrêté du 29 mai). La mesure ne touche pas Mantes-la-Jolie ; elle illustre ce que permet la réglementation de 2022.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Mantes-la-Jolie (78200) : quatre étapes, du premier regard au suivi',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Une vue de l’arbre, une vue du nid, prises sans s’avancer dessous et envoyées par WhatsApp : ces deux images suffisent pour nommer l’espèce, dénombrer les nids, mesurer la hauteur et prévoir l’accès. Le chiffrage suit : **89 € TTC** minimum pour un nid bas, **149 € TTC** quand la perche télescopique devient nécessaire, devis gratuit pour une nacelle, plusieurs arbres ou un ensemble résidentiel.' },
      { t: 'L’enlèvement des nids', x: 'Masque, lunettes, gants et combinaison : ainsi équipé, le technicien coupe ou détache les nids, puis les détruit en lieu sûr, soies comprises. Les pins s’échenillent en hiver, avant la descente ; les chênes au printemps et en été.' },
      { t: 'La barrière sur le tronc, le leurre dans l’air', x: 'Si un nid reste hors d’atteinte, nous ceinturons le pin d’un **écopiège** avant que la colonie ne descende. En été, les **pièges à phéromones** capturent des papillons mâles : la ponte suivante s’en trouve réduite.' },
      { t: 'Le bilan et la garantie', x: 'Avant de partir, nous laissons un planning pour la saison prochaine, avec nos idées de **nichoirs à mésanges** et d’essences à planter. Ce traitement est couvert **un an**, et le gestionnaire de l’immeuble peut obtenir une attestation écrite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Mantes-la-Jolie (78200) : cinq demandes typiques, du centre aux lacs',
    cas: [
      { t: 'Un pin coiffé de nids dans un jardin de Gassicourt', x: 'Janvier, trois boules blanches au sommet du pin, côté rue. La colonie est encore à l’abri : on agit maintenant. Perche télescopique pour les deux nids accessibles, écopiège pour le troisième, trop haut. Un nid perché seul coûte **149 € TTC** ; à partir de deux, le prix se fixe sur devis.' },
      { t: 'Des plaques blanches sur un chêne au pied d’un immeuble du Val Fourré', x: 'Juin. Au-dessus des bancs, l’écorce est tapissée de soie. Le locataire envoie une photo datée au bailleur ; le bailleur décide alors l’**élimination des nids** et reçoit ensuite notre attestation. Si le chêne dépasse la portée de la perche, nacelle sur devis.' },
      { t: 'Une procession au bord du lac de Gassicourt', x: 'Mars, un dimanche : une colonne traverse l’herbe vers la rive. On recule, on retient le chien, on photographie, et on prévient la mairie, qui identifiera le gestionnaire de l’arbre.' },
      { t: 'Un chien qui bave au retour des berges', x: 'Il a fourré son museau dans une file. D’abord l’**urgence** vétérinaire : mains gantées, on ne frotte rien, on file à la clinique. Ensuite seulement, on s’occupe de l’arbre : signalé en mairie s’il est public, confié à notre exterminateur s’il pousse chez vous.' },
      { t: 'Un vieux nid dans le cèdre d’une maison ancienne', x: 'Un nid desséché pend au cèdre depuis deux hivers. Pour pondre, la femelle du pin ne se rabat sur un cèdre qu’en dernier recours, dit le ministère de l’Agriculture ; un nid vide, lui, garde des poils irritants plusieurs années (ARS). Nous le décrochons avec la même protection qu’un nid habité.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Mantes-la-Jolie : de l’État au locataire, qui fait quoi ?',
    paras: [
      'Un décret du 25 avril 2022 (n° 2022-686) a ajouté nos deux processionnaires à la liste des espèces nuisibles à la santé, tenue par l’article D. 1338-1 du code de la santé publique. Le **préfet** de chaque département touché arrête ensuite prévention et lutte (R. 1338-4), tandis que le **maire** veille sur place à l’application (R. 1338-8). Objectif rappelé par l’ARS : faire baisser le risque pour la santé, sans chercher à rayer de la carte un insecte indigène.',
      'À Mantes-la-Jolie, les arbres des voies publiques, des écoles communales et des squares sont entretenus par la commune. Les arbres privés, eux, se confient à une entreprise spécialisée, dit l’ARS. Avec seulement 16,8 % de maisons individuelles en 2021 (Wikipédia), une large part des arbres d’habitation pousse dans des résidences.',
      'Le partage est simple : le **bailleur** paie le traitement des espaces verts de ses immeubles, le **syndic** celui des parties communes, le propriétaire celui de son jardin. Le locataire, de son côté, alerte par écrit avec une photo. Pour savoir si un arrêté municipal existe à Mantes-la-Jolie, seule la mairie peut répondre.',
    ],
  },
  faq: [
    { q: 'Quel tarif pour un nid de processionnaires à Mantes-la-Jolie ?', a: 'Comptez **89 € TTC** au moins quand le nid reste à portée de main ; **149 € TTC** s’il est perché et se retire à la perche. Plusieurs nids, plusieurs arbres, une nacelle : devis gratuit sur photo ([grille tarifaire](/tarifs/chenilles-processionnaires)).' },
    { q: 'J’habite un pavillon à Gassicourt : quels arbres surveiller ?', a: 'Les pins et cèdres du jardin en hiver, à la recherche de nids blancs en bout de branche ; les chênes à partir d’avril, à la recherche de toiles plaquées sur le tronc. Un arbre isolé et bien exposé attire les papillons : c’est lui qu’on inspecte d’abord.' },
    { q: 'Au Val Fourré, un arbre de ma résidence porte un nid : qui prévenir ?', a: 'Le gestionnaire de l’immeuble, bailleur ou syndic, par un courrier accompagné d’une photo. Pour un arbre de rue ou de square public, c’est la mairie.' },
    { q: 'Une file de chenilles au bord du lac des Pêcheurs : que faire ?', a: 'Reculez, retenez enfants et chiens, prenez une photo et signalez-la à la mairie. Ne poussez pas la file vers l’eau : toute manipulation libère des poils.' },
    { q: 'Le stade nautique et les berges sont-ils concernés ?', a: 'Comme tout lieu arboré. Au printemps et en été, les nids du chêne peuvent libérer des soies emportées par le vent. Ne posez pas votre serviette sous un arbre tapissé de toiles, et alertez le gestionnaire du site.' },
    { q: 'L’île l’Aumône et l’île aux Dames abritent-elles des processionnaires ?', a: 'Impossible de l’affirmer sans inspection. Une île boisée forme toutefois une lisière continue au milieu du fleuve, du genre que repèrent les papillons. Si vous voyez un nid depuis la rive ou depuis le pont vers Limay, signalez-le à la mairie.' },
    { q: 'Je me promène au bois de la Butte-Verte : quelles précautions ?', a: 'Restez sur les chemins balisés, ne touchez ni chenille, ni nid, ni cocon, même morts, et gardez le chien attaché près des secteurs touchés : ce sont les consignes de la préfecture des Yvelines. De janvier à juillet, préférez des vêtements longs.' },
    { q: 'Un nid près d’un établissement de santé des Hautes Garennes : qui intervient ?', a: 'Le gestionnaire de l’établissement, responsable des arbres de son terrain, fait appel à une entreprise spécialisée. Si l’arbre se trouve sur la voie publique, prévenez la mairie.' },
    { q: 'Un cèdre dans le jardin d’une maison ancienne de Gassicourt peut-il porter des nids ?', a: 'Oui, même s’il n’est pas le premier choix : le ministère de l’Agriculture cite d’abord le pin noir parmi les arbres de ponte, puis le maritime, le sylvestre et le pin d’Alep, et seulement ensuite les cèdres. Notre chantier de Versailles s’est justement poursuivi dans des cèdres.' },
    { q: 'Sans pinède sur la commune selon l’IGN, d’où sortent les chenilles du pin ?', a: 'La BD Forêt cartographie des formations végétales ; un pin de jardin ou d’alignement n’y figure pas. À Mantes, la colonie s’installe sur des arbres isolés, plantés un par un.' },
    { q: 'Faut-il s’inquiéter dans le centre, autour de la collégiale ?', a: 'Le centre est dense et commerçant, d’après Wikipédia ; pourtant une cour, un square ou un arbre d’alignement suffit à une colonie. Un pin isolé au soleil, au milieu des toits, attire justement les papillons.' },
    { q: 'Une procession s’est arrêtée contre mon mur : je la déplace ?', a: 'Non : le balai, la tondeuse ou tout geste qui la bouscule dispersent les poils, prévient l’ARS Auvergne-Rhône-Alpes. Attendez que la file ait disparu, repérez l’endroit où elle s’est enterrée et n’y touchez pas. Vêtements exposés : lavage au-dessus de 60 °C.' },
    { q: 'Combien de temps un nid reste-t-il nocif ?', a: 'Des années : l’ARS Île-de-France signale des poils actifs dans les nids désertés, les cocons, et jusque dans le sol où la colonie s’est enterrée. Un nid sec n’est jamais anodin.' },
    { q: 'Puis-je me contenter d’un collier sur le tronc ?', a: 'Le collier capture les colonnes en route vers le sol, rien de plus. Les nids laissés dans le houppier restent chargés de soies. Pour un pin accessible, nous associons l’échenillage d’hiver et la pose du collier avant les descentes.' },
    { q: 'Utilisez-vous des produits contre les chenilles ?', a: 'Aucun. Il existe bien un bacille (Bacillus thuringiensis) pulvérisé sur les très jeunes larves, mais ce produit phytosanitaire ne figure pas dans notre offre. Notre traitement s’en tient aux gestes mécaniques et aux pièges.' },
    { q: 'Des mésanges dans le jardin, ça change quoi ?', a: 'Elles mangent des chenilles âgées (stades L4 et L5, selon Wikipédia), et d’après la Ville de Paris, un seul de ces oiseaux peut en engloutir 500 dans la journée. Un nichoir installé à l’automne les attire ; il complète le retrait des nids.' },
    { q: 'Peut-on étendre son linge près d’un arbre touché ?', a: 'L’ARS Île-de-France le déconseille, de même qu’elle recommande de laver les fruits et légumes du jardin cultivés à côté. Les soies, invisibles, se déposent sur les surfaces.' },
    { q: 'Faut-il abattre un pin trop infesté ?', a: 'Une défoliation, même complète, ne tue pas le pin, observe le ministère de l’Agriculture. Et une nouvelle femelle peut venir de plusieurs kilomètres. Une surveillance annuelle sert davantage.' },
    { q: 'Travaillez-vous autour de Mantes-la-Jolie ?', a: 'Oui. Les communes limitrophes sont Rosny-sur-Seine, Buchelay et Mantes-la-Ville, ainsi que, de l’autre côté de la Seine, Guernes, Follainville-Dennemont et Limay : nous y intervenons sur demande. En remontant le fleuve, notre page [chenilles processionnaires aux Mureaux](/chenilles-processionnaires/les-mureaux) couvre une ville située à neuf kilomètres à l’est.' },
    { q: 'Une urgence un samedi soir à Mantes-la-Jolie : venez-vous ?', a: 'Oui : soirs et week-ends font partie de notre semaine de travail. Un nid au-dessus d’une cour de récréation, une colonne devant un hall d’immeuble : voilà une **urgence**. Le 07 68 07 72 19 ou un message WhatsApp avec photo, et vous saurez le prix avant notre arrivée.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_MANTES,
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
      titre: 'Chenilles processionnaires à Mantes-la-Jolie (78200) : l’essentiel en sept lignes',
      points: [
        '**Pin, puis chêne** : l’ARS fixe la période sensible de janvier à mai pour l’un, d’avril à juillet pour l’autre.',
        '**Aucune pinède** selon l’IGN : nids sur des arbres isolés, jardins de Gassicourt, squares, résidences.',
        '**Lisières à surveiller** : berges, lacs des Pêcheurs et de Gassicourt, îles, Hautes Garennes et bois de la Butte-Verte.',
        '**Prix** : 89 € TTC minimum, 149 € TTC à la perche, devis au-delà ([les prix](/tarifs/chenilles-processionnaires)).',
        '**Traitement sans insecticide** : échenillage, écopièges, phéromones, nichoirs.',
        '**Commune** pour les arbres publics ; **bailleur, syndic ou propriétaire** pour les autres.',
        '**Un an de garantie**, attestation pour le gestionnaire, intervention rapide tous les jours.',
      ],
    },
    barometre: 'Chaque donnée chiffrée de cette page (tailles, mois à risque, persistance des soies, numéros d’appel) est tirée des documents officiels cités en bas de page, agences régionales de santé et IGN en tête. Le déroulé complet de la vie de ces insectes figure dans [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Une intervention réelle, filmée à Versailles : sans nacelle, perche télescopique en main, nos techniciens ont vidé un pin puis des cèdres de leurs nids. Pour connaître l’espèce du pin et son calendrier, lisez [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Chenilles processionnaires à Mantes-la-Jolie : échenillage, colliers et phéromones, nos méthodes',
      intro: 'Le pin d’un jardin de Gassicourt, le chêne d’une résidence du Val Fourré et l’arbre isolé d’une berge n’appellent pas le même traitement : espèce, saison et hauteur décident de tout.',
      items: [
        { t: 'Le retrait des nids', x: 'Chaque poche de soie est sectionnée, de la main gantée ou au bout de la perche, puis détruite sans que les poils s’échappent. Le pin s’échenille en hiver, de préférence au matin d’une nuit froide ; le chêne au seuil de l’été ([décrocher un nid du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'L’écopiège', x: 'Cette collerette posée sur le tronc à la fin de l’hiver capte les chenilles qui descendent pour s’enterrer. Elle complète l’échenillage quand un nid reste trop haut.' },
        { t: 'Les phéromones', x: 'Accrochés en juillet et en août, ces leurres capturent les papillons mâles : les accouplements diminuent, et avec eux les nids de l’hiver.' },
        { t: 'Les prédateurs invités', x: 'Les mésanges logées dans un nichoir mangent les chenilles âgées ; les chauves-souris, dans leur gîte, chassent les papillons. Un renfort, qui ne suffit pas seul.' },
        { t: 'Ce que nous ne proposons pas', x: 'Aucun traitement au Bacillus thuringiensis, produit phytosanitaire qui sort de nos prestations. Aucun nid jeté au sol après décrochage.' },
      ],
    },
    pourquoi: {
      titre: 'Mantes-la-Jolie : six atouts qui distinguent notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Un prix annoncé', x: 'Nid accessible : 89 € TTC et plus. Nid perché : 149 € TTC. Le reste : chiffrage offert d’après vos clichés.' },
        { t: 'Le bon diagnostic', x: 'Nous identifions l’espèce sur image, ce qui fixe le moment et la méthode.' },
        { t: 'Aucune dispersion', x: 'Les nids sont détruits de façon sécurisée, loin de vos massifs.' },
        { t: 'Une tenue intégrale', x: 'Le technicien ne travaille jamais sans combinaison, masque, lunettes et gants.' },
        { t: 'Une prévention suivie', x: 'Écopièges, phéromones, nichoirs et calendrier d’une saison sur l’autre.' },
        { t: 'Des horaires larges', x: 'Depuis Saint-Maurice, nous venons à Mantes sept jours sur sept, soirées comprises.' },
      ],
    },
    attente: {
      titre: 'Avant que notre technicien arrive à Mantes-la-Jolie : la conduite à tenir',
      faire: [
        'Faire une **photo de loin**, arbre compris.',
        'Éloigner **enfants et animaux** de l’arbre.',
        'Ne pas laisser sécher de **linge** dehors à côté.',
        'Laver les **légumes du potager** voisin.',
        'Passer en machine chaude (plus de 60 °C) les **vêtements** exposés.',
      ],
      eviter: [
        'Déplacer une **procession**, même du bout d’un balai.',
        'Tondre la **pelouse** sous l’arbre.',
        'Toucher un **nid tombé** ou un cocon.',
        'Se frotter **le visage** ou les yeux.',
        'Laisser le chien **lécher** le sol sous l’arbre.',
      ],
      note: 'La prévention de saison en saison : [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Mantes-la-Jolie, le coût du traitement varie selon l’espèce, le compte des nids et leur altitude. Un nid bas dans un jardin de Gassicourt se règle vite ; une colonie au faîte d’un grand arbre de berge peut exiger une nacelle. Nous chiffrons sur photo.',
    garantie: {
      titre: 'Garantie chenilles à Mantes-la-Jolie : que se passe-t-il si un nid réapparaît ?',
      paras: [
        'La processionnaire voyage : pour pondre, une femelle du pin couvre au besoin quelques kilomètres, selon le ministère de l’Agriculture, et l’autre rive de la Seine est proche. Un nouveau nid après un traitement peut donc venir d’ailleurs ; nous cherchons d’abord son origine.',
        'Durant **un an**, de nouveaux nids sur les arbres traités nous font revenir : constat, puis intervention, aux conditions du devis.',
      ],
    },
    pros: {
      titre: 'Gestionnaires d’immeubles, écoles, établissements : le traitement des chenilles processionnaires à Mantes-la-Jolie',
      intro: 'Grand ensemble du Val Fourré, résidences du centre, terrains d’établissements publics ou privés : pour leurs gestionnaires, nous établissons un plan annuel.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Recensement des arbres atteints, interventions groupées par secteur, attestation fournie.' },
        { t: 'Copropriétés', x: 'Devis par arbre, décrochage des nids des parties communes, compte rendu pour le syndic.' },
        { t: 'Écoles privées, crèches, établissements de santé', x: 'Passages programmés avant la saison à risque, hors présence du public.' },
        { t: 'Commerces et zones d’activités', x: 'Parkings et abords plantés : visites réparties sur l’année.' },
      ],
    },
    prevention: {
      titre: 'Chenilles processionnaires à Mantes-la-Jolie : la prévention, saison après saison',
      items: [
        { t: 'Décembre, l’inventaire', x: 'Nids d’hiver formés, feuillus dégarnis : on compte et on photographie.' },
        { t: 'Février, le collier', x: 'Avant la descente des colonies, l’écopiège attend les chenilles au pied du pin.' },
        { t: 'Juillet-août, les pièges', x: 'Les phéromones capturent les mâles pendant les vols.' },
        { t: 'Octobre, les nichoirs', x: 'Posés avant l’hiver, ils seront occupés par les mésanges au printemps.' },
        { t: 'À tout moment, le conseil', x: 'Un arbre à planter au bord d’un bac à sable ? Parlez-nous d’abord de l’essence envisagée.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Mantes-la-Jolie (78200) : une équipe mobilisable sept jours sur sept',
      paras: [
        'Colonne de chenilles sous les fenêtres d’une école, nid au-dessus d’un banc de square, enfant qui a touché une chenille : c’est une **urgence**. Souffle court ou allergie violente : **15**, **112**, ou **114** si la personne est sourde ou malentendante. Démangeaison, œil rouge : votre médecin, ou l’antipoison au **01 40 05 48 48**. Après exposition, douche, cheveux bien rincés et vêtements lavés aussitôt.',
        'Ensuite, l’arbre. Une image par WhatsApp, un coup de fil au **07 68 07 72 19**, et notre **société de lutte contre les chenilles processionnaires** chiffre le traitement ; puis notre **exterminateur de chenilles processionnaires** charge perche et combinaison à Saint-Maurice et met le cap sur Mantes.',
      ],
    },
    mairieNote: 'Un nid sur un arbre de rue, de square, de berge publique ou d’école communale ? À Mantes-la-Jolie, on le déclare à la **mairie**, puisque le maire fait appliquer la réglementation localement. Un dispositif national de signalement existe en outre, selon l’ARS Île-de-France.',
  },
}
export default fiche
