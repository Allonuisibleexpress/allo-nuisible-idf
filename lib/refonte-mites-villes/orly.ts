// Mites à Orly (25/12/2026). Angle : le voyage. Départs, retours, valises, souvenirs, absences : ce que les mites font quand on part et quand on rentre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/orly.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94054', 'Orly')
const WIKI_VILLE = wiki('Orly', 'quartiers, grand ensemble, zones d’activités, aéroport, logement en 2019, transports')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Épices rapportées de vacances, couverture de laine pliée au fond d’une valise, cuisine fermée pendant un mois : un voyage laisse aux mites plusieurs occasions. À Orly, ville d’aéroport où tout le monde n’a pas l’avion à prendre, nous vous aidons à contrôler ce qui rentre, et à traiter ce qui s’est installé pendant votre absence.',
  societe: {
    titre: 'Société de désinsectisation à Orly (94310) : les mites au départ, à l’arrivée et entre les deux',
    paras: [
      'Une mite ne prend pas l’avion, mais un sachet de pistaches ou un châle, si. La **mite alimentaire** peut se cacher dans une denrée achetée n’importe où, fruits secs, café, légumineuses, épices. La **mite des vêtements** attend dans la laine, la soie, le cuir ou la plume. Le voyage n’est pas la seule voie d’entrée, les courses du samedi en sont une autre, mais il réunit tous les ingrédients : on achète, on emballe, on range sans regarder.',
      'La ville porte le nom de son aéroport, et vit surtout ailleurs. Orly compte **24 658 habitants** sur **6,69 km²** (Insee), entre le plateau à l’ouest et la **Seine** à l’est, avec un vieux village, des quartiers de pavillons et un grand ensemble. En 2019, **80,4 %** des logements étaient des appartements. Notre **société de désinsectisation** adapte sa recherche à chacun, du placard d’entrée au garage.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice**, sept jours sur sept. Un conseil avant tout : un retour de vacances avec des boutons n’a rien à voir avec les mites, qui ne piquent pas. Regardez alors du côté des [punaises de lit à Orly](/punaises-de-lit/orly). Et si vos lainages sont troués sans la moindre soie, lisez la page [anthrènes à Orly](/anthrenes/orly).',
    ],
  },
  chiffres: [
    { valeur: '24 658', texte: 'habitants à Orly, 3 686 par km² : une moyenne qui mêle un aéroport, des zones d’activités et des quartiers très habités.', source: GEO },
    { valeur: '80,4 %', texte: 'des logements orlysiens étaient des appartements en 2019 : la valise s’y vide à deux pas de la penderie.', source: WIKI_VILLE },
    { valeur: '25 jours', texte: 'au plus court pour un cycle complet de mite alimentaire : une longue absence peut couvrir une génération entière.', source: UKY_612 },
    { valeur: '2 semaines', texte: 'de congélation au minimum, entre −18 et −20 °C, pour assainir un textile de laine ou de soie rapporté avec un doute.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Orly par escales : où les mites descendent, du plateau à la Seine',
    intro: 'Cinq haltes, d’est en ouest puis retour au fleuve. À chacune, une question de voyageur : où poser la valise, que faire des réserves avant de partir, que vérifier en rentrant ?',
    zones: [
      {
        nom: 'Le grand ensemble : Pierre au Prêtre, Aviateurs, Hautes Bornes',
        texte: 'À l’est de la commune, ces quartiers d’habitat collectif sont en rénovation. Dans un appartement, une valise peut finir sur l’armoire, sous le lit ou dans le placard d’entrée. Si elle contient encore une écharpe ou un bonnet de laine, elle devient un abri calme et sombre pour la **mite des vêtements**. Nous demandons à l’ouvrir. C’est un geste simple qui explique parfois les trous constatés dans la penderie juste au-dessous.',
        photo: photoVille('orly', 'vue-aerienne-grand-ensemble.jpg', 'Vue aérienne des quartiers est d’Orly et du parc des sports du Grand-Godet', 'Les **quartiers est d’Orly** vus du ciel : en appartement, la valise vide est un meuble de plus à contrôler.', 'Suaudeau', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue-aerienne-Orly-Grand-godet-Choisy-le-Roi-au-fond.jpg'),
      },
      {
        nom: 'Le Vieil Orly : la maison que l’on rouvre',
        texte: 'Autour de l’église **Saint-Germain**, le centre ancien garde des maisons à caves et à murs épais. Une habitation fermée quelque temps offre aux larves ce qu’elles recherchent : personne ne déplace le tapis, personne n’ouvre l’armoire. À la réouverture, le premier geste utile est de regarder l’envers du tapis de la chambre. Commencez par là, puis par les couvertures de laine restées pliées sur le lit d’amis.',
        photo: photoVille('orly', 'eglise-saint-germain.jpg', 'Chevet de l’église Saint-Germain dans le Vieil Orly', 'L’**église Saint-Germain** : dans une maison ancienne restée fermée, l’envers des tapis est la première chose à examiner.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Germain_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Georges-Méliès, la Cité Jardin, Grignon : pavillons et garages',
        texte: 'Des centaines de pavillons ont été construits à Orly entre **1910 et 1938**. Avant de partir, regardez ce qui reste au garage : sac de croquettes entamé, graines pour les oiseaux, provisions de secours. La **mite alimentaire** n’a pas besoin d’un propriétaire présent. Si des papillons volent dans l’entrée à votre retour, la fenêtre restée entrouverte n’est pas la première suspecte. Nous allons d’abord voir le sac.',
        photo: photoVille('orly', 'cite-jardin-rue-goujon.jpg', 'Pavillons à toits de tuiles et haies, rue Pierre-Goujon dans la Cité Jardin', 'La **Cité Jardin**, rue Pierre-Goujon : au garage, un sac de croquettes entamé peut nourrir des larves pendant toute une absence.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pierre_Goujon_-_Orly_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'Le Fer à Cheval et les deux gares du RER C',
        texte: 'Entre **Orly-Ville** et **Les Saules**, autour de la place Gaston-Viens, dominent les immeubles. Le tramway 9 y a son terminus. Pour qui rentre tard avec ses bagages, on peut être tenté de tout déposer dans la cuisine et de trier plus tard. Les denrées rapportées risquent alors de rejoindre le placard, encore dans leur papier. Prévoyez plutôt un bocal vide sur le plan de travail : le sachet d’épices y attendra d’être examiné.',
        photo: photoVille('orly', 'plan-eau-8-mai.jpg', 'Bassin à jets d’eau et massifs fleuris, place du 8-Mai-1945', 'La **place du 8-Mai-1945** : avant de mêler les denrées rapportées de voyage aux vôtres, un bocal séparé évite la contagion.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Plan_Eau_Place_8_Mai_1945_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Des bords de Seine au SENIA : ce qui transite',
        texte: 'À l’est, d’anciens terrains de bord de fleuve se renouvellent ; à l’ouest, le **SENIA**, les **Chaudronniers** et le Clos Pantin sont des zones d’activités voisines de l’aéroport. Dans un entrepôt, la marchandise est toujours en voyage. Un carton de fruits secs ou un lot de couvertures arrive, stationne, repart. L’infestation se déclare pendant la halte. Notre travail consiste à inspecter les zones d’attente, là où les lots se côtoient le plus longtemps.',
        photo: photoVille('orly', 'chemin-de-halage.jpg', 'Sentier bordé de hautes herbes sur le chemin de halage', 'Le **chemin de halage** à Orly : au bord du fleuve comme sur le plateau, un stock qui stationne est un stock à surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Halage_-_Orly_(FR94)_-_2022-06-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Passeport des mites : quatre clichés pour les identifier à Orly',
    intro: 'Pas de signalement plus fiable qu’un portrait. Relevez la couleur, la taille, le lieu où l’insecte a été vu, et comparez. Notre réponse par WhatsApp confirme l’espèce et ouvre le devis.',
    items: [
      {
        nom: 'Passagère des denrées : la pyrale des fruits secs',
        texte: 'Signe distinctif : des ailes **gris clair à l’attache, cuivrées à la pointe**. Lieu de résidence : farine, fruits secs, chocolat, lait en poudre, riz, café, thé. Elle se montre lorsqu’il fait autour de **20 °C**, été comme hiver dans un logement chauffé. Une femelle laisse derrière elle 100 à 300 œufs, si bien qu’un seul paquet infesté peut mettre en cause toute l’étagère.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : son aile à deux couleurs vaut une pièce d’identité.' },
      },
      {
        nom: 'Retrouvée au retour, morte sur le rebord',
        texte: 'Après une absence, des papillons morts sur l’évier ou l’appui de fenêtre racontent ce qui s’est passé : une génération est née pendant que vous étiez loin. Leur nombre donne une idée de l’ancienneté. Avant de les jeter, photographiez-les, puis ouvrez les denrées une à une. Une larve **blanc sale à rosée** ou un voile de soie désignera le paquet responsable.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : au retour de vacances, elle mérite une photo avant la poubelle.' },
      },
      {
        nom: 'Clandestine des lainages : la mite des vêtements',
        texte: 'Couleur : **or uni**. Taille : 7 à 10 mm. Habitude : fuir la lumière. Vous l’apercevrez en vidant une valise restée longtemps fermée ou en dépliant un plaid. Elle ne mange plus une fois adulte et se contente de pondre **40 à 50 œufs**. Ses larves blanc crème s’occupent de la laine, de la soie, des plumes, du feutre et du cuir.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une valise fermée avec un lainage dedans lui offre obscurité et tranquillité.' },
      },
      {
        nom: 'Dommages constatés à l’ouverture du bagage',
        texte: 'Un châle qui a voyagé intact et que l’on retrouve percé un an après n’a pas été abîmé par le transport. Cherchez les **tubes de soie**, les crottes de la même couleur que la fibre, une usure en plaques près des coutures. Le cycle de l’insecte allant d’un mois à deux ans, il est impossible de dater le jour d’entrée à l’œil nu.',
        photo: { ...PH_DEGATS, legende: 'De la **laine dévorée par des larves** : soie et crottes excluent l’accroc de fermeture éclair.' },
      },
    ],
  },
  local: {
    titre: 'Orly, avant de partir et en rentrant : les quatre moments où les mites avancent',
    paras: [
      '**Le jour du départ.** Penser au réfrigérateur ne suffit pas, il y a aussi le placard. Un paquet de farine entamé, un bol de croquettes, une boîte de biscuits mal refermée resteront à température ambiante pendant des semaines. Le cycle de la mite alimentaire dure typiquement une cinquantaine de jours, parfois 25 seulement. Deux minutes pour tout passer en bocal valent mieux qu’une surprise au plafond.',
      '**Pendant l’absence.** Plus de porte de penderie qui s’ouvre, plus d’aspirateur, plus de pull que l’on enfile. Or les vêtements portés régulièrement sont rarement attaqués, précisément parce qu’on les dérange. Un logement au repos est donc plus favorable aux larves qu’un logement vivant. Si quelqu’un passe arroser les plantes, demandez-lui aussi d’ouvrir l’armoire et de déplacer le tapis.',
      '**Le soir du retour.** La valise contient peut-être un tapis roulé, un bonnet en alpaga, un sachet de noix de cajou. Rien n’oblige à s’en méfier plus que d’un achat fait en bas de chez soi ; simplement, si l’on déballe fatigué, tout file à sa place sans examen. Séparez trois tas : ce qui se lave, ce qui se mange, ce qui doit passer au congélateur avant d’être rangé.',
      '**Quelques semaines plus tard.** Si des papillons apparaissent à ce moment-là, on ne fait plus forcément le lien avec le voyage. Cherchez à quel moment un objet nouveau est arrivé, puis où il a été posé. Cette simple question raccourcit la recherche. Le **traitement** des lieux n’a d’intérêt qu’une fois cet objet retrouvé, soigné ou jeté.',
    ],
  },
  intervention: {
    titre: 'Un traitement anti-mites à Orly (94310), organisé comme un itinéraire',
    etapes: [
      { t: 'L’enregistrement', x: 'Vos photos, la pièce touchée, la date de votre retour ou du dernier achat : avec cela, nous identifions l’espèce. Le prix du traitement est donné ensuite, **dès 120 € TTC pour une pièce**, ou par devis gratuit pour un pavillon, une réserve, un entrepôt ([barème mites](/tarifs/mites)).' },
      { t: 'Le contrôle des bagages', x: 'Valises, sacs de sport, cartons d’expédition, malles : le technicien ouvre tout ce qui a circulé, puis inspecte placards, penderie, dessous de tapis et garage. Ce qui est atteint est mis en sac étanche sur place, sans traverser le logement à découvert.' },
      { t: 'Le traitement proprement dit', x: 'Selon le cas : **aspiration** des doublures et des fentes, **vapeur sèche** sur les étagères et les tapis adaptés, consignes de **froid** pour les textiles fragiles, **insecticide** en application ciblée dans les plinthes et les interstices. Les vêtements, la literie et les denrées n’en reçoivent jamais.' },
      { t: 'Le retour à la normale', x: 'On remet en place le propre et le sain, chacun dans son contenant. Des pièges à phéromones servent de tableau d’affichage : tant que des mâles s’y prennent, la surveillance continue. L’attestation et la **garantie d’un an** accompagnent la fin du chantier, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Orly (94310) : cinq retours imaginés, cinq solutions',
    cas: [
      { t: 'Un mois d’absence, des papillons dans l’évier', x: 'Imaginons un appartement resté fermé tout l’été. Au retour, une dizaine de mites alimentaires mortes et quelques-unes en vol. Le coupable est un sac de semoule laissé ouvert. Nous vidons le placard avec vous, cherchons les cocons jusqu’au plafond, passons la vapeur sur les planches et traitons les fentes. Les conserves n’ont pas bougé.' },
      { t: 'Le tapis roulé dans la soute', x: 'Situation type d’un achat de vacances : un kilim de laine, déroulé au salon le soir même. Deux saisons plus tard, le bord est rongé. Nous l’inspectons sur ses deux faces, nous le traitons à la vapeur si ses teintures la supportent, et nous vérifions le canapé et les rideaux qui l’entourent.' },
      { t: 'La valise de l’hiver dernier', x: 'Prenons un bonnet, des gants et un pull de ski, rangés sans lavage dans leur bagage. La sueur attire les larves, l’obscurité les protège. Dans ce cas, on lave ou l’on nettoie à sec chaque pièce, on aspire la doublure et les coins de la valise, puis on contrôle le meuble sur lequel elle était posée.' },
      { t: 'L’appartement meublé pour équipages et voyageurs', x: 'Supposons un logement loué à la semaine : chaque occupant laisse un fond de paquet dans la cuisine. Le propriétaire reçoit un commentaire sur « des vers au plafond ». Nous intervenons entre deux séjours, vidons et traitons la cuisine, et conseillons de fournir des bocaux au lieu de garder les restes.' },
      { t: 'Le lot en transit dans une zone d’activités', x: 'Exemple d’un stockage de denrées sèches près de l’aéroport : un seul carton porte de la soie. L’exploitant bloque le lot, nous examinons ses voisins de palette, nettoyons et traitons les fentes du rayonnage, puis plaçons des pièges aux deux bouts de l’allée. Le compte rendu suit la marchandise.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des mites à Orly : la note est-elle pour vous, le bailleur ou le syndic ?',
    paras: [
      'Ce que vous avez rapporté chez vous reste à votre charge. Un tapis de vacances, un sachet de noix, une valise pleine de laine : le traitement qui en découle incombe en principe à **l’occupant**, locataire ou propriétaire. En 2019, seuls **32,5 %** des Orlysiens possédaient leur logement ; la question concerne donc d’abord des locataires.',
      'Autre cas : vous arrivez dans un logement et les mites vous y attendent. Le bailleur est tenu par la **loi du 6 juillet 1989 (article 6)** de vous livrer un bien sans espèces nuisibles ni parasites, exigence que reprend la définition du logement décent sur service-public.fr. Faites figurer les insectes sur l’état des lieux, avec photos, puis confirmez par courrier.',
      'Troisième cas, l’immeuble. Une cave collective, un local à poussettes, une gaine infestés : c’est au **gestionnaire** d’agir, bailleur social ou syndic, et la dépense de désinsectisation des parties communes peut être récupérée dans les charges. Pour les situations intermédiaires, consultez [nuisibles en location : qui prend en charge](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Peut-on rapporter des mites dans sa valise ?', a: 'Oui, à l’état d’œufs ou de larves, dans une denrée sèche ou un textile de laine. Ce n’est pas propre aux pays lointains : un marché de province ou une brocante présentent la même possibilité. Contrôlez les achats avant de les ranger, c’est la seule vraie barrière.' },
    { q: 'Que vérifier dans la cuisine avant de quitter Orly pour plusieurs semaines ?', a: 'Tout ce qui est sec et entamé : farine, semoule, céréales, fruits secs, chocolat, biscuits, croquettes. Mettez en bocal, finissez ou jetez. Un petit sac de graines peut passer quatre jours à −18 °C. Videz aussi la gamelle et la poubelle de tri où traînent des emballages.' },
    { q: 'Quel budget pour un traitement contre les mites à Orly ?', a: 'Pour une seule pièce, le prix part de **120 € TTC**. Au-delà, ou pour un local professionnel, nous chiffrons gratuitement d’après vos photos. Nos [prix pour les mites](/tarifs/mites) sont expliqués en ligne.' },
    { q: 'Je rentre de voyage et des papillons volent partout : par quoi commencer ?', a: 'Laissez la valise fermée et occupez-vous du placard. Comptez les insectes, photographiez-en un, puis cherchez le paquet qui contient de la soie ou des larves. Ensachez-le et sortez-le. Ensuite seulement, déballez vos affaires, dans une autre pièce.' },
    { q: 'Le froid de la soute tue-t-il les larves de mites dans un bagage ?', a: 'Ne vous y fiez pas. Pour un textile, il est recommandé un maintien d’au moins deux semaines entre −18 et −20 °C, en sac étanche. Un vol de quelques heures, à une température que vous ne connaissez pas, ne remplace pas ce protocole.' },
    { q: 'Comment traiter un plaid en alpaga acheté en voyage ?', a: 'Isolez-le dans un sac hermétique dès l’arrivée. S’il est lavable ou nettoyable à sec, suivez l’étiquette. Sinon, congelez-le deux semaines au moins, en laissant le sac fermé. Ce n’est qu’après cela qu’il rejoint le canapé ou l’armoire, au milieu des autres lainages.' },
    { q: 'J’habite aux Aviateurs et ma penderie jouxte la porte d’entrée : est-ce un problème ?', a: 'Non, à condition que les manteaux y tournent. Un vêtement porté chaque semaine est rarement attaqué. Celui qui reste accroché au fond toute l’année l’est plus facilement. Nettoyez-le et mettez-le sous housse, ou bien donnez-lui une vraie saison de sortie.' },
    { q: 'Ma maison du Vieil Orly a été fermée longtemps : faut-il un traitement préventif ?', a: 'Une inspection, plutôt. Sans larve, sans soie et sans dégât, il n’y a rien à traiter. Examinez l’envers des tapis, les couvertures pliées, les fauteuils, les fonds de placard. Si un seul de ces points est douteux, envoyez-nous une image avant de remettre la maison en service.' },
    { q: 'Les graines de sésame, les dattes et le thé rapportés sont-ils des aliments à mites ?', a: 'Fruits secs et thé figurent parmi les denrées colonisées par la pyrale, tout comme les noix, le cacao et les épices. Versez-les dans un récipient transparent à joint et observez-le quelques semaines. Un voile ou un ver se verra tout de suite, et n’ira pas plus loin.' },
    { q: 'À quel rythme une cuisine inoccupée peut-elle être envahie ?', a: 'La ponte éclôt en deux à quatorze jours et le cycle complet s’étale de 30 à 300 jours, 25 au plus rapide selon l’université du Kentucky. Un mois d’été dans un logement chaud peut donc suffire à voir éclore des adultes. En hiver, chauffage coupé, tout ralentit.' },
    { q: 'Les mites peuvent-elles vivre dans la doublure d’une valise ?', a: 'Elles peuvent s’y abriter si des fibres animales s’y trouvent ou si un lainage y est resté. Le plastique et le polyester ne les nourrissent pas. Aspirez les coins et les poches, retirez tout textile oublié, et rangez le bagage vide, propre et fermé.' },
    { q: 'Travaillez-vous avec les entreprises du SENIA et des Chaudronniers ?', a: 'Oui, sur devis. Entrepôt, cuisine d’entreprise ou vestiaire : nous nous calons sur vos arrivages et vos horaires, y compris le soir et le week-end sans majoration. Le [service aux professionnels](/professionnels) comprend un compte rendu et une attestation.' },
    { q: 'Quelle différence entre la mite de mon placard et celle de mon armoire ?', a: 'La première a des ailes bicolores et mange des denrées végétales sèches ; la seconde est dorée et ses larves dévorent des matières animales. Elles ne changent pas de régime en changeant de pièce. Notre comparatif des [deux mites et de leurs sept différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à trancher.' },
    { q: 'Une bombe antimites avant les vacances, est-ce une bonne idée ?', a: 'Non. Elle toucherait des papillons, pas les larves cachées dans une denrée ou un ourlet, et le produit se déposerait là où vous mangez et dormez. Préparez le départ autrement : denrées en bocal, lainages propres en housse, tapis aspiré des deux côtés.' },
    { q: 'Les anciennes boules blanches trouvées dans une malle sont-elles utilisables ?', a: 'Mettez-les de côté sans les réemployer. Celles à base de paradichlorobenzène ne sont plus autorisées comme biocide dans l’Union européenne depuis 2008. Quant aux planchettes de cèdre, l’université du Kentucky les juge rarement efficaces. Une malle propre et contrôlée protège mieux.' },
    { q: 'Doit-on quitter le logement pendant l’intervention ?', a: 'Pas pour l’aspiration ni pour la vapeur sèche, il suffit de laisser la pièce au technicien. Si un insecticide est appliqué dans des fentes, il vous indique combien de temps attendre avant d’y revenir. Prévenez-nous s’il y a un bébé, une personne asthmatique ou un animal.' },
    { q: 'Un tapis abîmé pendant un déménagement ou par des mites : comment savoir ?', a: 'Un frottement laisse une ligne nette ou une zone écrasée. Des larves rasent la laine irrégulièrement, déposent des grains de sa couleur et tissent des fourreaux. Retournez la pièce : si l’envers est touché aussi, sous une partie cachée, les mites sont l’hypothèse principale.' },
    { q: 'Quelles villes desservez-vous depuis Orly ?', a: 'Les plus proches d’abord : [Choisy-le-Roi](/mites/choisy-le-roi), [Thiais](/mites/thiais), [Villeneuve-le-Roi](/mites/villeneuve-le-roi) et [Villeneuve-Saint-Georges](/mites/villeneuve-saint-georges). Nous nous rendons aussi partout ailleurs en Île-de-France ; la page [traitement mites](/services/mites) présente la démarche.' },
    { q: 'Puis-je réserver un passage pour la date de mon retour ?', a: 'Oui, écrivez-nous depuis votre lieu de vacances avec les photos envoyées par un proche ou un voisin. Nous préparons le devis à distance et fixons un rendez-vous dès votre arrivée, week-end inclus. En attendant, demandez à cette personne de fermer la porte de la pièce.' },
    { q: 'Comment votre exterminateur confirme-t-il que tout est terminé ?', a: 'Par trois absences : plus de larves, plus de soie nouvelle, plus de captures dans les pièges au fil des semaines. Un papillon tardif né d’un ancien cocon ne contredit pas ce bilan. En cas de doute, la garantie d’un an permet de nous rappeler au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à Orly (94310) : la feuille de route en 7 lignes',
      points: [
        '**Avant de partir** : denrées en bocal, lainages propres, gamelle vide.',
        '**En rentrant** : trois tas, laver, manger, congeler.',
        '**Sur place** : inspection de la cuisine, de la penderie, des bagages et du garage.',
        '**Le prix** : traitement d’une pièce dès 120 € TTC, devis gratuit pour tout autre cas ([tarifs](/tarifs/mites)).',
        '**Les moyens** : aspiration, vapeur, froid, insecticide réservé aux fentes.',
        '**La suite** : attestation, pièges témoins, garantie 1 an.',
        '**En urgence** : appel possible chaque jour, soirées et week-ends au même prix.',
      ],
    },
    barometre: 'Chaque durée et chaque température indiquée sur cette page possède sa source, listée plus bas. Avant votre prochain départ, deux articles utiles : [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) et [protéger ses vêtements des mites](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte trouvé dans vos bagages n’a pas l’air d’une mite ? Passez-le au crible de notre outil [identifier un nuisible](/identifier-nuisible), photos à l’appui, avant de choisir un traitement.',
    methodes: {
      titre: 'Vapeur, froid ou produit : quel billet choisir pour l’élimination des mites ?',
      intro: 'Toutes ces techniques sont à bord. Le technicien les combine selon ce qui a été infesté et le temps dont vous disposez avant de réutiliser la pièce.',
      items: [
        { t: 'Le tri accompagné', x: 'Nous passons les denrées et les textiles en revue avec vous. Une bonne partie peut être conservée. Seul ce qui porte des larves, de la soie ou des crottes quitte le logement, dans un sac fermé.' },
        { t: 'L’aspiration des recoins', x: 'Doublures de valise, coulisses de tiroir, rebord de tapis, trous d’étagère : c’est là que se tiennent œufs et cocons. On vide l’appareil dehors dès la fin.' },
        { t: 'La vapeur sèche', x: 'Rapide et sans résidu, elle permet de réutiliser vite une cuisine. Nous la réservons aux matériaux qui supportent la chaleur, après un essai sur une zone cachée.' },
        { t: 'Le congélateur', x: 'Pour ce que ni l’eau ni la chaleur ne doivent toucher : châle, fourrure, chapeau de feutre. Le sac reste fermé du début à la fin du séjour, au moins deux semaines.' },
        { t: 'L’insecticide de fente et le piège', x: 'Le premier traite les interstices où des larves se sont réfugiées, appliqué par un technicien Certibiocide. Le second, à phéromones, n’attire que des mâles : il vérifie, il ne remplace rien.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qui distingue notre société de désinsectisation pour des mites à Orly',
      items: [
        { t: 'Un devis à distance', x: 'Vous êtes encore en déplacement ? Quelques photos envoyées par un proche nous permettent déjà d’annoncer un prix.' },
        { t: 'Des créneaux larges', x: 'Matin, soir, samedi, dimanche : le tarif reste le même, ce qui convient bien aux horaires décalés.' },
        { t: 'Une recherche de l’objet voyageur', x: 'Nous demandons ce qui est arrivé récemment, d’où, et où vous l’avez posé.' },
        { t: 'Des textiles respectés', x: 'Aucune pulvérisation sur vos souvenirs. Nous privilégions la vapeur ou le froid selon la matière.' },
        { t: 'Une venue sans enseigne', x: 'Le véhicule banalisé s’obtient sur simple demande au moment du rendez-vous.' },
        { t: 'Un suivi d’un an', x: 'Des larves au retour des vacances suivantes ? Nous vérifions et repassons si besoin.' },
      ],
    },
    attente: {
      titre: 'Orly : que faire des bagages et des placards en attendant votre rendez-vous ?',
      faire: [
        'Garder la valise **fermée** tant que l’origine n’est pas connue.',
        'Réunir les achats de voyage **en un seul endroit**, sous sac.',
        'Relever la **date** à laquelle chaque objet récent est arrivé.',
        'Photographier un papillon posé, **ailes bien visibles**.',
        'Placer les denrées encore saines dans des **bocaux étanches**.',
      ],
      eviter: [
        'Ranger la valise sous le lit **sans l’avoir aspirée**.',
        'Vider une bombe dans la cuisine **avant de repartir**.',
        'Confier à un voisin un **paquet douteux**.',
        'Étaler un tapis rapporté sur la **moquette de la chambre**.',
        'Attendre les prochaines vacances pour **nous appeler**.',
      ],
      note: 'De tout petits insectes sauteurs vous montent aux chevilles après une longue absence ? Rien à voir avec les mites : lisez plutôt [puces à Orly](/puces/orly).',
    },
    tarifsIntro: 'À Orly, un placard infesté pendant les vacances se traite au prix d’une seule pièce. Si les papillons ont eu le temps de gagner le garage ou l’étage d’un pavillon, un devis précise le montant, sans frais pour vous.',
    garantie: {
      titre: 'Partez tranquille : la garantie d’un an contre les mites à Orly',
      paras: [
        'Le traitement terminé, vous disposez de **douze mois** pour nous signaler une reprise. Une larve, un dépôt de soie, un piège qui se remplit de nouveau : envoyez une image, même depuis l’étranger, et nous convenons d’un passage si besoin. Un adulte isolé dans les premières semaines peut provenir d’un cocon déjà formé.',
        'Deux engagements de votre part rendent cette garantie utile : fermer les denrées avant chaque absence, et contrôler les textiles rapportés avant de les ranger. Une infestation nouvelle, introduite par un achat ultérieur, sort du cadre ; nous vous aiderons, mais il s’agira d’un autre dossier.',
      ],
    },
    pros: {
      titre: 'Hôtels, traiteurs, logistique à Orly : quand les mites voyagent avec vos clients ou vos lots',
      intro: 'Une ville voisine d’un aéroport compte des activités où tout passe, personnes comme marchandises. Un contrôle à l’arrivée y évite plus d’un traitement.',
      items: [
        { t: 'Hôtels et résidences de passage', x: 'Moquettes, couvertures, vestiaires, consignes à bagages : inspection tournante, traitement chambre libre, reprise rapide de la location.' },
        { t: 'Traiteurs et cuisines de production', x: 'Réserves sèches et zones de réception : nous vérifions les lots avant mélange. L’obligation de maîtriser les nuisibles découle du règlement (CE) n° 852/2004.' },
        { t: 'Transitaires et entrepôts', x: 'Pièges par quai, rayonnages aspirés, traitement des fentes à distance des marchandises, et liste des lots examinés.' },
        { t: 'Loueurs de costumes et de tapis', x: 'Chaque retour de location est une arrivée. Un sas de contrôle et un passage au froid évitent d’exposer tout le stock.' },
      ],
    },
    prevention: {
      titre: 'Orly sans mites : la liste à cocher avant chaque valise',
      items: [
        { t: 'Le placard en ordre', x: 'Rien d’ouvert, rien d’oublié derrière. Les restes d’un paquet se terminent avant le départ ou se jettent.' },
        { t: 'Les pulls lavés', x: 'Un lainage part en housse propre et sec. Porté une fois puis rangé, il sent la transpiration, et les larves la recherchent.' },
        { t: 'Le tapis retourné', x: 'Un passage d’aspirateur sur l’envers et sous les meubles, la veille, retire une partie des œufs.' },
        { t: 'Le bagage vérifié', x: 'À l’aller comme au retour, poches vidées et doublure aspirée. Aucun lainage n’y passe l’année.' },
        { t: 'Les souvenirs en quarantaine', x: 'Denrées dans un bocal à part, textiles au congélateur ou au nettoyage : ils rejoignent les autres quand ils sont sûrs.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Orly (94310) : vous rentrez ce soir, elles sont déjà là',
      paras: [
        'Découvrir des larves au plafond en posant ses bagages, trouver sa réserve de restaurant infestée après la fermeture annuelle, devoir livrer un lot douteux : autant l’admettre, cela ne tombe jamais bien. Traitons-le comme une **urgence**, en commençant par ce qu’il faut fermer et sortir.',
        'Un message WhatsApp ou un appel au **07 68 07 72 19** met en route l’**exterminateur de mites** : identification, prix, rendez-vous à Orly. La ligne vous répond tous les jours et le déplacement du week-end n’est pas majoré.',
      ],
    },
    mairieNote: 'Les mites d’un appartement ou d’un pavillon ne sont pas du ressort de la **mairie d’Orly**. Votre **bailleur**, public ou privé, est concerné si elles étaient présentes à votre arrivée ou si elles viennent des parties communes, votre **syndic** en copropriété. Le service d’hygiène reste utile face à un logement insalubre ou abandonné.',
  },
}

export default fiche
