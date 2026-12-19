// Chenilles processionnaires au Vésinet : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78650 : 15 554 habitants, 5,02 km², 3 098 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/le-vesinet.txt (extrait Wikipédia : commune née d’un des premiers lotissements de la région
// parisienne ; commune résidentielle ordonnée autour de parcs, lacs et rivières artificiels, desservie par des artères vertes aux
// arbres plus que centenaires ; méandre de la Seine sans accès au fleuve, à quatre kilomètres à l’est de Saint-Germain-en-Laye ;
// communes limitrophes Chatou, Croissy-sur-Seine, Le Pecq, Montesson ; plaine alluviale ; logements 2019 : 45,4 % de maisons,
// 53,1 % d’appartements, 68,6 % de propriétaires contre 58,6 % dans les Yvelines ; 12,2 % de logements sociaux en 2021 ; place de la
// République sur l’ancienne étoile forestière, routes de Sartrouville, de Montesson, de Croissy et boulevard Carnot (artère
// principale, du pont du Pecq au pont de Chatou), deux sections limitées à 30 km/h près des établissements scolaires ; RER A,
// gares Le Vésinet-Centre et Le Vésinet - Le Pecq, gares de bus vers Sartrouville et Houilles-Carrières ; sentiers piétonniers le
// long des pelouses et des lacs, tour des Ibis réservé aux piétons et véhicules non motorisés depuis 2021 ; territoire couvert
// autrefois par une partie de la forêt d’Yveline, domaine de chasse de la couronne, puis défriché ; plan de cité-jardin à l’anglaise
// (damier au centre, voies courbes, coulées vertes et rivières artificielles) ; église Sainte-Marguerite, l’un des premiers bâtiments
// publics en béton ; asile impérial décidé en 1855 au sud du bois, aujourd’hui établissement de santé du département des Yvelines),
// OpenStreetMap via infos.py (Grande Pelouse, Parc Princesse, Parc des Ibis), IGN BD Forêt V2 (0 ha de forêt de pins).
// Photos : crédits repris de lib/refonte-deratisation.ts (infos.py ne les lisait pas) ; 4 photos, la zone du boulevard Carnot reste sans photo
// (les crédits existent dans lib/refonte-deratisation.ts, à valider avant tout ajout). Page département chenilles des Yvelines
// absente. Aucune commune limitrophe n’a de page chenilles. Saint-Maurice : 24,2 km.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78650', 'Le Vésinet')
const WIKI_VES = wiki('Le Vésinet', 'cité-jardin, parcs, lacs et rivières, logement en 2019, voies, histoire de la forêt')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Le Vésinet a poussé dans un ancien bois, autour de pelouses, de lacs et d’avenues plantées d’arbres plus que centenaires. Une cité-jardin faite d’arbres isolés baignés de lumière : exactement ce que recherchent les papillons de la processionnaire du pin. Nous reconnaissons l’espèce sur photo, ôtons et détruisons les nids, puis posons colliers et pièges à phéromones.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires au Vésinet (78110) : une cité-jardin née d’un bois',
    paras: [
      'Le Vésinet compte **15 554 habitants** sur **5,02 km²**, soit **3 098 habitants au km²** (Insee). La commune occupe le milieu d’un méandre de la Seine, sans accès au fleuve, à quatre kilomètres à l’est de Saint-Germain-en-Laye. Wikipédia la décrit comme une ville résidentielle ordonnée autour de **parcs, de lacs et de rivières artificiels**, desservie par des **artères vertes aux arbres plus que centenaires**. Elle est issue de l’un des premiers lotissements créés en région parisienne.',
      'Avant les villas, il y avait la forêt : le territoire faisait partie de l’ancienne **forêt d’Yveline**, longtemps réservée aux chasses de la couronne, avant d’être défriché puis loti selon un plan de **cité-jardin « à l’anglaise »** : un damier au centre, des voies courbes, des coulées vertes longées de rivières. Aujourd’hui, l’IGN ne recense aucune forêt de pins sur la commune. La processionnaire du pin n’en demande pas tant : un arbre seul, bien exposé, qui se découpe sur un ciel clair, attire ses femelles, observe le ministère de l’Agriculture. Une grande pelouse ponctuée de pins ou de cèdres isolés lui convient parfaitement.',
      'Basée à **Saint-Maurice**, à quelque 24 km, notre **société de lutte contre les chenilles processionnaires** intervient aussi dans ces jardins de l’ouest. Dès la photo reçue, nous savons s’il faut traiter un pin ou un chêne, en hiver ou au printemps, à la main ou à la perche : le traitement d’un nid accessible coûte **dès 89 € TTC** ([présentation du service](/services/chenilles-processionnaires)). Pour les rongeurs des berges et des jardins, consultez aussi notre page [dératisation au Vésinet](/deratisation/le-vesinet).',
    ],
  },
  chiffres: [
    { valeur: '68,6 %', texte: 'des habitants possèdent leur logement d’après Wikipédia (2019), contre 58,6 % dans les Yvelines. Au Vésinet, c’est donc en général le propriétaire lui-même qui décide du traitement de ses arbres.', source: WIKI_VES },
    { valeur: '45,4 %', texte: 'des logements sont des maisons individuelles (Wikipédia, 2019), avec leurs jardins : chacun peut accueillir un pin ou un cèdre isolé, l’arbre que recherche la processionnaire du pin.', source: WIKI_VES },
    { valeur: '0 ha', texte: 'de pinède recensé par l’IGN sur la commune : ici, les nids du pin se logent dans des arbres isolés, au jardin, en résidence ou le long des voies.', source: IGN_BDFORET },
    { valeur: 'Mars-avril', texte: 'la période habituelle de descente des chenilles du pin, qui s’enfouissent alors à quelques centimètres dans une terre chaude et souple (ministère de l’Agriculture). Pelouses, massifs et bords de sentiers sont concernés.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires au Vésinet : du Parc des Ibis au boulevard Carnot, cinq lieux à regarder',
    intro: 'OpenStreetMap recense trois grands espaces verts au Vésinet : la **Grande Pelouse**, le **Parc Princesse** et le **Parc des Ibis**. Autour d’eux, la ville déroule ses coulées vertes, ses lacs, ses voies courbes et son centre en damier. Devant chaque arbre, deux questions décident du traitement : pin ou chêne, terrain public ou privé ?',
    zones: [
      {
        nom: 'Le Parc des Ibis et son tour réservé aux piétons',
        texte: 'Le **Parc des Ibis** figure parmi les grands espaces verts de la commune (OpenStreetMap). Depuis 2021, la voie qui en fait le tour est réservée aux piétons et aux véhicules non motorisés : on y marche et on y roule à vélo, au bord de l’eau et des pelouses. Sur une promenade aussi dégagée, le vent joue un rôle : chez la processionnaire du chêne, Wikipédia décrit des poils emportés sur plusieurs dizaines, voire centaines de mètres. Un nid aperçu sur un arbre du parc se signale à la mairie, et l’on évite de s’installer dessous en attendant son retrait.',
        photo: photoVille('le-vesinet', 'lac-des-ibis.jpg', 'Le Grand Lac des Ibis au Vésinet, berges bordées de grands arbres', 'Le **Grand Lac des Ibis** : sur le tour piéton, un résineux isolé au bord de l’eau se regarde en décembre, poches au sommet comprises.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Grand_Lac_des_Ibis_Le_V%C3%A9sinet_001.JPG'),
      },
      {
        nom: 'La Grande Pelouse et les coulées vertes',
        texte: 'Le plan d’origine a tracé des **coulées vertes** accompagnées de **rivières artificielles**, et des **sentiers piétonniers** serpentent aujourd’hui le long des pelouses et des lacs. La **Grande Pelouse** compte parmi ces espaces ouverts. Pour la processionnaire du pin, ces étendues dégagées comptent deux fois : un arbre isolé s’y détache sur le ciel, ce qui guide les femelles en été, et la terre meuble des bordures reçoit les chenilles qui s’enterrent à la fin de l’hiver. C’est sur ces sentiers qu’un cortège risque de croiser un enfant ou un chien.',
        photo: photoVille('le-vesinet', 'lac-superieur.jpg', 'Un des lacs du Vésinet, cerné d’arbres et de pelouses', 'Un **lac du réseau des coulées vertes** : la terre souple des pelouses voisines attire les chenilles du pin au moment de s’enfouir.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Lac_Sup%C3%A9rieur,_Le_V%C3%A9sinet_001.JPG'),
      },
      {
        nom: 'Le Parc Princesse et les jardins de villas',
        texte: 'Troisième grand espace vert relevé par OpenStreetMap, le **Parc Princesse** complète une ville où **45,4 %** des logements sont des maisons (Wikipédia, 2019). Dans un jardin de villa, l’arbre à surveiller est celui qui se dresse seul en plein soleil : pin, cèdre, ou chêne au bord d’une allée. Pour le pin, les poches se repèrent depuis la rue en hiver ; pour le chêne, les toiles se cherchent sur l’écorce d’avril à juillet. Le traitement d’un arbre privé incombe à son propriétaire, que l’ARS invite à recourir à une entreprise spécialisée.',
        photo: photoVille('le-vesinet', 'villa.jpg', 'Une villa du Vésinet au milieu de son jardin arboré', 'Une **villa dans son jardin** : l’arbre planté seul en plein soleil est celui que les papillons choisissent en été.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:House_in_Le_V%C3%A9sinet_012.JPG'),
      },
      {
        nom: 'Le centre en damier, Sainte-Marguerite et la gare du Vésinet-Centre',
        texte: 'Le plan réservait un **damier** au centre-ville, avec son église, **Sainte-Marguerite**, l’un des premiers bâtiments publics construits en béton en France. Le RER A dessert la commune par deux gares, **Le Vésinet-Centre** et **Le Vésinet - Le Pecq**, chacune dotée d’une gare de bus et de grands parkings à vélos. Les appartements représentent **53,1 %** des logements (Wikipédia, 2019) : en copropriété, l’arbre des espaces communs relève du syndic, celui du trottoir de la commune. Un nid au-dessus d’un arrêt de bus ou d’une entrée d’immeuble se signale sans tarder.',
        photo: photoVille('le-vesinet', 'temple.jpg', 'Façade du temple protestant, au Vésinet', 'Le **temple protestant** : près des édifices publics, un nid sur un arbre communal se signale à la mairie.', 'Henry SALOMÉ', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_V%C3%A9sinet_Temple.jpg'),
      },
      {
        nom: 'Le boulevard Carnot, la place de la République et les quatre routes',
        texte: 'Quatre grands axes rayonnent depuis la **place de la République**, installée sur l’ancienne étoile forestière : les routes de Sartrouville, de Montesson et de Croissy, et le **boulevard Carnot**, artère principale qui relie le pont du Pecq au pont de Chatou. Deux sections du boulevard sont limitées à 30 km/h près des établissements scolaires. Sur ces voies départementales, un arbre d’alignement porteur de nids relève de la collectivité qui gère la route : la mairie oriente le signalement. Près d’une école, les autorités peuvent exiger que les nids disparaissent si la santé des enfants est clairement en jeu, et un traitement rapide s’impose.',
      },
    ],
  },
  especes: {
    titre: 'Quatre photos pour reconnaître les chenilles processionnaires au Vésinet',
    intro: 'Au Vésinet, la première question n’est pas « quelle chenille ? » mais « quel arbre ? ». Des aiguilles : pensez à la processionnaire du pin, active au sol en fin d’hiver. Des feuilles lobées : regardez l’écorce, celle du chêne y plaque ses toiles. Le détail du premier cycle : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin) ; pour un doute, notre [outil d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Chenilles du pin en chapelet',
        texte: 'La file avance tête contre queue, vers une terre où se cacher. Wikipédia décrit des chenilles brun noirâtre aux taches rougeâtres, longues de **40 mm** aux derniers stades ; elles gagnent le sol entre février et avril. Leurs poils apparaissent dès le troisième stade, un mois et demi après l’éclosion.',
        photo: { ...PH_PROCESSION, legende: 'Des **chenilles du pin en chapelet** : au Vésinet, c’est sur un sentier de pelouse ou une bordure de massif qu’on risque de les croiser à la fin de l’hiver.' },
      },
      {
        nom: 'Abri d’hiver en haut d’un résineux',
        texte: 'Tissé aux premiers froids, l’abri d’hiver se place au bout d’une branche ensoleillée. À l’éclosion, une colonie compte environ **200 individus**, selon le ministère de l’Agriculture, et grandit pendant quatre à huit mois. L’ARS Île-de-France cite les pins noir, sylvestre et maritime, parfois les cèdres, parmi les arbres porteurs.',
        photo: { ...PH_NID_PIN, legende: 'Un **abri d’hiver en haut d’un résineux** : sur un pin isolé de jardin vésigondin, il se voit de loin dès décembre.' },
      },
      {
        nom: 'Nid du chêne plaqué sur le bois',
        texte: 'La processionnaire du chêne vit uniquement sur les chênes. Sa toile, collée au tronc ou aux branches charpentières, abrite des **centaines** de chenilles jaunâtres à ligne dorsale sombre, jusqu’à 50 mm (ARS). Les œufs, pondus en juillet, n’éclosent qu’au printemps suivant ; les pullulations peuvent durer quatre ou cinq années de suite.',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid du chêne plaqué sur le bois** : d’avril à juillet, un chêne de parc ou de jardin au Vésinet se contrôle tronc compris.' },
      },
      {
        nom: 'Procession du chêne à mi-hauteur du tronc',
        texte: 'Sur l’écorce, les chenilles du chêne progressent en rangs serrés. Elles ne descendent pas au sol pour s’enterrer et se transforment dans la toile, en juin. Le vent emporte leurs poils sur plusieurs dizaines à centaines de mètres : le risque déborde de l’ombre de l’arbre.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **procession du chêne à mi-hauteur du tronc** : au bord d’une coulée verte du Vésinet, le vent porte ces poils jusqu’aux sentiers voisins.' },
      },
    ],
  },
  local: {
    titre: 'Le Vésinet et les chenilles processionnaires : sentiers, écoles, chiens et saisons',
    paras: [
      'Le calendrier de l’ARS Île-de-France s’applique tel quel : les pins posent problème de **janvier à mai**, les chênes d’**avril à juillet**. Dans une ville de pelouses, de sentiers et de lacs, chaque promenade de cette période mérite un regard vers les branches et vers le sol. L’été, les papillons du pin s’envolent puis pondent ; une quarantaine de jours plus tard naissent les jeunes chenilles, qui tissent leur abri dès novembre. Nos interventions suivent ce cycle, de l’échenillage hivernal aux leurres de l’été.',
      'Sur le boulevard Carnot, deux sections passent à 30 km/h aux abords d’établissements scolaires. Pour ces écoles comme pour les autres, le ministère de la Santé fait figurer la cour d’école parmi les lieux où l’on peut exiger la suppression des nids si la santé est clairement menacée. Une école publique dépend de la commune ; une école privée ou une crèche commande elle-même son traitement. Côté enfants, une seule consigne : chenille, toile ou cocon ne se touchent pas, même morts.',
      'Sur les sentiers et autour des Ibis, un chien qui flaire un cortège risque des lésions de la langue et de la bouche, nécrose comprise, selon l’ARS ; le chat n’est pas épargné. Salive abondante, gonflement, gêne respiratoire : enfilez des gants, ne frottez pas et filez chez le vétérinaire. De janvier à juillet, la laisse s’impose près des arbres porteurs de nids.',
      'Au sud du bois d’origine, l’**asile impérial** décidé en 1855 est resté un établissement de santé, propriété du département des Yvelines : pour ses espaces verts comme pour ceux des résidences, le gestionnaire commande l’intervention. Les années, elles, se suivent sans se ressembler : pics d’un à trois ans pour l’espèce du pin, pullulations de quatre ou cinq ans pour celle du chêne. Dans le département, la préfecture a dû fermer aux promeneurs un secteur du massif de Rambouillet fin mai 2026 (arrêté du 29 mai), tant les chenilles du chêne y pullulaient. Ce texte ne concerne pas Le Vésinet ; il illustre ce qu’une année forte peut provoquer.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires au Vésinet (78110) : 4 étapes simples',
    etapes: [
      { t: 'Une image, un devis', x: 'Envoyez sur WhatsApp une vue d’ensemble de l’arbre et un gros plan pris de loin. Espèce, nombre de nids, hauteur, accès : nous chiffrons avant de venir. Comptez **dès 89 € TTC** pour un nid accessible, **149 € TTC** lorsque la perche télescopique est nécessaire ; nacelle ou série d’arbres : devis.' },
      { t: 'L’échenillage', x: 'Protégé par combinaison, gants, masque et lunettes, notre technicien sectionne chaque poche et la neutralise sur place, sans laisser s’échapper de poils. L’hiver est la saison du pin, avant la descente ; printemps et été, celle du chêne.' },
      { t: 'Les pièges', x: 'Un **écopiège** fixé autour du tronc avant la descente arrête la colonie issue des nids trop hauts et l’envoie dans un sac de terre. En été, le traitement continue avec des **pièges à phéromones** pour les mâles.' },
      { t: 'Le suivi', x: 'Un planning de l’an prochain vous est remis, avec nos avis sur les nichoirs et les arbres à préférer. Ce **traitement** est couvert **un an** ; syndic et bailleur reçoivent une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires au Vésinet (78110) : cinq situations types',
    cas: [
      { t: 'Des nids d’hiver au sommet d’un pin de villa', x: 'En janvier, deux ou trois poches blanches luisent au soleil en haut de l’arbre. La colonie est encore à l’intérieur : retrait à la perche, destruction sans dispersion, puis collier sur le tronc si un nid reste hors d’atteinte. **149 € TTC** le nid en hauteur ; devis au-delà.' },
      { t: 'Un cortège sur un sentier de pelouse en mars', x: 'Les chenilles cherchent la terre meuble d’une bordure. Éloignez enfants et chiens, ne balayez pas, photographiez à distance et prévenez la mairie si l’arbre est public. Pour un arbre privé, notre traitement retire les nids restants et équipe le tronc avant l’an prochain.' },
      { t: 'Un chêne de copropriété couvert de toiles en juin', x: 'Les toiles collées à l’écorce dominent l’entrée de l’immeuble. Le copropriétaire écrit au syndic, photo jointe ; le syndic valide le devis, nous assurons l’**élimination des nids** et l’attestation du traitement. Pour un sujet très haut, la nacelle s’ajoute au devis.' },
      { t: 'Le chien qui a léché une chenille près des Ibis', x: 'Direction le vétérinaire, c’est une **urgence** : manipulez l’animal avec des gants et sans frotter. L’arbre du parc relève de la commune, à prévenir. Nous n’intervenons que si les chenilles viennent d’un arbre privé.' },
      { t: 'Un vieux nid oublié dans un cèdre', x: 'Sec et déserté, il reste irritant pendant plusieurs années. La chenille du pin ne s’installe sur un cèdre qu’à défaut de mieux, mais elle s’y installe : retrait en tenue complète, puis contrôle des branches voisines.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires au Vésinet : maire, propriétaire, syndic, qui doit faire quoi ?',
    paras: [
      'Un décret du printemps 2022, le n° 2022-686, a classé les deux processionnaires sur la liste de l’article D. 1338-1 du code de la santé publique, réservée aux espèces nuisibles pour notre santé. Le code laisse au **préfet** le soin d’arrêter la prévention et la lutte dans les départements où l’espèce est présente (article R. 1338-4), et au **maire** celui de les faire appliquer localement (article R. 1338-8). Ces insectes étant indigènes, rappelle l’ARS, on vise la baisse du risque sanitaire.',
      'Au Vésinet, où **68,6 %** des habitants possèdent leur logement (Wikipédia, 2019), la règle touche d’abord les particuliers : pour un arbre privé, l’ARS conseille de solliciter une entreprise spécialisée, et le propriétaire commande et règle le **traitement**. Les arbres des parcs municipaux, des écoles publiques et des voies communales sont l’affaire de la commune et de ses agents équipés.',
      'En copropriété, les arbres des espaces communs dépendent du **syndic** ; dans les logements sociaux (12,2 % du parc en 2021, selon Wikipédia), du bailleur. Chaque commune peut compléter la règle par un arrêté, ou non : interrogez la mairie du Vésinet avant de conclure qu’aucun texte local n’existe.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour retirer un nid au Vésinet ?', a: '**Dès 89 € TTC** pour un nid accessible ; **149 € TTC** pour une poche perchée, retirée à la perche télescopique. Plusieurs nids, grand arbre à la nacelle, copropriété : **sur devis** gratuit, sur photo ([grille des prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'Le Vésinet, ville de pelouses et de lacs : est-ce un terrain favorable aux processionnaires ?', a: 'Pour celle du pin, en partie : ses femelles se dirigent vers les arbres isolés qui se détachent sur un fond clair, selon le ministère de l’Agriculture, et les grands espaces dégagés en offrent. Mais tout dépend des essences : il faut des pins ou des cèdres à la première, des chênes à la seconde.' },
    { q: 'Les arbres plus que centenaires des avenues peuvent-ils porter des nids ?', a: 'Oui, s’il s’agit de chênes pour la processionnaire du chêne, de pins ou de cèdres pour celle du pin. Ces alignements relèvent de la commune ou du département selon la voie : un nid se signale à la mairie, adresse exacte à l’appui.' },
    { q: 'Qui s’occupe d’un nid au Parc des Ibis, à la Grande Pelouse ou au Parc Princesse ?', a: 'Pour un espace vert public, c’est la commune qui fait retirer les nids, avec des agents formés et équipés selon l’ARS. Signalez-le à la mairie, photo et emplacement à l’appui. L’ARS Île-de-France rappelle par ailleurs qu’un dispositif national de signalement existe.' },
    { q: 'Je longe les rivières artificielles à pied : faut-il éviter certains endroits au printemps ?', a: 'Évitez de vous arrêter sous un arbre porteur de nids, surtout par vent, et ne laissez pas les enfants approcher ce qui ressemble à une file de chenilles. Les sentiers qui serpentent le long des pelouses et des lacs restent praticables ; c’est la halte au pied de l’arbre qui expose.' },
    { q: 'Le tour des Ibis est réservé aux piétons depuis 2021 : qui prévenir si une procession le traverse ?', a: 'La mairie, puisque la voie et ses abords sont publics. Ne déplacez pas la file, ne la balayez pas : l’ARS Auvergne-Rhône-Alpes rappelle que ces gestes dispersent les poils. Faites un détour et tenez les chiens à distance.' },
    { q: 'J’habite une villa près du boulevard Carnot : comment surveiller mes arbres ?', a: 'En décembre, cherchez les poches blanches au bout des branches de vos pins et cèdres ; d’avril à juillet, examinez le tronc et les grosses branches de vos chênes. Une photo prise de la rue ou de la fenêtre nous suffit pour vous dire s’il faut intervenir.' },
    { q: 'Je suis en appartement au centre : qui paie pour le pin de la résidence ?', a: 'Le **syndic**, puisque l’arbre pousse dans les espaces communs ; chez un bailleur, le gestionnaire. Écrivez avec une photo datée. Nous chiffrons chaque arbre et remettons une attestation après le **traitement**.' },
    { q: 'L’IGN ne recense aucune forêt de pins au Vésinet : d’où viennent les chenilles du pin ?', a: 'D’arbres isolés, que la BD Forêt ne cartographie pas : le pin d’un jardin ou d’une résidence suffit. Une femelle peut aussi parcourir quelques kilomètres pour pondre, et Wikipédia évoque une dispersion de 5 à 6 km en terrain dégagé. La commune de Saint-Germain-en-Laye, à quatre kilomètres, compte environ 67 ha de forêts de pins selon l’IGN.' },
    { q: 'Mon potager est au fond du jardin, près d’un pin : les légumes risquent-ils quelque chose ?', a: 'Les poils peuvent s’y déposer, et les chenilles du pin cherchent un sol meuble pour s’enfouir à la fin de l’hiver. L’ARS Île-de-France conseille de laver fruits et légumes cueillis près d’un arbre infesté et de ne pas faire sécher de linge à côté.' },
    { q: 'Mon chien court sur la Grande Pelouse : que surveiller entre janvier et juillet ?', a: 'Qu’il ne flaire ni ne lèche une file de chenilles ou un nid tombé. Gardez-le en laisse près des arbres porteurs. Au moindre signe (bave, langue gonflée, souffle court), gants et vétérinaire immédiatement ; l’ARS signale un risque de nécrose de la langue.' },
    { q: 'Les poils peuvent-ils irriter sans toucher de chenille ?', a: 'Oui. Santé.fr indique que les soies, portées par le vent, provoquent parfois des effets sans contact direct ; chez la processionnaire du chêne, Wikipédia évoque un transport sur plusieurs dizaines à centaines de mètres. Une réaction cutanée apparaît dans les 8 heures, une conjonctivite en 1 à 4 heures.' },
    { q: 'Quand poser un écopiège autour d’un pin ?', a: 'Avant la descente des chenilles, donc à la fin de l’hiver : en Île-de-France, elles rejoignent le sol entre février et avril. Le collier les conduit vers un sac de terre. Il complète le traitement des nids, qu’il ne remplace pas.' },
    { q: 'Les pièges à phéromones attrapent-ils les chenilles ?', a: 'Non, ils capturent les papillons mâles pendant le vol d’été. En limitant les accouplements, ils réduisent le nombre de nids l’hiver suivant. Ce sont des outils de prévention, posés en plus de l’échenillage.' },
    { q: 'Utilisez-vous un insecticide contre les chenilles ?', a: 'Non. Nos moyens sont mécaniques : retrait et destruction des nids, écopièges, pièges à phéromones, nichoirs à mésanges. Un produit phytosanitaire, le Bacillus thuringiensis, existe contre les jeunes chenilles, mais il ne fait pas partie de nos prestations.' },
    { q: 'Où placer des nichoirs à mésanges dans un jardin du Vésinet ?', a: 'Près des arbres à protéger, avant la saison de nidification. Wikipédia rapporte un essai belge à raison d’un nichoir tous les 30 mètres ; la Ville de Paris rappelle qu’une mésange peut manger jusqu’à 500 chenilles par jour. Un appoint utile, qui ne dispense pas du retrait des nids.' },
    { q: 'Un pin défolié par les chenilles va-t-il mourir ?', a: 'Non : le ministère de l’Agriculture précise qu’un pin survit même s’il perd toutes ses aiguilles. L’enjeu est sanitaire et non forestier : ce sont les poils qui posent problème pour les habitants et les animaux.' },
    { q: 'Pourquoi le même jardin a-t-il des nids une année et pas la suivante ?', a: 'Les populations de la processionnaire du pin passent par des pics d’un à trois ans, séparés de cinq à huit ans plus calmes (ministère de l’Agriculture). La chrysalide peut aussi rester au repos un an de plus. Une année sans nids ne dispense donc pas de l’inspection de décembre.' },
    { q: 'Intervenez-vous dans les villes autour du Vésinet ?', a: 'Oui. Les communes limitrophes, Chatou, Croissy-sur-Seine, Le Pecq et Montesson, font partie de notre secteur, même sans page chenilles dédiée. Nous avons des pages pour [Saint-Germain-en-Laye](/chenilles-processionnaires/saint-germain-en-laye), à quatre kilomètres à l’ouest, pour [Sartrouville](/chenilles-processionnaires/sartrouville), au bout de la route du même nom, et pour [Houilles](/chenilles-processionnaires/houilles), reliée par bus depuis les gares du RER.' },
    { q: 'En cas d’urgence un samedi, venez-vous au Vésinet ?', a: 'Bien sûr, le samedi comme les autres jours, en soirée aussi. Une poche au-dessus d’un toboggan, une file contre la porte d’une école ou d’une crèche relèvent de l’**urgence**. Envoyez une image par WhatsApp ou composez le 07 68 07 72 19 : notre **exterminateur** quitte de Saint-Maurice avec le prix déjà annoncé.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VES,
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
      titre: 'Chenilles processionnaires au Vésinet (78110) : 7 repères',
      points: [
        '**Deux périodes à risque** selon l’ARS Île-de-France : de janvier à mai pour le pin, d’avril à juillet pour le chêne.',
        '**Aucune pinède** pour l’IGN, mais une cité-jardin d’arbres isolés, de pelouses et de coulées vertes.',
        '**Nid accessible dès 89 € TTC**, poche en hauteur à la perche **149 € TTC**, devis au-delà ([prix détaillés](/tarifs/chenilles-processionnaires)).',
        '**Colliers, phéromones, nichoirs** : une lutte sans insecticide, en plus du retrait des nids.',
        '**Techniciens équipés** de la tête aux pieds, nids détruits sans dispersion.',
        '**Parcs et voies publiques** : la commune. **Jardins, villas, copropriétés** : propriétaires et syndics.',
        '**Garantie 1 an**, attestation, intervention rapide 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Toutes les données chiffrées de cette page renvoient à une source publique (ARS, Santé.fr, ministère de l’Agriculture, Ville de Paris, IGN), énumérée sous la FAQ. Les gestes de prévention, saison par saison : [chenilles processionnaires, traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    interventionNote: 'Notre vidéo de référence a été tournée à Versailles, dans un pin puis des cèdres : tout s’y fait à la perche télescopique, sans nacelle. Pour le cas du chêne, lisez [comment retirer un nid de processionnaire du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Perche, collier, leurres : comment se déroule le traitement des chenilles processionnaires au Vésinet',
      intro: 'Un pin de villa, un chêne de copropriété et un cèdre de parc n’appellent pas la même réponse. Nos méthodes, toutes mécaniques, se combinent selon l’espèce et la saison.',
      items: [
        { t: 'L’échenillage', x: 'Nids coupés ou décrochés à la main, à la perche télescopique ou, sur devis, à la nacelle, puis détruits de façon sécurisée. En hiver pour le pin, idéalement après une nuit fraîche ; en fin de printemps ou début d’été pour le chêne.' },
        { t: 'Le collier autour du tronc', x: 'Mis en place en fin d’hiver, il complète le traitement des nids hors de portée : la colonie qui descend finit dans un sac de terre.' },
        { t: 'Les pièges à phéromones', x: 'Installés en été près des arbres, ils piègent les papillons mâles et réduisent les pontes.' },
        { t: 'Les nichoirs et les gîtes', x: 'La mésange dévore les grosses chenilles, la chauve-souris chasse les papillons : leurs abris s’installent avant les beaux jours.' },
        { t: 'Nos limites', x: 'Le Bacillus thuringiensis, pulvérisé ailleurs, n’entre dans aucun de nos traitements. Aucun nid abattu au bâton ni abandonné sur la pelouse.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de choisir notre société de lutte contre les chenilles processionnaires au Vésinet',
      items: [
        { t: 'Un prix donné sur photo', x: 'Un nid accessible à partir de 89 € TTC, 149 € TTC s’il faut la perche, un devis offert sinon.' },
        { t: 'Une identification sûre', x: 'Pin ou chêne : nous le confirmons avant de fixer la date.' },
        { t: 'Une destruction propre', x: 'Les nids sont détruits sans que les poils retombent sur vos pelouses.' },
        { t: 'Une protection intégrale', x: 'Combinaison, gants, masque, lunettes pour chaque technicien.' },
        { t: 'Une prévention suivie', x: 'Colliers, phéromones, nichoirs et calendrier pour l’année suivante.' },
        { t: 'Une équipe disponible', x: 'Basés à Saint-Maurice, nous venons au Vésinet 7j/7, soirs et week-ends compris.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage au Vésinet : réflexes utiles face aux chenilles',
      faire: [
        'Photographier le nid **à bonne distance**, avec l’arbre en entier.',
        'Garder **enfants et animaux** loin du tronc et des pelouses voisines.',
        'Rentrer le **linge** qui sèche au jardin.',
        'Laver les **récoltes** du potager proche de l’arbre.',
        'Laver à plus de 60 °C les **vêtements** qui ont frôlé l’arbre.',
      ],
      eviter: [
        'Passer la **tondeuse** ou le **balai** sur une file.',
        'Faire tomber le nid au **jet** ou à la perche improvisée.',
        'Ramasser un nid ou un cocon, **même vide**.',
        'Se **frotter les yeux** après le jardin.',
        'Laisser le chien **flairer** une chenille.',
      ],
      note: 'Pour comprendre le cycle et ses dangers, mois après mois : [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'Au Vésinet, le prix du traitement varie selon la hauteur, le nombre de nids et l’espèce : un nid bas dans un jardin de villa se retire à la main, une poche au sommet d’un grand résineux demande la perche ou la nacelle. Le montant est donné sur photo.',
    garantie: {
      titre: 'Des nids reviennent au Vésinet ? Ce que couvre notre garantie chenilles',
      paras: [
        'Un arbre traité peut accueillir une nouvelle colonie l’été suivant, venue d’un autre jardin ou d’une commune voisine : une femelle franchit quelques kilomètres pour pondre. Nous vérifions d’abord l’origine des nouveaux nids.',
        'Durant **douze mois**, toute réapparition de nids sur un arbre que nous avons traité donne lieu à un nouveau passage, aux conditions prévues par le devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, établissements : traitement des chenilles processionnaires dans les espaces verts du Vésinet',
      intro: 'Au Vésinet, 53,1 % des logements sont des appartements (Wikipédia, 2019). Pour leurs gestionnaires comme pour les établissements, nous organisons les passages sur l’année.',
      items: [
        { t: 'Syndics de copropriété', x: 'Recensement des arbres touchés, devis par arbre, retrait des nids dans les parties communes, attestation.' },
        { t: 'Bailleurs sociaux', x: 'Interventions groupées sur les résidences, attestation remise pour chaque site.' },
        { t: 'Établissements de santé et d’accueil', x: 'Jardins de patients, de résidents ou de visiteurs : passage avant la période à risque, cheminements en priorité.' },
        { t: 'Écoles, crèches, commerces', x: 'Interventions en dehors des heures d’ouverture, cours et abords en premier.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : prévenir le retour des chenilles processionnaires au Vésinet',
      items: [
        { t: 'Un regard en décembre', x: 'Les nids d’hiver se voient à l’œil nu au bout des branches : photographiez-les, nous intervenons avant la descente.' },
        { t: 'Un collier avant mars', x: 'Pour les nids qu’on ne peut atteindre, il arrête les chenilles au pied du tronc.' },
        { t: 'Des leurres l’été', x: 'Les pièges à phéromones freinent la reproduction en capturant les mâles.' },
        { t: 'Des nichoirs à l’automne', x: 'Ils attirent les mésanges, consommatrices de chenilles âgées.' },
        { t: 'Des plantations choisies', x: 'Près des terrasses et des jeux d’enfants, évitez de planter un pin, comme le fait désormais la Ville de Paris là où le public est exposé.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires au Vésinet (78110) : intervention rapide 7j/7',
      paras: [
        'Un cortège sur le chemin d’une école, un nid suspendu au-dessus d’un bac à sable, un chien qui a mordillé une chenille : chacune est une **urgence**. Pour une personne ou un animal touché, appelez d’abord le 15, le 112 ou votre vétérinaire.',
        'Côté arbre, une image sur WhatsApp ou un coup de fil au **07 68 07 72 19** fixe le prix du traitement avant le départ, et notre **exterminateur de chenilles processionnaires** arrive équipé de sa perche télescopique et de sa tenue de protection.',
      ],
    },
    mairieNote: 'Au Vésinet, un nid sur un arbre de rue, de parc municipal ou d’école publique se déclare à la **mairie**, garante de la réglementation locale ; l’ARS mentionne en outre un dispositif national de signalement.',
  },
}
export default fiche
