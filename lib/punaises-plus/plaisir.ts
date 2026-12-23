import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78490',
  signes: {
    titre: 'Punaises de lit à Plaisir : six traces, et l’endroit précis où les chercher',
    intro: 'Un lit se lit comme un meuble en kit : des vis, des angles, des pièces qui s’emboîtent. C’est dans ces raccords que l’insecte s’installe. Munissez-vous d’un tournevis et d’une lumière forte.',
    items: [
      'Brune, plate, longue comme l’ongle du petit doigt d’un enfant. Dans un pavillon des **Gâtines**, commencez par les équerres qui tiennent la tête de lit, puis descendez vers les pieds.',
      'Elles passent par cinq tailles avant l’âge adulte, de la tête d’épingle au grain de riz. Un trait rouge dans un corps pâle : cette larve vient de se nourrir.',
      'Blancs, longs d’un millimètre, collés un à un ou par petits groupes. Retournez les tasseaux du sommier ; dans le **vieux village**, éclairez aussi le dessous des lames de plancher ébréchées.',
      'On dirait un stylo qui aurait fui dans la couture. Au **Valibout**, suivez ces points jusqu’à l’angle du mur : ils indiquent le chemin que l’insecte prend chaque nuit.',
      'Alignées ou en désordre, sur un bras ou une cheville restés découverts. Elles ouvrent l’enquête, elles ne la terminent pas : il faut encore trouver une trace dans la literie.',
      'Des insectes, des enveloppes vides et des taches serrés dans le même recoin. Revissez ce que vous venez d’ouvrir, prenez la photo et laissez le meuble à sa place.',
    ],
  },
  chiffres: {
    titre: 'Plaisir en neuf chiffres, pour comprendre où se logent les punaises de lit',
    intro: 'Aucun registre ne dénombre les punaises de lit de Plaisir. L’Insee décrit en revanche les murs, les ménages et les emménagements. Voici ce que ces valeurs changent, concrètement, pour une inspection.',
    lignes: [
      { i: 'Logements achevés de 1971 à 1990', v: '6 132, soit 48,3 %', x: 'Près d’un logement sur deux est né en vingt ans. Mêmes plans, mêmes placards, mêmes plinthes : les cachettes se ressemblent d’une rue à l’autre.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '6 258, soit 48,9 %', x: 'Une chambre que l’on ne déplace plus se surveille moins. Le lit collé au mur depuis l’installation mérite d’être avancé une fois par an.' },
      { i: 'Appartements', v: '8 743, soit 64,0 %', x: 'La réputation pavillonnaire de Plaisir cache cette réalité : près de deux logements sur trois partagent un mur, un palier ou une gaine.' },
      { i: 'Maisons', v: '4 791, soit 35,0 %', x: 'Quatre ou cinq dormeurs, trois chambres, un palier. L’insecte y trouve plusieurs lits sans jamais sortir de chez vous.' },
      { i: 'Logements de cinq pièces ou plus', v: '3 899, soit 30,5 %', x: 'La surface trompe. Une grande maison dont une seule chambre est touchée peut demander moins de travail qu’un deux-pièces négligé.' },
      { i: 'Couples avec enfants', v: '3 993, soit 31,2 % des ménages', x: 'Des sacs de sport, des soirées pyjama, des lits d’appoint : la chambre des enfants reçoit plus de passages que celle des parents.' },
      { i: 'Jeunes de 15 à 24 ans', v: '4 004, soit 12,6 % des habitants', x: 'L’âge des premiers logements et des retours le dimanche soir, avec un sac de linge qui fait la navette entre deux lits.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 266, soit 9,9 %', x: 'Un renouvellement mesuré. Pour ces nouveaux venus, les premières semaines sont le bon moment pour inspecter les murs encore nus.' },
      { i: 'Hôtels', v: '7 hôtels, 416 chambres', x: 'Une offre réelle pour une ville de cette taille : salariés en mission et visiteurs s’y succèdent, chacun avec sa valise.' },
    ],
    note: 'Un traitement des punaises de lit se décide sur une trace, jamais sur une statistique. Ces valeurs proviennent de l’Insee : recensement de 2023 pour les logements et les habitants, 1er janvier 2026 pour les hôtels. Elles renseignent sur la façon d’habiter Plaisir, pas sur le nombre de foyers touchés.',
  },
  logements: {
    titre: 'Six logements plaisirois, six façons de mener le traitement des punaises de lit',
    intro: 'Un plan de lotissement, un immeuble social et une maison de village n’offrent pas les mêmes refuges. Cherchez le vôtre dans la première colonne ; la dernière vous donne une tâche à faire avant notre venue.',
    lignes: [
      { l: 'Pavillon à étage de la Mare-aux-Saules', risque: 'Chambres du haut, rampe et nez de marches', methode: '**Froid** sur chaque lit atteint, vapeur dans l’escalier', preparer: 'Noter qui dort où, y compris le week-end' },
      { l: 'Petite maison du quartier de l’Aqueduc', risque: 'Chambres rapprochées, lit contre la cloison', methode: 'Cryogénie, puis vapeur au bas des murs', preparer: 'Écarter les lits d’une main, sans les sortir' },
      { l: 'Appartement du Valibout', risque: 'Chambres, canapé, passages de tuyaux', methode: 'Protocole **mixte**, visite des logements voisins avec le bailleur', preparer: 'Vérifier que la gardienne ou le gardien a votre numéro' },
      { l: 'Résidence du centre bourg, années 1970', risque: 'Penderie intégrée, plinthe, mur du voisin', methode: '**Vapeur sèche** dans les fentes, froid sur la literie', preparer: 'Dégager le bas des placards muraux' },
      { l: 'Maison ancienne près de Saint-Pierre', risque: 'Plancher, boiseries, lit de famille', methode: 'Vapeur lente, joint après joint', preparer: 'Lever les tapis et les laisser dans la pièce' },
      { l: 'Studio proche d’une gare de la ligne N', risque: 'Clic-clac, rideau, chaise chargée de vêtements', methode: 'Neige carbonique sur le couchage et les textiles', preparer: 'Ouvrir le clic-clac et vider son coffre' },
    ],
    fin: 'Le studio et le T1 commencent à 290 € TTC. Pour une maison, le devis gratuit se fait sur photos et sur la liste des chambres occupées ; la page [prix du traitement](/tarifs/punaises-de-lit) en explique la logique.',
  },
  guide: {
    titre: 'Habiter Plaisir et tenir les punaises de lit à distance : sept situations expliquées',
    intro: 'Une ville de maisons à meubler, de familles installées et d’adolescents qui partent puis reviennent. Chaque situation a son point faible, et un geste qui le corrige.',
    blocs: [
      {
        t: 'Le meuble en kit, le meuble démonté : deux cartons qui ne se valent pas',
        paras: [
          'À Plaisir, on vient de loin pour s’équiper. Un lit neuf sort de son emballage d’usine et n’a jamais connu de dormeur : montez-le tranquille. Le même modèle, acheté à un particulier et rendu à l’état de planches, raconte une autre histoire. Les perçages sont faits, les chevilles ont servi, la visserie voyage dans un sachet. Pour l’œil, tout est propre ; pour une punaise, tout est habitable.',
          'La bonne nouvelle, c’est qu’un meuble démonté **ne peut rien cacher longtemps**. Étalez les panneaux dehors ou dans l’entrée, sur un vieux drap clair. Passez la lampe dans chaque trou, le long des chants, sous les patins et les bandes de placage décollées. Frottez les rainures avec une brosse sèche au-dessus du drap : une peau vide, un grain noir ou un œuf s’y verra aussitôt.',
          'Le matelas vendu avec le lit, lui, se refuse sans discussion. Il ne s’ouvre pas, ne se lave pas à 60 °C et sa couture fait tout le tour. Même prudence avec la banquette capitonnée « presque neuve ». Demandez au vendeur pourquoi il s’en sépare et regardez la pièce où elle se trouvait. Un doute au moment de charger la voiture suffit à changer d’avis. Notre article sur le [canapé et les punaises de lit](/blog/punaises-de-lit-canape) montre les coutures à ouvrir en premier.',
        ],
      },
      {
        t: 'Le pavillon à l’américaine : quand la nuit se passe à l’étage',
        paras: [
          'Les maisons des lotissements plaisirois ont une logique simple : on vit en bas, on dort en haut. Les punaises de lit la comprennent vite. Leur territoire se résume d’abord à quelques mètres carrés, autour des lits de l’étage. Cela rend l’inspection plus lisible que dans un appartement où la chambre touche la cuisine.',
          'Dessinez l’étage sur une feuille, en plaçant chaque lit et le mur qu’il touche. Deux têtes de lit adossées à la même cloison, de part et d’autre, forment une paire à contrôler ensemble. Ajoutez le canapé du salon si quelqu’un s’y assoupit devant un film, et le fauteuil où l’on endort le petit dernier. **Un lieu où l’on s’endort est un lieu à vérifier**, même s’il ne porte pas le nom de chambre.',
          'Le réflexe à éviter tient en une phrase : « je descends dormir au salon ». Le dormeur emmène l’insecte vers la partie saine de la maison. Restez dans votre lit, éloignez-le un peu du mur et envoyez-nous le croquis avec une photo. Il y a urgence à prévenir, pas à déménager : une nuit de plus dans son lit vaut mieux qu’un second étage à inspecter. Nous saurons quelles pièces ouvrir d’abord, et le devis portera sur ce qui est touché, pas sur la surface inscrite dans l’acte de vente. Si vous hésitez encore sur les cachettes, le guide [où elles se logent](/blog/ou-se-cachent-les-punaises-de-lit) les passe en revue.',
        ],
      },
      {
        t: 'L’étudiant du dimanche soir et son sac de linge',
        paras: [
          'L’Insee compte 4 004 Plaisirois de 15 à 24 ans. Certains ont déjà une chambre ailleurs et reviennent le week-end avec une semaine de vêtements. Le sac se pose sur la couette d’autrefois, on trie, on dîne, on repart. En une soirée, le linge d’un logement partagé a touché le lit de la maison familiale.',
          'Changez seulement le trajet du sac. Il va de la porte à la machine, sans étape par la chambre. Le linge qui supporte 60 °C part en premier ; le reste attend dans un sac noué, à l’écart des lits. La toile vide est secouée au-dessus de la baignoire, puis suspendue. Ce circuit ne demande aucun effort supplémentaire à celui qui fait la lessive : **il supprime une étape** au lieu d’en ajouter une.',
          'La chambre restée libre toute la semaine mérite aussi un regard. Une punaise adulte tient plusieurs mois sans repas ; l’absence de l’occupant ne règle donc rien. Quand le jeune adulte se plaint de boutons apparus chez vous, demandez-lui si son logement étudiant a connu une alerte, et inspectez les deux lits. Sans gronder : à cet âge, une remarque blessante garantit le silence la fois suivante. Une photo envoyée depuis la résidence vaut mieux que trois semaines de gêne. L’article sur les [vêtements à traiter](/blog/traiter-vetements-punaises-de-lit) répond aux questions de lavage.',
        ],
      },
      {
        t: 'Au Valibout, un immeuble rénové reste un immeuble partagé',
        paras: [
          'Une rénovation change les façades, les halls, parfois les cuisines. Elle ne change pas ce qui relie deux logements : une colonne de tuyaux, un palier, un mur contre lequel deux familles ont chacune poussé leur lit. Dans les petits immeubles du quartier, on se connaît, on se rend service, on se prête un matelas pour la nuit. Cette entraide est précieuse, et c’est aussi par elle que l’insecte change d’étage.',
          'Profitez de cette proximité pour gagner du temps. Un voisin qui dit « chez nous aussi » fait avancer l’inspection davantage que dix pages lues sur internet. Notez les logements concernés, avec l’accord de chacun, et transmettez la liste au bailleur en même temps que vos photos. **Un seul message bien rempli** évite la ronde des appels où chacun raconte la moitié de l’histoire.',
          'Le jour de la visite, laissez les objets prêtés là où ils sont, même s’ils appartiennent au cousin du premier. Les rendre « pour ne pas déranger » serait la pire des politesses. Si un voisin préfère ne pas ouvrir, inutile d’insister sur le palier : signalez-le au bailleur, qui reprendra contact. Et si vous découvrez l’insecte en premier, dites-le sans rougir. L’Anses estime que 11 % des ménages français ont été touchés entre 2017 et 2022. Le guide consacré au [logement social](/blog/punaises-de-lit-hlm-logement-social) détaille le rôle de chacun.',
        ],
      },
      {
        t: 'Vingt ans dans la même maison : la chambre que l’on ne regarde plus',
        paras: [
          'Un propriétaire plaisirois occupe son logement depuis 16,7 ans en moyenne. C’est le temps qu’il faut pour ne plus voir une pièce. La tête de lit a été vissée une fois pour toutes, le chevet cache une prise, des boîtes ont pris racine sous le sommier. Rien n’est sale, tout est simplement immobile.',
          'Or une infestation se repère au changement : une tache qui n’était pas là, une couture plus sombre. Encore faut-il avoir un point de comparaison. Choisissez un dimanche par an et photographiez le lit nu, sommier relevé, puis les quatre angles de la pièce. Rangez ces images dans un dossier daté. L’année suivante, **la comparaison prend cinq minutes** et répond mieux que la mémoire.',
          'Profitez-en pour libérer le dessous du lit. Les boîtes de photos, les couettes d’hiver et les jeux de société y offrent des dizaines de parois à un insecte qui aime rester au contact d’une surface. Une caisse fermée, posée au fond d’un placard, rend le même service et se contrôle d’un regard. Si vous tombez sur des traces anciennes, sèches, sans insecte vivant, ne concluez pas trop vite dans un sens ni dans l’autre. Envoyez la photo : une vieille tache et une colonie active se distinguent, et c’est la seconde qui appelle un traitement des punaises de lit.',
        ],
      },
      {
        t: 'Résidences des Peupliers, de la Haise ou du Vieux Moulin : le dossier du syndic',
        paras: [
          'Les ensembles bâtis autour du bourg et vers les Ébisoires au début des années 1970 vivent au rythme de la copropriété. On y croise des propriétaires de la première heure, des locataires arrivés cet été et un syndic qui ne passe qu’à date fixe. Une punaise de lit ne figure à aucun ordre du jour. Elle s’y invite tout de même dès que deux lots voisins sont atteints.',
          'Le syndic a besoin de faits, pas d’adjectifs. Donnez-lui le bâtiment, l’étage, la date de découverte, une image et le nom de l’insecte s’il a été confirmé. Demandez-lui de relayer un message sobre aux lots mitoyens : **vérifier la literie, répondre avant telle date**. Un appartement vide compte comme les autres, et son propriétaire doit pouvoir faire ouvrir.',
          'Une fois les réponses réunies, nous pouvons chiffrer les logements touchés et organiser les visites sur une même période. Chaque lot garde son devis, son attestation et sa garantie. Pour le conseil syndical, un classeur suffit : dates de passage, étages vus, date du retour. Trois ans plus tard, si une alerte survient, le nouveau gestionnaire saura ce qui a été fait. Les bases de la répartition des frais sont posées dans [qui paie en copropriété ou en location](/blog/nuisibles-location-copropriete-qui-paie), et notre page [professionnels](/professionnels) décrit le suivi proposé aux gestionnaires.',
        ],
      },
      {
        t: 'Mission de trois jours, mission de trois mois : dormir à l’hôtel puis rentrer',
        paras: [
          'Avec sept hôtels et six zones d’activités, Plaisir loge des techniciens, des formateurs, des commerciaux. Leur vie tient dans un sac qui change de chambre chaque semaine. Si c’est votre cas, prenez une habitude de métier : avant d’ôter votre manteau, laissez le bagage dans la salle de bains et soulevez le drap du côté du mur. Un sommier sans point noir, une tête de lit propre, et la soirée peut commencer.',
          'Pour les longues missions, le risque change de nature. On finit par vider sa valise, par emprunter un oreiller, par recevoir un collègue. Refaites alors le contrôle chaque semaine, le jour du changement de draps. En cas de trace, **prévenez la réception avant de changer de chambre**, et refusez celle qui partage le mur de la première.',
          'Le retour compte autant que le séjour. La valise d’un salarié en déplacement est la seule de la maison à ne jamais être rangée ; elle dort au pied du lit, prête à repartir. Donnez-lui une autre place, le garage ou une étagère de l’entrée, dans une housse. Les hôteliers qui nous consultent reçoivent le même conseil sous une autre forme : une chambre suspecte se ferme, puis se contrôle avec ses voisines. Voyez aussi [que faire à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Exemple type : le traitement des punaises de lit d’un pavillon de Plaisir, date après date',
    intro: 'Imaginons une maison des Gâtines, trois chambres à l’étage, deux adolescents. L’aîné a des boutons depuis dix jours et sa sœur commence à se plaindre.',
    etapes: [
      { t: 'Lundi soir, une photo', x: 'Le père démonte l’équerre du lit, découvre trois points noirs et un insecte. Il envoie l’image au 07 68 07 72 19 avec le croquis de l’étage. L’identification est faite à distance.' },
      { t: 'Le devis, sans visite préalable', x: 'Nombre de chambres, literies, ancienneté des piqûres : le montant arrive par écrit, gratuitement. La famille compare, réfléchit, puis donne son accord.' },
      { t: 'La veille, chacun sa chambre', x: 'Draps et pyjamas partent à 60 °C, les vêtements propres restent en sacs fermés. Les adolescents libèrent le dessous de leur lit et n’emportent rien au salon.' },
      { t: 'Le premier passage', x: 'Le technicien inspecte les trois pièces, le palier et le canapé. Deux lits sont atteints ; le froid les traite, la vapeur suit la cloison qui les sépare.' },
      { t: 'L’entre-deux', x: 'Chacun dort dans son propre lit, entre des draps clairs. Les nouvelles marques se notent avec la date et le prénom, sans rien pulvériser.' },
      { t: 'Le retour, puis un an de garantie', x: 'Dix à quinze jours plus tard, les larves nées entre-temps sont traitées à leur tour. L’attestation rejoint les papiers de la maison.' },
    ],
  },
  choisir: {
    titre: 'Choisir à Plaisir une entreprise contre les punaises de lit : la notice en six points',
    intro: 'Un traitement réussi se prépare comme un montage : on vérifie que toutes les pièces sont dans la boîte avant de commencer. Voici celles qui doivent figurer dans l’offre de votre société de désinsectisation.',
    criteres: [
      { t: 'Pièce n° 1 : un insecte nommé', x: 'Avant de parler d’argent, on doit regarder votre photo et vous dire s’il s’agit bien d’une punaise de lit. Sans identification, le reste ne tient pas.' },
      { t: 'Pièce n° 2 : un montant écrit', x: 'Notre base est connue : **290 € TTC** pour un studio ou un T1. Au-delà, vous recevez un chiffre avant le déplacement, établi d’après les pièces occupées.' },
      { t: 'Pièce n° 3 : les deux passages', x: 'Vérifiez que la seconde visite apparaît sur le devis, avec son délai de dix à quinze jours. Chez nous, les deux passages sont compris.' },
      { t: 'Pièce n° 4 : une technique adaptée au bois et au tissu', x: 'Demandez ce qui sera fait sur le lit, puis ce qui sera fait sur le mur. Un exterminateur attentif ne donne pas la même réponse pour les deux.' },
      { t: 'Pièce n° 5 : un titulaire du Certibiocide', x: 'Si un insecticide professionnel est utilisé, le technicien doit détenir ce certificat. Demandez à le voir, la question est normale.' },
      { t: 'Pièce n° 6 : la garantie et l’attestation', x: 'Un an, par écrit, avec le nom des pièces traitées. Rangez les deux documents avec le devis : ils fonctionnent ensemble.' },
    ],
  },
  faq: [
    { q: 'Un lit neuf livré à Plaisir peut-il contenir des punaises ?', a: 'Un lit resté dans son emballage d’origine n’a pas servi et ne pose pas de difficulté. Regardez plutôt la pièce où vous allez le monter. Si l’ancien lit était infesté, le nouveau le sera à son tour : traitez la chambre d’abord. Pour un meuble de démonstration ou un retour sans emballage, inspectez les assemblages avant de le rentrer.' },
    { q: 'Quelle chambre inspecter en premier dans une maison à étage ?', a: 'Celle de la personne qui a eu les premières piqûres, même si une autre se plaint davantage aujourd’hui. Continuez par les pièces qui partagent une cloison avec elle, puis par le canapé où l’on s’endort. Terminez par les chambres vides. Notez vos observations sur un plan de l’étage : il servira au devis et au technicien.' },
    { q: 'Mon fils étudiant rentre avec des piqûres : faut-il traiter la maison ?', a: 'Pas avant d’avoir trouvé une trace chez vous. Placez son linge en machine à 60 °C et gardez son sac hors des chambres. Contrôlez ensuite son lit de Plaisir, puis demandez-lui de photographier celui de son logement étudiant. Si rien n’apparaît, surveillez les draps pendant un mois environ. Si un indice confirme le doute, envoyez-nous l’image.' },
    { q: 'Les punaises peuvent-elles rester dans un clic-clac peu utilisé ?', a: 'Oui, car un adulte jeûne plusieurs mois en attendant un dormeur. Le mécanisme, les agrafes du tissu et le coffre leur suffisent. Ouvrez-le en grand, éclairez la charnière et la toile du dessous, puis passez un chiffon blanc dans les angles. Un convertible touché se traite sur place, par le froid ; ne le descendez pas au garage.' },
    { q: 'Faut-il repousser un dîner ou une fête si l’on découvre des punaises ?', a: 'Un repas ne présente guère d’occasion de contamination, puisque l’insecte reste près des lits et sort la nuit. Évitez en revanche les couchages d’amis et les manteaux posés sur le lit. Prévoyez un portemanteau dans l’entrée. Reportez la soirée pyjama après le second passage, le temps de vérifier que les chambres ne montrent plus rien.' },
    { q: 'Peut-on traiter une seule chambre d’un pavillon de Plaisir ?', a: 'Oui, si l’inspection montre que les autres pièces sont saines. Nous contrôlons tous les couchages, puis nous traitons ceux qui sont atteints et leurs abords. Deux conditions : ne pas avoir changé de chambre entre-temps et ne pas avoir déplacé de literie. Sinon, dites-le-nous simplement, l’inspection suivra ce trajet et le devis en tiendra compte.' },
  ],
}
export default plus
