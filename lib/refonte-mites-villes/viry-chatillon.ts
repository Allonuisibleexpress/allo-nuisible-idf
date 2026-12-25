// Mites à Viry-Châtillon (25/12/2026). Angle : la Morte Rivière. Ce bras de l’Orge s’appelle « morte » et coule pourtant jusqu’à la Seine : devant un trou, un cocon, un papillon sec, la question est toujours « foyer actif ou trace ancienne ? ». La page apprend à trancher.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/viry-chatillon.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91687', 'Viry-Châtillon')
const INSEE = { label: 'Insee, dossier complet, Viry-Châtillon (91687) : logements et ménages en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91687' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'À Viry-Châtillon, la Morte Rivière porte mal son nom : elle traverse le centre et rejoint bel et bien la Seine. Méfiez-vous de même d’un cocon immobile, d’un papillon sec ou d’un trou que l’on croit ancien. Le foyer de mites est-il éteint, ou seulement discret ? Nous le vérifions, et nous traitons s’il vit encore.',
  societe: {
    titre: 'Société de désinsectisation à Viry-Châtillon (91170) : le foyer est-il encore vivant ?',
    paras: [
      'Un gilet percé peut dater de l’an dernier. Trois ailes sur un rebord de fenêtre aussi. À l’opposé, une penderie silencieuse abrite parfois des larves en plein repas. Le travail d’une **société de désinsectisation** ne consiste donc pas à traiter tout ce qui ressemble à des mites, mais à répondre d’abord à une question simple : est-ce que cela continue ? Une **larve qui bouge**, une soie posée depuis le dernier ménage, un paquet qui se feutre : voilà des réponses.',
      'La commune loge **30 838 habitants** sur **6,12 km²** seulement (Insee). **69,4 %** des logements y sont des appartements, **29,2 %** des maisons. L’Insee y recense aussi **1 676 logements vacants** : quand l’un d’eux retrouve un occupant, les placards livrent des traces dont personne ne connaît l’âge. Faut-il nettoyer, faut-il traiter ? La différence se joue sur quelques indices, et nous allons les passer en revue.',
      'L’A86 puis l’A6 amènent nos techniciens **Certibiocide** depuis Saint-Maurice, en semaine comme le dimanche, sans majoration. Avant de conclure à des mites, ils écartent d’autres hôtes. De petites taches et des insectes bruns derrière le réfrigérateur relèvent des [cafards à Viry-Châtillon](/cafards/viry-chatillon), et un sachet rongé entouré de crottes noires des [souris à Viry-Châtillon](/souris/viry-chatillon).',
    ],
  },
  chiffres: [
    { valeur: '1 676', texte: 'logements vacants à Viry-Châtillon en 2023 sur 15 053 : à la reprise, un cocon dans un placard vide demande un contrôle avant d’y ranger quoi que ce soit.', source: INSEE },
    { valeur: '33,5 %', texte: 'des résidences principales ont été achevées entre 1971 et 1990. Leurs placards ont servi à plusieurs occupants, et les traces s’y superposent.', source: INSEE },
    { valeur: '30 à 300 jours', texte: 'pour un cycle de mite alimentaire. Un mois sans papillon ne prouve donc pas que le foyer est éteint.', source: WIKI_EN_PLODIA },
    { valeur: '2 ans', texte: 'au plus long pour le cycle de la mite des vêtements : une armoire calme depuis Noël dernier peut encore être habitée.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Viry-Châtillon : traces anciennes ou foyer actif, quartier par quartier',
    intro: 'La ville se divise en cinq quartiers, séparés par un coteau, une autoroute et deux bras de rivière. Dans chacun, un type de logement laisse un type de trace. Nous vous disons laquelle prendre au sérieux.',
    zones: [
      {
        nom: 'Le centre-ville, le long de la Morte Rivière',
        texte: 'Un barrage partage l’Orge, et l’un des bras entre dans la ville sous le nom de **Morte Rivière**. Près du vieux lavoir, des maisons anciennes ont une cave, un grenier, un placard sous l’escalier. On peut y tomber sur un châle criblé de trous et tout à fait sec. Avant de le jeter, nous examinons ses voisins et le bois autour : une seule **larve vivante** suffit à faire passer l’affaire du souvenir au traitement.',
        photo: photoVille('viry-chatillon', 'lavoir-5530.jpg', 'Auvent et bassin de pierre du vieux lavoir de Viry-Châtillon', 'Le **lavoir** de Viry-Châtillon : un lainage se lave avant d’être rangé, puis attend la saison suivante dans une housse étanche.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Viry-Chatillon_IMG_5530.jpg'),
      },
      {
        nom: 'Port-Aviation et ses pavillons',
        texte: 'En 1909, ce terrain accueillit le premier aérodrome organisé du monde. Loti dans l’entre-deux-guerres, **Port-Aviation** est devenu un vaste quartier de maisons. Quand le garage n’a pas été vidé depuis des années, tout y paraît figé. Or un sac de graines pour oiseaux n’est jamais figé si des larves s’y nourrissent. Secouez-le doucement au-dessus d’un plateau clair : ce qui rampe est bien vivant.',
        photo: photoVille('viry-chatillon', 'allee-lilas.jpg', 'Une allée de pavillons courbe et verdoyante, à Viry-Châtillon', 'Des **pavillons** à Viry-Châtillon : au garage, un sac de graines oublié peut entretenir un foyer que l’on croyait éteint.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Allée_Lilas_-_Viry-Châtillon_(FR91)_-_2024-04-20_-_1.jpg'),
      },
      {
        nom: 'Les Coteaux de l’Orge',
        texte: 'Barres et tours se partagent la pente. Un appartement se vide, un autre se remplit, et les étagères restent. Le nouvel occupant découvre des **cocons** sous une tablette. Vides ou pleins ? À l’œil, il est difficile de le dire. Nous les retirons tous, nous traitons les perçages et un piège indique, dans les semaines qui suivent, si des mâles en sortaient encore.',
        photo: photoVille('viry-chatillon', 'orge-2024-3.jpg', 'Maisons et rives de béton de part et d’autre de l’Orge, à Viry-Châtillon', 'L’**Orge** à Viry-Châtillon : comme son bras « mort », un placard vide peut cacher de l’activité.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Orge_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2024-04-20_-_3.jpg'),
      },
      {
        nom: 'Le Plateau et la Grande Borne',
        texte: 'Au-dessus du coteau, un moulin à vent rappelle les céréales d’autrefois. Autour, des pavillons et une petite partie de la **Grande Borne**, partagée avec Grigny. Dans un immeuble, l’activité d’un foyer se mesure à plusieurs : si deux ou trois cuisines signalent des **papillons la même semaine**, il ne s’agit pas de restes. Le bailleur gagne à organiser un contrôle groupé avant que chacun ne traite dans son coin.',
        photo: photoVille('viry-chatillon', 'moulin-2023.jpg', 'Moulin à vent au milieu des arbustes, sur le plateau de Viry-Châtillon', 'Le **moulin** du Plateau : la farine et la semoule restent les premières denrées à ouvrir quand une mite de cuisine apparaît.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Mathurins_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Châtillon et le bord de Seine',
        texte: 'Ancien village rattaché à Viry en **1790**, Châtillon mêle pavillons, résidences au bord du fleuve et commerces le long de la nationale 7. Un logement fermé une partie de l’année donne une fausse impression de calme : personne ne voit voler ce qui vole. Au retour, regardez les rebords de fenêtre. Des insectes morts en nombre disent que quelque chose, à l’intérieur, a continué de **nourrir des larves**.',
        photo: photoVille('viry-chatillon', 'seine-2024.jpg', 'La Seine et sa rive boisée sous les nuages, à Viry-Châtillon', 'La **Seine** à Châtillon : dans un logement resté fermé, on compte les papillons sur les rebords de fenêtre au retour.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2024-04-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Viry-Châtillon : lire l’insecte, puis juger si le foyer vit encore',
    intro: 'Quatre images, et pour chacune deux questions : quelle espèce, et depuis quand ? La première se règle avec les ailes. La seconde demande de regarder autour. Vos photos nous parviennent par WhatsApp et nous vous donnons notre avis gratuitement.',
    items: [
      {
        nom: 'Une pyrale vivante, signe d’un cycle en cours',
        texte: 'Aile **gris clair** à la base, **cuivrée** au bout : c’est la mite alimentaire. Vivante, elle vient d’un cocon ouvert depuis peu, dans une pièce à **20 °C** environ. Elle est adulte et ne mange rien de vos réserves, mais une femelle peut déposer **100 à 300 œufs**. Une seule justifie l’ouverture des paquets le soir même.',
        photo: { ...PH_PYRALE, legende: 'Une **pyrale en vie** : son cycle vient de s’achever quelque part dans le logement ou tout près.' },
      },
      {
        nom: 'Une pyrale morte, preuve sans date',
        texte: 'Elle peut avoir trois jours ou trois saisons. L’insecte seul ne permet pas de choisir. Nettoyez l’endroit, notez la date, et repassez une semaine plus tard. De **nouveaux corps** au même endroit parlent d’un foyer en activité. Rien de neuf, des paquets sains, aucune soie : l’histoire est peut-être terminée, et vous aurez évité une dépense.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** ne donne pas la date : c’est l’apparition d’une deuxième, après nettoyage, qui renseigne.' },
      },
      {
        nom: 'La mite des vêtements, discrète même en pleine activité',
        texte: 'Ici, l’absence de vol ne rassure pas. L’insecte, **doré**, de **7 à 10 mm**, évite la lumière et reste près de son lainage. Les larves, elles, restent dans la fibre. Une penderie peut donc être très occupée et paraître déserte. Cherchez des fourreaux, des grains récents, un petit papillon qui s’esquive quand vous écartez deux manteaux.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** se montre peu : son silence n’est pas la preuve de son absence.' },
      },
      {
        nom: 'Un trou dans la laine, ancien ou récent',
        texte: 'Le trou seul ne dit pas son âge. Brossez le vêtement au-dessus d’un papier clair, puis enfermez-le dans un sac transparent. Si des **crottes de la couleur du tissu** ou des fils réapparaissent, les larves sont encore là. Si vous trouvez de petites mues poilues et aucune soie, l’auteur est un **anthrène**, et la recherche change de cible.',
        photo: { ...PH_DEGATS, legende: 'De la **laine perforée** et des crottes : après un brossage, l’apparition de nouveaux grains trahit une attaque en cours.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un foyer de mites que l’on croit mort se réveille',
    paras: [
      'Parce que l’on confond **calme et fin**. Entre deux générations, la mite alimentaire disparaît de la vue : les adultes sont morts, les œufs éclosent, les larves mangent au fond d’un sachet. L’accalmie peut durer des semaines. Puis les papillons sortent, et l’on pense à une nouvelle invasion, alors que c’est la même. Le bon réflexe consiste à profiter du calme pour ouvrir chaque paquet, au lieu d’y voir une victoire.',
      'Parce que l’on regarde **au mauvais endroit**. Un placard récuré n’a plus rien à dire. Les cocons sont dans l’angle du plafond, sous la tablette, derrière la charnière, et la réserve de secours dans la gamelle ou le sac de croquettes. Dans une chambre, l’attention se porte sur les cintres pendant que le dessous du tapis nourrit la génération suivante. Un foyer déplacé n’est pas un foyer éteint, et le traitement doit suivre l’insecte.',
      'Parce que certains objets **dorment avec leurs habitants**. Un tapis à la cave, un manteau de fourrure sous plastique, un chapeau dans son carton, un nid abandonné dans la toiture : tant qu’il reste de la matière à manger et du calme, rien ne presse la larve. Près d’un ménage castelvirois sur deux, **49,9 %** selon l’Insee, vit dans le même logement depuis dix ans ou plus. Cela laisse le temps à un carton de se faire oublier.',
      'Enfin, parce que l’on se fie aux **apparences** d’un remède. Une odeur de cèdre, un aérosol, une plaquette suspendue à la tringle donnent le sentiment d’avoir agi. L’université du Kentucky juge le cèdre rarement efficace et rappelle que la destruction des papillons ne résout rien. Seuls le retrait de la source, puis un traitement des cachettes, mettent un terme au cycle.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Viry-Châtillon (91170) : constater, réveiller, éteindre, confirmer',
    etapes: [
      { t: 'Constater', x: 'Vous photographiez les traces, nous donnons un premier avis : mite alimentaire, mite des vêtements, autre insecte ou simple souvenir. Si une intervention se justifie, le prix suit : **dès 120 € TTC** pour une pièce, devis gratuit pour un logement complet ou une activité ([détail des prix](/tarifs/mites)).' },
      { t: 'Réveiller les indices', x: 'Sur place, on ouvre, on soulève, on éclaire en lumière rasante. Le technicien cherche du vivant : larve, soie fraîche, denrée qui se feutre. Il distingue ce qui appartient au passé de ce qui alimente encore l’infestation, et vous montre l’un et l’autre.' },
      { t: 'Éteindre le foyer', x: 'La source sort du logement ou part en soin. Viennent l’**aspiration**, la **vapeur sèche** sur les supports compatibles, le **froid** pour une matière fragile. Si des larves se sont réparties dans les fentes, un **insecticide ciblé** les y attend. Il ne touche ni vos repas, ni vos habits, ni vos draps.' },
      { t: 'Confirmer l’extinction', x: 'Nettoyer toutes les vieilles traces a un intérêt : la moindre nouveauté se verra. Des **pièges à phéromones** complètent cette surveillance. La **garantie d’un an** prévoit une nouvelle intervention si besoin, et l’attestation est remise à qui la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Viry-Châtillon (91170) : cinq cas types, actifs ou éteints',
    cas: [
      { t: 'Le logement repris après une longue vacance', x: 'Appartement vide, cuisine nue, cinq cocons sous une étagère. Imaginons que le nouveau locataire hésite à déballer. Nous retirons les cocons, traitons les perçages et posons un piège. S’il reste vide, la cuisine s’installe. S’il se garnit, la source se cherche dans les parois ou chez le voisin.' },
      { t: 'La veste de laine découverte au fond d’une malle', x: 'Trouée, mais depuis quand ? Dans cette situation type, la malle est vidée sur un drap clair. Des larves apparaissent dans la doublure d’un second vêtement. L’affaire est donc en cours : nettoyage à sec ou froid pour les textiles, aspiration et vapeur pour la malle et le sol qu’elle occupait.' },
      { t: 'Le retour de deux mois d’absence', x: 'Une douzaine de papillons secs sur l’appui de fenêtre, et un encore vivant près de l’évier. On ouvre le placard : un paquet de riz complet s’est transformé en bloc. Il part dans un sac noué, ses voisins sont examinés, les angles du plafond sont débarrassés de leurs cocons, et le meuble est traité.' },
      { t: 'La fausse alerte du grenier', x: 'Prenons un tapis abîmé, sans soie ni larve, avec quelques mues velues en bordure. Rien n’indique une mite. Nous orientons alors la recherche vers l’anthrène ou vers des dégâts anciens, et nous proposons un contrôle plutôt qu’un traitement complet. Autant le savoir avant de s’engager.' },
      { t: 'Le commerce qui rouvre une réserve', x: 'Une arrière-boutique peu utilisée, des cartons de légumes secs et de thé restés là. Avant de réapprovisionner, on ouvre l’ancien stock. S’il est atteint, nous l’écartons, nous traitons rayonnages et fissures, et les pièges doivent être restés muets avant l’arrivée de la marchandise neuve. Sur devis, aux heures de fermeture.' },
    ],
  },
  quiPaie: {
    titre: 'Traces anciennes, foyer récent : qui paie le traitement des mites à Viry-Châtillon ?',
    paras: [
      'La date compte aussi pour la facture. Un foyer né **pendant** l’occupation, d’un paquet acheté ou d’un lainage mal rangé, incombe d’ordinaire à celui qui habite les lieux. À Viry-Châtillon, c’est la situation des **52,6 %** de ménages propriétaires comme celle des locataires (Insee).',
      'Un foyer né **avant** l’entrée dans les lieux change de payeur. La loi du 6 juillet 1989 impose, à l’article 6, la remise d’un logement décent où ne prolifèrent ni espèces nuisibles ni parasites. D’où l’importance de l’état des lieux : photographiez l’intérieur des placards vides, tablettes retournées, et adressez vos remarques par écrit au bailleur sans laisser passer les premières semaines.',
      'Un foyer **hors de chez vous**, dans un comble, une cave ou un local commun, relève du syndic ou de l’organisme bailleur. Les frais de désinsectisation des communs s’ajoutent ensuite aux charges récupérables. L’attestation que nous établissons décrit ce qui était actif le jour de la visite, un élément précieux en cas de désaccord ([location, copropriété : la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À quel prix traitez-vous les mites à Viry-Châtillon ?', a: 'Le tarif de base est de **120 € TTC**, pour une cuisine ou une penderie. Nous établissons un devis sans frais lorsque plusieurs pièces, une cave ou un commerce sont concernés. Toutes les précisions figurent dans nos [tarifs contre les mites](/tarifs/mites).' },
    { q: 'Comment savoir si une infestation de mites est encore active ?', a: 'Photographiez les traces, nettoyez-les entièrement, puis revenez au même endroit la semaine suivante. Un nouveau fil, un nouveau grain, un papillon ou une larve : c’est actif, et un traitement se justifie. L’absence de nouveauté rassure pour la cuisine ; pour la laine, prolongez l’observation, car le cycle est bien plus lent.' },
    { q: 'J’emménage aux Coteaux de l’Orge et je vois des cocons dans un placard vide : que faire ?', a: 'Laissez vos cartons fermés, prenez des photos et prévenez le bailleur. Un cocon vide ne présente plus d’intérêt, un cocon plein donnera un papillon. Comme rien ne les distingue facilement, on les aspire tous et l’on contrôle les trous de fixation.' },
    { q: 'Mon pavillon de Port-Aviation a un grenier que personne n’ouvre : faut-il s’en méfier ?', a: 'Oui, s’il contient de la laine, des plumes ou du feutre. Montez avec une lampe et regardez l’envers des tapis, le fond des boîtes, les abords de la toiture où un nid a pu être abandonné. Un grenier vide de textiles animaux présente peu d’attrait.' },
    { q: 'La Morte Rivière et le lac attirent-ils des mites dans les logements ?', a: 'Rien ne permet de l’affirmer. Un papillon entré depuis la berge n’est pas forcément une mite, et une photo le dira. Les mites dépendent de ce qui se trouve à l’intérieur : un aliment sec mal fermé, un lainage au repos. C’est là que nous cherchons.' },
    { q: 'À la Grande Borne, plusieurs voisins ont des papillons : qui peut agir ?', a: 'Le bailleur, une fois informé. Regroupez les signalements avec la date, l’adresse du hall et une photo par logement. En parallèle, chacun vérifie ses denrées. Une visite commune permet de situer le foyer actif et d’éviter des traitements isolés qui se succèdent.' },
    { q: 'Je rouvre un logement resté fermé près de la Seine : que contrôler en premier ?', a: 'Les rebords de fenêtre, les luminaires, puis les placards de cuisine. Comptez les insectes morts, cherchez-en un vivant. Ouvrez tout ce qui est sec : riz, pâtes, thé, épices. Terminez par les couvertures, les tapis et la penderie, sans rien secouer dans la chambre.' },
    { q: 'Travaillez-vous avec les hôtels et les commerces de la nationale 7 ?', a: 'Oui, sur devis et en dehors des heures d’affluence. L’Insee compte trois hôtels et 166 chambres dans la commune. Pour une chambre, nous regardons la moquette sous le lit et la couverture de réserve ; pour un commerce, le stock sec et ses rayonnages.' },
    { q: 'Un papillon par semaine, est-ce une infestation ?', a: 'C’est au moins un signe d’activité. L’université du Kentucky relie l’ancienneté du problème au nombre d’insectes visibles : un petit nombre évoque un début, ou une source éloignée. C’est le meilleur moment pour un traitement, quand un seul paquet est peut-être en cause.' },
    { q: 'Les larves meurent-elles si je vide le placard ?', a: 'Celles qui sont encore en train de manger partent avec la nourriture. Celles qui ont terminé sont déjà dans un angle ou une fente, à l’abri dans leur cocon. Il faut donc retirer l’aliment, puis aspirer les cachettes, et traiter celles que l’appareil n’atteint pas.' },
    { q: 'Un vêtement troué est-il forcément mangé par des mites ?', a: 'Non. L’anthrène perce les mêmes lainages, une fermeture ou un clou aussi. La soie, les fourreaux et les crottes de la couleur du tissu désignent la mite. Des mues velues sans fil désignent [l’anthrène](/blog/anthrenes-origine-traitement). Un trou net et isolé, un accident.' },
    { q: 'Le lavage à 30 °C tue-t-il les larves de mites ?', a: 'Ne comptez pas dessus. Les conseils publics parlent de **lavage à chaud**, de nettoyage à sec ou de sèche-linge. Si l’étiquette interdit la chaleur, le congélateur prend le relais : deux semaines au moins, entre −18 et −20 °C, sac étanche fermé.' },
    { q: 'Les boules antimites d’une vieille armoire agissent-elles encore ?', a: 'Peu importe : retirez-les. Le paradichlorobenzène, longtemps vendu sous cette forme, n’a plus le droit d’être employé comme biocide dans l’Union européenne depuis 2008. Aérez l’armoire, videz-la, puis cherchez si des larves s’y trouvent toujours.' },
    { q: 'Faut-il jeter le riz et les pâtes d’un placard touché ?', a: 'Seulement les paquets atteints ou mal fermés à proximité. Versez le contenu dans un plat, sous une bonne lumière. Des grains collés, un voile, une chenille : poubelle, dans un sac noué, hors du logement. Une boîte de conserve ou un bocal à joint intact se garde.' },
    { q: 'Les mites sont-elles porteuses de maladies ?', a: 'On n’en connaît pas qui soient transmises par ces deux espèces, et elles ne piquent personne. Une réaction allergique à la mite des vêtements reste possible. Des démangeaisons nocturnes doivent faire penser à autre chose, par exemple aux [punaises de lit](/punaises-de-lit/viry-chatillon).' },
    { q: 'Comment se déroule un traitement quand on n’est pas sûr que ce soit actif ?', a: 'Par une inspection d’abord. Si elle révèle du vivant, nous traitons dans la foulée, au prix convenu. Si elle ne montre que des traces anciennes, un nettoyage à l’aspirateur et une surveillance par pièges peuvent suffire. Le technicien vous explique ce qu’il voit avant de choisir.' },
    { q: 'Combien de temps faut-il surveiller après l’intervention ?', a: 'Quelques semaines pour la cuisine, le temps que les derniers cocons s’ouvrent. Bien plus pour les lainages, dont l’insecte se développe parfois sur deux ans. Un coup d’œil aux pièges et une housse ouverte de temps en temps y suffisent, avec un an de garantie de notre côté.' },
    { q: 'L’insecticide laisse-t-il des traces dans la cuisine ?', a: 'Il n’est utilisé que si l’aspiration et la vapeur ne suffisent pas, et seulement dans les fentes et derrière les plinthes. Les plans de travail et l’intérieur des bocaux n’en reçoivent pas. Les denrées sont sorties avant, puis remises après le délai que l’on vous indique.' },
    { q: 'Allez-vous aussi dans les villes qui touchent Viry-Châtillon ?', a: 'Oui. De l’autre côté de l’Orge, voyez la page [mites à Savigny-sur-Orge](/mites/savigny-sur-orge). Le reste de l’Essonne et de l’Île-de-France est couvert par le même [service de traitement des mites](/services/mites), aux mêmes conditions.' },
    { q: 'Quelles photos envoyer pour savoir si mes mites sont toujours là ?', a: 'Deux séries, à quelques jours d’écart, du même endroit nettoyé entre-temps. Joignez une vue du meuble et, si possible, de l’insecte. Par WhatsApp ou au **07 68 07 72 19**, un **exterminateur** compare et vous dit s’il faut agir. Son avis et le devis sont gratuits.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Viry-Châtillon', 'Morte Rivière d’Orge, quartiers, Port-Aviation, coteau et plateau'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Viry-Châtillon (91170) : vivant ou éteint, sept repères',
      points: [
        '**Une larve qui bouge** : le foyer est actif, le traitement s’impose.',
        '**Un papillon mort** : nettoyez, datez, revenez voir une semaine après.',
        '**Aucun vol dans la penderie** : ce n’est pas une preuve, la mite des vêtements se cache.',
        '**Un mois de calme en cuisine** : trop court pour conclure, un cycle peut durer 300 jours.',
        '**Tarif** : dès 120 € TTC pour une pièce, le reste sur [devis gratuit](/tarifs/mites).',
        '**Méthodes** : retrait de la source, aspiration, vapeur, froid, insecticide de fente, pièges.',
        '**Urgence** : on vous répond 7j/7, sans majoration, et le travail est garanti un an.',
      ],
    },
    barometre: 'Durées de cycle, températures et nombres d’œufs proviennent des références données au bas de la page. Elles sont commentées dans nos articles sur [les mites de la cuisine](/blog/mites-alimentaires-cuisine) et sur [les mites de la penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte sec et incomplet reste identifiable dans bien des cas. Comparez-le avec les planches de l’outil [identifier un nuisible](/identifier-nuisible) avant de le jeter.',
    methodes: {
      titre: 'Élimination des mites : quelle méthode pour quel degré d’activité ?',
      intro: 'On ne traite pas trois cocons vides comme une penderie en plein festin. Voici ce que nous sortons du véhicule, du cas le plus léger au plus installé.',
      items: [
        { t: 'Traces isolées : aspirer et observer', x: 'Tout est retiré, y compris ce qui semble inerte. L’endroit redevient neutre, et la surveillance peut commencer. Parfois, le traitement anti-mites s’arrête là.' },
        { t: 'Larves localisées : la vapeur sèche', x: 'Une rainure, un bord de tapis, une assise : la chaleur agit sur ce qui vit à l’intérieur, sans produit. Elle s’emploie sur les matières qui la supportent.' },
        { t: 'Textiles précieux atteints : le froid', x: 'Fourrure, soie, chapeau de feutre partent en sac étanche pour deux semaines au moins, entre −18 et −20 °C. Un séjour plus court laisserait un doute, donc un risque de reprise.' },
        { t: 'Larves dispersées : l’insecticide dans les fentes', x: 'À ce stade, le foyer a débordé. Un technicien Certibiocide applique le produit au ras des plinthes et dans les interstices, pièce vidée de ses denrées, avec un délai avant le retour.' },
        { t: 'Après coup : le piège', x: 'Il capture des mâles et rien d’autre. On le lit comme un compteur : aucune prise au fil des relevés, c’est bon signe.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi demander l’avis d’une société de désinsectisation à Viry-Châtillon avant d’agir',
      items: [
        { t: 'Pour ne pas payer un traitement inutile', x: 'Des dégâts anciens n’en demandent pas. Nous le disons, même si cela raccourcit la visite.' },
        { t: 'Pour ne pas passer à côté', x: 'À l’inverse, une armoire muette peut être pleine de larves. La lampe et l’expérience évitent de conclure trop vite.' },
        { t: 'Pour connaître la somme', x: 'Le montant est fixé avant le déplacement, dès 120 € TTC, et ne dépend ni de l’heure ni du jour.' },
        { t: 'Pour choisir en connaissance de cause', x: 'Vapeur, froid, produit : chaque solution est présentée avec son intérêt et ses limites, selon vos matières et les personnes du foyer.' },
        { t: 'Pour rester tranquille', x: 'Un véhicule banalisé se réserve d’un mot. Le voisinage n’en saura rien, et une mite ne juge pas votre ménage.' },
        { t: 'Pour garder une preuve', x: 'L’attestation datée établit ce qui a été trouvé et traité. Elle sert auprès d’un bailleur, d’un syndic ou d’un inspecteur, et la garantie court un an.' },
      ],
    },
    attente: {
      titre: 'Avant le passage du technicien à Viry-Châtillon : laissez parler les traces',
      faire: [
        'Photographier chaque **indice à sa place**, avec un objet pour l’échelle.',
        'Mettre les **denrées tissées de soie** dans un sac noué, à l’extérieur.',
        'Poser le vêtement atteint dans un **sac transparent** bien fermé.',
        'Relever la **date** de chaque papillon vivant, pièce par pièce.',
        'Signaler les objets **immobiles depuis longtemps** : malle, tapis, carton.',
      ],
      eviter: [
        'Conclure que c’est fini parce que l’on **n’en voit plus** depuis dix jours.',
        'Écraser un **cocon** contre le mur, où il laisse une tache et un doute.',
        'Saturer la pièce d’**aérosol** : les larves abritées n’en souffrent guère.',
        'Remettre un **lainage troué** à côté des autres en se disant que c’est ancien.',
        'Vider la **cave dans l’appartement** pour trier au chaud.',
      ],
      note: 'Aile dorée ou aile à deux teintes ? Notre comparatif [mites alimentaires et mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) permet de répondre sans se tromper de pièce.',
    },
    tarifsIntro: 'Le tarif à Viry-Châtillon tient compte de l’activité du foyer : une source unique et bien localisée se traite plus simplement qu’une infestation étalée sur trois pièces. Vos photos nous permettent de l’estimer avant la visite.',
    garantie: {
      titre: 'La garantie d’un an, ou comment être sûr que les mites de Viry-Châtillon ne dorment pas',
      paras: [
        'Nous préférons une année de recul à une promesse rapide. Pendant ces **douze mois**, signalez tout élément neuf : fil, grain, larve, papillon. Nous comparons avec l’état relevé lors de l’intervention, nous revenons chercher la source et nous traitons encore, si besoin.',
        'Une sortie tardive ne remet pas tout en cause. Un cocon logé derrière une plinthe peut livrer son papillon après notre départ, et il arrive qu’il soit le dernier. C’est la répétition qui alerte, ou la présence de jeunes larves, car elles prouvent que des œufs ont été pondus depuis.',
      ],
    },
    pros: {
      titre: 'Entreprises et commerces de Viry-Châtillon : un stock dormant n’est jamais tout à fait mort',
      intro: 'Zones commerciales de la nationale 7, parc industriel, hôtels : là où des marchandises attendent, un foyer peut couver sans témoin. Nous intervenons sur devis et remettons un compte rendu.',
      items: [
        { t: 'Restaurants', x: 'Le sac de semoule du fond de réserve, celui que l’on garde au cas où, passe en premier. Traitement des fentes sans contact avec les denrées, selon les exigences d’hygiène du règlement (CE) n° 852/2004.' },
        { t: 'Hôtels', x: 'Une chambre peu louée et sa couverture de laine rangée en haut du placard forment un duo à vérifier. Moquettes, rideaux et lingerie sont inspectés entre deux réservations.' },
        { t: 'Commerces de vêtements et retoucheurs', x: 'Une fin de série en laine oubliée en cartons peut contaminer la nouvelle collection. Nous contrôlons les lots, puis la réserve, avant la mise en rayon.' },
        { t: 'Bailleurs et agences', x: 'Entre deux locations, un placard vide se contrôle en peu de temps, et l’attestation accompagne l’état des lieux. Voir [notre offre aux professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Garder l’eau courante : cinq habitudes pour qu’aucun foyer de mites ne s’endorme',
      items: [
        { t: 'Faire circuler les provisions', x: 'Un paquet avance d’un rang à chaque course. Ce qui stagne depuis six mois se finit, se met en bocal ou s’élimine.' },
        { t: 'Porter ses lainages', x: 'L’université du Kentucky remarque que ce qui sert régulièrement est rarement attaqué. Un pull aimé est un pull protégé.' },
        { t: 'Laver avant l’arrêt', x: 'Quand un vêtement s’apprête à dormir une saison, il passe par le lavage ou le pressing, puis par une housse étanche.' },
        { t: 'Réveiller les pièces fermées', x: 'Chambre d’amis, cave, comble : une visite à la lampe, un coup d’aspirateur sous les meubles et sur l’envers des tapis.' },
        { t: 'Contrôler ce qui revient', x: 'Un carton prêté, un tapis récupéré, un sac de graines soldé s’ouvrent avant d’entrer. Le doute se lève sur le palier.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Viry-Châtillon (91170) : quand le foyer est bien vivant',
      paras: [
        'Des larves sortent d’un paquet destiné à un bébé, des papillons traversent une salle de restaurant, un manteau de fourrure perd ses poils à vue d’œil : là, plus de doute sur l’activité. L’**urgence** est réelle, et nous organisons la visite en conséquence, soir et week-end au prix habituel.',
        'Joignez-nous au **07 68 07 72 19** ou par WhatsApp, 7 jours sur 7. L’**exterminateur** que vous aurez au bout du fil vous dira quoi enfermer, quoi ne pas toucher, et le coût du traitement. Il part ensuite de Saint-Maurice avec de quoi éteindre le foyer.',
      ],
    },
    mairieNote: 'La **mairie** de Viry-Châtillon s’occupe des bâtiments et des espaces publics, pas des mites d’un logement privé. Adressez-vous au bailleur ou au syndic pour un foyer situé hors de chez vous. Un logement laissé à l’abandon ou insalubre, en revanche, peut être signalé aux services municipaux.',
  },
}

export default fiche
