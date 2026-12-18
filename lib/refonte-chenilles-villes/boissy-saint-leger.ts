// Chenilles processionnaires à Boissy-Saint-Léger : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/boissy-saint-leger.txt (Wikipédia,
// château de Grosbois), espaces verts OpenStreetMap et photos donnés par maquettes/outils/refonte-familles/infos.py,
// IGN BD Forêt V2 (6,6 ha de forêts de pins, pin sylvestre, ligne du CSV maquettes/villes-pins-ile-de-france.csv).
// Villecresnes est la seule commune présentée comme limitrophe (confirmée par le dossier de Villecresnes) ; les autres
// voisines sont citées comme communes proches.
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94004', 'Boissy-Saint-Léger')
const WIKI_BOISSY = wiki('Boissy-Saint-Léger', 'RN19, grands ensembles, Haie Griselle, Hêtraie')
const WIKI_GROSBOIS = wiki('Château de Grosbois', 'domaine de 450 ha, centre d’entraînement, musée du trot, monuments historiques')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Des cocons blancs dans un pin sylvestre en hiver, une colonne de chenilles sur une allée en mars, de la soie sur l’écorce d’un chêne en juin : à Boissy-Saint-Léger, entre le domaine de Grosbois et les cités du nord de la gare, les deux processionnaires urticantes se partagent les mois de janvier à juillet. Notre réponse : identifier l’espèce, enlever et détruire les nids, équiper les troncs d’écopièges et poser des pièges à phéromones, le tout sans insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Boissy-Saint-Léger (94470) : entre le domaine de Grosbois et les cités du nord',
    paras: [
      'Boissy-Saint-Léger réunit **17 325 habitants** sur **8,92 km²**, soit **1 943 habitants au km²** (Insee). Traversée par la **RN19**, à 18 km de Notre-Dame de Paris, la commune abrite le **domaine de Grosbois** : **450 hectares** achetés en 1962 pour accueillir un **centre d’entraînement de chevaux de course**, avec un musée du trot dans le château depuis 2010 (Wikipédia). OpenStreetMap y recense aussi la **forêt régionale de Gros Bois**, le **bois du Petit-Val** et le **square des Hautes Varennes**. Ces lisières, où un arbre se découpe sur le ciel, sont exactement ce que cherchent les papillons de la processionnaire au moment de pondre.',
      'D’après la BD Forêt de l’IGN, Boissy possède **environ 6,6 ha** de boisements de pins, en pin sylvestre surtout : la deuxième surface du Val-de-Marne, juste derrière Santeny. La **processionnaire du chêne**, elle, ne quitte jamais les chênes et accroche ses nids contre le tronc ou les branches maîtresses : à Boissy, on la cherche sur les grands arbres des parcs, des lisières et des propriétés anciennes, quand ce sont bien des chênes.',
      'Notre **société de lutte contre les chenilles processionnaires** est installée à **Saint-Maurice**, à une dizaine de kilomètres. Première question : pin ou chêne ? De la réponse dépendent le moment du **traitement**, le geste et le budget, **dès 89 € TTC** quand le nid est à portée ([le service chenilles en détail](/services/chenilles-processionnaires)). Dans les jardins et les haies de la commune, nous retirons aussi les [nids de frelons](/destruction-nid-frelon/boissy-saint-leger) et les [nids de guêpes](/destruction-nid-guepes/boissy-saint-leger) logés dans les arbres.',
    ],
  },
  chiffres: [
    { valeur: '450 ha', texte: 'pour le domaine de Grosbois, acheté en 1962 pour l’entraînement des chevaux de course (Wikipédia). Or l’ARS compte les chevaux parmi les animaux exposés aux poils.', source: WIKI_GROSBOIS },
    { valeur: 'environ 6,6 ha', texte: 'de boisements de pins recensés à Boissy par la BD Forêt de l’IGN, en pin sylvestre principalement. Dans le Val-de-Marne, seule Santeny fait mieux.', source: IGN_BDFORET },
    { valeur: 'Dizaines à centaines de mètres', texte: 'la distance que peuvent parcourir dans l’air les poils de la processionnaire du chêne. Un nid au fond d’un parc peut donc gêner une rue entière.', source: WIKI_CHENE },
    { valeur: 'Décret de 2022', texte: 'depuis le texte du 25 avril 2022 (n° 2022-686), les deux processionnaires sont inscrites parmi les espèces nuisibles à la santé humaine, à l’article D. 1338-1.', source: SENAT_DECRET },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Boissy-Saint-Léger : cinq paysages, des pistes de Grosbois à la Haie Griselle',
    intro: 'Un domaine équestre, un bourg ancien, deux grandes cités, des pavillons, un boulevard planté vers le terminus du RER A : Boissy rassemble des paysages très différents sur moins de neuf kilomètres carrés. Pour la processionnaire, peu importe le décor ; seule compte l’essence de l’arbre et son exposition.',
    zones: [
      {
        nom: 'Le domaine de Grosbois et ses pistes d’entraînement',
        texte: 'Le **château de Grosbois** est un château de la Renaissance dont le corps de logis central date de 1597 ; ses façades, ses communs et son **parc** sont classés monuments historiques depuis 1948. Ses arbres relèvent de son propriétaire privé ; pour les maisons qui le bordent, un pin ou un chêne de votre côté de la clôture, exposé face aux espaces ouverts, s’inspecte chaque hiver.',
        photo: photoVille('boissy-saint-leger', 'hippodrome-grosbois.jpg', 'Les pistes d’entraînement du domaine de Grosbois à Boissy-Saint-Léger', 'Les **pistes du domaine de Grosbois** : autour des espaces ouverts, les arbres isolés et les lisières sont ceux que visent les papillons de la processionnaire.', 'Tupungato', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:013_Hippodrome_de_Grosbois_and_Domaine_de_Grosbois_-_racecourse_in_Boissy-Saint-L%C3%A9ger,_France.jpg'),
      },
      {
        nom: 'Le vieux bourg : église Saint-Léger, mairie et parc du Piple',
        texte: 'Autour de l’**église Saint-Léger**, de la mairie et du **château du Piple**, le bourg ancien garde ses maisons de pierre et ses jardins clos. Une allée du parc du Piple passe sous des **marronniers**, comme celles du **square Maréchal-Berthier** : ni l’une ni l’autre processionnaire ne s’en nourrit. Ce qui mérite un coup d’œil, ce sont les conifères et les chênes qui dépassent des murs des jardins privés.',
        photo: photoVille('boissy-saint-leger', 'parc-du-piple-allee.jpg', 'Chemin herbeux sous les marronniers et entre des massifs dans le parc du château du Piple à Boissy-Saint-Léger', 'Le **parc du château du Piple** et ses marronniers : un arbre que les processionnaires ignorent, à la différence des pins et des chênes voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2teau_Piple_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-07_-_2.jpg'),
      },
      {
        nom: 'La Haie Griselle et la Hêtraie, au nord de la gare',
        texte: 'À partir des années 1960, la population de Boissy a **triplé** avec la construction des grands ensembles au nord de la gare du **RER A**. Les cités de la **Haie Griselle** et de la **Hêtraie** comptent plus de **4 000 habitants** (Wikipédia), autour de la place des Érables et d’un plan d’eau bordé de roseaux. Érables et hêtres n’intéressent pas les processionnaires ; un pin ou un chêne planté sur une pelouse, si. Dans ces résidences, c’est le bailleur qui fait traiter les espaces verts.',
        photo: photoVille('boissy-saint-leger', 'haie-griselle-place-des-erables.jpg', 'La place des Érables entourée d’immeubles, dans le quartier de la Haie Griselle à Boissy-Saint-Léger', 'La **place des Érables**, à la Haie Griselle : un nid repéré dans les espaces verts de la cité se signale au bailleur, photo à l’appui.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_%C3%89rables_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Les rues de pavillons : haies, potagers et conifères de jardin',
        texte: 'Le reste de la commune est fait de **pavillons** avec jardin, dans des rues bordées de haies comme la rue Stéphanie, l’allée des Vignes ou l’allée des Pêcheurs. Un pin devenu le plus haut arbre de la rue sert de repère aux papillons en été. Au sortir de l’hiver, les colonies nées dans ses branches descendent vers un **sol chaud et meuble** pour s’y enfouir de quelques centimètres : massif fleuri, carré de légumes, bac à sable.',
        photo: photoVille('boissy-saint-leger', 'rue-stephanie-pavillons.jpg', 'Une rue de pavillons avec haies et jardins à Boissy-Saint-Léger', 'Une **rue de pavillons** à Boissy : au printemps, la terre meuble des massifs et des potagers attire les chenilles du pin qui descendent s’enterrer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_St%C3%A9phanie_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Le boulevard Léon-Révillon et les abords de la gare',
        texte: 'Planté d’arbres et longé par une **voie cyclable**, le **boulevard Léon-Révillon** passe devant l’ancien lavoir vers la gare, terminus du RER A. Ses arbres d’alignement sont publics : un nid s’y signale à la mairie. Pour un cycliste, la menace vient d’en haut, avec les poils portés par le vent.',
        photo: photoVille('boissy-saint-leger', 'voie-cyclable.jpg', 'Le boulevard Léon-Révillon, ses arbres et sa voie cyclable à Boissy-Saint-Léger', 'Le **boulevard Léon-Révillon** : un nid repéré sur un arbre d’alignement se signale à la mairie ; on ne le décroche jamais soi-même.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Cyclable_Boulevard_L%C3%A9on_R%C3%A9villon_-_Boissy-Saint-L%C3%A9ger_(FR94)_-_2024-10-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Boissy-Saint-Léger : 4 images pour distinguer le pin du chêne',
    intro: 'Avant la chenille, regardez l’arbre qui la porte : aiguilles ou feuilles lobées ? La réponse donne l’espèce, la période de danger et la méthode. En cas de doute : [notre outil d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'La file des chenilles du pin au sol',
        texte: 'Brunâtre, tachée de rouge, couverte de poils, elle mesure **jusqu’à 40 mm** selon l’ARS Île-de-France. Quand le cinquième stade s’achève, la colonie descend du pin en file serrée et part chercher une terre chaude où s’enterrer, en général en mars ou en avril. Ni balai, ni jet d’eau : chaque contact libère des poils.',
        photo: { ...PH_PROCESSION, legende: 'Une **procession de processionnaires du pin** : à Boissy, elle peut traverser une allée de pavillon ou longer une bordure du boulevard à la fin de l’hiver.' },
      },
      {
        nom: 'Le cocon d’hiver dans la ramure du pin',
        texte: 'Quand arrivent les premiers froids de **novembre**, les chenilles filent une poche de soie blanche à l’extrémité d’une branche tournée vers le soleil. Le pin sylvestre, essence principale des boisements de pins que l’IGN recense à Boissy, figure parmi les arbres porteurs, avec le pin noir, le pin maritime et parfois le cèdre. Même vide, cette poche garde des poils irritants plusieurs années.',
        photo: { ...PH_NID_PIN, legende: 'Une **poche de soie de la processionnaire du pin** : à Boissy, décembre est le mois idéal pour la repérer dans un pin de jardin.' },
      },
      {
        nom: 'La colonie du chêne blottie sur l’écorce',
        texte: 'Jaunâtres, marquées d’une ligne sombre sur le dos, elles atteignent **50 mm** d’après l’ARS. Elles ne mangent que du chêne et vivent par centaines dans une plaque de soie collée au tronc ou aux grosses branches charpentières. En juin, elles se transforment en chrysalides à l’intérieur même du nid ([tout savoir sur la processionnaire du chêne](/blog/chenille-processionnaire-du-chene)).',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie de processionnaires du chêne** collée à l’écorce : entre avril et juillet, les chênes de lisière de Boissy se regardent de près.' },
      },
      {
        nom: 'La colonne du chêne qui grimpe au tronc',
        texte: 'Ces files montent et descendent l’écorce entre mai et mi-juillet, mais touchent rarement le sol : contrairement à celles du pin, ces chenilles ne s’enterrent pas. Le danger tient au vent, qui disperse les poils des nids et des colonnes, et aux nids eux-mêmes, accrochés parfois à hauteur de visage.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **procession du chêne le long d’un tronc** : près des pistes, des paddocks et des allées boisées de Boissy, ses poils voyagent avec le vent.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Boissy-Saint-Léger : chevaux, cavaliers, écoliers et voyageurs du RER',
    paras: [
      'Boissy vit avec le cheval depuis que le domaine de Grosbois accueille un centre d’entraînement. Or les **chevaux** figurent, avec les chiens et les chats, parmi les animaux que l’ARS Île-de-France juge exposés à des atteintes graves de la langue et des muqueuses, jusqu’à la nécrose. Salivation abondante, gonflement, respiration difficile, langue ou yeux touchés : ce sont les signes à guetter. Gants, aucun frottement, vétérinaire sans attendre. Deux centres antipoison vétérinaires sont joignables de 8 h 30 à minuit, sept jours sur sept : **04 78 87 10 40** ou **02 40 68 77 40**.',
      'Rapporté à Boissy, le calendrier régional de l’ARS donne ceci. En **novembre**, les colonies du pin sylvestre achèvent leur nid. De **janvier à mai**, la période à risque concerne les pins, et les chenilles apparaissent au sol entre février et avril pour s’enfouir. D’**avril à juillet**, place aux chênes ; les chrysalides se forment dans le nid en juin. Entre **fin juin et mi-août**, les papillons du pin volent et pondent. Notre **traitement** suit ces dates : on enlève les cocons du pin pendant l’hiver, on pose les colliers avant que les colonies ne quittent l’arbre, on s’occupe du chêne à la belle saison et on installe les phéromones en été.',
      'Le portail de l’école Vallou porte encore l’inscription « École communale de filles » : les cours d’école de Boissy sont des lieux à protéger en priorité. Selon le ministère de la Santé, la destruction des nids peut être imposée dans une **cour d’école** ou un **parc municipal** quand l’impact sanitaire est manifeste, et un lieu très infesté peut être fermé un temps. Fin mai 2026, la préfecture des Yvelines a fermé une partie de la forêt de Rambouillet, envahie de processionnaires du chêne.',
      'La processionnaire du pin remonte vers le nord depuis les années soixante ; sa présence en Île-de-France est relevée en 2010. Elle se disperse jusqu’à **5 à 6 km** de son lieu de naissance en terrain ouvert, et une seule femelle couvre parfois quelques kilomètres avant de pondre. Ses effectifs culminent un à trois ans, puis retombent cinq à huit ans ; celle du chêne peut pulluler quatre ou cinq ans d’affilée. Une année calme ne dispense pas du contrôle de l’hiver suivant.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Boissy-Saint-Léger (94470) : notre méthode en 4 temps',
    etapes: [
      { t: 'Une photo prise à distance', x: 'Photographiez l’arbre et le nid sans vous approcher, puis envoyez l’image sur WhatsApp. Nous en déduisons l’espèce, le nombre de nids et leur hauteur. Vous connaissez le tarif avant notre venue : **dès 89 € TTC** si le nid est accessible, **149 € TTC** s’il faut la perche télescopique pour l’atteindre en hauteur, **sur devis** pour un très grand arbre à la nacelle, une copropriété ou un espace vert.' },
      { t: 'Le retrait et la destruction des nids', x: 'Protégé par une combinaison, des gants, un masque et des lunettes, le technicien coupe ou décroche chaque nid, puis le détruit de manière sécurisée, sans laisser les poils s’échapper. Sur un pin, cet échenillage se pratique de préférence en hiver, avant la descente ; sur un chêne, au printemps ou en été.' },
      { t: 'Les colliers et les pièges', x: 'Quand un nid reste hors d’atteinte, un **écopiège** cerclé autour du tronc intercepte la colonie en pleine descente et la dirige vers un sac de terre. L’été, nos **pièges à phéromones** retiennent les mâles.' },
      { t: 'Le suivi et la garantie', x: 'Nous vous laissons un calendrier pour la saison prochaine, avec nos recommandations sur les **nichoirs à mésanges** et le choix des plantations. Le **traitement** est garanti **un an** ; le syndic ou le bailleur obtient, s’il le souhaite, une attestation d’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Boissy-Saint-Léger (94470) : cinq cas de figure',
    cas: [
      { t: 'Des cocons blancs dans le pin sylvestre du jardin', x: 'Décembre ou janvier, plusieurs boules de soie au sommet du pin, côté soleil : c’est le meilleur moment pour agir, la colonie est encore au nid. Retrait à la perche télescopique, destruction sécurisée, puis collier sur le tronc si un cocon reste trop haut. Un seul nid perché revient à **149 € TTC** ; pour plusieurs nids, devis gratuit.' },
      { t: 'Un cheval au pré sous un chêne couvert de soie', x: 'Écartez d’abord l’animal. Si le cheval a brouté ou flairé près du tronc et salive, c’est une **urgence** vétérinaire. Ensuite, nous retirons les nids accessibles et chiffrons sur devis ceux qui exigent une nacelle.' },
      { t: 'Un nid dans l’espace vert d’une résidence de la Haie Griselle', x: 'Le locataire ne fait pas intervenir lui-même : il prévient le bailleur par écrit, avec une photo et la date. Le bailleur commande l’**élimination des nids** et reçoit notre attestation.' },
      { t: 'Une colonne de chenilles sur un trottoir du boulevard', x: 'Si l’arbre d’où elle vient est un arbre public, c’est au gestionnaire de la voirie d’agir : signalez-le à la mairie avec une photo. Si la file sort de votre jardin, nous traitons votre pin. Dans tous les cas, pas de balai.' },
      { t: 'Un vieux nid tombé après un coup de vent', x: 'Sec et gris, il reste urticant : les poils persistent plusieurs années dans les nids vides. Pas de mains nues, pas de tondeuse. Nous le retirons avec la même protection que pour un nid habité.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Boissy-Saint-Léger : qui doit faire traiter, de la mairie au propriétaire ?',
    paras: [
      'Un **décret du 25 avril 2022**, numéroté 2022-686, a inscrit les processionnaires du pin et du chêne parmi les espèces qui menacent la santé humaine quand elles prolifèrent (code de la santé publique, article D. 1338-1). L’article R. 1338-4 confie au **préfet** le soin de fixer par arrêté les mesures de prévention ou de lutte dans les départements où l’espèce est présente, et le **maire** veille à leur application sur sa commune (article R. 1338-8). L’ARS le précise : ces chenilles sont indigènes, et l’objectif est de limiter le risque pour la santé, pas de faire disparaître l’espèce.',
      'À Boissy-Saint-Léger, les arbres de la voirie, des écoles publiques et des squares relèvent de la commune et de ses agents. La forêt régionale de Gros Bois a son propre gestionnaire, et le domaine de Grosbois, propriété privée, entretient ses arbres. Pour les arbres privés, l’ARS recommande une entreprise spécialisée : il revient donc au propriétaire du pavillon de commander et de régler le **traitement** de son pin ou de son chêne.',
      'Dans les cités de la Haie Griselle et de la Hêtraie, les espaces verts dépendent du bailleur ; en copropriété, du **syndic**, qui inscrit l’intervention au budget des parties communes. Certaines communes du Val-de-Marne ont pris un arrêté propre aux processionnaires ; la mairie vous dira ce qu’il en est à Boissy.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour faire retirer un nid de processionnaires à Boissy-Saint-Léger ?', a: 'Un nid que l’on atteint sans matériel spécial démarre à **89 € TTC** ; un nid perché, retiré à la perche télescopique, revient à **149 € TTC**. Un grand arbre qui exige une nacelle, plusieurs nids ou les espaces verts d’une résidence font l’objet d’un **devis gratuit**, établi sur photo ([la grille de prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'J’ai des chevaux près du domaine de Grosbois : que surveiller ?', a: 'Les arbres qui bordent les prés et les paddocks. L’ARS Île-de-France compte les chevaux parmi les animaux exposés : atteintes de la langue et des muqueuses pouvant aller jusqu’à la nécrose. De janvier à juillet, éloignez-les des pins et des chênes chargés de nids ; un gonflement ou une salivation inhabituelle justifie un appel immédiat au vétérinaire.' },
    { q: 'Qui s’occupe des nids sur les arbres du domaine de Grosbois ?', a: 'Le domaine est une propriété privée : ses arbres relèvent de son propriétaire, pas de la commune ni des riverains. Un nid visible depuis chez vous se signale à la mairie ; les arbres de votre côté de la clôture restent à votre charge.' },
    { q: 'Je promène mon chien dans la forêt régionale de Gros Bois : quelles précautions ?', a: 'Laisse courte de janvier à juillet, et pas question de le laisser renifler une file de chenilles ou le pied d’un arbre où des nids sont tombés. Bave abondante ou langue qui gonfle : gants, pas de frottement, vétérinaire immédiatement.' },
    { q: 'Les marronniers du parc du Piple ou du square Maréchal-Berthier peuvent-ils porter des processionnaires ?', a: 'Non. La processionnaire du pin vit sur les pins et, à défaut, sur les cèdres et d’autres conifères ; celle du chêne se nourrit uniquement de chêne. Un marronnier ne les intéresse pas. Si des chenilles s’y montrent, regardez les conifères ou les chênes voisins et prévenez la mairie.' },
    { q: 'Un nid est apparu dans l’espace vert de ma résidence à la Haie Griselle : à qui m’adresser ?', a: 'Au bailleur ou au gestionnaire de la résidence, par écrit, en joignant une photo prise de loin et la date. Les espaces verts des cités relèvent du bailleur, qui commande le **traitement**.' },
    { q: 'Un arbre du boulevard Léon-Révillon porte un nid : qui doit intervenir ?', a: 'Pas les riverains : un arbre d’alignement relève du gestionnaire de la voirie. Prévenez la mairie de Boissy-Saint-Léger en précisant l’emplacement, idéalement avec une photo ; sur le domaine public, des agents formés assurent le traitement.' },
    { q: 'La cour d’une école publique de Boissy abrite un pin chargé de nids : qui agit ?', a: 'La commune, propriétaire de l’école, fait intervenir ses agents. Prévenez l’école et la mairie en joignant une photo. Le ministère de la Santé cite justement la cour d’école comme exemple de lieu où l’on peut exiger la destruction des nids.' },
    { q: 'Où se trouvent les 6,6 ha de pins que l’IGN recense à Boissy-Saint-Léger ?', a: 'La BD Forêt de l’IGN cartographie les boisements de la commune, classés en pin sylvestre ; leur tracé se consulte sur les cartes publiques de l’IGN. Un pin seul dans un jardin échappe à cet inventaire, alors qu’il compte parmi les cibles préférées des papillons.' },
    { q: 'Mon pavillon touche une lisière boisée à Boissy : mes pins sont-ils plus exposés ?', a: 'Les papillons repèrent les arbres dont la silhouette tranche sur un fond clair, rapporte le Département de la santé des forêts : lisières et arbres isolés concentrent les colonies. Un pin de jardin en bordure de bois ou d’espace ouvert est donc à surveiller de près chaque hiver.' },
    { q: 'Pin sylvestre ou pin noir : lequel attire le plus la processionnaire ?', a: 'Le pin noir arrive en tête des préférences de ponte, devant le pin maritime, le pin sylvestre et le pin d’Alep ; les cèdres viennent en dernier recours (Département de la santé des forêts). Un pin sylvestre bien exposé reste une cible réelle.' },
    { q: 'La processionnaire peut-elle faire mourir mon pin ?', a: 'En principe, non : le Département de la santé des forêts indique qu’une défoliation, même totale, ne tue pas l’arbre. Le vrai problème est sanitaire : ce sont les poils qui justifient le traitement.' },
    { q: 'Puis-je tondre la pelouse sous un pin infesté au printemps ?', a: 'Mieux vaut attendre. L’ARS Auvergne-Rhône-Alpes déconseille de tondre, de balayer ou de déplacer une procession, et les poils persistent dans le sol où les chenilles se sont enfouies. Faites d’abord retirer les nids, puis tondez avec des vêtements longs, que vous laverez à plus de 60 °C.' },
    { q: 'À quoi servent les pièges à phéromones que vous posez en été ?', a: 'Ils attirent et retiennent les papillons mâles de la processionnaire du pin, qui volent de fin juin à mi-août. Moins de mâles, moins de femelles fécondées, donc moins de nids l’hiver suivant. Ils complètent le traitement des nids, sans le remplacer.' },
    { q: 'Un nid revient l’hiver suivant dans le même pin : êtes-vous tenus de revenir ?', a: 'Le **traitement** est garanti un an. Si un arbre que nous avons traité se recharge de nids, nous repassons, dans le cadre prévu par le devis.' },
    { q: 'Le traitement des processionnaires est-il obligatoire pour un particulier ?', a: 'Depuis le décret de 2022, ces chenilles sont classées nuisibles à la santé humaine. Les mesures de lutte du département sont arrêtées par le préfet, puis appliquées par le maire ; une commune peut aussi prendre son propre arrêté. La mairie de Boissy vous indiquera les règles locales.' },
    { q: 'Où signaler un arbre infesté que je ne peux pas faire traiter moi-même ?', a: 'À la mairie, d’abord, s’il s’agit d’un arbre public. Autre possibilité : la plateforme nationale chenille-risque.info, mise en avant par l’ARS Île-de-France, ou l’application « Signalement chenilles ».' },
    { q: 'Les poils d’un nid peuvent-ils m’atteindre sans que je touche les chenilles ?', a: 'Oui. Santé.fr indique que des effets sont possibles sans contact direct, les soies étant portées par le vent ; celles de la processionnaire du chêne voyagent jusqu’à plusieurs centaines de mètres.' },
    { q: 'Travaillez-vous aussi autour de Boissy-Saint-Léger ?', a: 'Oui. Villecresnes, commune limitrophe au sud, a sa page : [chenilles processionnaires à Villecresnes](/chenilles-processionnaires/villecresnes). Et dans les communes proches : [Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie), [Limeil-Brévannes](/chenilles-processionnaires/limeil-brevannes), [Marolles-en-Brie](/chenilles-processionnaires/marolles-en-brie), de l’autre côté du domaine de Grosbois, et [Santeny](/chenilles-processionnaires/santeny), la commune du Val-de-Marne la plus riche en forêts de pins.' },
    { q: 'Pouvez-vous venir en urgence un dimanche à Boissy-Saint-Léger ?', a: 'Oui, nous travaillons 7j/7, soirs et week-ends compris. Un nid qui surplombe une balançoire, une procession devant une école ou une écurie : voilà ce qui relève de l’**urgence**. Envoyez une photo sur WhatsApp ou appelez le 07 68 07 72 19 : le prix vous est donné avant le départ.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_BOISSY,
    WIKI_GROSBOIS,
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
      titre: 'Chenilles processionnaires à Boissy-Saint-Léger (94470) : 7 repères avant d’agir',
      points: [
        '**Le pin de janvier à mai, le chêne d’avril à juillet** : c’est le calendrier de vigilance de l’ARS Île-de-France.',
        '**Environ 6,6 ha de pins** recensés par l’IGN, surtout du pin sylvestre : la deuxième surface du département.',
        '**Lisières et arbres isolés d’abord** : bordures du domaine de Grosbois, de la forêt régionale, pins de jardin.',
        '**Nid à portée : 89 € TTC minimum** ; nid perché retiré à la perche : **149 € TTC** ; grands arbres et résidences : devis ([nos tarifs](/tarifs/chenilles-processionnaires)).',
        '**Chevaux, chiens et chats exposés** : au moindre gonflement de la langue, vétérinaire.',
        '**Arbres publics et écoles publiques** : prévenir la mairie. **Jardins privés** : le propriétaire. **Cités** : le bailleur.',
        '**Garantie un an**, attestation sur demande, équipe basée à Saint-Maurice et disponible 7j/7.',
      ],
    },
    barometre: 'Les tailles, les dates et la durée de vie des poils cités ici viennent de sources publiques (ARS, IGN, Sénat, ministère chargé des forêts, Ville de Paris), listées en bas de page. Pour aller plus loin sur le cycle de vie et les risques, lisez [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'À Versailles, nous avons filmé un retrait de nids mené entièrement à la perche télescopique, d’abord dans un pin, ensuite dans des cèdres, sans recours à une nacelle. Pour le geste sur le chêne, voyez [le retrait manuel d’un nid de processionnaire du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Retrait des nids, colliers, phéromones : comment nous traitons les chenilles processionnaires à Boissy-Saint-Léger',
      intro: 'Un pin sylvestre de jardin, un chêne au bord d’un pré, un vieux cèdre : chacun appelle son traitement et sa saison.',
      items: [
        { t: 'L’échenillage et l’élimination des nids', x: 'Chaque nid est coupé ou décroché, à la main ou à la perche télescopique, puis détruit sans dispersion de poils. L’hiver convient au pin, avant les processions ; la fin du printemps et l’été, au chêne.' },
        { t: 'Le collier écopiège', x: 'Une collerette fixée autour du tronc arrête les chenilles qui descendent et les conduit vers un sac rempli de terre. On l’installe avant la descente, sur les pins dont certains nids restent inaccessibles.' },
        { t: 'Les pièges à phéromones', x: 'Accrochés à proximité des pins au cœur de l’été, ils piègent les mâles. Moins d’accouplements, moins de pontes : l’hiver suivant compte moins de nids, et le traitement des arbres s’allège.' },
        { t: 'Les mésanges et les chauves-souris', x: 'Nichoirs à mésanges et gîtes à chauves-souris complètent le dispositif : les premières mangent des chenilles, les secondes chassent les papillons la nuit. Ce sont des alliés, pas un substitut au retrait des nids.' },
        { t: 'Ce que nous ne proposons pas', x: 'Le Bacillus thuringiensis, un produit phytosanitaire pulvérisé sur les jeunes chenilles, existe ; nous ne le proposons pas. Nos méthodes restent mécaniques.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de lutte contre les chenilles processionnaires à Boissy-Saint-Léger',
      items: [
        { t: 'Un tarif annoncé sur photo', x: 'Nid à portée de main à partir de 89 € TTC, nid perché à 149 € TTC, devis gratuit pour les autres situations.' },
        { t: 'Le bon diagnostic', x: 'Pin, chêne ou simple marronnier que les processionnaires ignorent : nous vous le disons avant de nous déplacer, pour un traitement utile.' },
        { t: 'Des animaux pris en compte', x: 'Chevaux, chiens, chats : nous adaptons le moment et la zone d’intervention à leur présence.' },
        { t: 'Une protection complète', x: 'Combinaison, gants, masque et lunettes pour chaque intervention, nids détruits sans dispersion des poils.' },
        { t: 'Une prévention d’une saison à l’autre', x: 'Colliers, phéromones, nichoirs et calendrier pour réduire les nids de l’hiver suivant.' },
        { t: 'Une équipe à une dizaine de kilomètres', x: 'Depuis Saint-Maurice, nous rejoignons Boissy rapidement, y compris le soir et le week-end.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Boissy-Saint-Léger : les bons gestes face aux chenilles',
      faire: [
        'Prendre une photo **à bonne distance**, l’arbre en entier et le nid visible.',
        'Éloigner **enfants, chiens, chats et chevaux** de l’arbre et du sol autour.',
        'Rentrer le **linge** étendu près de l’arbre infesté.',
        'Laver soigneusement les **fruits et légumes** du jardin.',
        'Laver les **vêtements** portés sous l’arbre en machine, à plus de 60 °C.',
      ],
      eviter: [
        '**Balayer, aspirer ou tondre** une file de chenilles.',
        'Taper le nid avec un **bâton** ou l’arroser au jet.',
        'Ramasser une chenille, un cocon ou un nid, **même mort**.',
        'Porter les mains aux **yeux** après un passage sous les branches.',
        'Laisser un animal **brouter ou flairer** au pied du tronc.',
      ],
      note: 'Pour organiser la prévention au fil des mois, lisez notre article [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Boissy-Saint-Léger, le prix du traitement dépend de trois choses : l’espèce, le nombre de nids et leur hauteur. Un cocon à hauteur d’homme dans un pin de pavillon se retire en quelques gestes ; au sommet d’un grand arbre de lisière, il faut la perche ou la nacelle. Le tarif est donné sur photo.',
    garantie: {
      titre: 'Des nids de nouveau à Boissy-Saint-Léger ? Ce que couvre notre garantie',
      paras: [
        'Entourée de bois et d’espaces ouverts, Boissy reçoit chaque été des papillons venus d’ailleurs : un cocon neuf dans un pin traité l’hiver précédent n’a donc rien d’anormal. Notre premier travail est d’en comprendre l’origine.',
        'La garantie court sur **un an** : un arbre que nous avons traité et qui se couvre de nouveaux nids nous fait revenir, dans le cadre fixé par le devis.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, écuries : le traitement des chenilles processionnaires sur les espaces verts de Boissy-Saint-Léger',
      intro: 'Cités, copropriétés, écuries, écoles : à Boissy, les gestionnaires d’espaces verts gagnent à planifier le traitement sur l’année.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Repérage des arbres touchés dans les espaces verts des cités, retrait des nids et attestation remise au bailleur.' },
        { t: 'Syndics de copropriété', x: 'Devis arbre par arbre, intervention en parties communes.' },
        { t: 'Propriétaires de chevaux et écuries', x: 'Inspection des arbres proches des prés et des boxes, intervention planifiée pour que les animaux soient tenus à l’écart.' },
        { t: 'Écoles privées, crèches et entreprises', x: 'Passage avant la période à risque, hors des heures d’accueil, priorité aux cours et aux cheminements.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : éviter le retour des chenilles processionnaires à Boissy-Saint-Léger',
      items: [
        { t: 'Une inspection en décembre', x: 'Les cocons blancs se voient alors de loin : faites le tour de vos pins et comptez-les.' },
        { t: 'Un collier avant la descente', x: 'Installé en fin d’hiver sur les troncs, il bloque les colonies des cocons restés trop hauts.' },
        { t: 'Des phéromones en été', x: 'Elles détournent les mâles et limitent les pontes qui donneraient les nids de l’hiver.' },
        { t: 'Des nichoirs dès l’automne', x: 'Ils accueillent les mésanges, qui mangent les chenilles âgées.' },
        { t: 'Des essences choisies', x: 'Près d’une terrasse, d’un bac à sable ou d’un pré, préférez un arbre que les processionnaires laissent de côté.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Boissy-Saint-Léger (94470) : 7j/7, soir et week-end',
      paras: [
        'Des chenilles qui descendent un tronc au-dessus d’une cour d’école, un cocon à portée d’enfant, un cheval qui salive après avoir brouté sous un pin : à Boissy, ces situations sont des **urgences**. Quand une personne souffre (gêne respiratoire, réaction allergique), le 15 ou le 112 passe avant tout ; pour un animal, le vétérinaire.',
        'Ensuite seulement vient l’arbre. Une photo sur WhatsApp ou un appel au **07 68 07 72 19** suffit : notre **société de lutte contre les chenilles processionnaires** chiffre le traitement à distance, et notre **exterminateur de chenilles processionnaires** arrive de Saint-Maurice, perche télescopique et équipement de protection dans le véhicule.',
      ],
    },
    mairieNote: 'Arbre de voirie, de square ou d’école publique : à Boissy-Saint-Léger, c’est la **mairie** qu’il faut prévenir, puisque le maire veille à l’application des règles sur son territoire. Pour un nid dans la forêt régionale ou sur le domaine de Grosbois, une déclaration sur chenille-risque.info complète utilement l’appel à la mairie.',
  },
}
export default fiche
