// Chenilles processionnaires à Chennevières-sur-Marne : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/chennevieres-sur-marne.txt (Wikipédia :
// coteaux classés, Marne et îles, six quartiers, Bois-l’Abbé, logement 2014, toponymie, écoles, fêtes, église Saint-Pierre,
// fort de Champigny, Terrasse), espaces verts OpenStreetMap et photos donnés par maquettes/outils/refonte-familles/infos.py.
// IGN BD Forêt V2 : aucune forêt de pins recensée sur la commune (pinsHa = 0) : nids sur pins isolés, jardins, résidences.
// Pas de données Insee 2023 dans le dossier : logement cité d’après Wikipédia (2014 : 7 961 logements, 57,6 % de propriétaires).
// Limitrophes d’après Wikipédia (dossier) : Saint-Maur-des-Fossés, Champigny-sur-Marne, Le Plessis-Trévise, La Queue-en-Brie,
// Ormesson-sur-Marne et Sucy-en-Brie (toutes ont une page chenilles).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94019', 'Chennevières-sur-Marne')
const WIKI_CH = wiki('Chennevières-sur-Marne', 'coteaux, Marne et îles, quartiers, logement, écoles, fêtes, patrimoine')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Des coteaux classés qui dominent la Marne, deux îles, un plateau de pavillons et de résidences : à Chennevières-sur-Marne, l’IGN ne recense aucune forêt de pins, ce qui n’empêche pas les processionnaires de s’installer dans les pins de jardin, les arbres des résidences et les grands parcs. Nous identifions l’espèce, enlevons et détruisons les nids, puis protégeons les troncs pour l’hiver suivant, avec des moyens mécaniques.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Chennevières-sur-Marne (94430) : des coteaux au plateau',
    paras: [
      'Avec **18 710 habitants** sur **5,22 km²**, soit **3 586 habitants au km²** (Insee), Chennevières-sur-Marne est une ville dense, perchée au-dessus de la Marne : ses **coteaux**, classés, montent jusqu’à 104 mètres d’altitude, et le plateau prolonge la plaine de la Brie (Wikipédia). En bas, la rivière, que ponctuent l’**île des Vignerons** et l’**île d’Amour** ; en haut, des quartiers de pavillons, des ensembles comme le **Bois-l’Abbé** et de grands espaces verts. Le nom même de la commune rappelle la culture du chanvre dans des lieux humides.',
      'La BD Forêt de l’IGN ne recense pas de forêt de pins à Chennevières-sur-Marne. La ville n’est pas à l’abri pour autant : la processionnaire du pin pond sur des **pins isolés**, dans les jardins, les résidences et les alignements, et ses papillons, selon le Département de la santé des forêts, recherchent justement les arbres seuls dont la silhouette se détache sur le ciel. Une femelle franchit parfois quelques kilomètres pour trouver le sien. La **processionnaire du chêne**, elle, plaque ses nids contre le tronc des chênes, dans les parcs comme dans les vieux jardins.',
      'Notre **société de lutte contre les chenilles processionnaires** est basée à **Saint-Maurice**, à moins de huit kilomètres. Premier geste, toujours : regarder l’arbre. L’essence et la hauteur du nid décident du **traitement** et de son prix, **dès 89 € TTC** pour un nid accessible ([nos interventions contre les chenilles](/services/chenilles-processionnaires)). Dans les mêmes arbres et les mêmes haies, nous traitons aussi les [nids de frelons à Chennevières-sur-Marne](/destruction-nid-frelon/chennevieres-sur-marne) et les [guêpiers](/destruction-nid-guepes/chennevieres-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '3 586 hab./km²', texte: 'à Chennevières-sur-Marne (Insee) : une ville serrée, où chaque pin de jardin ou de résidence se trouve à quelques mètres d’une fenêtre, d’une cour ou d’une aire de jeux.', source: GEO },
    { valeur: 'Aucune', texte: 'pinède inscrite pour la commune dans la BD Forêt de l’IGN : les nids se cachent donc dans des pins épars, au jardin, en résidence, le long des rues.', source: IGN_BDFORET },
    { valeur: '5 à 6 km', texte: 'la distance à laquelle la processionnaire du pin peut se disperser depuis son lieu de naissance, en milieu ouvert (Wikipédia). Pas besoin de forêt voisine pour voir arriver des nids.', source: WIKI_PIN },
    { valeur: '57,6 %', texte: 'de ménages propriétaires à Chennevières en 2014, d’après Wikipédia : pour un pin de pavillon, la commande du traitement leur revient.', source: WIKI_CH },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Chennevières-sur-Marne : des bords de Marne au plateau des Bordes, cinq secteurs',
    intro: 'La commune se découpe en six quartiers, chacun avec son comité depuis 2015, du Moulin et des coteaux du sud jusqu’aux Hauts et aux Bordes, en passant par le Fort et Mon Idée. Pour une processionnaire, la carte se résume à une question : un pin au soleil ou un chêne ? Voici les cinq secteurs que nous parcourons en priorité.',
    zones: [
      {
        nom: 'Les bords de Marne, la rue du Port et les îles',
        texte: 'La **Marne** longe la commune à l’ouest, avec ses deux îles, celle des Vignerons et celle d’Amour. Au pied des coteaux, des maisons à jardin longent des rues comme la **rue du Port**, entre haies et berges. Ici, l’arbre à surveiller est le pin planté seul au fond d’un terrain, en plein soleil. Un grand arbre de berge, s’il s’agit d’un chêne, peut aussi porter des nids d’avril à juillet, et ses poils partent avec le vent vers les jardins voisins.',
        photo: photoVille('chennevieres-sur-marne', 'rue-du-port.jpg', 'Rue étroite encadrée de haies, à proximité de la Marne, rue du Port à Chennevières-sur-Marne', 'La **rue du Port**, près de la Marne : derrière les haies, un pin de jardin isolé peut accueillir une colonie en hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Port_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Les coteaux classés : sentiers des Hélaines, de la Gorgette et du Moulin-à-Vent',
        texte: 'Les **coteaux de Chennevières** forment un site classé. On les parcourt par des sentes et des escaliers : sentier des **Hélaines**, de la **Gorgette**, du **Moulin-à-Vent**, escalier de la Croix-Saint-Vincent. Jardins en pente, murets de pierre, haies : un pin dressé en plein soleil sur une pente offre à la processionnaire exactement ce qu’elle aime, puisqu’elle oriente son nid vers la lumière. En mars-avril, la colonie descend chercher une terre chaude et meuble, comme celle d’un massif ou d’un talus de jardin.',
        photo: photoVille('chennevieres-sur-marne', 'sentier-des-helaines.jpg', 'Sente piétonne entre haies et maisons sur la pente de Chennevières-sur-Marne, sentier des Hélaines', 'Le **sentier des Hélaines**, sur le coteau : les jardins en pente bien exposés sont ceux que visent les papillons du pin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_H%C3%A9laines_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_3.jpg'),
      },
      {
        nom: 'Le bourg, l’église Saint-Pierre et la Terrasse',
        texte: 'Du village de 1709, qui comptait alors 164 habitants, il reste le **bourg** groupé autour de l’**église Saint-Pierre**, classée monument historique, dont la voûte s’effondra en 1750 et le clocher brûla en partie en 1790. La **Terrasse de Chennevières**, aménagée en 1883 et classée en 1923, offre une vue dégagée sur la vallée de la Marne et Paris. Derrière les murs du bourg, les jardins clos cachent leurs arbres : un nid de pin se repère d’abord depuis l’intérieur du terrain, sur la face éclairée de l’arbre.',
        photo: photoVille('chennevieres-sur-marne', 'eglise-saint-pierre.jpg', 'Façade et clocher de l’église Saint-Pierre, au centre du vieux bourg de Chennevières-sur-Marne', 'L’**église Saint-Pierre**, cœur du bourg : autour, les jardins clos se surveillent de l’intérieur, côté soleil.', 'Melusane', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Ss_Pierre_et_Paul_de_Chennevi%C3%A8res.jpg'),
      },
      {
        nom: 'Le Bois-l’Abbé et ses résidences',
        texte: 'Quartier prioritaire à cheval sur Chennevières et Champigny, le **Bois-l’Abbé** aligne de grands ensembles d’habitation ; OpenStreetMap y signale aussi un espace vert, la **colline du Bois l’Abbé**. Dans un ensemble collectif, les arbres extérieurs appartiennent au bailleur ou à la copropriété : c’est au gestionnaire de commander le traitement, et au locataire qui remarque un nid au-dessus d’une aire de jeux de le lui signaler par écrit. Les poils tombés d’un nid restent irritants plusieurs années : mieux vaut agir dans la saison.',
        photo: photoVille('chennevieres-sur-marne', 'bois-l-abbe-villa-ile-de-france.jpg', 'Façade d’un immeuble d’habitation au Bois-l’Abbé, sur les hauteurs canavéroises', 'Un immeuble du **Bois-l’Abbé** : pour les arbres des espaces communs, la décision de traitement appartient au bailleur ou au syndic.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_%C3%8Ele_France_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Les Hauts-de-Chennevières, les Bordes et le parc départemental',
        texte: 'Sur le plateau, côté Brie, les **Hauts-de-Chennevières** et les **Bordes** juxtaposent lotissements de pavillons et **Plaine des Bordes**, vaste parc départemental planté de grands arbres, près de la grange de pierre de la **ferme des Bordes**. Le parc dépend du Département ; les jardins voisins, de leurs propriétaires. Entre pelouses, espaces ouverts et maisons, les arbres isolés se détachent bien sur le ciel : ce sont eux que choisissent les papillons du pin en été.',
        photo: photoVille('chennevieres-sur-marne', 'plaine-des-bordes.jpg', 'Pelouse et rangée de grands arbres sur le plateau des Bordes, à Chennevières', 'La **Plaine des Bordes** et ses grands arbres : dans un parc départemental, un nid repéré se signale au gestionnaire.', 'Eunostos', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_d%C3%A9partemental_de_la_plaine_des_Bordes,_Chennevi%C3%A8res-sur-Marne_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Chennevières-sur-Marne : savoir laquelle vous avez sous les yeux, en 4 photos',
    intro: 'Sans forêt de pins recensée, Chennevières voit surtout la processionnaire du pin dans des arbres isolés, et celle du chêne dans les parcs et les vieux jardins. Leur saison, leur nid et leur traitement diffèrent. En cas d’hésitation avec une autre chenille, servez-vous de [notre outil pour identifier un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'La chaîne de chenilles du pin, en route vers la terre',
        texte: 'Longues de **40 mm** au plus, brun noirâtre à taches rougeâtres selon Wikipédia, elles avancent l’une derrière l’autre ; la Ville de Paris les décrit de 2 à 4 cm. En fin de développement, la colonie quitte l’arbre vers un sol chaud et meuble, en mars-avril en général. Sur un coteau de jardins, la chaîne peut traverser une sente ou un escalier avant de s’enterrer.',
        photo: { ...PH_PROCESSION, legende: 'Une **chaîne de chenilles du pin** : sur les coteaux de Chennevières, elle peut descendre une sente ou un escalier en fin d’hiver.' },
      },
      {
        nom: 'L’abri de soie d’une colonie de pin',
        texte: 'Tissé dès les premiers froids, le nid définitif se tourne vers le soleil, au bout des rameaux. À l’éclosion, de fin juillet à fin septembre, une colonie compte 200 chenilles en moyenne, qui se développent ensuite de quatre à huit mois en cinq stades (Département de la santé des forêts). Faute de pins, l’espèce se rabat en dernier recours sur les cèdres ou d’autres conifères ([la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin)).',
        photo: { ...PH_NID_PIN, legende: 'Un **abri d’hiver de la processionnaire du pin** : à Chennevières, cherchez-le sur les pins isolés des jardins et des résidences.' },
      },
      {
        nom: 'Un amas de chenilles du chêne sur sa nappe de soie',
        texte: 'Jaunâtres, marquées d’une ligne foncée sur le dos, longues de **50 mm** au plus (ARS Île-de-France). Elles ne vivent que sur le chêne, dans des plaques de soie appliquées contre le tronc ou les grosses branches, où un nid réunit des **centaines** d’individus. Leurs poils microscopiques, d’environ 200 microns, forment des touffes urticantes (Wikipédia).',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid de processionnaire du chêne** : dans un parc ou un vieux jardin canavérois, il se repère d’avril à juillet.' },
      },
      {
        nom: 'La montée des processionnaires du chêne le long d’un fût',
        texte: 'Entre mai et mi-juillet, les colonnes du chêne circulent sur l’écorce mais descendent rarement au sol, car elles ne s’enterrent pas : la nymphose a lieu dans le nid, en juin. Le danger vient alors de l’air, avec des poils arrachés par le vent, et des nids plaqués directement contre le tronc ([ce qu’il faut savoir sur la processionnaire du chêne](/blog/chenille-processionnaire-du-chene)).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **file du chêne sur un tronc** : sur les hauteurs comme au bord de la Marne, le vent porte ses poils loin de l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Chennevières-sur-Marne : écoles, fêtes de plein air et promenades',
    paras: [
      'D’après Wikipédia, Chennevières compte **dix écoles primaires publiques**, deux collèges, **Boileau** et **Molière**, et le lycée **Samuel-de-Champlain**. Les arbres d’une école publique relèvent de la commune, qui dispose d’agents formés et équipés ; le ministère de la Santé cite même la cour d’école comme un lieu où la destruction des nids peut être exigée face à un impact sanitaire manifeste. Pour les enfants, la règle tient en peu de mots : regarder sans toucher, même une chenille morte, et prévenir un adulte.',
      'Le calendrier municipal, détaillé par Wikipédia, place plusieurs rendez-vous en plein air au cœur de la saison à risque : chasse aux œufs en mars, Fête de la musique et Fête aux 1000 couleurs en juin, bal du 14 juillet, puis L’été à Chennevières en juillet et août. Or l’ARS Île-de-France situe le risque de janvier à mai sous les pins et d’avril à juillet sous les chênes. Pour un organisateur, un tour des arbres du site quelques jours avant l’événement évite d’installer tables et stands sous un nid.',
      'Promeneurs des sentes du coteau, familles de la Plaine des Bordes : l’ARS conseille d’éviter de stationner sous les arbres porteurs de nids et de couvrir bras et jambes. Les chiens sont exposés en première ligne : une langue au contact d’une procession peut se nécroser. Signes d’alerte selon la préfecture des Yvelines : forte salivation, gonflement, gêne respiratoire. Gants pour manipuler l’animal, puis vétérinaire ou centre antipoison vétérinaire (02 40 68 77 40, ou bien 04 78 87 10 40, de 8 h 30 à minuit).',
      'Repères de saison : poches d’hiver du pin en novembre, processions de février à avril, toiles du chêne d’avril à juillet, papillons du pin en vol de fin juin à mi-août, chaque femelle pondant 150 à 220 œufs. Notre **traitement** suit ce calendrier : retrait des nids de pin en hiver, écopièges avant la descente, chênes au printemps et en été, phéromones en août. Remontée vers le nord depuis les années 1960, l’espèce est signalée en Île-de-France dès 2010 : une ville de jardins n’y échappe pas, même sans forêt de pins.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Chennevières-sur-Marne (94430) : de la première photo au suivi d’hiver',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Un cliché de l’arbre entier, pris avec du recul et envoyé sur WhatsApp, nous indique l’espèce, le nombre de nids et l’accès. Vous connaissez le tarif avant notre passage : **dès 89 € TTC** pour un nid à portée de main, **149 € TTC** avec la perche télescopique, **sur devis** au-delà (nacelle, résidence, plusieurs arbres).' },
      { t: 'Le décrochage des nids', x: 'Équipé de pied en cap (combinaison, gants, masque, lunettes), le technicien sectionne la branche ou détache le nid, puis le neutralise sans laisser s’échapper de poils. Le **retrait des nids** a lieu en hiver sur le pin, au printemps et en été sur le chêne.' },
      { t: 'Les écopièges et les phéromones', x: 'Quand certains nids d’un pin restent inaccessibles, nous ceinturons le tronc d’un **écopiège** : la collerette mène les chenilles qui descendent jusqu’à un sac garni de terre. En été, des **pièges à phéromones** attirent les papillons mâles.' },
      { t: 'La garantie et le suivi', x: 'Vous recevez un calendrier pour la saison suivante, avec des idées de nichoirs à mésanges et d’arbres à planter près de la maison. Le **traitement** est garanti un an ; syndics et bailleurs reçoivent une attestation sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Chennevières-sur-Marne (94430) : cinq cas, du coteau au plateau',
    cas: [
      { t: 'Un pin isolé dans un jardin en pente', x: 'En janvier, deux nids blancs au sommet d’un pin planté au milieu d’un jardin du coteau. La colonie dort encore au nid : retrait à la perche, puis collerette au tronc si l’outil ne peut tout atteindre. Tarif d’un nid perché : **149 € TTC** ; au-delà d’un nid, chiffrage sur photo.' },
      { t: 'Une procession dans l’escalier d’une sente', x: 'Fin mars, une file descend les marches d’un escalier public du coteau. Sans l’écraser ni la balayer, contournez-la avec les enfants et alertez la mairie, compétente sur la voie publique. Si la file vient d’un pin privé voisin, son propriétaire nous appelle pour le traitement.' },
      { t: 'Un nid au-dessus de l’aire de jeux d’une résidence', x: 'Un locataire aperçoit un nid dans un arbre des espaces verts communs et prévient le bailleur par écrit, photo datée jointe ; celui-ci commande l’**élimination des nids**, attestation à la clé. Un arbre très haut se traite à la nacelle, sur devis.' },
      { t: 'Le chien qui revient de promenade la langue gonflée', x: '**Urgence** : gants, aucun frottement, vétérinaire immédiatement ou centre antipoison vétérinaire. Une fois l’animal soigné, nous cherchons l’arbre en cause s’il est sur votre terrain ; s’il se trouve dans un parc public, prévenez la mairie ou le gestionnaire du parc.' },
      { t: 'Un nid desséché dans le cèdre d’un jardin clos', x: 'Un cèdre du bourg porte un nid gris, sec, apparemment abandonné. Le cèdre n’est qu’un hôte de dernier recours pour la processionnaire du pin, mais un nid vide reste urticant plusieurs années. Nous le retirons équipés exactement comme pour un nid habité.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Chennevières-sur-Marne : commune, Département, bailleur ou propriétaire, qui intervient ?',
    paras: [
      'Depuis un **décret du 25 avril 2022** (n° 2022-686), les deux processionnaires figurent dans la liste des espèces dont la prolifération nuit à la santé (code de la santé publique, art. D. 1338-1). Le **préfet** arrête la lutte dans les départements concernés (art. R. 1338-4), le **maire** la fait respecter localement (art. R. 1338-8). L’ARS le rappelle : ces espèces sont indigènes, et l’on cherche à réduire un risque sanitaire.',
      'À Chennevières, les arbres des rues, des écoles publiques et des espaces municipaux sont l’affaire de la commune, qui a aussi racheté le fort de Champigny en 1985. Le parc de la Plaine des Bordes dépend du Département. Les arbres privés, d’après l’ARS, relèvent d’une entreprise spécialisée : dans un pavillon, c’est le propriétaire qui commande et règle le **traitement** ; Wikipédia en compte **57,6 %** parmi les ménages de la commune (2014).',
      'Dans les résidences, le **syndic** ou le bailleur décide pour les arbres des parties communes ; le locataire signale le nid par écrit, photo à l’appui. Dans le Val-de-Marne, **Fresnes** a pris le 30 juin 2026 un arrêté (n° 2026-206) qui impose une surveillance régulière et, si une infestation présente un risque, un traitement confié à une entreprise spécialisée. Aucun texte équivalent n’est relevé ici pour Chennevières : la mairie saura vous répondre.',
    ],
  },
  faq: [
    { q: 'À combien revient l’enlèvement d’un nid de processionnaires à Chennevières-sur-Marne ?', a: 'Comptez **89 € TTC minimum** pour un nid bas, **149 € TTC** quand il faut la perche ; nacelle, résidence ou série d’arbres font l’objet d’un devis gratuit sur photos ([voir nos tarifs](/tarifs/chenilles-processionnaires)).' },
    { q: 'Il n’y a pas de forêt de pins à Chennevières : d’où viennent les chenilles ?', a: 'Des pins plantés çà et là, chez les particuliers, en résidence ou en bord de rue. L’inventaire forestier de l’IGN n’inscrit aucune pinède sur la commune, mais la femelle de la processionnaire du pin parcourt parfois quelques kilomètres pour trouver un arbre, et l’espèce essaime jusqu’à 5 ou 6 km en paysage dégagé.' },
    { q: 'Mon jardin est sur le coteau, côté Marne : suis-je plus exposé ?', a: 'Un pin seul et ensoleillé sur une pente dégagée correspond à ce que recherchent les papillons du pin : une silhouette nette sur un fond clair. Inspectez vos pins avant Noël, une fois les poches d’hiver tissées, puis vos chênes au printemps.' },
    { q: 'Une procession descend un escalier du coteau : qui appeler ?', a: 'Sur un escalier ou une sente publique, prévenez la mairie, chargée de faire appliquer la réglementation. N’y touchez pas et éloignez les enfants. Si l’arbre d’origine est dans votre jardin, c’est à vous d’en faire retirer les nids : envoyez-nous une photo.' },
    { q: 'J’habite au Bois-l’Abbé : à qui signaler un nid dans un arbre de la résidence ?', a: 'Au bailleur ou au syndic, gestionnaire des espaces extérieurs, par courrier ou courriel, en précisant où se trouve l’arbre et en joignant un cliché daté. C’est à lui de commander le **traitement**. Nous intervenons sur ses arbres et lui remettons une attestation.' },
    { q: 'Qui s’occupe des nids à la Plaine des Bordes ou au parc du Château de Retz ?', a: 'Pas les riverains. La Plaine des Bordes est un parc départemental : un nid repéré se signale à son gestionnaire ou à la mairie. Pour le parc du Château de Retz, la mairie vous orientera.' },
    { q: 'Les arbres des bords de Marne et des îles peuvent-ils porter des nids ?', a: 'Seulement s’il s’agit de pins, de chênes ou, en dernier recours, de cèdres et d’autres conifères ; les autres essences ne nourrissent pas les processionnaires. Un chêne riverain garni de nids se signale à la mairie s’il est public, car ses poils peuvent voyager avec le vent jusqu’aux jardins.' },
    { q: 'Mon enfant est au collège Boileau ou Molière : quelles consignes lui donner ?', a: 'Laisser chenilles, nids et cocons tranquilles, même secs ; garder les mains loin des yeux sous les arbres ; prévenir un adulte s’il voit une file. Si un arbre de l’établissement porte des nids, prévenez la direction.' },
    { q: 'Nous organisons un événement en plein air en juin : que vérifier ?', a: 'Juin tombe dans la période à risque sous les chênes, d’avril à juillet selon l’ARS. Avant d’installer stands ou tables, regardez les troncs et les grosses branches : des plaques de soie signalent la processionnaire du chêne. Sur un site public, prévenez la mairie ; sur un site privé, faites retirer les nids avant la date.' },
    { q: 'Le fort de Champigny, à Chennevières, est-il concerné ?', a: 'Comme tout site arboré. Cet ouvrage semi-enterré bâti après 1870, inscrit à l’inventaire des monuments historiques, a été racheté par la ville en 1985 : un nid sur ses abords se signale donc à la mairie.' },
    { q: 'Le nom de Chennevières a-t-il un lien avec les chenilles ?', a: 'Aucun. Selon Wikipédia, il vient du latin et désigne des lieux humides où prospérait le chanvre. La ressemblance avec le mot « chenille » n’est qu’une coïncidence de sonorité.' },
    { q: 'Pavillon aux Hauts-de-Chennevières : qui paie le traitement de mon pin ?', a: 'Vous, si le terrain vous appartient : pour un arbre privé, l’ARS oriente vers une entreprise spécialisée, payée par le propriétaire. En location, prévenez votre propriétaire par écrit, photo à l’appui. Nous lui remettons, s’il le souhaite, une attestation d’intervention.' },
    { q: 'Pourquoi le nid du pin est-il toujours du côté du soleil ?', a: 'Parce qu’il chauffe la colonie : le Département de la santé des forêts le décrit tourné vers le soleil, comme un « véritable radiateur solaire ». Les papillons choisissent d’ailleurs les arbres bien exposés. Pour le repérer, regardez d’abord la face éclairée de votre pin.' },
    { q: 'Combien de temps durent les démangeaisons après un contact ?', a: 'Selon l’ARS Auvergne-Rhône-Alpes, l’éruption apparaît en une à douze heures et peut durer 10 à 18 jours. Ne grattez pas : douche en lavant bien les cheveux, poils retirés au ruban adhésif, vêtements changés. En cas de gêne respiratoire, le 15 ou le 112 ; le 114 pour les personnes sourdes et malentendantes.' },
    { q: 'Les poils sont-ils dangereux pour un chat ?', a: 'Oui : l’ARS Île-de-France cite chiens, chats et chevaux parmi les animaux qui peuvent subir des atteintes graves de la langue et des muqueuses. Un chat qui se lèche après avoir frôlé une procession peut être touché. Gants pour le manipuler, puis vétérinaire.' },
    { q: 'Pratiquez-vous la pulvérisation contre les chenilles ?', a: 'Non. Le Bacillus thuringiensis existe, produit phytosanitaire destiné aux jeunes chenilles, mais il ne figure pas dans notre offre : nous travaillons à la main et à la perche, avec colliers, phéromones et nichoirs.' },
    { q: 'Faut-il planter autre chose que des pins dans un petit jardin ?', a: 'Près d’une terrasse, d’un bac à sable ou d’une aire de jeux, c’est raisonnable : à Paris, la Ville ne plante des pins que là où le public est peu exposé. Inutile en revanche d’abattre un pin existant, qu’une défoliation même totale ne tue pas (ministère de l’Agriculture) : retirez plutôt ses nids chaque hiver.' },
    { q: 'Les populations de chenilles varient-elles d’une année à l’autre ?', a: 'Oui. Selon le ministère de l’Agriculture, la processionnaire du pin connaît des pullulations de un à trois ans, séparées de phases calmes de cinq à huit ans ; celle du chêne peut pulluler quatre ou cinq années de suite. Une année tranquille ne dispense pas de regarder ses arbres l’hiver suivant.' },
    { q: 'Intervenez-vous dans les communes limitrophes de Chennevières-sur-Marne ?', a: 'Oui, et chacune a sa page : [Champigny-sur-Marne](/chenilles-processionnaires/champigny-sur-marne), avec qui la ville partage le Bois-l’Abbé, [Saint-Maur-des-Fossés](/chenilles-processionnaires/saint-maur-des-fosses), sur l’autre rive de la Marne, [Ormesson-sur-Marne](/chenilles-processionnaires/ormesson-sur-marne), [Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie), [La Queue-en-Brie](/chenilles-processionnaires/la-queue-en-brie) et [Le Plessis-Trévise](/chenilles-processionnaires/le-plessis-trevise).' },
    { q: 'Pouvez-vous venir en urgence à Chennevières-sur-Marne un dimanche soir ?', a: 'Oui : nous travaillons sept jours sur sept, tard le soir compris. Nid surplombant une cour, procession au portail de l’école, animal exposé : c’est une **urgence**. Une photo par WhatsApp, ou le 07 68 07 72 19, et notre exterminateur part dès le tarif accepté.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_CH,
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
      titre: 'Chenilles processionnaires à Chennevières-sur-Marne (94430) : l’essentiel pour agir vite',
      points: [
        '**Zéro hectare de pinède** selon l’IGN, mais des pins épars chez les particuliers, dans les résidences et les parcs.',
        '**Saison à risque** : janvier à mai sous les pins, avril à juillet sous les chênes (ARS Île-de-France).',
        '**Coteaux et plateau** : un pin solitaire bien exposé attire les pontes.',
        '**Nid accessible dès 89 € TTC**, nid en hauteur **149 € TTC** à la perche, sur devis au-delà ([nos prix](/tarifs/chenilles-processionnaires)).',
        '**Sans insecticide** : décrochage, colliers, phéromones, mésanges.',
        '**Arbres publics** : commune ou Département. **Arbres privés** : propriétaire, syndic ou bailleur.',
        '**Garantie 1 an**, attestation remise sur demande, intervention rapide 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Longueurs, saisons, durée de nocivité des poils : nos chiffres sont puisés dans les publications sanitaires, forestières et cartographiques listées plus bas ; ceux de la ville, chez l’Insee et sur Wikipédia. Le cycle complet est détaillé dans [cycle et dangers des processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'À Versailles, notre vidéo de chantier montre un technicien resté au sol qui débarrasse un pin, puis des cèdres, de leurs nids à la perche : la même technique sert pour les pins de jardin canavérois. Pour la prévention au fil des saisons, voyez [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    methodes: {
      titre: 'Quatre outils et un refus : notre traitement des chenilles processionnaires à Chennevières-sur-Marne',
      intro: 'Pin isolé sur un coteau, chêne de parc, cèdre de jardin clos : à Chennevières, chaque arbre, chaque saison et chaque hauteur de nid appellent leur geste.',
      items: [
        { t: 'Le décrochage des nids', x: 'Nid coupé avec son rameau ou décroché, à la main ou à la perche, puis neutralisé sans libérer ses poils. Sur le pin, nous intervenons en hiver, au mieux après une nuit fraîche, quand la colonie est regroupée ; sur le chêne, en fin de printemps ou au début de l’été ([retirer un nid de chêne à la main](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'La collerette sur le tronc', x: 'Ceinturé autour du pin, l’écopiège canalise la colonie descendante jusqu’à un sac rempli de terre. Il se pose en fin d’hiver, avant les processions, quand des nids échappent à la perche.' },
        { t: 'Les pièges sexuels à phéromones', x: 'Suspendus près des pins en été, ils piègent les mâles et limitent les pontes de la saison suivante.' },
        { t: 'Les auxiliaires', x: 'Mésanges pour les chenilles âgées, chauves-souris pour les papillons : un appoint, jamais un substitut au décrochage.' },
        { t: 'Ce que nous ne proposons pas', x: 'Aucune pulvérisation de Bacillus thuringiensis, produit phytosanitaire qui existe mais ne fait pas partie de notre offre, et aucun nid laissé au sol.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos arbres à notre société de lutte contre les chenilles processionnaires à Chennevières-sur-Marne',
      items: [
        { t: 'Un prix sur photo', x: 'Dès 89 € TTC pour un nid accessible, 149 € TTC en hauteur, devis gratuit pour le reste.' },
        { t: 'Une espèce identifiée', x: 'Pin ou chêne : le bon geste au bon moment.' },
        { t: 'Des nids neutralisés', x: 'Détruits de façon sécurisée, jamais abandonnés au jardin.' },
        { t: 'Une protection de bout en bout', x: 'Chaque technicien en combinaison, gants, masque et lunettes.' },
        { t: 'Une prévention suivie', x: 'Écopièges, phéromones, nichoirs et rappel du calendrier.' },
        { t: 'Une base toute proche', x: 'Saint-Maurice est à moins de huit kilomètres, et nous roulons aussi le soir.' },
      ],
    },
    attente: {
      titre: 'Nid ou procession à Chennevières-sur-Marne : les bons réflexes avant notre venue',
      faire: [
        'Photographier l’arbre **en entier**, de loin.',
        'Garder **enfants et animaux** hors de portée.',
        'Rentrer le **linge** qui sèche à côté.',
        'Laver les **fruits et légumes** cueillis près de l’arbre.',
        'Laver au-dessus de 60 °C les **vêtements** exposés.',
      ],
      eviter: [
        '**Piétiner ou balayer** une procession.',
        'Faire tomber le nid au **bâton** ou au jet d’eau.',
        'Saisir chenille, nid ou cocon, **même sec**.',
        'Porter les **mains aux yeux** après un passage sous l’arbre.',
        'Laisser le chien **renifler** la file.',
      ],
      note: 'Un doute sur l’espèce ou sur la saison ? Comparez avec notre fiche [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin), puis envoyez-nous votre photo.',
    },
    tarifsIntro: 'À Chennevières-sur-Marne, trois critères font le prix du traitement, l’espèce, le nombre de nids, leur hauteur : un nid bas dans un jeune pin de jardin se retire sans matériel lourd, le sommet d’un grand arbre de résidence réclame la perche, voire la nacelle. Nous l’annonçons sur photo.',
    garantie: {
      titre: 'De nouveaux nids à Chennevières-sur-Marne ? Notre garantie d’un an',
      paras: [
        'Une femelle peut parcourir quelques kilomètres pour pondre : un nid neuf l’hiver suivant ne vient pas forcément de l’arbre traité. Nous en cherchons d’abord l’origine.',
        'Durant **un an**, un arbre traité qui se regarnit nous voit revenir, aux conditions inscrites au devis.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, établissements privés : un programme annuel contre les chenilles processionnaires à Chennevières-sur-Marne',
      intro: 'Avec le Bois-l’Abbé et les autres résidences collectives, une part des arbres de Chennevières appartient à des gestionnaires. Pour eux, nous organisons des passages planifiés.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Repérage des arbres des espaces extérieurs, retrait des nids, attestation d’intervention.' },
        { t: 'Syndics de copropriété', x: 'Devis par arbre, intervention en parties communes, calendrier sur plusieurs saisons.' },
        { t: 'Écoles privées, crèches, centres de loisirs', x: 'Passage hors des heures d’accueil, avant la saison urticante.' },
        { t: 'Zone d’activités et commerces', x: 'Abords arborés et parkings suivis sur l’année, colliers et pièges.' },
      ],
    },
    prevention: {
      titre: 'Chenilles processionnaires à Chennevières-sur-Marne : nos conseils pour l’année suivante',
      items: [
        { t: 'Un œil sur les pins en décembre', x: 'Les nids d’hiver sont alors visibles : comptez-les et photographiez-les.' },
        { t: 'Un collier en février', x: 'Il retient les chenilles des nids restés hors d’atteinte.' },
        { t: 'Des pièges l’été', x: 'Les phéromones limitent les accouplements et donc les nids de l’hiver suivant.' },
        { t: 'Des nichoirs à l’automne', x: 'Les mésanges s’y installent avant le printemps et chassent les chenilles âgées.' },
        { t: 'Des essences adaptées', x: 'Près des terrasses et des aires de jeux, choisissez un arbre que les processionnaires n’attaquent pas.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Chennevières-sur-Marne (94430) : nous arrivons vite, 7j/7',
      paras: [
        'Colonne de chenilles le long d’une cour d’école, nid suspendu au-dessus d’un toboggan, enfant ou chien en contact avec une procession : voilà des **urgences**, à traiter sans attendre. Gêne respiratoire : 15 ou 112 (114 pour les personnes sourdes et malentendantes) ; animal touché : vétérinaire.',
        'Côté arbre, une image par WhatsApp ou un appel au **07 68 07 72 19** suffit : notre **société de lutte contre les chenilles processionnaires** fixe le prix du traitement sur cette base ; notre **exterminateur de chenilles processionnaires** quitte alors Saint-Maurice, à moins de huit kilomètres, avec perche, colliers et équipement de protection.',
      ],
    },
    mairieNote: 'À Chennevières-sur-Marne, un nid sur un arbre de rue, d’école publique, d’escalier ou de sente du coteau se signale à la **mairie**, chargée de faire appliquer la réglementation. Pour la Plaine des Bordes, prévenez aussi le gestionnaire du parc départemental.',
  },
}
export default fiche
