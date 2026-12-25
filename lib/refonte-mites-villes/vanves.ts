// Mites à Vanves (25/12/2026). Angle : compter. Un papillon, trois, dix ; un trou, cinq lainages : ce que le nombre dit de l’infestation et du traitement, dans l’une des plus petites villes du département.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vanves.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92075', 'Vanves')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un papillon, est-ce grave ? Et trois ? Et dix en une semaine ? À Vanves, nous commençons par compter : les mites vues, les paquets touchés, les lainages percés, les pièces concernées. Ces nombres disent l’âge de l’infestation, l’endroit où chercher et l’ampleur du traitement à prévoir.',
  societe: {
    titre: 'Société de désinsectisation à Vanves (92170) : des mites que l’on compte avant de les traiter',
    paras: [
      'Le premier chiffre est le vôtre : combien en avez-vous vu, et sur combien de jours ? Selon l’université du Kentucky, **plus les insectes sont visibles, plus l’infestation est ancienne**. Un adulte isolé peut arriver tout juste d’un paquet neuf. Une série quotidienne signale un foyer installé. Notre **société de désinsectisation** part de ce relevé pour savoir s’il faut ouvrir une étagère ou tout le logement.',
      'Le deuxième chiffre est celui des espèces : il y en a deux, et elles ne s’additionnent pas. La **mite alimentaire** habite les denrées sèches, la **mite des vêtements** s’en prend à la laine, à la soie, aux plumes et à la fourrure. Trois papillons dans la cuisine et un pull troué dans la chambre ne forment pas une seule grande invasion, mais peut-être deux petites, à traiter chacune à sa façon.',
      'Vanves tient sur **1,55 km²** et compte **90,6 % d’appartements** (2020, Wikipédia). Dans une ville aussi resserrée, le voisin peut fausser le compte. Nos techniciens **Certibiocide**, basés à **Saint-Maurice**, vérifient donc ce qui vient de chez vous et ce qui arrive d’ailleurs, tous les jours de la semaine, sans majoration le soir. Si vous relevez plutôt des piqûres que des papillons, dirigez-vous vers notre page [punaises de lit à Vanves](/punaises-de-lit/vanves).',
    ],
  },
  chiffres: [
    { valeur: '18 406', texte: 'habitants par km² à Vanves : derrière un mur, un plancher ou un plafond, il y a une autre cuisine dont il faut parfois tenir compte.', source: GEO },
    { valeur: '90,6 %', texte: 'd’appartements parmi les logements vanvéens en 2020, contre 7,9 % de maisons : le nombre de cachettes par foyer est limité, mais elles sont pleines.', source: wiki('Vanves', 'logement en 2020 : 90,6 % d’appartements, 7,9 % de maisons') },
    { valeur: '30 à 300 jours', texte: 'c’est l’étendue possible du cycle de la mite alimentaire. Le même paquet peut livrer ses papillons en un mois ou les faire attendre jusqu’à l’été.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ : la température où les larves de la mite des vêtements se développent le mieux. Un tapis près d’un radiateur fait donc grimper le compte.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Vanves : trois quartiers, cinq façons de compter les indices',
    intro: 'La ville se divise en trois quartiers : le **Plateau**, le **Centre Saint-Rémy** et les **Hauts-de-Vanves**. Nous y ajoutons les abords de ses deux grands parcs. À chaque lieu, une unité de mesure différente.',
    zones: [
      {
        nom: 'Le Plateau : compter les logements',
        texte: 'Partie la plus récente et la plus dense, le **Plateau** aligne de grands immeubles, à l’habitat privé et social, reliés par des voies piétonnes. L’unité, ici, est le **palier**. Une cuisine touchée sur quatre laisse penser à un paquet contaminé. Trois sur quatre orientent vers une propagation entre voisins. Avant de vider vos placards une seconde fois, posez la question à l’étage, puis transmettez le résultat au syndic ou au bailleur.',
        photo: photoVille('vanves', 'plateau-de-vanves.jpg', 'Les immeubles de grande hauteur du Plateau de Vanves', 'Le **Plateau de Vanves** : dans un grand immeuble, le nombre de cuisines touchées par palier oriente la recherche des mites.', 'Fauxjeton', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Plateau_de_vanves.jpg'),
      },
      {
        nom: 'Le Centre Saint-Rémy : compter les fentes',
        texte: 'Autour de l’église **Saint-Rémy**, élevée en **1419**, le vieux Vanves garde l’allure d’un village, avec ses maisons anciennes et ses immeubles serrés. L’unité est la **fente** : lame de parquet, fissure de plâtre, placard mal ajusté. Une pièce ancienne en présente bien plus qu’une pièce neuve, et chacune peut loger une larve. Le technicien les suit à la lampe, puis les aspire une à une avant de choisir la suite.',
        photo: photoVille('vanves', 'saint-remy-2.jpg', 'La façade et le clocher de l’église Saint-Rémy de Vanves, place de la République', 'L’**église Saint-Rémy** : dans les logements anciens du centre, chaque fente de parquet ou de placard compte pour une cachette à mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_R%C3%A9my_-_Vanves_(FR92)_-_2023-08-03_-_1.jpg'),
      },
      {
        nom: 'Les Hauts-de-Vanves : compter les annexes',
        texte: 'Le secteur le plus calme et le moins dense mêle maisons, petits immeubles et jardins. L’unité devient l’**annexe** : garage, abri, grenier, cave. Une maison qui en possède trois offre trois endroits où oublier des croquettes, des graines ou un tapis roulé. Si le compte des papillons ne baisse pas alors que la cuisine est saine, il manque une annexe à la liste.',
        photo: photoVille('vanves', 'avenue-de-la-paix.jpg', 'L’avenue de la Paix, arborée, à Vanves', 'L’**avenue de la Paix** : dans une maison avec garage et grenier, nous comptons les annexes avant de chercher le foyer de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Paix_-_Vanves_(FR92)_-_2023-08-03_-_1.jpg'),
      },
      {
        nom: 'Autour du parc Frédéric-Pic : compter les nids',
        texte: 'Des résidences bordent les grands arbres du **parc Frédéric-Pic**. Un couple d’oiseaux peut aussi s’installer dans un coffre de volet ou sous une toiture voisine. L’unité est le **nid** : occupé, on n’y touche pas ; abandonné, ses plumes peuvent nourrir des larves de mites des vêtements. Si les trous apparaissent dans la chambre voisine de ce coffre, le lien mérite une vérification.',
        photo: photoVille('vanves', 'parc-frederic-pic.jpg', 'Pelouse, arbres et résidences en bordure du parc Frédéric-Pic à Vanves', 'Le **parc Frédéric-Pic** et ses résidences : un nid abandonné contre la façade peut entretenir des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Fr%C3%A9d%C3%A9ric_Pic_-_Vanves_(FR92)_-_2023-08-03_-_2.jpg'),
      },
      {
        nom: 'Le lycée Michelet et ses alentours : compter les occupants',
        texte: 'Le **lycée Michelet** occupe un ancien domaine des princes de Condé, au milieu d’un parc. Dans les logements alentour comme dans tout lieu collectif, l’unité est la **personne** : chacun peut avoir son tiroir à biscuits, son sac de sport, son écharpe. Faire le tour des occupants prend dix minutes et révèle parfois un foyer que nul ne soupçonnait, au fond d’un cartable ou d’un placard à goûter.',
        photo: photoVille('vanves', 'lycee-michelet.jpg', 'L’entrée du lycée Michelet à Vanves', 'Le **lycée Michelet** : dans un lieu partagé, chaque tiroir personnel est une réserve possible pour la mite alimentaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lyc%C3%A9e_Michelet_-_Vanves_(FR92)_-_2023-08-03_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Deux mites, quatre images : le compte est bon pour les Vanvéens',
    intro: 'Pour que votre relevé serve à quelque chose, il faut compter le bon insecte. Voici les repères de couleur, de taille et de dégât.',
    items: [
      {
        nom: 'Deux couleurs sur l’aile, une seule espèce',
        texte: 'Commencez par les teintes : **gris clair**, puis **cuivré**. À deux couleurs, vous tenez la **mite alimentaire**. Ajoutez-la à votre relevé avec l’heure et la pièce. Une seule femelle peut laisser **100 à 300 œufs** derrière elle : le papillon qui vole importe moins que ceux qu’il annonce.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : une aile, deux couleurs, et une ligne de plus dans votre relevé.' },
      },
      {
        nom: 'Les morts comptent aussi',
        texte: 'Un relevé honnête inclut les insectes trouvés secs, sur l’appui de fenêtre, dans une coupelle, derrière la bouilloire. Quatre corps et un seul papillon vivant racontent une histoire déjà longue. Regardez également les **peaux et les fils** dans les denrées, qui prouvent le passage des larves. Tout ce qui est sec, collé ou voilé s’ajoute au total.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : elle entre dans le compte, et son état dit que le foyer n’est pas récent.' },
      },
      {
        nom: 'Une couleur, dix millimètres au plus',
        texte: 'De **7 à 10 mm**, tout en **doré** : c’est la **mite des vêtements**. Comme elle se dérobe à la lumière, le nombre d’adultes aperçus est toujours inférieur au nombre réel. Deux vus en écartant un rideau de laine justifient de vérifier l’armoire entière. Elle ne se nourrit plus une fois adulte ; ses larves, elles, n’arrêtent pas.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un papillon vu peut en cacher d’autres, car elle fuit la lumière.' },
      },
      {
        nom: 'Trous, tubes, crottes : trois indices à additionner',
        texte: 'Un trou seul ne prouve rien, une boucle de ceinture en fait autant. Un trou accompagné d’un **tube de soie** devient sérieux. Avec des **crottes** de la couleur du tissu, le doute est levé : des larves sont ou étaient là. Contrôlez alors les coutures des trois vêtements voisins, de chaque côté, avant de conclure que le mal est limité.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage percé par des larves de mites** : comptez les trous, mais cherchez surtout les tubes et les crottes.' },
      },
    ],
  },
  local: {
    titre: 'Un, trois ou dix papillons : que veut dire votre relevé dans un logement de Vanves ?',
    paras: [
      '**Un seul, une seule fois.** Il est peut-être entré par la fenêtre, ou sorti d’un sachet acheté la veille. Ne videz rien, mais ouvrez les derniers achats et les trois denrées sèches les plus anciennes. Notez la date. Si rien ne suit pendant quelques semaines et que les paquets sont sains, l’épisode est clos. Une photo nous permet au moins de confirmer l’espèce.',
      '**Trois à cinq dans la semaine.** À ce stade, un foyer existe dans le logement ou tout près. La mite alimentaire ayant pondu, d’autres larves se préparent. Les écraser fait baisser le chiffre du soir, pas celui de la semaine suivante. Il faut trouver l’aliment infesté et le détruire, puis traiter les fentes où des larves se sont retirées. Le tri seul s’arrête à la porte du placard.',
      '**Une dizaine, dans plusieurs pièces.** Le foyer a mûri, et des **cocons** se trouvent probablement au plafond, dans les charnières, derrière un cadre. Plusieurs générations peuvent cohabiter, car dans un logement chauffé la reproduction continue en hiver. Un nettoyage de week-end ne rattrape plus ce retard. L’inspection doit être complète, et les pièces voisines de la cuisine en font partie.',
      '**Zéro papillon, mais des trous.** C’est le piège des mites des vêtements : on ne voit que les conséquences. Comptez alors les lainages percés, puis leur position. Côte à côte sur une étagère, ils désignent un foyer unique. Dispersés entre l’armoire, le canapé et l’entrée, ils font chercher un tapis, une malle ou un nid. Dans les deux cas, les vêtements portés chaque semaine sont peu concernés.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Vanves (92170) : quatre temps, quatre comptes',
    etapes: [
      { t: 'Premier compte : le vôtre', x: 'Envoyez une photo et trois nombres, papillons vus, pièces touchées, vêtements ou paquets atteints. Nous en déduisons l’espèce et le prix : **dès 120 € TTC** pour une pièce, devis gratuit dès que deux pièces ou un local professionnel sont en cause ([tarifs mites](/tarifs/mites)).' },
      { t: 'Deuxième compte : le nôtre', x: 'Le technicien reprend l’inspection à zéro. Il dénombre les denrées infestées, les cocons, les textiles attaqués, et note leur emplacement. L’écart entre vos chiffres et les siens montre la partie cachée du problème.' },
      { t: 'Troisième temps : la soustraction', x: 'On retire les aliments touchés, on **aspire** les cocons, on passe la **vapeur sèche** sur étagères et tapis, on isole au **froid** les tissus fragiles. Un **insecticide ciblé**, dans les fentes uniquement, s’attaque à ce qui reste hors d’atteinte.' },
      { t: 'Dernier compte : zéro, ou presque', x: 'Des **pièges à phéromones** prennent le relais pour compter les mâles. Le chiffre doit descendre. S’il remonte dans l’année, la **garantie** s’applique et nous revenons faire un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Vanves (92170) : cinq relevés imaginés, cinq lectures',
    cas: [
      { t: 'Relevé : un papillon par soir, toujours au même endroit', x: 'Imaginons une cuisine du Plateau où l’insecte se pose chaque fois près de la hotte. La régularité indique un foyer proche. Nous ouvrons le meuble haut, puis son dessus, où un reste de céréales peut être tombé derrière la corniche. Le traitement reste limité à une pièce.' },
      { t: 'Relevé : sept larves au plafond, aucun papillon', x: 'Situation type d’une génération prête à se transformer. Les larves ont quitté leur nourriture et cherchent un angle. Les retirer du plafond ne suffit pas, le paquet d’origine est encore en place. Nous le recherchons d’abord, et les angles sont traités ensuite.' },
      { t: 'Relevé : un pull troué, puis un second, puis le tapis', x: 'Dans ce cas imaginé, la progression suit l’étagère vers le sol. Le tapis est le plus atteint, donc le plus ancien. C’est par lui que commence le traitement, envers compris, avant la penderie. L’ordre d’apparition des dégâts n’est pas celui de l’infestation.' },
      { t: 'Relevé : trois voisins, trois débuts différents', x: 'Supposons trois logements qui comparent leurs dates. Celui où les mites sont apparues en premier n’est pas coupable pour autant, mais il est inspecté d’abord. Traiter les trois à la suite évite que l’un ne repeuple les autres.' },
      { t: 'Relevé : quarante mâles dans un piège de réserve', x: 'Un commerçant surveille seul depuis quelque temps et voit le piège se remplir. Le chiffre impressionne, mais ne dit rien des femelles ni des larves. Nous contrôlerions les stocks, lot par lot, puis les joints de rayonnage, et garderions le piège pour mesurer la baisse.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Vanves : combien de payeurs, l’occupant, le bailleur ou la copropriété ?',
    paras: [
      '**Un seul logement touché, une source chez vous** : la dépense revient en général à l’occupant, qui a rapporté le paquet ou rangé le vêtement. Une attestation peut malgré tout être utile, ne serait-ce que pour rassurer le voisinage.',
      '**Un logement touché avant même votre arrivée** : adressez-vous au propriétaire. L’article 6 de la **loi du 6 juillet 1989** l’oblige à délivrer un logement sans infestation d’espèces nuisibles, et un logement décent n’est pas envahi par des animaux nuisibles. Datez vos observations dès le premier jour, votre relevé devient alors une pièce du dossier.',
      '**Plusieurs logements ou une partie commune** : le **syndic** ou le bailleur du Plateau a tout intérêt à organiser une inspection groupée. La désinsectisation des parties communes entre dans les charges récupérables. La marche à suivre est décrite dans notre article [nuisibles : qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai vu une seule mite dans ma cuisine à Vanves : dois-je m’inquiéter ?', a: 'Vérifiez avant de vous inquiéter. Photographiez-la, ouvrez les denrées achetées récemment et celles qui traînent depuis longtemps. Sans fil, sans larve et sans nouveau papillon au fil des semaines, il n’y a sans doute pas de foyer. Au deuxième, écrivez-nous.' },
    { q: 'Quel prix pour un traitement contre les mites à Vanves ?', a: 'Une pièce, cuisine ou penderie, se traite **dès 120 € TTC**. À partir de deux pièces, le devis est établi gratuitement selon la surface et l’étendue du foyer. Voir les [tarifs du traitement anti-mites](/tarifs/mites).' },
    { q: 'Sur le Plateau, plusieurs voisins de mon immeuble ont des mites : comment s’organiser ?', a: 'Dressez une liste simple, logement, pièce, date du premier papillon, et remettez-la au gestionnaire. Elle permet d’inspecter les appartements dans le bon ordre. Des traitements rapprochés donnent un meilleur résultat que des essais isolés, étalés sur plusieurs mois.' },
    { q: 'Mon appartement du Centre Saint-Rémy a un vieux parquet : combien de cachettes pour les mites ?', a: 'Autant que d’intervalles entre les lames, si de la poussière de laine s’y est déposée. Rassurez-vous, toutes ne sont pas habitées. Nous suivons les bords du tapis, les pieds de l’armoire et les plinthes, là où l’on trouve les larves à l’abri des pas.' },
    { q: 'Un nid près du parc Frédéric-Pic peut-il provoquer des trous dans mes pulls ?', a: 'S’il est abandonné et contre votre façade ou sous votre toiture, c’est une piste. Les plumes nourrissent la larve de la mite des vêtements. Un nid habité se laisse en paix jusqu’au départ des oiseaux. Montrez-nous une photo de l’emplacement.' },
    { q: 'J’ai chiné un tapis de laine et je le rapporte à Vanves : peut-il être infesté ?', a: 'Tout tapis de laine d’occasion peut contenir des œufs ou des larves, sans que cela mette en cause un vendeur. Avant de le dérouler chez vous, regardez l’envers et les franges sur un sol clair. Un doute ? Gardez-le emballé et envoyez-nous des photos.' },
    { q: 'Ma maison des Hauts-de-Vanves a un garage et un grenier : lequel compter en premier ?', a: 'Pour des papillons de cuisine, le garage, s’il contient des croquettes ou des graines. Pour des lainages percés, le grenier, ses malles et son éventuel nid. Le technicien fait les deux quand l’espèce ou le point de départ reste incertain.' },
    { q: 'Avez-vous l’habitude des petites surfaces comme les studios de Vanves ?', a: 'Oui, et leur contrôle est vite cadré : peu de meubles, donc peu d’inconnues. La difficulté vient de ce que lit, penderie et cuisine voisinent. Nous protégeons la literie, qui ne reçoit aucun produit, et traitons les fentes meuble après meuble.' },
    { q: 'Combien d’œufs pond une mite ?', a: 'De **100 à 300** pour une femelle de mite alimentaire, de **40 à 50** pour une mite des vêtements. Ces nombres expliquent pourquoi tuer quelques papillons change si peu de chose : la génération suivante est déjà dans le paquet ou dans la couture.' },
    { q: 'Combien de générations peuvent se succéder en un an ?', a: 'Tout dépend de la chaleur. Un cycle de mite alimentaire dure typiquement **50 jours**, avec un minimum d’environ 25 jours dans de bonnes conditions. En théorie, plusieurs générations se suivent dans l’année. La mite des vêtements, elle, peut mettre d’un mois à deux ans pour une seule.' },
    { q: 'Faut-il compter les mâles capturés par un piège à phéromones ?', a: 'Oui, c’est même sa seule utilité. Notez le total à dates régulières et comparez. Une baisse durable indique que le traitement a porté. En revanche, un piège plein ne signifie pas que le problème recule, puisque les femelles et les larves n’y entrent pas.' },
    { q: 'À partir de combien de vêtements troués faut-il appeler un professionnel ?', a: 'Dès le premier, s’il porte de la soie, des crottes ou une larve. Le nombre de trous ne mesure pas le nombre d’insectes : une seule larve peut abîmer plusieurs plis. Mieux vaut un contrôle rapide de la penderie qu’un inventaire des pertes au printemps.' },
    { q: 'Combien de paquets faut-il jeter quand la cuisine est infestée ?', a: 'Ceux qui contiennent fils, larves ou insectes, et les denrées restées ouvertes à côté. Ce qui était fermé hermétiquement se garde après examen. Pour un petit sachet de graines auquel vous tenez, le congélateur à **−18 °C pendant quatre jours** est une solution citée par l’université du Kentucky.' },
    { q: 'Combien de degrés pour laver un lainage atteint ?', a: 'L’étiquette du vêtement fixe la limite, et une laine fine n’accepte pas toujours un lavage à chaud. Dans ce cas, optez pour le nettoyage à sec ou pour le froid, deux semaines au moins entre −18 et −20 °C, dans un sac étanche. Demandez conseil au technicien pour une pièce de valeur.' },
    { q: 'Les mites transmettent-elles des maladies ?', a: 'Aucune n’est connue, ni pour l’une ni pour l’autre, et aucune ne pique. La mite des vêtements peut en revanche provoquer des réactions allergiques. Nettoyez les traces sans les disperser, et parlez de vos symptômes à un médecin si vous en avez.' },
    { q: 'Et si je compte des larves velues plutôt que des papillons ?', a: 'Vous avez sans doute affaire à l’**anthrène**, dont la larve porte des poils, laisse des mues et ne tisse pas. Elle mange les mêmes lainages. Notre [article consacré à l’anthrène](/blog/anthrenes-origine-traitement) détaille la différence et le traitement.' },
    { q: 'Combien de passages faut-il pour une élimination des mites ?', a: 'Un foyer unique, trouvé tôt, peut se régler en une intervention. Une infestation ancienne ou répartie dans plusieurs pièces peut demander un nouveau passage, prévu par la garantie si besoin. Nous préférons vous le dire avant de commencer plutôt que de promettre un chiffre.' },
    { q: 'Un sachet de lavande par étagère fait-il baisser le nombre de mites ?', a: 'Ne comptez pas dessus. Même le bois de cèdre se révèle **rarement efficace** d’après l’université du Kentucky. Un parfum ne détruit ni œuf ni larve dans une couture. Les gestes qui comptent sont le lavage, la housse fermée et le traitement du foyer.' },
    { q: 'Dans combien de communes voisines de Vanves intervenez-vous ?', a: 'Dans toutes : [Malakoff](/mites/malakoff), [Issy-les-Moulineaux](/mites/issy-les-moulineaux), [Clamart](/mites/clamart), ainsi que [Paris 14e](/mites/paris-14) et [Paris 15e](/mites/paris-15). Pour le reste de l’Île-de-France, partez de notre page [traitement des mites](/services/mites).' },
    { q: 'Quels chiffres vous donner au téléphone pour un devis ?', a: 'Trois : le nombre de papillons vus en une semaine, le nombre de pièces touchées, la surface du logement. Avec une photo, l’**exterminateur** peut vous donner un prix. Appelez le **07 68 07 72 19** ou passez par WhatsApp, le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Vanves', 'trois quartiers, église Saint-Rémy, lycée Michelet, logement en 2020'),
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
      titre: 'Se débarrasser des mites à Vanves (92170) : 7 nombres à retenir',
      points: [
        '**2 espèces** : celle des denrées et celle des lainages, jamais interchangeables.',
        '**1 foyer** au moins derrière plusieurs papillons : c’est lui qu’il faut trouver.',
        '**120 € TTC** : le prix de départ pour une pièce, sur devis au-delà ([tarifs](/tarifs/mites)).',
        '**4 moyens** : aspiration, vapeur sèche, froid, insecticide placé dans les fentes.',
        '**0 produit** sur vos aliments, vos vêtements ou votre literie.',
        '**1 an** de garantie, avec un nouveau passage si besoin.',
        '**7 jours sur 7** pour une urgence, sans majoration.',
      ],
    },
    barometre: 'Aucun nombre de cette page n’est avancé sans origine : la liste des sources se trouve tout en bas. À lire aussi, [les mites alimentaires de la cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements en détail](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avant de compter, assurez-vous de compter le même insecte. Notre page [identifier un nuisible](/identifier-nuisible) rassemble les petites bêtes que l’on confond avec une mite.',
    methodes: {
      titre: 'Quelle méthode selon l’ampleur ? L’élimination des mites à Vanves, du petit foyer au grand',
      intro: 'Trois larves dans un sachet et trente cocons dans une cuisine n’appellent pas la même réponse. Nous ajoutons les moyens un par un, et nous nous arrêtons dès que le compte y est.',
      items: [
        { t: 'Toujours : retirer et aspirer', x: 'Quel que soit le nombre, on commence par ôter la source et aspirer les fentes. Chaque cocon retiré est un papillon de moins à attendre.' },
        { t: 'Dès qu’il y a des cocons : la vapeur', x: 'Une chaleur sèche appliquée lentement sur les étagères, les plinthes ou les tapis compatibles. Elle agit sans résidu, mais seulement là où elle passe.' },
        { t: 'Pour quelques pièces précieuses : le froid', x: 'Adapté à un petit nombre de textiles délicats. Au-delà d’un certain volume, le nettoyage à sec prend le relais, selon les étiquettes.' },
        { t: 'Quand le foyer s’est dispersé : l’insecticide', x: 'Le technicien Certibiocide le dépose dans les interstices, à l’écart des denrées et du linge, puis vous indique le délai de retour.' },
        { t: 'Pour vérifier : le piège', x: 'Chaque modèle n’attire qu’une espèce, et seulement ses mâles. On lit son total, on le compare, on n’attend pas de lui qu’il fasse le travail.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons, pas une de plus, de choisir notre société de désinsectisation à Vanves',
      items: [
        { t: 'Un : l’espèce est confirmée', x: 'Une photo nette nous permet de séparer mite de cuisine, mite de laine et anthrène.' },
        { t: 'Deux : la source est cherchée', x: 'Nous ne traitons pas des papillons, nous remontons au paquet, au tapis ou au nid.' },
        { t: 'Trois : le prix est dit', x: 'Il est établi avant la visite et ne dépend ni de l’heure ni du jour.' },
        { t: 'Quatre : les moyens sont gradués', x: 'Un petit foyer ne reçoit pas le traitement d’un grand. Vous ne payez pas pour du superflu.' },
        { t: 'Cinq : l’intervention est discrète', x: 'Dans une ville où l’on se croise, un véhicule banalisé peut être demandé.' },
        { t: 'Six : le résultat est suivi', x: 'Relevé des pièges, garantie d’un an, attestation pour le bailleur ou le syndic.' },
      ],
    },
    attente: {
      titre: 'En attendant le passage à Vanves : tenir un relevé des mites en cinq lignes',
      faire: [
        'Noter le **jour**, la pièce et le nombre de papillons.',
        'Compter les **paquets ouverts** et mettre à part les suspects.',
        'Photographier chaque **larve** avant de la retirer.',
        'Relever la position des **vêtements percés** sur l’étagère.',
        'Garder les insectes **morts** dans un petit pot fermé.',
      ],
      eviter: [
        'Multiplier les **pièges** dans toutes les pièces sans rien trier.',
        'Croire l’affaire réglée après **deux soirs** sans papillon.',
        'Ouvrir un sac infesté **dans la chambre** pour montrer les larves.',
        'Employer un **fumigène** au milieu des denrées.',
        'Conserver un aliment touché en ôtant **seulement** les fils visibles.',
      ],
      note: 'Dans un tiroir de famille, d’anciennes boules contiennent peut-être du **paradichlorobenzène**, interdit comme biocide dans l’Union européenne depuis 2008. N’en remettez pas une seule dans l’armoire et signalez-les au technicien.',
    },
    tarifsIntro: 'Le prix à Vanves se calcule sur peu de données : l’espèce, le nombre de pièces, la surface et l’ancienneté supposée du foyer. Vos photos et votre relevé suffisent pour une estimation, donnée sans frais.',
    garantie: {
      titre: 'Garantie à Vanves : douze mois pour ramener le compte à zéro',
      paras: [
        'Après le traitement, attendez-vous à voir encore un ou deux papillons. Leurs cocons étaient déjà formés. Ce qui nous intéresse, c’est la suite des chiffres : quatre, deux, un, puis plus rien, voilà une évolution normale. Inscrivez-la sur le même relevé qu’avant l’intervention.',
        'Une série qui repart, une larve claire dans un paquet récent, un nouveau trou accompagné de soie : appelez-nous sans attendre d’en compter davantage. Pendant un an, la **garantie** nous fait revenir, reprendre l’inspection et traiter de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Vanves : des mites mesurées, un suivi que l’on peut montrer',
      intro: 'Sièges d’entreprise, écoles, commerces du centre : la ville est petite, mais ses métiers sont variés. Pour chacun, un relevé écrit vaut mieux qu’une impression.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Nombre de lots contrôlés, écartés, conservés : ces données alimentent votre dossier d’hygiène, que le règlement (CE) n° 852/2004 rend nécessaire. Le traitement épargne toute denrée.' },
        { t: 'Établissements scolaires', x: 'Réserve de cuisine, salle des professeurs, placards d’atelier : nous passons pendant les vacances ou le mercredi soir, local par local.' },
        { t: 'Sièges et bureaux', x: 'Une moquette de laine, des fauteuils en feutre, trente tiroirs à biscuits. Un plan des étages nous aide à placer les pièges et à suivre l’évolution.' },
        { t: 'Vestiaires et salles de spectacle', x: 'Costumes, chapeaux et rideaux de scène ont des matières recherchées par les larves. Nous inspectons par portant et proposons un devis à la mesure du stock.' },
      ],
    },
    prevention: {
      titre: 'Garder le compte à zéro : cinq réflexes contre les mites à Vanves',
      items: [
        { t: 'Un paquet ouvert à la fois', x: 'Finir le riz avant d’en entamer un autre réduit le nombre de proies faciles.' },
        { t: 'Un contenant par denrée', x: 'Si un bocal est contaminé, les autres ne le sont pas. Le mélange fait perdre cet avantage.' },
        { t: 'Un tour de penderie par saison', x: 'Quatre fois l’an, sortez les lainages immobiles et regardez les coutures en pleine lumière.' },
        { t: 'Un lavage avant chaque rangement', x: 'La sueur attire les larves. Un pull porté deux heures compte comme un pull porté.' },
        { t: 'Un piège témoin', x: 'Laissé après le traitement, il sert d’alerte. Un mâle capturé n’est pas une invasion, mais il invite à ouvrir le placard.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Vanves (92170) : quand le nombre s’emballe',
      paras: [
        'Hier deux papillons, ce matin une dizaine, et des larves dans les céréales : une éclosion groupée peut surprendre. L’**urgence** consiste alors à isoler le bon paquet, pas à pulvériser au hasard. Nous répondons tous les jours, soir et week-end inclus, au même prix.',
        'Un appel au **07 68 07 72 19** ou une photo sur WhatsApp, et l’**exterminateur** vous indique le geste à faire sur le moment. Il chiffre ensuite le traitement et organise sa venue à Vanves depuis notre base de Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie** de Vanves ne prend pas en charge les mites d’un logement privé. Le **propriétaire** ou le **syndic** reste votre premier contact. Si un logement insalubre ou un local à l’abandon est à l’origine de plusieurs infestations, le service d’hygiène peut être informé par écrit.',
  },
}

export default fiche
