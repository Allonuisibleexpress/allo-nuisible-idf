// Chenilles processionnaires à Villiers-sur-Marne : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94079 : 33 162 habitants, 4,32 km², 7 682 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/villiers-sur-marne.txt (Wikipédia : une quinzaine de kilomètres de Paris, porte d’entrée de
// Marne-la-Vallée ; la Marne ne coule pas dans la commune mais à moins de 800 m à l’ouest, à Bry, puis au nord, à Noisy-le-Grand ;
// ru de la Lande canalisé en égout sous la voie ferrée ; nom tiré du sous-sol de marne bleue, sol instable ; occupation des sols 2017 :
// 85,87 % d’espaces construits artificialisés, 12,55 % d’espaces ouverts artificialisés, 1,58 % d’espaces agricoles, forestiers et
// assimilés ; quartiers (Portes de Villiers, Hautes-Noues limitrophe de Noisy-le-Grand, Armoiries/Le Château, Boutareines vers
// Champigny, Perroquets, Ponceaux, Luats, Bois de Gaumont, Fontaines Giroux près de Bry, Centre, Morvrains) ; 32,1 % de maisons,
// 65,7 % d’appartements, 50,9 % de propriétaires (44,8 % dans le Val-de-Marne) en 2020, objectif SRU de 25 % respecté ; A4 au nord
// et à l’ouest ; gare RER E Villiers-sur-Marne - Le Plessis-Trévise, place Pierre-Semard ; future station Villiers - Champigny - Bry
// de la ligne 15 ; parc du Bois-Saint-Denis, bois Saint-Martin au sud-est partagé avec Noisy-le-Grand, Le Plessis-Trévise,
// Émerainville et Pontault-Combault, parc Cézanne, parc Gervaise ; lotissements des années 1930, notamment au Bois de Gaumont ;
// quartiers neufs des années 1960-1970 sur d’anciens terrains vides ou agricoles ; Hautes-Noues quartier prioritaire en 2015, près
// d’un quart de la population en 2020 ; millénaire en 2024 ; huit maternelles, sept élémentaires, deux collèges, pas de lycée ;
// centre de rééducation fonctionnelle créé en 1891 ; église Saint-Jacques-Saint-Christophe, musée Émile-Jean (1973), médiathèque,
// conservatoire ; mairie de 1873 à la place d’un pavillon de chasse ; toponymie Villarium, Villare ad Matronam), OpenStreetMap via
// infos.py (Mail, parc du Bois Saint-Denis, square Paul-Cézanne), photos de infos.py, IGN BD Forêt V2 (0 ha de forêt de pins).
// Saint-Maurice : 7,8 km (dossier).
// Limitrophes confirmées par un dossier : Bry-sur-Marne (Wikipédia de Bry : Villiers à l’est), Le Plessis-Trévise (Wikipédia du
// Plessis-Trévise, « au carrefour » avec Villiers), Noisy-le-Grand (Wikipédia de Noisy, sans page chenilles). Champigny-sur-Marne :
// proximité seulement (gare commune), non citée comme limitrophe. Pas de page chenilles Val-de-Marne : aucun lien département.
// Photos : parc-friedberg et square-du-19-mars-1962 inédites sur les pages refondues de la ville ; bois-saint-martin-chemin (souris),
// cottage-perroquets et hautes-noues (cafards) reprises une fois, aucune autre photo inédite ne couvrant le bois, les rues
// pavillonnaires et les Hautes-Noues (deux photos inédites seulement pour la ville).
// Écarté : personnalités, enseignes commerciales des Boutareines et lieu de la bataille de 1870, groupe gestionnaire du centre de
// rééducation, nombre d’habitants des Hautes-Noues et surface des espaces verts (chiffres absents de l’extrait), essences du bois
// Saint-Martin, du parc Friedberg et du square (non données), emplacement du parc Friedberg et du square dans un quartier (non donné),
// altitude (hors extrait Wikipédia).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94079', 'Villiers-sur-Marne')
const WIKI_VSM = wiki('Villiers-sur-Marne', 'hydrographie, occupation des sols, quartiers, logement, transports, parcs, histoire, écoles')
const WIKI_BRY = wiki('Bry-sur-Marne', 'communes limitrophes, dont Villiers-sur-Marne à l’est')
const WIKI_LPT = wiki('Le Plessis-Trévise', 'communes limitrophes, dont Villiers-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Une ville qui porte le nom d’une rivière absente, posée sur un sous-sol de marne bleue, bâtie aux deux tiers d’appartements et bordée au sud-est par le bois Saint-Martin : à Villiers-sur-Marne, les deux processionnaires urticantes logent dans les arbres de lisière, de square et de résidence. Photo reçue, espèce nommée ; nos techniciens décrochent ensuite les poches de soie, les détruisent et cerclent les troncs de colliers. Aucun insecticide n’entre en jeu.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Villiers-sur-Marne (94350) : une ville sur le plateau, au bord du bois',
    paras: [
      'Selon geo.api.gouv.fr, la commune compte **33 162 habitants** pour **4,32 km²**, d’où une densité de **7 682 personnes par kilomètre carré**. Curiosité relevée par Wikipédia : la Marne ne traverse pas la commune. Elle coule à moins de 800 mètres, du côté de Bry, et le nom de la ville viendrait plutôt de la **marne bleue**, une glaise du sous-sol. À une quinzaine de kilomètres de Paris, Villiers ouvre la route de **Marne-la-Vallée** : ses quartiers des années 1960 et 1970, bâtis pour la ville nouvelle, occupent d’anciens terrains vides ou agricoles.',
      'Le territoire est presque entièrement bâti : en 2017, **85,87 %** relevaient des espaces construits artificialisés et seulement **1,58 %** des espaces agricoles ou forestiers (Wikipédia). Aucune pinède n’apparaît non plus à Villiers dans la BD Forêt de l’IGN. La chenille du pin cherche donc ses hôtes parmi les arbres plantés seuls : jardins des pavillons, squares, résidences, alignements. Le ministère de l’Agriculture note que les femelles visent les arbres isolés et les lisières, silhouettes qui ressortent sur un fond clair. Au sud-est, le **bois Saint-Martin** offre une lisière de ce genre ; quant à la processionnaire du chêne, elle n’a d’yeux que pour les chênes.',
      'Notre **société de lutte contre les chenilles processionnaires**, partie de **Saint-Maurice** (7,8 km), commence par vos photos : rameau de pin ou écorce de chêne ? La réponse détermine la saison, l’équipement et le coût du traitement, soit **89 € TTC** quand le nid s’attrape sans perche ([notre offre chenilles](/services/chenilles-processionnaires)). Chez les Villiérains, nous traitons aussi les [guêpes à Villiers](/destruction-nid-guepes/villiers-sur-marne) et les [frelons de Villiers](/destruction-nid-frelon/villiers-sur-marne) nichés dans les arbres et les haies.',
    ],
  },
  chiffres: [
    { valeur: '65,7 %', texte: 'des logements villiérains étaient des appartements en 2020 (Wikipédia). Pour l’arbre d’une résidence, la décision revient au gestionnaire de l’immeuble, pas aux locataires.', source: WIKI_VSM },
    { valeur: '0 ha', texte: 'de forêt de pins à Villiers d’après l’IGN : la processionnaire du pin y vit sur des résineux isolés, plantés dans les jardins, les squares et les espaces verts d’immeubles.', source: IGN_BDFORET },
    { valeur: '800 m', texte: 'à peine séparent Villiers de la Marne, qui coule à Bry selon Wikipédia. Pas besoin de rivière pour les chenilles : un arbre seul au soleil leur suffit.', source: WIKI_VSM },
    { valeur: '150 à 220', texte: 'œufs par ponte pour une femelle de la processionnaire du pin, avec une éclosion 30 à 45 jours plus tard, selon Wikipédia.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Villiers-sur-Marne : lisière du bois, parcs, pavillons et grands ensembles',
    intro: 'OpenStreetMap recense à Villiers le Mail, le parc du Bois Saint-Denis et le square Paul-Cézanne ; Wikipédia cite aussi le parc Cézanne, le parc Gervaise et le bois Saint-Martin. Pour la processionnaire, peu importe le nom : seuls comptent l’arbre, son exposition et sa solitude. Cinq secteurs pour s’exercer à regarder avant de demander un traitement.',
    zones: [
      {
        nom: 'Le bois Saint-Martin, lisière partagée avec quatre voisines',
        texte: 'Au sud-est de la commune s’étend le **bois Saint-Martin**, commun à cinq villes d’après Wikipédia : Pontault-Combault, Émerainville, Le Plessis-Trévise, Noisy-le-Grand et Villiers. Ses chemins attirent marcheurs et chiens. Pour une processionnaire, la frange entre le bois et les premiers jardins est un emplacement de choix : le ministère de l’Agriculture explique que les colonies du pin se concentrent en lisière. Dans le bois, un nid se signale ; dans un jardin qui le borde, son propriétaire le fait retirer.',
        photo: photoVille('villiers-sur-marne', 'bois-saint-martin-chemin.jpg', 'Chemin forestier sous les grands arbres sans feuilles du bois Saint-Martin', 'Sous les cimes nues du **bois Saint-Martin** : l’hiver est la saison où l’on repère le mieux les poches de soie dans les cimes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bois_Saint_Martin_-_Noisy-le-Grand_(FR93)_-_2022-01-24_-_5.jpg'),
      },
      {
        nom: 'Le square du 19-Mars-1962, allée blanche et conifères',
        texte: 'Une allée dallée mène à un monument blanc, entre deux pelouses bordées de **conifères**. Un résineux exposé au sud dans un square dégagé correspond au profil que vise, l’été, une femelle du pin prête à pondre. Si l’arbre est un pin, ou parfois un cèdre, on y cherchera en décembre une boule de soie blanche au bout des branches, et en mars une file de chenilles qui descend vers la pelouse. Un nid sur un arbre public se signale à la mairie de Villiers.',
        photo: photoVille('villiers-sur-marne', 'square-du-19-mars-1962.jpg', 'Allée dallée vers un monument blanc entre pelouses et conifères, square du 19-Mars-1962 à Villiers-sur-Marne', 'Conifères du **square du 19-Mars-1962** : pour compter les poches, il suffit de lever les yeux vers la pointe des branches.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_19_Mars_1962_-_Villiers-sur-Marne_(FR94)_-_2022-03-13_-_1.jpg'),
      },
      {
        nom: 'Le parc Friedberg, jeunes arbres et prairie',
        texte: 'Prairie ouverte, plantations encore jeunes : le **parc Friedberg** offre un paysage où chaque arbre se détache. Le jour où l’un de ces sujets, s’il s’agit d’un pin ou d’un chêne, prendra de la hauteur, il deviendra visible de loin pour les papillons. Autre point faible : en fin d’hiver, une colonie du pin qui a fini sa croissance part se cacher à quelques centimètres sous une terre tiède et souple (ministère de l’Agriculture). En mars, on vérifie l’herbe avant de s’asseoir.',
        photo: photoVille('villiers-sur-marne', 'parc-friedberg.jpg', 'Prairie et jeunes plantations du parc Friedberg, à Villiers-sur-Marne', 'Au **parc Friedberg**, l’herbe haute : en mars, avant d’étendre une nappe, on s’assure qu’aucune file de chenilles ne la traverse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Friedberg_-_Villiers-sur-Marne_(FR94)_-_2022-03-17_-_2.jpg'),
      },
      {
        nom: 'Lotissements des années 1930 : Bois de Gaumont, Cottage des Perroquets',
        texte: 'C’est dans les années 1930, rapporte Wikipédia, que les lotissements, notamment au **Bois de Gaumont**, ont fait de l’ancien village une commune de banlieue. En 2020, les maisons représentaient encore **32,1 %** des logements. Ruelles comme celle du Cottage des Perroquets, haies mitoyennes, arbres de fond de jardin : c’est là que se loge le pin solitaire, et une colonie descendue de chez le voisin peut s’enfouir dans votre terre.',
        photo: photoVille('villiers-sur-marne', 'cottage-perroquets.jpg', 'Pavillons et jardins le long d’une ruelle du Cottage des Perroquets, à Villiers', 'Ruelle du **Cottage des Perroquets** : entre pavillons mitoyens, une colonie descendue d’un pin peut s’enterrer dans le jardin d’à côté.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cottage_Perroquets_-_Villiers-sur-Marne_(FR94)_-_2022-03-14_-_1.jpg'),
      },
      {
        nom: 'Les Hautes-Noues et les quartiers de la ville nouvelle',
        texte: 'Quartier prioritaire depuis 2015, voisin de Noisy-le-Grand, les **Hautes-Noues** abritaient en 2020 presque un habitant sur quatre de la commune, selon Wikipédia. Comme les Portes de Villiers, les Boutareines ou les Luats, il est né avec Marne-la-Vallée. Entre les immeubles, les espaces verts relèvent du bailleur ou du syndic, qui commande le traitement ; un locataire qui aperçoit un nid prévient le gardien ou le gestionnaire, photo datée à l’appui.',
        photo: photoVille('villiers-sur-marne', 'hautes-noues.jpg', 'Immeubles d’habitation des Hautes-Noues le long d’un boulevard, à Villiers-sur-Marne', 'Les **Hautes-Noues** : un arbre d’espace vert porteur de nids se signale au gardien, qui transmet au bailleur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arr%C3%AAt_Bus_Ferdinand_Buisson_Boulevard_Bishop%27s_Stortford_-_Villiers-sur-Marne_(FR94)_-_2022-03-17_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Villiers-sur-Marne : quatre images pour reconnaître les chenilles processionnaires, du résineux au chêne',
    intro: 'Premier indice, l’arbre lui-même. Des aiguilles ? On parle de la processionnaire du pin, à surveiller de janvier à mai. Des feuilles de chêne ? Celle du chêne, dont la saison court d’avril à juillet d’après l’ARS Île-de-France. Leur traitement ne se fait ni au même moment ni de la même façon. Un insecte inconnu au jardin ? Essayez notre [outil d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Une cordée de chenilles du pin vers la terre meuble',
        texte: 'Velue, brunâtre, piquetée de rougeâtre : l’ARS Île-de-France ne lui accorde pas plus de **40 mm**, la Ville de Paris compte 2 à 4 cm et décrit sa marche à la queue leu leu. Au bout de cinq stades, toute la colonie abandonne l’arbre pour s’enfouir, en mars-avril en général d’après le ministère de l’Agriculture.',
        photo: { ...PH_PROCESSION, legende: 'Une **cordée de chenilles du pin** : à Villiers, elle peut traverser la pelouse d’un square ou une allée de pavillon en fin d’hiver.' },
      },
      {
        nom: 'Le cocon collectif tissé à la cime d’un pin',
        texte: 'Avec l’arrivée du froid, la colonie s’enveloppe d’une soie blanche tournée vers le soleil ; pour le ministère de l’Agriculture, cet abri chauffe ses occupantes comme un radiateur. L’ARS Île-de-France le situe au bout des branches ensoleillées du pin noir, sylvestre ou maritime, et parfois du cèdre. D’après Wikipédia, les poils apparaissent un mois et demi après l’éclosion, et l’abri reste dangereux même vide.',
        photo: { ...PH_NID_PIN, legende: 'Un **cocon collectif au bout d’un rameau de pin** : depuis une fenêtre villiéraine, on le distingue nettement en décembre.' },
      },
      {
        nom: 'Les occupantes velues d’une plaque de soie sur chêne',
        texte: 'Jaunâtre avec une bande sombre sur le dos, la chenille du chêne peut atteindre **50 mm**, indique l’ARS. Uniquement présente sur les chênes, elle vit à plusieurs **centaines** dans une poche appliquée sur l’écorce du fût ou d’une charpentière (Wikipédia), et ne descend pas s’enterrer (ARS Auvergne-Rhône-Alpes). Portrait complet : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Une **plaque de soie habitée** : à Villiers, un chêne de résidence se contrôle d’avril à juillet, tronc compris.' },
      },
      {
        nom: 'La colonne du chêne qui gravit le tronc',
        texte: 'Ses files sillonnent l’écorce entre mai et la mi-juillet, d’après la Ville de Paris, et touchent rarement le sol. Le danger vient de l’air : d’après Wikipédia, ses poils s’éloignent avec le vent à des dizaines, parfois des centaines de mètres. Les papillons sortent en juillet, un mois après une nymphose qui se fait dans le nid.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **colonne du chêne qui grimpe** : en lisière du bois Saint-Martin, le vent de juin peut porter ses poils jusqu’aux jardins.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Villiers-sur-Marne : saisons, écoles, gare, chiens et promeneurs',
    paras: [
      'Une année villiéraine, vue par l’ARS Île-de-France. Aux premiers froids de **novembre**, les colonies du pin s’enferment dans leur abri. **De janvier à mai**, prudence sous les résineux des squares et des jardins, avec des descentes en mars et avril. **D’avril à juillet**, place aux chênes : saison des récréations en plein air et des fêtes de fin d’année scolaire. De la **fin juin à la mi-août**, vol et ponte des papillons du pin (ministère de l’Agriculture). Notre traitement épouse ce rythme : échenillage l’hiver, colliers avant les descentes, plaques du chêne retirées aux beaux jours.',
      'Wikipédia recense à Villiers huit écoles maternelles, sept élémentaires et deux collèges, Pierre-et-Marie-Curie et les Prunais. Dans sa réponse publiée au Journal officiel du Sénat, le ministère de la Santé prend la cour d’école en exemple d’endroit où, si l’impact sanitaire est manifeste, la destruction des nids peut devenir obligatoire. Aux enfants, l’ARS Île-de-France demande de ne jamais toucher une chenille ni un nid ; aux parents, de couvrir bras et jambes pour les sorties sous les arbres. Après une exposition, l’ARS Auvergne-Rhône-Alpes recommande un lavage des vêtements au-dessus de 60 °C.',
      'Lisière du bois Saint-Martin, parc du Bois-Saint-Denis, squares : les chiens y promènent leur museau au ras du sol, là où passent les processions. D’après Wikipédia, la langue d’un chien qui a léché une chenille peut se nécroser, et la frotter ne fait qu’empirer les choses. La préfecture des Yvelines dresse la liste des signes (bave abondante, gonflement, respiration gênée) et demande la laisse aux abords des arbres infestés. Gants, puis vétérinaire ; deux centres antipoison vétérinaires répondent tous les jours de 8 h 30 à minuit, l’un au **02 40 68 77 40**, l’autre au **04 78 87 10 40**.',
      'Ni les voies du RER E, dont la gare se situe place Pierre-Semard, ni l’A4 n’arrêtent une femelle : capable de franchir quelques kilomètres en quête d’un arbre selon le ministère de l’Agriculture, elle appartient à une espèce qui se disperse jusqu’à 5 à 6 km en terrain ouvert (Wikipédia). Une année calme ne promet rien pour la suivante : les pics de la processionnaire du pin durent un à trois ans, entre deux phases tranquilles de cinq à huit ans. Fin mai 2026, côté chêne, la préfecture des Yvelines a interdit au public un pan de la forêt de Rambouillet, envahi par une prolifération hors norme.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Villiers-sur-Marne (94350) : du cliché à la garantie, quatre étapes',
    etapes: [
      { t: 'Un avis rendu sur image', x: 'Par WhatsApp, deux clichés pris de loin : l’arbre en entier, puis la poche de plus près. Espèce, nombre de nids, hauteur, passage par le jardin ou la cour : tout s’y lit. Le prix tombe aussitôt : **89 € TTC** quand la poche se cueille à la main, **149 € TTC** quand il faut la perche télescopique ; nacelle, résidence ou série d’arbres se chiffrent **sur devis**.' },
      { t: 'L’échenillage, technicien protégé', x: 'Protégé de la tête aux pieds (combinaison, gants, masque, lunettes), le technicien coupe le rameau où pend la poche du pin ou décolle la toile du chêne, puis la détruit de façon sécurisée : les poils restent confinés. On intervient sur le pin en hiver, avant la descente ; sur le chêne, du printemps à l’été.' },
      { t: 'Le collier et les pièges', x: 'Pour une poche que la perche n’atteint pas, nous posons un **écopiège** autour du tronc avant la descente ; sa collerette conduit la colonie jusqu’à un sac de terre. Pendant l’été, nos **pièges à phéromones** retiennent les papillons mâles, et la génération suivante s’en trouve réduite.' },
      { t: 'Le suivi de l’année suivante', x: 'Vous recevez un calendrier, des pistes pour accrocher des **nichoirs à mésanges** et la liste des essences à tenir loin des fenêtres. Le **traitement** est garanti **1 an** ; sur simple demande, le syndic ou le bailleur obtient un justificatif écrit.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Villiers-sur-Marne (94350) : cinq scènes de la vie villiéraine',
    cas: [
      { t: 'Un pavillon en lisière du bois Saint-Martin', x: 'Décembre : deux poches blanches brillent à la cime du pin, côté bois. La colonie dort encore, il est temps d’agir : la perche décroche les poches, qui sont détruites sur place sans dispersion, puis un collier ceinture le tronc avant février si une branche reste hors d’atteinte. **149 € TTC** pour un nid en hauteur ; deux nids ou plus, devis.' },
      { t: 'Une procession dans la cour d’une maternelle privée', x: 'Mars, juste avant la récréation : une file traverse le bitume vers un massif. Les enfants restent à l’intérieur, personne ne balaie, une photo est prise de loin. Notre traitement vise ensuite l’arbre d’où elle descend : poches restantes retirées, collier posé pour l’an prochain, et le massif tenu à l’écart des jeux.' },
      { t: 'Une toile sur un chêne entre deux immeubles', x: 'Juin, résidence de la ville nouvelle : un habitant photographie depuis son balcon une plaque soyeuse sur le chêne de la cour. Il écrit au syndic, qui nous confie l’**élimination des nids** et range ensuite le justificatif dans le dossier de l’immeuble. Un chêne très haut, encaissé entre deux bâtiments, se traite à la nacelle, sur devis.' },
      { t: 'Un chien qui salive après une promenade au bois', x: 'C’est une **urgence** vétérinaire : gants pour le manipuler, ne pas frotter la langue, consultation immédiate. Nous n’entrons en scène qu’après, pour les arbres de votre terrain ; un nid aperçu dans le bois se signale en mairie.' },
      { t: 'Un nid gris oublié sur le conifère d’un square', x: 'Sec, il pend depuis l’hiver précédent. L’ARS Île-de-France rappelle pourtant que nids vides et cocons conservent des poils irritants plusieurs années. Arbre public : la mairie fait intervenir ses agents. Arbre privé visible de la rue : son retrait se fait en tenue complète, exactement comme pour un nid occupé.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Villiers-sur-Marne : mairie, bailleur, syndic ou propriétaire, qui paie le retrait des nids ?',
    paras: [
      'Depuis le décret n° 2022-686 du **25 avril 2022**, les deux processionnaires figurent dans la liste de l’article D. 1338-1 du code de la santé publique, aux côtés d’autres espèces jugées nuisibles pour la santé. Concrètement, un arrêté du **préfet** organise prévention et lutte là où elles sont présentes (article R. 1338-4) ; dans chaque commune, le **maire** en assure le respect (article R. 1338-8). Ces chenilles étant indigènes, l’ARS Île-de-France parle de limiter un risque sanitaire, non de les faire disparaître.',
      'À Villiers, les arbres des rues, des squares, des parcs municipaux et des écoles publiques relèvent de la commune, qui mobilise des agents formés et équipés. Les arbres privés reviennent à une entreprise spécialisée, selon l’ARS. Un peu plus de la moitié des habitants, **50,9 %** en 2020, possédaient leur logement selon Wikipédia (le département était à 44,8 %) : le propriétaire d’un pavillon commande et règle lui-même le **traitement** de son arbre.',
      'Avec **65,7 %** d’appartements et un parc social qui atteint l’objectif de 25 % fixé par la loi SRU (Wikipédia), une part notable des arbres villiérains se trouve dans des espaces communs : le **syndic** ou le **bailleur** décide. Dans le même département, **Fresnes** est allée plus loin par un arrêté municipal (n° 2026-206, daté du 30 juin 2026) : surveillance régulière exigée des propriétaires, syndics et bailleurs, et recours à une entreprise spécialisée si l’infestation devient dangereuse. Ce texte ne concerne que Fresnes : pour Villiers, la mairie vous renseignera.',
    ],
  },
  faq: [
    { q: 'Villiers-sur-Marne : à quel prix faire enlever un nid de chenilles processionnaires ?', a: '**89 € TTC** quand aucun matériel de hauteur n’est nécessaire, **149 € TTC** quand la perche télescopique entre en action. Nacelle, résidence ou série d’arbres : **sur devis**, sans frais, avant tout déplacement ([nos tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon pavillon borde le bois Saint-Martin : mes arbres sont-ils plus exposés ?', a: 'Les lisières sont les zones que préfèrent les colonies du pin (ministère de l’Agriculture), et votre jardin en fait partie. Les poches du pin se comptent en décembre, les plaques du chêne à partir d’avril. Un arbre du bois lui-même se signale à la mairie.' },
    { q: 'Villiers n’a pas la Marne : pourquoi y trouve-t-on des chenilles ?', a: 'La processionnaire n’a pas besoin d’eau, seulement d’un pin ou d’un chêne. La commune doit son nom à la marne bleue de son sous-sol (Wikipédia), et ses jardins, squares et résidences fournissent les arbres. Un pin isolé et ensoleillé suffit à une femelle pour pondre.' },
    { q: 'J’habite aux Hautes-Noues : qui doit retirer un nid dans l’espace vert ?', a: 'Le bailleur ou le syndic, propriétaire des espaces communs. Signalez le nid au gardien ou par écrit au gestionnaire, avec une photo datée. Après notre passage, l’attestation de traitement peut être affichée dans le hall.' },
    { q: 'Un nid au square du 19-Mars-1962 ou au square Paul-Cézanne : qui prévenir ?', a: 'La mairie de Villiers-sur-Marne, avec une photo et la position de l’arbre. Les squares publics relèvent de la commune ; l’ARS Île-de-France prévoit pour eux l’intervention d’agents communaux équipés. En attendant, les enfants jouent ailleurs.' },
    { q: 'Le parc du Bois-Saint-Denis et le parc Friedberg sont-ils concernés ?', a: 'Comme tout parc planté de pins ou de chênes. De janvier à mai, regardez la pointe des branches des résineux ; d’avril à juillet, l’écorce des chênes. Un nid repéré se signale à la mairie, et on évite de s’asseoir dessous.' },
    { q: 'Mon enfant est scolarisé à Léon-Dauer ou à Jules-Ferry : que fait-on si un pin borde la cour ?', a: 'Un mot à la direction, un autre à la mairie, chacun avec une photo. L’arbre d’une école publique est communal : la ville décide de son traitement, et le ministère de la Santé admet que la destruction des nids puisse y être rendue obligatoire.' },
    { q: 'Je prends le RER E à Villiers : y a-t-il un risque sur le trajet ?', a: 'Pas plus qu’ailleurs, si l’on ne s’attarde pas sous un arbre porteur de nids. L’ARS conseille des manches longues et des mains loin des yeux.' },
    { q: 'Les fissures de ma maison sur la marne bleue laissent-elles entrer les chenilles ?', a: 'Non : la processionnaire ne cherche pas à entrer dans les maisons. Ce sont ses poils, portés par le vent ou collés aux vêtements, qui entrent : près d’un arbre infesté, linge rentré et fenêtres closes quand le vent se lève.' },
    { q: 'Pas de forêt de pins à Villiers selon l’IGN : d’où viennent les nids ?', a: 'De résineux plantés seuls, dans un jardin, un square ou une résidence. Le ministère de l’Agriculture précise qu’une femelle vole parfois plusieurs kilomètres jusqu’à son arbre ; le bois Saint-Martin et les communes voisines sont à portée.' },
    { q: 'Un chêne surplombe la terrasse d’un commerce des Portes de Villiers : que faire ?', a: 'L’exploitant prévient le propriétaire du terrain ou le gestionnaire de la zone, qui commande le retrait des nids. Au printemps, une plaque de soie au-dessus des tables doit disparaître avant les beaux jours ; notre équipe passe avant l’ouverture et laisse un justificatif.' },
    { q: 'J’ai repéré une procession sur le trottoir : je la balaie ?', a: 'Non. Pour l’ARS Auvergne-Rhône-Alpes, balai, tondeuse ou bâton ne font que répandre les poils. Écartez les passants, photographiez la file de loin et prévenez la mairie si elle se trouve sur la voie publique.' },
    { q: 'Que faire si les poils m’ont touché ?', a: 'Santé.fr préconise une douche immédiate, cheveux compris, et un lavage des habits sans attendre ; l’ARS Auvergne-Rhône-Alpes ajoute le ruban adhésif pour décoller les poils. La réaction cutanée survient sous 8 heures, la conjonctivite sous 1 à 4 heures (Santé.fr). Au moindre doute : médecin, ou le 01 40 05 48 48 du centre antipoison.' },
    { q: 'Les poils sont-ils actifs même sans contact direct ?', a: 'Oui. Santé.fr explique que les poils, portés par le vent, peuvent provoquer des réactions sans qu’on ait touché la chenille. Et selon l’ARS Île-de-France, nids abandonnés, cocons et terre d’enfouissement en conservent pendant des années.' },
    { q: 'Abattre un pin infesté règle-t-il le problème ?', a: 'Rarement. Un pin entièrement dépouillé de ses aiguilles survit, selon le ministère de l’Agriculture, qui rappelle aussi qu’aucune méthode n’empêche une pullulation de revenir. Mieux vaut écheniller chaque hiver et poser un collier ; la Ville de Paris, elle, ne plante plus de pins qu’à l’écart du public.' },
    { q: 'Vous ne vaporisez rien sur l’arbre ?', a: 'Non. Il existe un produit, le Bacillus thuringiensis, que l’on applique sur les jeunes chenilles avant qu’elles ne processionnent ; c’est un produit phytosanitaire, et il ne figure pas dans notre offre. Chez nous, le traitement est mécanique : poches décrochées, colliers, leurres, nichoirs.' },
    { q: 'Un nichoir à mésanges vaut-il la peine dans un jardin villiérain ?', a: 'Comme renfort, oui. La Ville de Paris crédite une mésange de 500 chenilles avalées par jour au maximum ; la mésange charbonnière vise les chenilles des derniers stades (Wikipédia). Ajoutez un gîte à chauves-souris contre les papillons, sans renoncer à l’échenillage.' },
    { q: 'Quels numéros appeler en cas d’urgence liée aux chenilles ?', a: 'Respiration difficile, allergie sévère : **15** ou **112**, et **114** si la personne est sourde ou malentendante. Pour un animal, le vétérinaire ou un centre antipoison vétérinaire. Pour l’arbre, nous, au 07 68 07 72 19.' },
    { q: 'Et dans les villes qui touchent Villiers ?', a: 'Nous y allons aussi. Deux voisines directes ont leur page : [Bry-sur-Marne](/chenilles-processionnaires/bry-sur-marne), côté ouest, et [Le Plessis-Trévise](/chenilles-processionnaires/le-plessis-trevise) ont leur propre page ; Noisy-le-Grand, voisine des Hautes-Noues, est aussi desservie depuis Saint-Maurice.' },
    { q: 'Un dimanche soir, des chenilles au pied d’un toboggan : pouvez-vous passer ?', a: 'Oui, nous travaillons tous les jours, dimanche et soirée compris. Poche suspendue au-dessus des jeux, file contre le mur d’une école, animal exposé : nous traitons l’appel en **urgence**. Envoyez une photo par WhatsApp ou composez le 07 68 07 72 19 ; le tarif vous est communiqué avant que nous prenions la route.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VSM,
    WIKI_BRY,
    WIKI_LPT,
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
      titre: 'Chenilles processionnaires à Villiers-sur-Marne (94350) : l’essentiel, point par point',
      points: [
        '**Deux saisons à risque** selon l’ARS Île-de-France : janvier-mai sous les résineux, avril-juillet sous les chênes.',
        '**Ni pinède ni forêt de pins** recensée par l’IGN : les nids se logent dans des arbres isolés.',
        '**La lisière du bois Saint-Martin** concentre le risque, comme tout arbre seul au soleil.',
        '**Prix** : 89 € TTC pour un nid bas, 149 € TTC à la perche télescopique, devis au-delà ([voir les prix](/tarifs/chenilles-processionnaires)).',
        '**Rien de pulvérisé** : poches décrochées, colliers, leurres, nichoirs.',
        '**65,7 % d’appartements** : arbre de résidence pour le syndic ou le bailleur, arbre de square pour la mairie.',
        '**Un an de garantie** sur le traitement, justificatif pour les gestionnaires, 7,8 km depuis Saint-Maurice, 7j/7.',
      ],
    },
    barometre: 'Chaque donnée de cette page a sa source, listée en bas : agences régionales de santé, Santé.fr, ministère de l’Agriculture, Ville de Paris et Wikipédia pour la biologie et les risques ; Wikipédia, OpenStreetMap, l’IGN et geo.api.gouv.fr pour le portrait de Villiers. Le cycle complet et les dangers sont expliqués dans [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Une caméra a suivi notre équipe à Versailles : perche télescopique en main, les techniciens ont vidé un pin de ses nids, puis plusieurs cèdres, sans avoir à louer de nacelle. Pour tout savoir de l’espèce du pin : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Retrait des nids, écopièges, phéromones : le traitement des chenilles processionnaires à Villiers-sur-Marne',
      intro: 'Pin de lisière, conifère de square, chêne d’immeuble : à Villiers, la méthode dépend de l’espèce, du mois, de la hauteur des poches et de l’accès au terrain.',
      items: [
        { t: 'L’élimination des nids', x: 'Décrochées à la main ou à la perche, les poches sont détruites sans que leurs poils se dispersent. Wikipédia conseille d’intervenir sur les pins l’hiver, au matin d’une nuit fraîche ; sur les chênes, à la jonction du printemps et de l’été.' },
        { t: 'L’écopiège', x: 'Sa collerette enserre le tronc et dévie la file descendante dans un sac garni de terre. On l’installe en fin d’hiver sur les pins aux nids trop hauts.' },
        { t: 'Les pièges à phéromones', x: 'Installés l’été, ils capturent les papillons mâles et limitent la ponte de l’année suivante.' },
        { t: 'Les nichoirs', x: 'Les mésanges s’en prennent aux chenilles, les chauves-souris aux papillons : des alliés à loger dès l’automne, en appui de l’échenillage.' },
        { t: 'Nos limites', x: 'Le Bacillus thuringiensis, produit phytosanitaire, ne fait pas partie de nos prestations. Et une poche retirée ne reste jamais par terre.' },
      ],
    },
    pourquoi: {
      titre: 'Villiers-sur-Marne : ce que vous apporte notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Le prix avant le déplacement', x: '89 € TTC pour un nid à hauteur d’homme, 149 € TTC à la perche, devis gratuit dans les autres cas.' },
        { t: 'Le bon calendrier', x: 'Pin l’hiver, chêne au printemps : nous intervenons au bon moment.' },
        { t: 'Des poils confinés', x: 'Une destruction sécurisée pour chaque poche décrochée.' },
        { t: 'Une protection complète', x: 'Nos techniciens portent combinaison, gants, masque et lunettes.' },
        { t: 'Un suivi annuel', x: 'Calendrier, écopièges, phéromones, nichoirs.' },
        { t: 'À 7,8 km', x: 'Depuis Saint-Maurice, une arrivée rapide, week-end compris.' },
      ],
    },
    attente: {
      titre: 'Nid repéré à Villiers-sur-Marne : que faire d’ici notre passage ?',
      faire: [
        'Prendre l’arbre en photo **à bonne distance**.',
        'Garder **enfants et chiens** à distance.',
        'Rentrer le **linge** des balcons et jardins proches.',
        'Laver les **légumes** du potager avant de les manger.',
        'Passer en machine, au-delà de 60 °C, les **vêtements** exposés.',
      ],
      eviter: [
        'Pousser une procession au **balai** ou à la tondeuse.',
        'Asperger le nid au **jet** ou le frapper.',
        'Ramasser une chenille ou un cocon, **même sans vie**.',
        'Porter les doigts aux **yeux** au retour du jardin.',
        'Promener le chien **sans laisse** près des arbres touchés.',
      ],
      note: 'Comment un professionnel décolle une toile de chêne de son tronc : [nid de processionnaire du chêne, le retrait manuel](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    },
    tarifsIntro: 'Quatre critères fixent à Villiers-sur-Marne le coût d’un traitement (espèce, poches à décrocher, hauteur, accès) : un pin au fond d’un jardin de lotissement ne se traite pas comme un chêne pris entre deux immeubles. Le tarif est donné sur photo.',
    garantie: {
      titre: 'Garantie chenilles à Villiers-sur-Marne : douze mois de couverture',
      paras: [
        'Une poche réapparue sur un arbre déjà traité n’est pas un aveu d’échec : la femelle vient parfois de plusieurs kilomètres, et le bois Saint-Martin est tout proche. Premier réflexe : retrouver la provenance de la colonie.',
        'Pendant douze mois, une nouvelle poche sur un arbre traité nous fait revenir : on constate, puis on intervient comme le prévoit le devis.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, écoles privées : planifier le traitement des chenilles processionnaires à Villiers-sur-Marne',
      intro: 'Grands ensembles de la ville nouvelle, copropriétés, zones commerciales : à Villiers, une partie des arbres appartient à des gestionnaires. Pour eux, nous planifions sur l’année.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Inventaire des arbres des espaces verts, retrait des nids par résidence, attestation pour chaque adresse.' },
        { t: 'Syndics de copropriété', x: 'Chiffrage par arbre, retrait dans les espaces communs, justificatif pour l’assemblée générale.' },
        { t: 'Écoles privées et crèches', x: 'Un passage en décembre côté pins, un autre en mars côté chênes, hors présence des enfants.' },
        { t: 'Commerces et zones d’activités', x: 'Portes de Villiers, Boutareines : contrôle des arbres des parkings et des terrasses, calendrier annuel.' },
      ],
    },
    prevention: {
      titre: 'Villiers-sur-Marne : moins de chenilles processionnaires l’an prochain, en cinq gestes',
      items: [
        { t: 'Décembre : compter', x: 'Dans les cimes, les poches blanches du pin ressortent nettement.' },
        { t: 'Février : ceinturer', x: 'Un écopiège sur chaque pin dont les nids sont hors d’atteinte.' },
        { t: 'Été : piéger', x: 'Les phéromones réduisent les papillons mâles et les pontes.' },
        { t: 'Automne : accueillir', x: 'Un nichoir pour les mésanges, un gîte pour les chauves-souris.' },
        { t: 'Plantation : éloigner', x: 'Pins, cèdres et chênes loin des aires de jeux et des fenêtres.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Villiers-sur-Marne (94350) : une intervention rapide, 7j/7',
      paras: [
        'Cour d’école traversée par une procession, poche de soie qui pend au-dessus des jeux, chien rentré du bois la langue gonflée : chaque cas est une **urgence**. Une personne qui suffoque ou fait une allergie sévère passe avant tout : 15 ou 112.',
        'Côté arbre, joignez-nous par WhatsApp (photo) ou au **07 68 07 72 19**. Notre **société de lutte contre les chenilles processionnaires** vous annonce le coût du traitement, puis l’**exterminateur de chenilles processionnaires** quitte Saint-Maurice, perche télescopique et tenue de protection dans le coffre.',
      ],
    },
    mairieNote: 'Arbres d’alignement, de squares, de parcs municipaux ou d’écoles publiques de Villiers-sur-Marne : leurs nids se déclarent à la **mairie**, qui veille au respect des mesures de lutte. L’ARS Île-de-France mentionne aussi un dispositif de signalement à l’échelle du pays.',
  },
}
export default fiche
