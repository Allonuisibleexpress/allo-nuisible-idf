// Chenilles processionnaires à Marolles-en-Brie : refonte des pages chenilles par ville (18/12/2026). Petite commune (4 781 habitants).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/marolles-en-brie.txt (Wikipédia : situation,
// Grosbois, forêt de Notre-Dame, Réveillon, golf, RN 19, toponymie, patrimoine, écoles ; Wikipédia, Forêt de Notre-Dame ;
// Insee, dossier complet 2023 : logements), espaces verts OpenStreetMap et photos donnés par maquettes/outils/refonte-familles/infos.py,
// IGN BD Forêt V2 (3,6 ha de forêts de pins, pin laricio et pin noir, troisième surface du Val-de-Marne sur cinq communes,
// ligne du CSV maquettes/villes-pins-ile-de-france.csv).
// Limitrophe présentée comme telle : Villecresnes (dossier de Villecresnes : « Marolles-en-Brie et Santeny à l’est »).
// Les autres voisines sont citées comme communes proches. Centre équestre cité sans son nom (organisme).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94048', 'Marolles-en-Brie')
const WIKI_MAR = wiki('Marolles-en-Brie (Val-de-Marne)', 'situation, Réveillon, toponymie, patrimoine, écoles')
const WIKI_FND = wiki('Forêt de Notre-Dame', 'massif domanial de 2 200 hectares, chênes et bouleaux, plus de trois cents mares')
const INSEE_MAR: Source = { label: 'Insee, dossier complet de Marolles-en-Brie (94048) : parc de logements au recensement 2023, maisons, appartements, époque d’achèvement et propriétaires occupants', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94048' }

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Forêt de Notre-Dame au nord et à l’est, domaine de Grosbois à l’ouest, vallée du Réveillon au sud : Marolles-en-Brie est un village de maisons pris dans un écrin boisé, avec environ 3,6 hectares de pins recensés par l’IGN. Le pin y accueille ses nids l’hiver, le chêne les siens au printemps. Nous reconnaissons l’espèce, ôtons et détruisons les nids, puis préparons la saison suivante, avec des moyens mécaniques.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Marolles-en-Brie (94440) : un village dans sa clairière',
    paras: [
      'Marolles-en-Brie compte **4 781 habitants** sur **4,60 km²**, soit **1 040 habitants au km²** (Insee). Posée sur le **Plateau briard**, à une vingtaine de kilomètres au sud-est de Paris, la commune a, selon Wikipédia, sa partie urbaine **enserrée dans un espace forestier** : le **domaine de Grosbois** à l’ouest, la **forêt de Notre-Dame** au nord et à l’est. Au sud, la **vallée du Réveillon** ferme le territoire. Une des étymologies proposées pour son nom, d’origine gauloise, en fait d’ailleurs « la grande clairière ».',
      'Une clairière entourée de bois, c’est un paysage de lisières, et les lisières sont précisément ce que recherche la processionnaire du pin : ses papillons, explique le Département de la santé des forêts, se dirigent vers les silhouettes d’arbres découpées sur un fond clair. S’y ajoutent, d’après la BD Forêt de l’IGN, **environ 3,6 ha** de boisements de **laricio** et de **pin noir**, la troisième surface du Val-de-Marne. Dans la forêt de Notre-Dame, faite de chênes et de bouleaux, c’est la **processionnaire du chêne** qui peut s’installer.',
      'Notre **société de lutte contre les chenilles processionnaires** rejoint Marolles depuis **Saint-Maurice**, à une douzaine de kilomètres. Avant le moindre geste, nous identifions l’arbre et le nid : la saison du **traitement** et son coût en dépendent, **dès 89 € TTC** pour un nid accessible (voir [le service chenilles processionnaires](/services/chenilles-processionnaires)). Dans les mêmes haies et les mêmes arbres de jardin, nous retirons aussi les [nids de guêpes à Marolles-en-Brie](/destruction-nid-guepes/marolles-en-brie) et les [nids de frelons](/destruction-nid-frelon/marolles-en-brie).',
    ],
  },
  chiffres: [
    { valeur: 'environ 3,6 ha', texte: 'de boisements de pins à Marolles-en-Brie d’après l’inventaire de l’IGN (laricio, pin noir) : seules Santeny et Boissy-Saint-Léger en comptent plus dans le Val-de-Marne.', source: IGN_BDFORET },
    { valeur: '87,5 %', texte: 'des 1 871 logements de la commune sont des maisons (Insee, 2023). Le risque et son traitement se gèrent donc jardin par jardin.', source: INSEE_MAR },
    { valeur: '2 200 ha', texte: 'pour la forêt de Notre-Dame, massif domanial de chênes et de bouleaux qui borde Marolles au nord et à l’est (Wikipédia).', source: WIKI_FND },
    { valeur: '150 à 220', texte: 'œufs par ponte de processionnaire du pin, déposés en été. Une seule femelle suffit à garnir un pin de jardin d’une colonie entière.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Marolles-en-Brie : forêt, domaine, vieux village, rivière et pavillons',
    intro: 'Marolles tient en un cadre : bois au nord, à l’est et à l’ouest, rivière au sud, vieux village et quartiers de maisons au centre. Pas de grands ensembles, mais des jardins partout et des lisières à chaque extrémité. Voici les cinq secteurs que nous examinons, arbre par arbre.',
    zones: [
      {
        nom: 'La forêt de Notre-Dame et l’allée du Renard',
        texte: 'Au nord et à l’est, la **forêt de Notre-Dame**, propriété de l’État, enveloppe les dernières rues. Ses allées, comme l’**allée du Renard**, s’enfoncent sous les chênes et les bouleaux d’un massif qui compte plus de trois cents mares. Les processionnaires du chêne y trouvent leur seul hôte ; les pins de jardin plantés en bordure, eux, offrent aux papillons du pin la lisière idéale. En forêt, un nid se signale ; au jardin, il appelle un traitement par une entreprise spécialisée.',
        photo: photoVille('marolles-en-brie', 'derat-allee-du-renard.jpg', 'Allée forestière rectiligne sous le couvert des arbres, allée du Renard à Marolles-en-Brie', 'L’**allée du Renard**, sous les arbres du massif : au premier semestre, chien tenu court et promeneurs sur le chemin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Renard_-_Marolles-en-Brie_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Le domaine de Grosbois, l’autre rive boisée',
        texte: 'À l’ouest, le **domaine de Grosbois** forme le second bord forestier de la commune. En 1813, la **Belle Image**, une demeure de la rue du Pressoir, lui avait été rattachée ; son nom vient d’une chapelle dédiée à la Vierge, bâtie sur un rond-point devant l’entrée. Les maisons de ce côté regardent donc une autre lisière. Un pin isolé et ensoleillé, au fond d’un terrain qui fait face aux grands arbres du domaine, mérite un examen chaque hiver, avant tout traitement.',
        photo: photoVille('marolles-en-brie', 'domaine-de-grosbois.jpg', 'Longue allée d’accès bordée d’arbres menant au domaine de Grosbois, côté Marolles-en-Brie', 'L’**allée d’entrée du domaine de Grosbois** : face à ces grands arbres, les jardins voisins vivent eux aussi en lisière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Domaine_Grosbois_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_4.jpg'),
      },
      {
        nom: 'Le vieux village : Saint-Julien-de-Brioude, le Prieuré et la rue Pierre-Bezançon',
        texte: 'L’**église Saint-Julien-de-Brioude**, élevée dans la première moitié du XIIe siècle et classée en 1909, voisine avec l’ancien **prieuré** fondé à la fin du XIe siècle, devenu château avec canal et abreuvoir avant 1810. Rue Pierre-Bezançon s’alignent le **presbytère** de 1771, la **ferme de Combault**, dont la grange et l’étable sont antérieures à 1770, et un puits. Derrière ces vieux murs, des cours et des jardins clos : un nid de pin s’y loge face au soleil, plus haut que les toits.',
        photo: photoVille('marolles-en-brie', 'prieure.jpg', 'Façade du château du Prieuré avec, en arrière-plan, le clocher de Saint-Julien-de-Brioude, Marolles-en-Brie', 'Le **château du Prieuré** et le clocher de l’église : dans le vieux village, les arbres qui dépassent des murs se regardent côté sud.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Marolles-en-Brie_(Val-de-Marne)_Ch%C3%A2teau_du_Prieur%C3%A9_606.jpg'),
      },
      {
        nom: 'La vallée du Réveillon, le golf et la RN 19',
        texte: 'Au sud, le **Réveillon**, sous-affluent de la Seine par l’Yerres, draine la commune. Sa vallée accueille un golf passé à 18 trous en 2015 ; la **ligne TGV** longe ce côté du territoire, et la **RN 19**, route de Paris à Troyes, enjambe la rivière. Pour la processionnaire du chêne, un chêne de berge ou de bord de parcours suffit : ses chenilles restent sur l’arbre, mais la brise emporte leurs poils loin du tronc.',
        photo: photoVille('marolles-en-brie', 'derat-pont-de-brie-reveillon.jpg', 'Arche de pierre de la RN 19 au-dessus du Réveillon, Marolles-en-Brie', 'Le **Réveillon sous le pont de la RN 19** : au printemps, les arbres des berges se surveillent pour leurs nids, et leurs poils pour le vent.', 'VVVCFFrance (tags floutés)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_de_Brie_du_18%C3%A8_si%C3%A8cle_de_la_RN_19_sur_le_R%C3%A9veillon.jpg'),
      },
      {
        nom: 'Les quartiers de maisons : Mail des Champs, square Lucien-Toulouse, rue des Vergers',
        texte: 'L’essentiel des logements se trouve dans des quartiers de pavillons, dont **69,1 %** des résidences principales ont été achevées entre 1971 et 1990 (Insee). Haies hautes, pelouses, arbres retombants : le **Mail des Champs**, la **rue des Vergers** ou les abords du **square Lucien-Toulouse** dessinent un paysage de jardins. Un pin planté à l’époque de la construction dépasse aujourd’hui les toits. Quand l’hiver s’achève, ses chenilles descendent vers une terre meuble et tiède : massifs, potagers, bordures.',
        photo: photoVille('marolles-en-brie', 'mail-des-champs.jpg', 'Allée ombragée entre une pelouse et une haie très haute, Mail des Champs à Marolles-en-Brie', 'Le **Mail des Champs** : les grandes haies cachent parfois un pin garni de nids, visible seulement depuis le terrain.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Champs_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les deux chenilles processionnaires de Marolles-en-Brie : 4 photos, 2 arbres',
    intro: 'À Marolles, les boisements de pins mêlent laricio et pin noir, tandis que la forêt de Notre-Dame abrite chênes et bouleaux. Les deux processionnaires y vivent donc côte à côte, sans partager ni arbre ni saison. Pour écarter un autre insecte, consultez notre [aide à l’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Un ruban de chenilles du pin qui traverse l’herbe',
        texte: 'Elles mesurent au plus **40 mm**, brunâtres avec des taches rougeâtres, le corps fortement velu (ARS Île-de-France). Selon l’ARS Auvergne-Rhône-Alpes, on les voit au sol entre février et avril, quand la colonie quitte l’arbre pour s’enterrer. Dans un village de jardins, le ruban finit dans une pelouse, un massif ou un potager.',
        photo: { ...PH_PROCESSION, legende: 'Un **ruban de chenilles du pin** : à Marolles, on le croise en fin d’hiver sur une pelouse ou une allée de garage.' },
      },
      {
        nom: 'La pelote de soie d’hiver perchée sur un pin',
        texte: 'Le nid définitif apparaît aux premiers froids, à l’extrémité des branches, exposé plein sud : un capteur de chaleur, en somme. Les chenilles s’y développent de quatre à huit mois, en cinq stades ; les poils urticants viennent au troisième stade, environ six semaines après l’éclosion (Wikipédia).',
        photo: { ...PH_NID_PIN, legende: 'Une **poche d’hiver du pin** : avec ses 3,6 ha de pins, Marolles en voit pendre au bout des branches dès novembre.' },
      },
      {
        nom: 'La toile du chêne et sa colonie',
        texte: 'Teinte jaunâtre, bande sombre dorsale, **50 mm** au maximum (ARS) ; Wikipédia les décrit gris argenté au dernier stade. Elles ne consomment que du chêne et s’entassent par centaines sous une toile tendue contre le tronc ou les branches maîtresses. Les œufs, pondus en juillet, éclosent au printemps suivant.',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie du chêne sur sa toile** : au bord du massif de Notre-Dame, l’écorce des chênes se regarde d’avril à juillet.' },
      },
      {
        nom: 'Une procession du chêne à l’assaut de l’écorce',
        texte: 'Sur le chêne, les files montent et redescendent le long du tronc de mai à mi-juillet, sans guère s’aventurer au sol : la chenille se transforme dans le nid en juin, et le papillon sort le mois suivant. Le principal danger reste le vent.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **procession du chêne sur un tronc** : vers le Réveillon ou en forêt, ses poils s’envolent bien au-delà de l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Marolles-en-Brie : écoliers, cavaliers, golfeurs et jardiniers',
    paras: [
      'D’après Wikipédia, les enfants de la commune vont à l’école maternelle et à l’école élémentaire des **Buissons**, ou à l’école maternelle et élémentaire de la **Forêt**. Dans une école publique, ce sont les agents de la commune, formés et équipés, qui retirent les nids ; une cour fortement touchée peut même faire l’objet d’une destruction imposée, selon le ministère de la Santé. À la maison, on apprend aux enfants à ne jamais ramasser une chenille, même morte, et à appeler un adulte.',
      'Marolles possède un **centre équestre**. Pour l’ARS Île-de-France, chevaux, chiens et chats peuvent souffrir d’une atteinte de la langue et des muqueuses, avec risque de nécrose : des soins s’imposent sans délai. La préfecture des Yvelines liste les signes à guetter : salivation abondante, gonflement, difficultés respiratoires. Pas de pâture sous un arbre porteur de nids, chien en laisse près des zones infestées, et en cas de doute un centre antipoison vétérinaire (04 78 87 10 40 et 02 40 68 77 40, ouverts de 8 h 30 à minuit, week-end compris).',
      'Au sud, la vallée du Réveillon accueille un golf. Pour les joueurs comme pour les jardiniers, la règle de l’ARS Île-de-France s’applique : ne pas s’attarder sous les pins de janvier à mai ni sous les chênes d’avril à juillet, porter des vêtements longs, garder les mains loin des yeux. Après une exposition, Santé.fr conseille une douche en rinçant bien les cheveux et un lavage aussitôt des vêtements ; l’ARS Auvergne-Rhône-Alpes recommande du ruban adhésif pour retirer les poils de la peau.',
      'Le calendrier suit celui de l’ARS. Vol des papillons du pin de la fin juin à la mi-août, éclosion cinq à six semaines plus tard (ARS Auvergne-Rhône-Alpes), nid d’hiver en novembre, descente entre février et avril ; nids du chêne visibles d’avril à juillet. Notre **traitement** s’y cale : pins échenillés en hiver, colliers avant la descente, chênes à la belle saison, phéromones en août. Les populations du pin alternent poussées de un à trois ans et accalmies de cinq à huit ans : un hiver tranquille ne dispense pas du tour des arbres.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Marolles-en-Brie (94440) : nos quatre étapes sur le terrain',
    etapes: [
      { t: 'La photo, l’espèce et le prix', x: 'Depuis votre jardin, à bonne distance, photographiez l’arbre et son nid, puis envoyez l’image sur WhatsApp. Nous reconnaissons pin ou chêne, comptons les nids et estimons leur hauteur. Le prix du traitement est connu avant notre venue : **dès 89 € TTC** pour un nid atteint sans matériel particulier, **149 € TTC** quand la perche télescopique devient nécessaire, **sur devis** pour une nacelle ou une série d’arbres.' },
      { t: 'Le retrait des nids', x: 'Notre technicien, en combinaison, gants, masque et lunettes, sectionne la branche porteuse ou décroche le nid, avant une destruction sécurisée qui empêche les poils de s’éparpiller. Sur le pin, l’**échenillage** a lieu de préférence en hiver, colonie au nid ; sur le chêne, au printemps et en été.' },
      { t: 'Le collier et les pièges', x: 'Si un nid de pin reste hors de portée, nous posons un **écopiège** : une collerette autour du tronc qui conduit les chenilles en descente vers un sac rempli de terre. En août, des **pièges à phéromones** retiennent les papillons mâles.' },
      { t: 'Le calendrier et la garantie', x: 'Vous recevez un calendrier de surveillance pour l’hiver suivant, avec des conseils pour accueillir des **mésanges** et choisir vos plantations. Le **traitement** est garanti **un an**, avec attestation pour le syndic ou le bailleur sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Marolles-en-Brie (94440) : cinq situations de village boisé',
    cas: [
      { t: 'Un pin noir garni de nids au fond du jardin', x: 'En décembre, plusieurs boules blanches au sommet d’un pin qui dépasse la haie. Les chenilles sont encore à l’abri du nid : c’est le moment de les retirer, à la perche si besoin, puis de poser un collier pour les nids trop hauts. Un nid perché coûte **149 € TTC** ; à plusieurs, devis gratuit sur photo.' },
      { t: 'Une file de chenilles sur la pelouse en mars', x: 'La colonie vise un sol meuble pour s’enterrer. Ne tondez pas, ne la poussez pas, gardez enfants et chiens à l’écart et photographiez-la. Notre traitement porte sur le pin dont elle descend : nids restants décrochés, collier posé pour l’année suivante. L’endroit où elle s’enterre reste à éviter, ses poils persistant plusieurs années.' },
      { t: 'Un chêne de lisière au-dessus d’une terrasse', x: 'Fin juin, des toiles grises sur un chêne planté en limite de propriété, côté forêt. Sur votre terrain, nous décrochons ce qui est à portée et chiffrons le reste ; s’il se trouve dans la forêt domaniale, c’est à l’État d’agir : signalez-le à la mairie.' },
      { t: 'Le cheval ou le chien qui salive au retour de promenade', x: 'C’est une **urgence** vétérinaire : on manipule l’animal avec des gants, on ne frotte pas, on appelle le vétérinaire ou un centre antipoison vétérinaire. Une fois l’animal pris en charge, nous traitons l’arbre s’il se trouve chez vous.' },
      { t: 'Un nid oublié dans un vieil arbre du vieux village', x: 'Un nid sec et gris, accroché depuis l’hiver précédent dans un arbre qui dépasse d’un mur ancien. Vide, il reste urticant, ses poils persistant plusieurs années selon l’ARS. L’**élimination des nids** abandonnés exige le même équipement qu’un nid occupé.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Marolles-en-Brie : qui doit agir, de l’État au propriétaire du jardin ?',
    paras: [
      'Le **décret n° 2022-686 du 25 avril 2022** a ajouté les processionnaires du pin et du chêne à la liste de l’article D. 1338-1 du code de la santé publique, celle des espèces dont la prolifération menace la santé. Là où elles sont présentes, le **préfet** fixe par arrêté prévention et lutte (article R. 1338-4) ; le **maire** veille à leur application dans sa commune (article R. 1338-8). Ces insectes sont indigènes : l’ARS parle de réduire un risque sanitaire, pas d’éliminer une espèce.',
      'À Marolles, la forêt de Notre-Dame dépend de l’État, et les arbres des rues, des écoles et des espaces publics, de la commune. Les arbres privés reviennent, d’après l’ARS, à une entreprise spécialisée ; or **80,6 %** des ménages habitent un logement dont ils sont propriétaires (Insee, 2023). Ici, c’est donc d’abord le propriétaire du pavillon qui commande et finance le **traitement** de ses pins et de ses chênes.',
      'Les résidences existent aussi : 12,4 % des logements sont des appartements et 11,9 % des résidences principales sont louées en HLM (Insee, 2023). Le **syndic** ou le bailleur décide alors pour les arbres des espaces communs ; le locataire le prévient par écrit, photo à l’appui. À **Fresnes**, un arrêté municipal du 30 juin 2026 (n° 2026-206) impose aux propriétaires et gestionnaires une surveillance régulière, puis le recours à une entreprise spécialisée si l’infestation est à risque. Pour Marolles, renseignez-vous en mairie.',
    ],
  },
  faq: [
    { q: 'Combien coûte le retrait d’un nid de chenilles processionnaires à Marolles-en-Brie ?', a: 'À partir de **89 € TTC** pour un nid facile d’accès, **149 € TTC** pour un nid en hauteur décroché à la perche télescopique. Au-delà (nacelle, plusieurs arbres, grande propriété), devis gratuit établi sur photo avant de venir ([nos prix chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Ma maison touche la forêt de Notre-Dame : quels arbres surveiller en premier ?', a: 'D’abord vos pins, à l’approche de Noël, une fois les nids d’hiver tissés ; vos chênes ensuite, dès avril. Ceux qui se dressent seuls face à la forêt ou à une pelouse dégagée passent en tête : ce sont les silhouettes que visent les papillons.' },
    { q: 'Le domaine de Grosbois borde notre rue : faut-il s’en inquiéter ?', a: 'Pas plus qu’en bordure de la forêt de Notre-Dame : toute lisière attire la processionnaire du pin. Ce qui compte, ce sont les pins, cèdres et chênes de votre propre terrain. Un nid repéré sur un arbre du domaine se signale à son gestionnaire.' },
    { q: 'Les nids de la forêt de Notre-Dame, côté Marolles, qui les enlève ?', a: 'C’est une forêt domaniale : son traitement ne revient ni à la commune ni aux riverains. Prévenez la mairie si un nid menace un chemin ; l’ARS Île-de-France relaie aussi une plateforme nationale de signalement.' },
    { q: 'J’ai un vieux jardin clos rue Pierre-Bezançon : un nid peut-il s’y cacher ?', a: 'Oui, si un pin, un cèdre ou un chêne y pousse. Le nid du pin s’accroche côté soleil, plus haut que le faîte des murs. Au printemps, la colonie qui en descend traverse la cour à la recherche d’une terre meuble.' },
    { q: 'Mon enfant va à l’école de la Forêt ou des Buissons : que lui apprendre ?', a: 'À ne rien ramasser, ni chenille ni nid, même mort, à ne pas se frotter les yeux après la récréation et à appeler un adulte s’il voit une file. Pour un arbre d’une école publique, c’est la commune qui agit : prévenez la direction et la mairie.' },
    { q: 'Je monte au centre équestre de Marolles : comment protéger mon cheval ?', a: 'En l’éloignant des pins et des chênes garnis de nids au premier semestre, au pré comme en balade : une bouchée d’herbe chargée de poils suffit à irriter langue et muqueuses. Bave, lèvres gonflées, souffle court : vétérinaire immédiatement.' },
    { q: 'Je joue au golf de la vallée du Réveillon : quelles précautions prendre ?', a: 'Ne vous asseyez pas sous un chêne couvert de plaques de soie d’avril à juillet, ne ramassez pas une balle tombée au milieu d’une procession, et lavez vos vêtements au-dessus de 60 °C si vous êtes passé près d’un nid. Signalez l’arbre au gestionnaire du parcours, à qui revient son traitement.' },
    { q: 'Marolles a-t-elle plus de pins que les communes voisines ?', a: 'Troisième du Val-de-Marne derrière Santeny et Boissy-Saint-Léger, elle compte **environ 3,6 ha** de boisements de pins d’après l’IGN, en laricio et pin noir. Or le pin noir est l’arbre que la processionnaire préfère pour pondre. Les pins isolés des jardins s’y ajoutent, sans figurer dans l’inventaire.' },
    { q: 'Le nom de Marolles évoque une clairière ou du bois : un lien avec les chenilles ?', a: 'Aucun lien direct. Wikipédia propose deux origines : « la grande clairière », en gaulois, ou un « endroit où il y a du bois de construction », en latin. Les deux décrivent un village entouré d’arbres, donc de lisières, que la processionnaire du pin recherche.' },
    { q: 'Les berges du Réveillon, au sud de la commune, sont-elles concernées ?', a: 'Seuls les chênes et les pins intéressent les processionnaires. Un chêne de berge garni de toiles projette pourtant ses poils jusqu’aux terrains voisins : pas de pique-nique dessous, et un mot à la mairie si l’arbre est public.' },
    { q: 'Mon voisin a un pin infesté près de mon potager : que faire ?', a: 'Lavez soigneusement fruits et légumes et n’étendez pas de linge à proximité, comme le recommande l’ARS Île-de-France. Récoltez avec des gants pendant la saison des processions. Puis parlez-en au voisin : la source des poils reste le nid, que lui seul peut faire retirer.' },
    { q: 'Un coup de vent a fait tomber un nid sur ma pelouse : que faire ?', a: 'Ne le ramassez pas, même avec une pelle : la préfecture des Yvelines rappelle de ne pas toucher aux nids, même morts, et l’ARS signale que les poils restent irritants plusieurs années. Éloignez enfants et animaux, puis envoyez-nous une photo : nous le retirons avec notre équipement de protection.' },
    { q: 'Combien de temps une chrysalide peut-elle rester dans la terre de mon jardin ?', a: 'Descendue en mars-avril, la colonie s’enterre à faible profondeur ; la chrysalide donne en principe un papillon l’été suivant, mais peut attendre un an de plus si le développement a été long (ministère de l’Agriculture). Les poils persistent dans ces sites d’enfouissement : pas de bêchage à mains nues.' },
    { q: 'Sans toucher une chenille, puis-je être irrité par ses poils ?', a: 'Oui. Santé.fr précise que les soies, emportées par l’air, agissent sans contact direct ; pour le chêne, Wikipédia évoque plusieurs dizaines, voire centaines de mètres. Un nid près d’une terrasse ou d’un bac à sable justifie donc un traitement rapide.' },
    { q: 'Que faire si un poil de chenille touche l’œil ?', a: 'Ne frottez pas. L’ARS Île-de-France signale des conjonctivites et des lésions graves si un poil se loge dans l’œil ; la gêne apparaît en 1 à 4 heures selon Santé.fr. Consultez un médecin ou appelez le centre antipoison (**01 40 05 48 48**) ; en cas de réaction allergique grave, le 15 ou le 112.' },
    { q: 'Utilisez-vous un insecticide contre les chenilles ?', a: 'Non. Le Bacillus thuringiensis, produit phytosanitaire destiné aux jeunes chenilles, existe, mais notre traitement s’en passe : retrait des nids, écopièges, pièges à phéromones, nichoirs.' },
    { q: 'Mésanges et chauves-souris servent-elles vraiment ?', a: 'Elles aident. La nuit, les chauves-souris capturent les papillons ; une mésange peut avaler jusqu’à **500 chenilles par jour** selon la Ville de Paris, qui a installé des nichoirs au Pré Catelan et à Bagatelle. Dans une commune aussi boisée que Marolles, ces alliés comptent, sans remplacer le retrait des nids.' },
    { q: 'Intervenez-vous autour de Marolles-en-Brie ?', a: 'Oui. [Villecresnes](/chenilles-processionnaires/villecresnes), commune limitrophe à l’ouest, a sa page. Nous intervenons aussi dans les communes proches : [Santeny](/chenilles-processionnaires/santeny), [Mandres-les-Roses](/chenilles-processionnaires/mandres-les-roses), [Périgny](/chenilles-processionnaires/perigny), [Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie), [La Queue-en-Brie](/chenilles-processionnaires/la-queue-en-brie) et [Boissy-Saint-Léger](/chenilles-processionnaires/boissy-saint-leger), à laquelle a été rattaché en 2016-2017 le chemin du Vieux-Colombier, qui ne dessert que des pavillons de Boissy.' },
    { q: 'Un soir de week-end, pouvez-vous venir en urgence à Marolles-en-Brie ?', a: 'Oui, du lundi au dimanche, en soirée aussi. Un nid qui surplombe un toboggan, une file qui longe l’école, un animal exposé : voilà une **urgence**. Envoyez la photo sur WhatsApp ou joignez-nous au 07 68 07 72 19 ; notre exterminateur part une fois le tarif accepté.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_MAR,
    WIKI_FND,
    INSEE_MAR,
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
    FRESNES_ARRETE,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Marolles-en-Brie (94440) : les 7 choses à retenir',
      points: [
        '**Trois lisières** : forêt de Notre-Dame au nord et à l’est, domaine de Grosbois à l’ouest, vallée du Réveillon au sud.',
        '**Environ 3,6 ha de pins** recensés par l’IGN, troisième surface du Val-de-Marne.',
        '**Sous les pins, vigilance de janvier à mai ; sous les chênes, d’avril à juillet** (ARS Île-de-France).',
        '**Nid bas : 89 € TTC minimum ; nid perché : 149 € TTC** ; devis au-delà ([tarifs détaillés](/tarifs/chenilles-processionnaires)).',
        '**Un traitement mécanique** : nids décrochés, colliers, phéromones, mésanges.',
        '**Jardins privés** : à la charge du propriétaire, qui occupe son logement dans 80,6 % des cas. **Forêt** : à l’État.',
        '**Garantie un an**, attestation pour syndic ou bailleur, venue rapide 7j/7.',
      ],
    },
    barometre: 'Tailles, dates du cycle, persistance des poils, surface de pins : nos chiffres sont repris de deux agences régionales de santé, de Santé.fr, du ministère de l’Agriculture, de l’IGN et de l’Insee, référencés en fin de page. Pour une vue d’ensemble des gestes utiles, lisez [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    interventionNote: 'Exemple de terrain : à Versailles, notre vidéo montre un pin puis des cèdres débarrassés de leurs nids depuis le sol, perche télescopique en main. Pour l’espèce des chênes de la forêt de Notre-Dame, voyez [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
    methodes: {
      titre: 'Chenilles processionnaires à Marolles-en-Brie : cinq outils pour un traitement sans insecticide',
      intro: 'Pin noir au fond d’un jardin, chêne de lisière, grand arbre du vieux village : à chaque arbre sa période et son outil.',
      items: [
        { t: 'Le retrait des nids', x: 'Branche coupée ou nid décroché, à la main sur un jeune pin, à la perche ailleurs, puis destruction encadrée, poils compris. Pin en hiver, de préférence après une nuit fraîche ; chêne en fin de printemps ([comment se retire un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'Le collier écopiège', x: 'Posé autour du tronc à la fin de l’hiver, il guide les chenilles qui descendent vers un sac de terre. Il équipe les pins dont une partie des nids échappe à la perche.' },
        { t: 'Les pièges à phéromones', x: 'Installés l’été près des pins, ils piègent les papillons mâles et réduisent les pontes. La Ville de Paris associe de son côté l’échenillage à des pièges à gouttière sur les troncs.' },
        { t: 'Oiseaux et chiroptères', x: 'Mésanges et chauves-souris s’attaquent aux chenilles et aux papillons. Dans une expérience belge citée par Wikipédia, un nichoir était posé tous les 30 mètres.' },
        { t: 'Pas de pulvérisation', x: 'Le Bacillus thuringiensis reste hors de nos prestations : ce produit phytosanitaire existe, mais nous travaillons sans lui.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de lutte contre les chenilles processionnaires apporte aux habitants de Marolles-en-Brie',
      items: [
        { t: 'Un devis avant tout', x: 'Sur photo et gratuit : 89 € TTC minimum pour un nid accessible, 149 € TTC pour un nid perché.' },
        { t: 'L’espèce d’abord', x: 'Pin ou chêne, chaque processionnaire a son calendrier : nous venons au moment utile.' },
        { t: 'Une destruction maîtrisée', x: 'Une destruction encadrée, qui ne sème pas de poils au jardin.' },
        { t: 'La sécurité du technicien', x: 'Combinaison, gants, lunettes et masque pour chaque nid.' },
        { t: 'L’après-traitement', x: 'Colliers, phéromones, nichoirs et calendrier pour l’hiver suivant.' },
        { t: 'Une présence 7j/7', x: 'Depuis Saint-Maurice, à une douzaine de kilomètres, soirées et dimanches inclus.' },
      ],
    },
    attente: {
      titre: 'Des chenilles chez vous à Marolles-en-Brie : quoi faire en attendant le technicien',
      faire: [
        'Prendre l’arbre en **photo** depuis le sol, sans approcher.',
        'Tenir **enfants, chiens et chevaux** éloignés.',
        'Ne pas étendre de **linge** près de l’arbre.',
        'Bien laver **fruits et légumes** du jardin.',
        'Porter des **manches longues** pour passer à côté.',
      ],
      eviter: [
        '**Tondre ou balayer** une file de chenilles.',
        'Secouer l’arbre ou **brûler** le nid soi-même.',
        'Toucher un **cocon** ou une chenille morte.',
        'Bêcher la terre où la colonie s’est **enfouie**.',
        'Se **frotter les yeux** après le jardinage.',
      ],
      note: 'Pour connaître le cycle complet et ses dangers, lisez [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'À Marolles-en-Brie, trois éléments fixent le prix du traitement : pin ou chêne, nombre de nids, accès. Un nid bas se décroche sans matériel lourd ; une colonie hors de portée demande la perche, parfois la nacelle. Le tarif est communiqué sur photo, avant de venir.',
    garantie: {
      titre: 'Garantie chenilles à Marolles-en-Brie : nous revenons si les nids reviennent',
      paras: [
        'Entre deux massifs boisés, une femelle venue de quelques kilomètres peut pondre dans un pin déjà traité. Avant de conclure, nous regardons d’où vient la nouvelle colonie.',
        'Douze mois durant, si les arbres traités se garnissent à nouveau, nous reprenons le traitement selon les conditions du devis.',
      ],
    },
    pros: {
      titre: 'Résidences, écuries, établissements privés : planifier le traitement des chenilles processionnaires à Marolles-en-Brie',
      intro: 'Les appartements ne représentent que 12,4 % des logements de Marolles (Insee, 2023), mais résidences et équipements ont eux aussi leurs arbres. Pour leurs gestionnaires, nous préparons un programme annuel.',
      items: [
        { t: 'Syndics', x: 'Liste des arbres touchés dans les parties communes, devis par arbre, attestation remise après passage.' },
        { t: 'Bailleurs', x: 'Retrait des nids sur les espaces verts des résidences, attestation d’intervention pour le bailleur.' },
        { t: 'Centres équestres et écuries', x: 'Contrôle des pins et des chênes autour des paddocks et des carrières, avant la saison urticante.' },
        { t: 'Écoles privées, crèches, entreprises', x: 'Passage hors des heures d’accueil, avant janvier pour les pins, avant avril pour les chênes.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage à Marolles-en-Brie : garder les processionnaires à distance',
      items: [
        { t: 'Le tour des pins en novembre-décembre', x: 'Dès que les nids d’hiver se forment, comptez-les et envoyez-nous une photo.' },
        { t: 'Le collier avant février', x: 'Il intercepte les colonies des nids restés hors de portée.' },
        { t: 'Les phéromones en août', x: 'Ces pièges réduisent le nombre de papillons mâles, donc les pontes.' },
        { t: 'Les mésanges invitées', x: 'Un nichoir posé à l’automne les installe près des pins pour le printemps.' },
        { t: 'Des plantations choisies', x: 'Près des terrasses et des potagers, évitez de planter pins noirs et chênes.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Marolles-en-Brie (94440) : un appel, une photo, une intervention rapide',
      paras: [
        'Une procession sur le chemin de l’école, un nid qui domine un bac à sable, un cheval ou un chien qui bave au retour de balade : ce sont des **urgences**. Pour une personne qui respire mal, le 15 ou le 112 d’abord ; pour un animal, le vétérinaire.',
        'Pour l’arbre, une photo sur WhatsApp ou un coup de fil au **07 68 07 72 19**. Notre **société de lutte contre les chenilles processionnaires** établit le prix sur image ; notre **exterminateur de chenilles processionnaires** arrive ensuite de Saint-Maurice avec sa perche, ses colliers et sa tenue de protection.',
      ],
    },
    mairieNote: 'Arbre de rue, d’école ou d’espace public à Marolles-en-Brie : le nid se signale à la **mairie**, qui fait appliquer la réglementation dans la commune. Pour la forêt de Notre-Dame, domaniale, complétez par la plateforme nationale de signalement relayée par l’ARS Île-de-France.',
  },
}
export default fiche
