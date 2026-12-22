// Fourmis à Marolles-en-Brie (94440) : refonte de la page fourmis par ville (22/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94048 : 4 781 habitants, 4,60 km², 1 040 hab/km²) ; dossier
// maquettes/outils/derat-blocs/dossiers/marolles-en-brie.txt (Insee 2023 : 1 871 logements, 87,5 % de maisons, 12,4 % d’appartements,
// 69,1 % des résidences principales achevées de 1971 à 1990, 80,6 % de propriétaires occupants, 11,9 % en HLM) et article complet
// maquettes/outils/derat-blocs/wiki/marolles-en-brie.txt : Marollais, domaine de Grosbois à l’ouest, forêt de Notre-Dame au nord et à
// l’est, vallée du Réveillon et golf au sud, RN 19, ligne TGV, altitude 57 à 102 m, climat (Mandres-les-Roses à 3 km : 11,9 °C et
// 698,3 mm sur 1991-2020, décembre 70,5 mm), toponymie (grande clairière ou bois de construction), prieuré, presbytère de 1771,
// ferme de Combault, puits, écoles des Buissons et de la Forêt, centre équestre.
// Voisines (infobox de l’article) : Sucy-en-Brie au nord, Boissy-Saint-Léger à l’ouest, Santeny à l’est, Villecresnes au sud.
// Pas de page département fourmis : aucun lien /fourmis/val-de-marne.
// Photos : château du Prieuré, maison en meulière et brique, route de Brie, chemin de la Fontaine-Froide, chemin Vert (aucune n’est
// utilisée sur les pages chenilles, puces ou souris de la ville). Emplacement exact des chemins inconnu : non précisé dans le texte.
// Écartés par prudence : seigneurs, maires et autres personnes nommées, résidence attribuée à la famille d’une impératrice, siècle de
// l’église (XIe ou XIIe selon les passages), « grand centre urbain » (grille Insee trompeuse), nom de l’exploitant du centre équestre,
// nombre d’écoles (marqué « quand ? » par Wikipédia), tracé de la limite avec Boissy modifié en 2016-2017.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94048', 'Marolles-en-Brie')
const WIKI_MA = wiki('Marolles-en-Brie (Val-de-Marne)', 'cadre forestier, domaine de Grosbois, vallée du Réveillon, golf, relief, climat, toponymie, prieuré, presbytère, ferme de Combault, écoles, centre équestre, communes limitrophes')
const INSEE_MA: Source = { label: 'Insee, dossier complet de Marolles-en-Brie (94048) : maisons et appartements, époque d’achèvement, propriétaires occupants, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94048' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Marolles viendrait d’un mot gaulois signifiant « la grande clairière », et le nom va bien à cette commune de maisons enserrée par la forêt de Notre-Dame et le domaine de Grosbois. Dans une clairière, les fourmis ne manquent ni de terre ni de vieux bois. Quand elles choisissent votre cuisine, nous retrouvons leur passage, nommons l’espèce et envoyons l’appât jusqu’à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Marolles-en-Brie (94440) : les fourmis d’une clairière bâtie',
    paras: [
      'Sept logements marollais sur huit sont des maisons : **87,5 %** des **1 871 logements**, d’après le recensement de 2023. Et ces maisons se ressemblent par l’âge, puisque **69,1 %** des résidences principales ont été terminées **entre 1971 et 1990**. Entre trente-cinq et cinquante-cinq ans, c’est le moment où une dalle de terrasse se fend, où le joint d’une baie durcit, où un bas de porte de garage ne touche plus le sol. Une fourmi n’en demande pas davantage.',
      'Autour, le décor est vert de tous côtés. Wikipédia place la forêt de Notre-Dame au nord et à l’est, le domaine de Grosbois à l’ouest, la vallée du **Réveillon** et son golf au sud. Les **4 781 habitants** se partagent **4,60 km²**, soit **1 040 habitants au km²**. Notre **société de désinsectisation** n’a donc pas la prétention de vider le terrain de ses fourmis : elle s’occupe de la colonie qui a trouvé la porte, et laisse les autres à la clairière.',
      'De notre base de **Saint-Maurice**, la commune se rejoint par la RN 19, week-end et soirée compris. Si le visiteur n’est pas une fourmi, d’autres pages vous attendent : [cafards](/cafards/marolles-en-brie), [souris](/souris/marolles-en-brie), [puces](/puces/marolles-en-brie), [frelons](/destruction-nid-frelon/marolles-en-brie) ou, pour les pins et les chênes du jardin, [chenilles processionnaires](/chenilles-processionnaires/marolles-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '87,5 %', texte: 'de maisons parmi les logements de Marolles-en-Brie en 2023. L’enquête sur une file de fourmis s’y mène donc à deux endroits : dans la pièce envahie, puis le long du mur extérieur.', source: INSEE_MA },
    { valeur: '69,1 %', texte: 'des résidences principales achevées entre 1971 et 1990 : des pavillons dont les seuils, les dallages et les menuiseries d’origine arrivent à l’âge des petites fentes.', source: INSEE_MA },
    { valeur: '3 à 5 mm', texte: 'pour une ouvrière de la fourmi noire des jardins. À cette taille, un joint craquelé que vous ne remarquez même plus lui sert de portail.', source: WIKI_LASIUS },
    { valeur: '19 mm', texte: 'environ pour une reine charpentière, dont les ouvrières atteignent 7 à 15 mm. Croiser de si grosses fourmis dans la maison doit faire chercher un bois mouillé.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Marolles-en-Brie : cinq décors, du prieuré aux chemins entre les haies',
    intro: 'On passe vite, à Marolles, d’un mur de moellons à une pelouse tondue. Le bourg ancien s’est formé près d’un prieuré ; les pavillons sont venus bien plus tard, au milieu des arbres. Ces cinq vues montrent ce qu’un technicien regarde en arrivant, et pourquoi il ne commence pas toujours au même endroit.',
    zones: [
      {
        nom: 'Le bourg ancien et le château du Prieuré',
        texte: 'Vendu comme bien national à la Révolution, le **prieuré** Saint-Julien-de-Brioude est devenu un château, avec un canal et un abreuvoir creusés avant 1810 ; le presbytère voisin remonte à 1771 et un vieux **puits** subsiste dans la même rue. Des bâtiments de cet âge réunissent volets de bois, combles et gouttières anciennes. Pour la fourmi charpentière, tout dépend de l’eau : un appui de fenêtre sec ne lui sert à rien, le même appui sous une gouttière percée devient un logement. C’est donc en levant la tête que nous débutons.',
        photo: photoVille('marolles-en-brie', 'chateau-du-prieure.jpg', 'Le château du Prieuré à Marolles-en-Brie, toit d’ardoise et cheminée derrière une haie', 'Le **château du Prieuré**, volets de bois et toit d’ardoise : sur un bâti ancien, une gouttière défaillante compte plus que l’âge des murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Prieur%C3%A9_-_Marolles-en-Brie_(FR94)_-_2022-05-22_-_2.jpg'),
      },
      {
        nom: 'Les maisons en meulière et en brique',
        texte: 'Marolles n’est pas faite que de pavillons des années 1970 et 1980. Quelques maisons plus anciennes montrent la meulière et la brique, avec un soubassement de pierre et des soupiraux au ras de la chaussée. La **meulière** est une pierre pleine de creux ; que le mortier se délite, et la fourmi noire des jardins dispose d’un couloir abrité jusqu’à la cave ou au plancher du rez-de-chaussée. Un pied de mur garni de plantes masque ces départs de piste : il faut écarter le feuillage pour les voir.',
        photo: photoVille('marolles-en-brie', 'maison.jpg', 'Une maison ancienne en meulière et brique à Marolles-en-Brie', 'Une **maison en meulière et brique** : soupiraux, soubassement de pierre et plantes au pied du mur, trois détails que nous inspectons de près.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Marolles-en-Brie_(Val-de-Marne)_Maison_554.jpg'),
      },
      {
        nom: 'La route de Brie et ses murs de clôture',
        texte: 'De part et d’autre de la **route de Brie**, des murets de pierre retiennent la terre des jardins. Un mur qui adosse un talus reste tiède au soleil et frais à l’arrière : les colonies apprécient. Tant que la fourmilière vit dans la clôture, elle ne dérange personne. Le problème commence quand le même muret rejoint la façade ou le garage et conduit les ouvrières, à l’abri des regards, jusqu’à une ouverture. Nous coupons alors la route au point de jonction, sans toucher au reste du mur.',
        photo: photoVille('marolles-en-brie', 'route-brie.jpg', 'La route de Brie bordée de murs de pierre à Marolles-en-Brie', 'La **route de Brie** entre ses murets : une clôture qui touche la maison peut servir de chemin couvert aux ouvrières.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Brie_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le chemin de la Fontaine-Froide, sous les arbres',
        texte: 'Un long mur coiffé de verdure d’un côté, des arbres alignés sur l’herbe de l’autre : le **chemin de la Fontaine-Froide** porte un nom d’eau et donne une ombre épaisse. À l’ombre, le bois sèche lentement. Un portillon, une palissade ou un banc de jardin installés dans ces conditions restent humides des semaines après la pluie, et c’est un tel bois que la charpentière recherche. Un coup de tournevis dans le bas d’un poteau renseigne vite : si la pointe s’enfonce, la pièce est à remplacer, avec ou sans fourmis.',
        photo: photoVille('marolles-en-brie', 'chemin-de-la-fontaine-froide.jpg', 'Chemin de la Fontaine-Froide à Marolles-en-Brie, long mur de pierre et alignement d’arbres', 'Le **chemin de la Fontaine-Froide** et sa voûte de feuillage : portillons et palissades y sèchent mal, un point à surveiller pour la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Fontaine_Froide_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le chemin Vert, dans le dos des jardins',
        texte: 'Une bande d’herbe, une trace de pas au milieu, deux haies serrées : le **chemin Vert** résume la vie marollaise au contact du végétal. Dans ce genre de couloir, des colonies de plusieurs espèces voisinent sous l’herbe. Les traiter n’aurait ni sens ni effet durable. L’affaire se joue dans les derniers mètres, là où la pelouse privée touche la terrasse : une bordure dégagée, un joint souple sous la baie et une goutte de gel au bon endroit changent tout, sans rien répandre au jardin.',
        photo: photoVille('marolles-en-brie', 'chemin-vert.jpg', 'Le chemin Vert à Marolles-en-Brie, entre haies et arbres', 'Le **chemin Vert** entre ses deux haies : les fourmis y sont chez elles, notre travail commence au bord de votre terrasse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Vert_-_Marolles-en-Brie_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les fourmis de Marolles-en-Brie : quatre portraits',
    intro: 'La taille se lit en premier, la couleur ensuite, le lieu de la rencontre en dernier. Avec ces trois indices, un habitant attentif trouve en général la bonne fiche tout seul, et le traitement s’en trouve mieux ciblé.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Trois à cinq millimètres, une robe brun-noir, une démarche en file : voici la visiteuse classique des cuisines de plain-pied. Son nid rassemble **5 000 à 15 000** congénères, chiffre qui varie avec la saison, autour d’une seule mère capable de vivre **une vingtaine d’années**. Elle s’établit sous une dalle, un pot, une bordure de pelouse. Ce sont les liquides sucrés qui la mènent jusqu’à vos placards.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un pavillon marollais, sa route part de la terrasse et s’arrête au sucre.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'À peine **1,5 à 2,5 mm**, jaune pâle, elle passe pour une poussière qui bouge. Le jardin ne la concerne pas : elle habite à l’année des **bâtiments chauffés** : immeubles, hôpitaux, résidences. Marolles compte **12,4 %** d’appartements ; c’est de ce côté qu’on la cherchera, près des salles d’eau et des gaines, bien plus que dans une maison entourée de pelouse. Une bombe tue les passantes et laisse le nid ; un traitement au gel, accepté par les ouvrières, prend la colonie de l’intérieur.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : à Marolles-en-Brie, elle se cherche dans un petit immeuble chauffé, jamais au pied des arbres.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Impossible de la confondre : **7 à 15 mm** pour l’ouvrière, à peu près **19 mm** pour la reine. Elle ne se nourrit pas du bois, elle l’évide, et préfère une pièce **mouillée ou déjà gâtée**. Les ailés sortent surtout en **mai et juin**, avec des retardataires jusqu’en août. Dans une commune bordée de forêt, en voir une au jardin est banal ; trouver de la sciure sous une plinthe ne l’est pas.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : au bord de la forêt, sa présence dehors est banale ; dans une boiserie, elle dénonce une fuite.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé et trapue, elle vit sous les **pelouses**, les **dalles** et les **pavés**, et laisse de petits cônes de terre fine le long des allées. Un balai suffit à les effacer. Elle ne mérite un traitement que si sa galerie débouche sous un seuil et qu’on la retrouve sur le carrelage.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : des petits tas de terre dans l’allée du garage, et rien de plus tant qu’elle ne franchit pas la porte.' },
      },
    ],
  },
  local: {
    titre: 'Vivre avec les fourmis à Marolles-en-Brie : forêt, chevaux, golf et pavillons',
    paras: [
      'Le nom de la commune a deux explications, et les deux parlent de forêt. L’une y voit une **grande clairière**, l’autre un endroit fournissant du **bois de construction**. La forêt est restée. Faut-il pour autant craindre les arbres ? Non : les fourmis de votre cuisine viennent en général d’un nid bien plus proche, sous la terrasse, dans la pelouse ou contre le mur, et c’est là que porte le traitement.',
      'Le relevé météo le plus proche se fait à Mandres-les-Roses, à trois kilomètres : **11,9 °C** de moyenne et **698,3 mm** de pluie par an entre 1991 et 2020. Décembre y est le mois le plus arrosé, avec 70,5 mm. Un bois de façade mal protégé passe ainsi l’hiver mouillé et aborde le mois de mai, celui des vols de charpentières, dans l’état qu’elles attendent. L’automne est donc la bonne période pour repeindre, purger une gouttière ou surélever un poteau.',
      'Marolles possède un **centre équestre**, et son golf, étendu à 18 trous en 2015, occupe la vallée du Réveillon. Selleries, clubs-houses, vestiaires : ces lieux mêlent grandes surfaces d’herbe et coins où l’on grignote. L’université du Kentucky rappelle qu’en plein air les fourmis aèrent la terre et recyclent les débris. On ne traite pas une prairie ; on traite, au gel, la pièce où traînent les biscuits.',
      'Quatre résidences principales sur cinq (**80,6 %**) sont habitées par leur propriétaire. Cela simplifie bien des choses : celui qui voit les fourmis est aussi celui qui décide de refaire un joint, de tailler une haie ou de changer un seuil. Nos conseils sont pensés pour cela, avec des gestes à votre portée et, séparément, ce qui demande un artisan. Pour comprendre à qui vous avez affaire avant de nous écrire, lisez [la vie d’une colonie de fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Marolles-en-Brie (94440) : le déroulé d’une visite',
    etapes: [
      { t: 'Avant de venir : trois images', x: 'Sur WhatsApp, il nous faut l’insecte en gros plan à côté d’un centime, le trajet de la file, puis la façade vue du jardin. Avec cela, nous proposons une espèce et un montant. Le tarif débute à **120 € TTC** en appartement ; pour un pavillon, qui est ici le cas général, un devis gratuit est rédigé ([détail des tarifs](/tarifs/fourmis)).' },
      { t: 'En arrivant : le tour par l’extérieur', x: 'Terrasse, bas de baie, garage, cave, muret mitoyen : nous longeons la maison avant d’entrer. Puis nous reprenons la file dans l’autre sens, depuis la miette jusqu’au trou. Les deux recherches se rejoignent sur un point précis, et tout le traitement anti-fourmis s’organise autour de lui.' },
      { t: 'Au travail : le gel plutôt que le nuage', x: 'Des points de **gel appât professionnel** sont placés sur la route des ouvrières, dans une formule retenue pour leur espèce. Elles le transportent, le partagent avec les larves, et la reine finit par en recevoir : l’élimination de la colonie se fait depuis l’intérieur. Un nid que l’on peut atteindre, dans un poteau ou sous un pavé, est traité en plus. Le **Certibiocide** est détenu par chacun de nos techniciens.' },
      { t: 'En partant : une liste et une garantie', x: 'Vous gardez la liste des ouvertures bouchées et de celles qui restent à reprendre. L’amélioration se constate en général dès **48 h** ; l’extinction du nid peut, elle, s’étaler sur plusieurs semaines. Contrôle prévu, retour si besoin, couverture d’**un an**, et une attestation pour qui vous la réclame.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Marolles-en-Brie (94440) : cinq situations types en pavillon',
    cas: [
      { t: 'Le garage relié à la cuisine', x: 'Les ouvrières passent sous la porte basculante, suivent la plinthe derrière les vélos et gagnent la cuisine par la porte de communication. Inutile de traiter la cuisine seule. Le gel est placé au garage, au plus près de l’entrée, et un joint brosse en bas de porte ferme la voie.' },
      { t: 'La véranda des années 1980', x: 'Des grains de sciure se redéposent chaque semaine au même angle, et de grosses fourmis sortent à la tombée du jour. Le poteau d’angle prend l’eau par un solin fatigué. Nous traitons les galeries, puis vous confions la photo du défaut à montrer à un couvreur ou à un menuisier.' },
      { t: 'La terrasse sur lit de sable', x: 'Des dalles posées sur du sable, une vingtaine de petits cratères et une file qui vise la baie coulissante. Le rail de la baie est percé pour évacuer la pluie : c’est par là qu’elles montent. Appât au pied du rail, puis conseil pour regarnir les joints entre les dalles.' },
      { t: 'La sellerie ou le club-house', x: 'Un pot de miel, des biscuits, un évier : dans un local de loisirs au milieu des prés, il n’en faut pas plus. L’intervention se fait en dehors des cours et des compétitions, avec un gel placé derrière le mobilier et une consigne simple affichée pour les adhérents.' },
      { t: 'Le salon et ses fourmis ailées un matin de mai', x: 'Une trentaine d’ailés se cognent à la vitre du séjour alors que les fenêtres sont restées fermées. Le nid est donc derrière une cloison ou sous le plancher. Gardez-en deux dans un pot, passez l’aspirateur sur les autres : nous cherchons ensuite la fente de sortie et l’espèce.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Marolles-en-Brie : la facture, côté propriétaire et côté locataire',
    paras: [
      'Dans huit cas sur dix, la question ne se pose pas : à Marolles, celui qui habite la maison la possède, et il finance l’intervention. Le devis détaille ce qui est fait dedans et dehors, de sorte que vous choisissiez en connaissance de cause, par exemple en remettant à plus tard une dépendance qui ne gêne personne.',
      'En location, un texte sert de boussole : l’article 6 de la loi du 6 juillet 1989, qui exige un logement **décent**. Service-public.fr précise qu’il ne doit abriter ni nuisibles ni parasites. Des fourmis déjà là le jour de l’état des lieux, ou attirées par une menuiserie pourrie, sont l’affaire du **propriétaire**. Une file née d’une négligence en cours de bail revient plutôt à l’occupant. Dans le doute, une lettre et des photos datées évitent bien des discussions.',
      'Reste le petit nombre de résidences : **11,9 %** des résidences principales y sont louées en HLM. Si plusieurs voisins voient les mêmes fourmis, c’est au **bailleur** ou au **syndic** de commander le traitement, et la part des espaces communs peut être récupérée sur les charges. Un commerce de bouche suit une autre règle, le règlement (CE) 852/2004, qui lui demande de maîtriser les nuisibles. Notre guide [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque situation.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement des fourmis dans un pavillon de Marolles-en-Brie ?', a: 'Un pavillon se chiffre sur devis, gratuitement, car une cuisine envahie et une terrasse de cinquante dalles ne demandent pas le même travail. Le seul prix de départ affiché concerne l’appartement : **dès 120 € TTC**. Voir [le prix d’un traitement des fourmis](/tarifs/fourmis).' },
    { q: 'La forêt de Notre-Dame envoie-t-elle ses fourmis dans nos maisons ?', a: 'En général non : les ouvrières que vous voyez habitent votre terrain, ou celui du voisin. C’est là que se décide le traitement. La proximité des arbres joue autrement : elle garde les bois de jardin à l’ombre et à l’humidité, ce qui plaît à la charpentière.' },
    { q: 'Notre maison date de 1978 et n’avait jamais eu de fourmis : pourquoi maintenant ?', a: 'Parce qu’un détail a changé. Une dalle s’est affaissée, un silicone a séché, un massif a grandi contre le mur. Près de sept résidences marollaises sur dix ont été bâties entre 1971 et 1990 et arrivent à cet âge. Trouver le détail fait partie de la visite.' },
    { q: 'Les fourmis passent par le garage : faut-il le traiter aussi ?', a: 'C’est même là qu’il faut agir d’abord. Le garage est la pièce la moins étanche d’un pavillon : grande porte, sol brut, passage de câbles. Un appât posé à cet endroit coupe la file avant la cuisine. Sacs de graines et croquettes doivent y être fermés.' },
    { q: 'Des petits tas de terre apparaissent dans mon allée pavée à Marolles : est-ce grave ?', a: 'Non. La fourmi des gazons rejette ainsi le sable de ses galeries. Balayez et regarnissez les joints. Prévenez-nous seulement si un cône se forme à l’intérieur, au bord d’une plinthe ou dans une véranda.' },
    { q: 'Au bord du Réveillon, le sol est humide : les fourmis charpentières y sont-elles plus présentes ?', a: 'Aucun relevé ne permet de l’affirmer. Ce que l’on sait, c’est qu’elles exigent un bois mouillé ou abîmé. Dans une vallée, un poteau planté en terre, un ponton ou une cabane se dégradent plus vite : c’est l’état de ces pièces qu’il faut suivre, pas la rivière.' },
    { q: 'Le centre équestre ou le golf peuvent-ils vous confier leurs locaux ?', a: 'Oui : sellerie, accueil, vestiaires, cuisine de club-house. Nous fixons l’heure avec le responsable, évitons toute pulvérisation près des chevaux et de leur nourriture, et laissons une fiche indiquant les emplacements du gel.' },
    { q: 'Intervenez-vous dans les écoles des Buissons et de la Forêt ?', a: 'Nous le pouvons, à la demande de la commune ou de la direction, un mercredi, un soir ou pendant les vacances. Dans une classe, seul le gel est employé, à un endroit que les élèves ne peuvent atteindre, et chaque point posé figure sur le plan remis à l’école.' },
    { q: 'J’ai une grange ou une dépendance ancienne dans le bourg : que vérifier ?', a: 'Le bas des poteaux, l’about des poutres dans le mur et tout ce qui se trouve sous une tuile cassée. Tapez le bois : un son creux et de la sciure claire au sol justifient un appel. Une poutre sèche, même très vieille, n’intéresse pas la charpentière.' },
    { q: 'Le lierre du mur de clôture attire-t-il les fourmis chez moi ?', a: 'Il ne les attire pas, il les cache et les transporte. L’université de Californie recommande de tenir la végétation à l’écart des bâtiments. Laissez donc le lierre sur la clôture si vous l’aimez, mais interrompez-le avant qu’il ne touche la maison.' },
    { q: 'Je suis locataire d’un appartement à Marolles et mes voisins ont aussi des fourmis : que faire ?', a: 'Notez à plusieurs les dates et les pièces concernées, puis adressez un courrier unique au bailleur ou au syndic. Joignez une photo de près : si la fourmi est minuscule et jaunâtre, l’immeuble entier doit être examiné, et pas seulement votre palier.' },
    { q: 'Une urgence un dimanche à Marolles-en-Brie : qui appeler ?', a: 'Le **07 68 07 72 19**. La ligne et WhatsApp fonctionnent aussi le week-end. Dites-nous d’emblée s’il y a un nourrisson, une personne alitée ou un commerce concerné : l’ordre des visites en tient compte.' },
    { q: 'Pourquoi les insecticides en aérosol aggravent-ils parfois la situation ?', a: 'Ils tuent celles qui marchent et laissent la pondeuse au chaud, explique l’université de Californie. De plus, le produit resté sur le trajet détourne les ouvrières du gel que nous y posons, et le traitement perd du temps.' },
    { q: 'Je vois davantage de fourmis le lendemain de votre passage : est-ce normal ?', a: 'Oui, et c’est encourageant. Les ouvrières se recrutent entre elles pour exploiter l’appât. La baisse suit, en général visible sous **48 h**, puis nette entre cinq et dix jours selon l’université de Californie. Laissez-les travailler pour nous.' },
    { q: 'Peut-on laver le sol après l’intervention ?', a: 'Le centre de la pièce, oui. Évitez les plinthes, les seuils et les coins où se trouvent les points de gel, que nous vous montrons avant de partir. Un plan de travail se nettoie à l’eau, sans javel ni vinaigre sur la piste.' },
    { q: 'Mon chien dort dans la cuisine : le gel pose-t-il problème ?', a: 'Dites-le-nous au téléphone. Les points sont alors logés dans des fentes, derrière une plinthe de meuble ou dans un boîtier clos, et la gamelle est déplacée le temps du traitement. Aucune surface où l’animal se couche ne reçoit de produit.' },
    { q: 'Comment savoir si le bois de ma véranda abrite un nid ?', a: 'Observez le soir, lampe à la main. Des fourmis de plus de sept millimètres qui entrent et sortent d’une fente, de la sciure mêlée de débris dessous : les deux signes ensemble ne trompent guère. Notre [outil d’identification](/identifier-nuisible) aide à écarter termites et vrillettes.' },
    { q: 'Que se passe-t-il si les fourmis reviennent six mois plus tard ?', a: 'Vous nous appelez. La garantie d’un an couvre la même espèce dans les pièces traitées : nous revenons, cherchons le nouvel accès et complétons. Elle suppose que le gel n’ait pas été aspergé d’insecticide entre-temps.' },
    { q: 'Allez-vous dans les villes autour de Marolles-en-Brie ?', a: 'Oui, dans les quatre communes qui la touchent : [Sucy-en-Brie](/fourmis/sucy-en-brie) au nord, [Santeny](/fourmis/santeny) à l’est, [Villecresnes](/fourmis/villecresnes) au sud et [Boissy-Saint-Léger](/fourmis/boissy-saint-leger) à l’ouest. La méthode employée est la même que sur notre page [service anti-fourmis](/services/fourmis).' },
    { q: 'Que faut-il préparer pour obtenir un devis rapidement ?', a: 'Une photo de la fourmi, une de la file, une de la façade, et la surface approximative de la terrasse. Envoyez le tout sur WhatsApp au **07 68 07 72 19**. La réponse est écrite, gratuite, et vous restez libre de ne pas donner suite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_MA,
    WIKI_MA,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Marolles-en-Brie (94440) : ce qu’il faut retenir',
      points: [
        '**Le lieu** : une commune de maisons entre forêt et rivière, où la file vient presque à coup sûr du terrain.',
        '**Le suspect** : la fourmi noire des jardins d’abord, la charpentière dès qu’un bois est mouillé.',
        '**Le geste à éviter** : la bombe, qui épargne le nid et gêne l’appât.',
        '**La méthode** : un gel choisi pour l’espèce, porté au nid par les ouvrières.',
        '**Le prix** : traitement à partir de 120 € TTC pour un appartement, devis offert pour un pavillon ([voir les tarifs](/tarifs/fourmis)).',
        '**La suite** : contrôle, garantie d’un an, attestation sur demande.',
        '**Le contact** : 07 68 07 72 19, sept jours sur sept, soirées incluses.',
      ],
    },
    barometre: 'Chaque nombre affiché ci-dessus renvoie à sa source : Insee pour les logements, encyclopédie pour la biologie, universités pour l’effet des appâts. Notre dossier photo sur [les fourmis de la région](/fourmis) complète ces repères.',
    interventionNote: 'Vous voulez connaître le protocole dans le détail, produits et délais compris ? Il est décrit sur la page [service fourmis](/services/fourmis). Un doute sur l’insecte lui-même se lève avec [l’outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Nos outils de traitement anti-fourmis à Marolles-en-Brie, et quand nous les employons',
      intro: 'Un pavillon de 1980, une maison en meulière et un appartement chauffé n’appellent pas la même trousse. Voici ce que nous sortons du véhicule, et pour quel motif.',
      items: [
        { t: 'La lampe et le miroir', x: 'Avant tout produit. Derrière un lave-vaisselle ou sous un rail de baie, ils montrent l’orifice que la file emprunte. Une recherche soignée vaut mieux qu’un traitement à l’aveugle.' },
        { t: 'Le gel appât', x: 'Notre outil principal, décliné en recettes sucrées ou protéinées selon l’espèce et la période. Quelques points suffisent, placés sur la route et jamais au hasard.' },
        { t: 'Le traitement localisé du nid', x: 'Réservé aux fourmilières que l’on touche du doigt : poteau de pergola, dessous de pavé, angle de véranda. Un technicien titulaire du **Certibiocide** l’applique, dans la cavité et nulle part ailleurs.' },
        { t: 'Le mastic et le joint', x: 'L’université du Kentucky conseille de fermer seuils, fenêtres et passages de câbles après avoir remonté la piste. Nous faisons les petits rebouchages et signalons les gros.' },
        { t: 'Le sécateur et la gouttière', x: 'Ceux-là sont à vous. Une branche qui touche le toit, un paillis collé au crépi, une descente d’eau bouchée : trois défauts à corriger vous-même. L’université de Californie insiste sur la végétation et le paillage, à tenir loin des murs.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir une société de désinsectisation pour des fourmis à Marolles-en-Brie : nos arguments',
      items: [
        { t: 'Un avis avant une vente', x: 'Si vos fourmis restent sur la pelouse, nous vous le disons : aucun traitement n’est nécessaire.' },
        { t: 'Un montant écrit', x: 'Le devis précise les pièces, les extérieurs et ce qui n’est pas compris.' },
        { t: 'Une formation vérifiable', x: 'Le Certibiocide est exigé pour nos produits : demandez à le voir.' },
        { t: 'Un regard de bricoleur', x: 'Joints, seuils, gouttières : la cause compte autant que l’insecte.' },
        { t: 'Une discrétion possible', x: 'Véhicule sans marquage si vous préférez que la rue n’en sache rien.' },
        { t: 'Une année de recul', x: 'La garantie couvre un cycle complet, printemps des essaimages compris.' },
      ],
    },
    attente: {
      titre: 'Le technicien arrive bientôt à Marolles-en-Brie : comment l’aider',
      faire: [
        'Laisser la **file en place**, même si elle agace.',
        'Marquer l’**orifice** d’un morceau de ruban adhésif.',
        'Dégager l’accès à la **plinthe** et au bas de la baie.',
        'Mettre **sirops, fruits et compotes** au réfrigérateur.',
        'Prévenir si un **voisin mitoyen** en voit aussi.',
      ],
      eviter: [
        'Verser de l’**eau bouillante** sur la terrasse.',
        'Saupoudrer du **talc ou de la craie** sur le trajet.',
        'Vider un **aérosol** dans la fente.',
        'Couler du **silicone** sur l’entrée avant la pose du gel.',
        'Arracher la **boiserie** suspecte : elle nous renseigne.',
      ],
      note: 'La cuisine est touchée et la visite est prévue demain ? Quelques gestes de rangement sont expliqués dans [fourmis dans la cuisine, que faire](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Trois éléments font varier un devis à Marolles-en-Brie : l’espèce, car une charpentière demande plus de recherche qu’une fourmi de terrasse, le nombre d’accès à traiter, et la présence d’annexes (garage, véranda, cabane, dépendance).',
    garantie: {
      titre: 'Un an de garantie contre les fourmis à Marolles-en-Brie : comment elle fonctionne',
      paras: [
        'Un jardin en lisière ne sera jamais vide de fourmis, et nous ne vous le promettrons pas. Notre engagement porte sur la maison : si l’espèce traitée revient dans les pièces notées sur le compte rendu avant le premier anniversaire de l’intervention, nous reprenons le dossier.',
        'Deux choses la mettent en échec : un insecticide pulvérisé sur l’appât, et une cause laissée en l’état, comme un poteau pourri que l’on nous avait vu signaler. Conservez donc le compte rendu ; il indique ce qui a été réglé par nous et ce qui reste à faire de votre côté.',
      ],
    },
    pros: {
      titre: 'Écoles, club-house, résidences de Marolles-en-Brie : traiter sans déranger',
      intro: 'Dans un lieu qui reçoit du public, la difficulté n’est pas la fourmi mais l’agenda. Nous bâtissons le nôtre à partir du vôtre.',
      items: [
        { t: 'Lieux de loisirs', x: 'Passage entre deux séances, gel derrière le mobilier, affichette pour rappeler de fermer les denrées.' },
        { t: 'Groupes scolaires', x: 'Vacances ou mercredi, aucun brouillard insecticide, plan des emplacements confié à la direction.' },
        { t: 'Gestionnaires de résidences', x: 'Recensement des étages touchés, traitement des logements signalés, puis un seul rapport pour l’ensemble.' },
        { t: 'Métiers de bouche', x: 'Après le service, à distance des plans de travail, avec un justificatif utile au titre du règlement (CE) 852/2004. Notre exterminateur peut venir en voiture banalisée.' },
      ],
    },
    prevention: {
      titre: 'Marolles-en-Brie : le calendrier d’une maison sans fourmis',
      items: [
        { t: 'En février', x: 'Passez un doigt sur les joints des baies et des seuils. Celui qui s’effrite se remplace avant les beaux jours.' },
        { t: 'En avril', x: 'Repoussez paillis et pots à une largeur de main des murs, et gardez cette bande nue.' },
        { t: 'En mai et juin', x: 'Guettez les ailés et la sciure : c’est la saison où une charpentière se trahit.' },
        { t: 'En été', x: 'Repas dehors oblige, rincez la table et le barbecue le soir même : pas de reste sucré, pas de file au matin.' },
        { t: 'En automne', x: 'Videz les gouttières pleines de feuilles et rangez les bûches loin de la façade, sur des cales.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Marolles-en-Brie (94440) : quand il ne faut pas attendre lundi',
      paras: [
        'Toutes les files ne sont pas des **urgences**. En voici trois qui le sont : des fourmis dans un lit d’enfant ou de malade, un essaim d’ailés qui sort du plafond, une cuisine professionnelle touchée avant un contrôle. Dites-le au début de l’appel, et la visite est placée en tête, dimanche et soirée compris.',
        'Notre **exterminateur** part de Saint-Maurice avec les gels des quatre espèces, si bien que l’identification sur place suffit pour commencer. Un seul numéro, le **07 68 07 72 19**, pour parler à quelqu’un ou envoyer vos images.',
      ],
    },
    mairieNote: 'La mairie n’intervient pas dans une maison privée. Contactez-la pour des fourmis dans une école ou un bâtiment communal de Marolles-en-Brie, ou lorsqu’un logement loué devient insalubre malgré vos courriers au bailleur.',
  },
}

export default fiche
