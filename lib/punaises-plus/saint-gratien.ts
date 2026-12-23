import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95555',
  signes: {
    titre: 'Punaises de lit à Saint-Gratien : les six traces à photographier',
    intro: 'Rideaux tirés, plafonnier éteint, une seule lampe tenue au ras du tissu : la lumière rasante fait ressortir le relief. Voici les six clichés qui nous renseignent, et les coins d’un logement gratiennois où les prendre.',
    items: [
      'Plate et brune à jeun, gonflée et rougeâtre après son repas, longue de 5 à 7 mm. Dans une chambre de tour, cherchez-la d’abord côté cloison, là où le sommier frôle le mur.',
      'Couleur paille, 1,5 à 4,5 mm selon l’âge. Elles restent près du dormeur : posez un papier blanc sous une latte, tapotez le bois, puis regardez ce qui est tombé.',
      'Un millimètre à peine, la teinte du lait. Dans les maisons anciennes autour de l’**église**, ils se logent sous le rebord des lames de plancher, hors d’atteinte du balai.',
      'De petites marques sombres, comme laissées par un feutre fin. Sur le lit d’enfant, regardez le dessous de la barrière et les trous de vis.',
      'Des boutons alignés ou groupés, au réveil, sur la peau restée découverte. Ils alertent, sans désigner le coupable : seul l’insecte ou sa trace permet de conclure.',
      'Mues, taches et insectes de toutes tailles réunis au même endroit : plusieurs générations cohabitent. Photographiez de près, puis de loin, et laissez le meuble en place.',
    ],
  },
  chiffres: {
    titre: 'Logements et punaises de lit : ce que l’Insee nous apprend sur Saint-Gratien',
    intro: 'Aucune statistique communale ne recense les punaises. Le recensement dit en revanche comment on habite ici, depuis quand et avec qui. Neuf valeurs suffisent à comprendre pourquoi une recherche ne se mène pas au forum comme au bord du lac. Lisez-les en pensant à votre propre palier, ou à votre propre escalier.',
    lignes: [
      { i: 'Trois-pièces', v: '2 698, soit 29,6 % des résidences principales', x: 'C’est la taille la plus répandue de la commune : deux chambres et un séjour, soit trois endroits où quelqu’un peut s’endormir.' },
      { i: 'Le même format en 2012', v: '1 999, soit 22,5 %', x: 'Le T3 a gagné du terrain en onze ans, alors que le quatre-pièces reculait de 2 648 à 2 336 logements.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '4 599, soit 50,4 %', x: 'Un foyer sur deux a eu une décennie pour remplir ses placards. Le tri précède ici la recherche.' },
      { i: 'Installés depuis moins de deux ans', v: '877, soit 9,6 %', x: 'Les nouveaux venus sont rares. Une infestation peut donc aussi bien venir d’un voyage ou d’un achat que d’un camion.' },
      { i: 'Appartements', v: '7 388, soit 74,6 %', x: 'Trois logements sur quatre environ ont un palier, une colonne et des voisins à prévenir.' },
      { i: 'Constructions de 1971 à 1990', v: '3 293, soit 36,2 %', x: 'La période la mieux représentée : sols lisses, plinthes rapportées, coffrages de tuyaux que l’on inspecte un par un.' },
      { i: 'Bâtis avant 1919', v: '256, soit 2,8 %', x: 'Un tout petit parc, mais le plus long à examiner, à cause des planchers et des boiseries.' },
      { i: 'Couples avec enfants', v: '2 582, soit 28,1 % des ménages', x: 'Trois ou quatre dormeurs sous le même toit : interroger chacun sur ses piqûres aide à repérer la chambre de départ.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 établissements, 148 chambres', x: 'Dont un hôtel non classé de 98 chambres : la surveillance s’y organise étage par étage.' },
    ],
    note: 'Sources : Insee, recensement de la population 2023 pour les logements et les ménages, parc hôtelier au 1er janvier 2026. Ces valeurs décrivent des murs et des habitants, jamais un taux d’infestation. Les chiffres nationaux sur l’insecte figurent dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Votre logement à Saint-Gratien face aux punaises de lit : six cas, six réponses',
    intro: 'Une tour, un T3 des Raguenets et une maison du nord ne se fouillent pas dans le même ordre. Trouvez votre ligne, puis le traitement des punaises de lit qui lui convient.',
    lignes: [
      { l: 'T3 en étage élevé près du forum', risque: 'Deux chambres, canapé, plinthe longeant la gaine', methode: 'Protocole **mixte** : froid sur les couchages, produit déposé dans les fentes', preparer: 'Demander au gardien ou au syndic qui prévenir au-dessus et au-dessous' },
      { l: 'Appartement familial aux Raguenets', risque: 'Lits superposés, placards pleins, chevets', methode: '**Neige carbonique** sur les lits, vapeur le long des murs', preparer: 'Écrire au bailleur, libérer le dessous des lits' },
      { l: 'Studio ou deux-pièces', risque: 'Convertible, étagère au-dessus de l’oreiller, voilages', methode: '**Cryogénie** du mécanisme et des coussins', preparer: 'Replier le couchage, trier les livres posés près de la tête' },
      { l: 'Pavillon côté avenue Mathilde', risque: 'Chambres de l’étage, pièce où dorment les invités', methode: 'Inspection de chaque couchage, traitement des seules pièces occupées par l’insecte', preparer: 'Noter où chacun a dormi depuis les premières piqûres' },
      { l: 'Maison de pierre près de l’ancienne poste', risque: 'Marches de bois, plancher, bas de porte', methode: '**Vapeur sèche** dans les joints, froid sur la literie', preparer: 'Rouler les tapis sur place, dégager le palier' },
      { l: 'Chambre d’hôtel', risque: 'Tête de lit fixée, porte-bagages, fauteuil', methode: 'Froid sans résidu, contrôle des chambres voisines', preparer: 'Retirer la chambre de la vente, garder la literie dedans' },
    ],
    fin: 'Un doute entre deux lignes ? Une photo du lit et une autre de la pièce entière suffisent pour en parler. Le premier prix est de **290 € TTC** pour un studio ou un T1 ; les autres surfaces font l’objet d’un devis gratuit, expliqué sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Saint-Gratien : le guide d’une petite ville où l’on vit les uns contre les autres',
    intro: 'Sept scènes ordinaires, du palier d’une tour au fauteuil de cinéma, avec ce qu’elles changent vraiment pour l’insecte et pour vous.',
    blocs: [
      {
        t: 'Le trois-pièces gratiennois : vivre normalement entre les deux visites',
        paras: [
          'Dans un T3, personne ne dispose d’une aile à condamner. Il faut cuisiner, travailler et coucher les enfants pendant que le **traitement des punaises de lit** suit son cours. La règle tient en une phrase : chacun garde son lit. Un dormeur qui migre vers le canapé emmène l’insecte avec lui, car c’est lui, et non le matelas, que la punaise recherche.',
          'Donnez à chaque chambre un coin propre, par exemple une chaise en plastique ou une caisse à couvercle, où ne vont que des vêtements lavés à 60 °C. Le linge porté part dans un sac noué, directement jusqu’à la machine. Rien ne transite par la chambre d’à côté. Ce circuit court évite de transporter des larves de 1,5 mm, invisibles dans un pli de chaussette. Le soir, posez le téléphone et le livre sur le chevet, jamais dans la couverture : moins il y a d’objets autour du dormeur, plus le contrôle du matin est rapide.',
          'Les dix à quinze jours qui séparent les deux passages ne sont pas une attente vide : les œufs éclosent en 7 à 15 jours. Apercevoir une jeune punaise dans cet intervalle ne signifie donc pas que la première séance a raté. Photographiez-la, notez la pièce et transmettez-nous l’image. Le technicien commencera par cet endroit à son retour, sans avoir à tout reprendre depuis l’entrée. Tenez un petit relevé sur la porte du réfrigérateur, avec trois colonnes : la date, la chambre, ce que l’on a vu. Même les cases vides servent, puisqu’elles montrent quelles pièces sont restées calmes.',
        ],
      },
      {
        t: 'Au-dessus, au-dessous, en face : le mot à glisser dans une tour du centre',
        paras: [
          'Autour du forum, un appartement touche ceux du palier, celui du dessus et celui du dessous. L’insecte ne prend pas l’ascenseur : il longe un tuyau, passe sous une porte palière ou voyage dans un meuble que l’on descend. Prévenir ces quelques foyers compte plus qu’alerter la tour entière, ce qui inquiéterait tout le monde sans aider personne.',
          'Restez bref et concret. Un exemple type : « Nous avons trouvé des punaises de lit et un traitement est programmé. Pourriez-vous regarder les coutures de vos matelas et me dire si vous voyez des points noirs ? » Pas d’excuses, car la propreté n’y est pour rien. Pas de reproche non plus : remonter l’origine à coup sûr est rarement possible. Proposez plutôt de montrer vos propres photos : un voisin qui a vu une vraie trace saura la reconnaître chez lui, alors qu’une description au téléphone laisse place à toutes les confusions.',
          'Transmettez ensuite les réponses au syndic ou au bailleur, avec les numéros d’étage. Il décidera d’un contrôle des appartements proches, et notre devis précisera chaque logement visité. Pour convaincre un occupant hésitant, la [détection canine](/blog/detection-canine-punaises-de-lit) est une option, sur devis : elle peut éclairer un doute là où l’œil n’a rien trouvé. Et si le palier reste muet, ne différez pas votre propre rendez-vous pour attendre une réponse unanime. Votre logement est traité d’abord, les autres sont contrôlés dès que leur porte s’ouvre.',
        ],
      },
      {
        t: 'Vingt ans dans les mêmes murs : trier avant de traiter',
        paras: [
          'Les propriétaires gratiennois occupent leur logement depuis 18,2 ans en moyenne, les locataires HLM depuis 17,6 ans. À cette échelle, les choses se déposent en couches : une collection sous le lit, deux couettes de rechange, le berceau gardé pour les petits-enfants. Chaque objet proche du couchage est un abri possible.',
          'Ne videz pas tout d’un coup. Commencez par le mètre qui entoure le lit, puis arrêtez-vous. Trois sacs suffisent : ce qui se lave à 60 °C, ce qui tient dans un congélateur à −20 °C pendant au moins 72 heures, ce qui ne supporte ni l’un ni l’autre. Étiquetez le dernier et montrez-le au technicien ; photos, livres et cadres appellent un simple examen, page ou angle par angle. Avec 2 573 habitants de 65 à 79 ans et 1 203 de 80 ans ou plus, la commune compte aussi des foyers où ce tri fatigue vite. Étalez-le sur plusieurs jours, un tiroir à la fois, et demandez à un proche de porter les sacs.',
          'Et pour les objets à jeter ? Fermez-les dans la chambre, avant de traverser l’appartement. Un carton ouvert, traîné dans l’entrée puis dans l’ascenseur, laisse derrière lui ce dont vous vouliez vous débarrasser. Quant au matelas, attendez notre avis : dans bien des situations il se conserve, comme l’explique l’article [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas).',
        ],
      },
      {
        t: 'Une séance au cinéma du forum : faut-il s’inquiéter ?',
        paras: [
          'La question revient dès qu’une salle est accusée quelque part. Une punaise peut se trouver dans un siège, apportée par un vêtement ou un sac. Mais elle a besoin d’un hôte immobile, la nuit, pour s’installer durablement ; une salle se vide entre deux films. Le lieu qui compte reste celui où vous dormez.',
          'Inutile, donc, de renoncer au grand écran ou à la médiathèque. Gardez votre manteau sur les genoux plutôt que roulé contre le dossier, et votre sac fermé. De retour, suspendez la veste dans l’entrée. Ces gestes prennent dix secondes et ne transforment pas la soirée en opération de décontamination. Le même bon sens vaut dans le RER C, chez le coiffeur ou au restaurant : une assise de passage n’est pas un lit, et l’insecte n’a aucune raison de suivre quelqu’un qui bouge.',
          'En revanche, les facteurs que retient l’Anses méritent toute votre attention : les voyages, les meubles d’occasion, le logement partagé, la location. Si des piqûres apparaissent, cherchez d’abord de ce côté-là, dans les semaines passées. Notre article consacré aux [punaises au cinéma](/blog/punaises-de-lit-cinema) fait la part entre la crainte et le risque.',
        ],
      },
      {
        t: 'Au bord du lac : la chambre du grand qui revient le week-end',
        paras: [
          'Imaginons un pavillon du nord de la ville. L’aînée étudie ailleurs, rentre un samedi sur deux et retrouve son lit d’adolescente. Son sac de linge monte à l’étage, s’ouvre sur la couette, puis repart le dimanche. Si sa chambre d’étudiante est touchée, la maison peut l’être aussi, sans que les parents soient piqués les premiers.',
          'Déplacez simplement l’arrivée du sac. La machine à laver devient la première étape, la chambre la seconde. Les vêtements vont dans le tambour à 60 °C quand l’étiquette le permet, le sac vide reste au garage ou dans la salle de bains. Le dimanche soir, un regard sur le drap et sur l’angle du matelas boucle le week-end. Dans une maison à étage, ce rituel évite le pire scénario, celui d’une chambre peu occupée où la colonie grandit pendant des semaines sans que personne ne la remarque.',
          'Si une trace apparaît, prévenez-la avant même de nous écrire. Deux adresses reliées par le même sac doivent être contrôlées toutes les deux, faute de quoi l’une réinfeste l’autre. Dans la maison, ne fermez pas la pièce en attendant son prochain passage : une punaise adulte patiente plusieurs mois sans manger, et finit par chercher un autre dormeur au bout du couloir.',
        ],
      },
      {
        t: 'Deux hôtels, 148 chambres : ce que le voyageur et l’exploitant peuvent faire',
        paras: [
          'Vous logez des proches à l’hôtel pour un mariage ou un baptême ? Conseillez-leur de poser la valise dans la salle d’eau en arrivant, puis de soulever deux coins du drap-housse. Trente secondes suffisent. Une marque sombre le long de la couture, et l’on demande une autre chambre à la réception, calmement, photo à l’appui. Le réflexe vaut aussi pour un hôtel de quartier que l’on connaît depuis toujours.',
          'Côté exploitant, la difficulté tient à la rotation. Avec 98 chambres dans un seul établissement, personne ne peut tout ausculter chaque matin. Un roulement marche mieux : quelques chambres examinées à fond par jour, la date inscrite sur un tableau, et la totalité revue à intervalle régulier. Un signalement de client passe toujours devant le planning. Pensez aussi aux meubles que l’on permute d’une chambre à l’autre lors d’une réparation : un fauteuil déplacé sans contrôle peut ruiner le travail de l’étage entier.',
          'La **neige carbonique** a ici un avantage concret : aucun résidu sur le couchage. Les chambres contiguës, celle du dessus et celle du dessous sont vérifiées dans la foulée. L’attestation remise ensuite prend place dans le dossier de l’étage. Pour le voyageur qui se réveille avec des boutons, tout est détaillé dans [que faire à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Remonter la piste : trois questions à se poser en famille',
        paras: [
          'Avant l’arrivée du technicien, réunissez tout le monde autour de la table. Première question : qui a été piqué, et depuis quelle date ? La peau ne réagit pas de la même façon chez chacun, aussi l’absence de bouton n’innocente aucun lit. Une réponse approximative vaut mieux qu’un silence ; un anniversaire ou un retour de vacances sert de repère.',
          'Deuxième question : qu’est-ce qui est entré ici dans les trois derniers mois ? Une valise, un fauteuil donné, un matelas d’appoint prêté, un ami resté dormir. Troisième question : qui a changé de place la nuit ? Ce dernier point surprend, mais il explique bien des colonies retrouvées dans un salon où personne ne dort d’habitude. Pensez au parent qui finit la nuit sur le canapé pour ne pas réveiller l’autre, ou à l’enfant malade couché quelques jours près de vous. L’insecte a suivi le même chemin, avec un temps de retard.',
          'Notez tout sur une feuille, sans chercher de responsable. Un enfant peut tenir le crayon, cela le rassure. Nous partons de ce récit pour choisir l’ordre des pièces, et nous le confrontons à ce que montrent les meubles. Si l’histoire désigne un lieu extérieur, bureau ou foyer, vous pourrez aussi le prévenir. Et si rien ne ressort, ce n’est pas grave : le [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit), lu dans les traces, donne déjà une idée de l’ancienneté.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Saint-Gratien : le calendrier d’un T3 en tour, étape par étape',
    intro: 'Situation type : un T3 au huitième étage d’un immeuble du centre, deux parents, une fille de six ans, des piqûres depuis trois semaines.',
    etapes: [
      { t: 'Un soir, la photo', x: 'La mère envoie sur WhatsApp l’image d’un point noir au bord du matelas. Nous disons ce que nous y voyons et demandons, si besoin, un second cliché plus net.' },
      { t: 'Le prix, sur écran', x: 'Le devis arrive par écrit, sans frais. Il mentionne les pièces concernées et les deux passages compris. Le technicien ne se déplace qu’après votre accord.' },
      { t: 'Le week-end de préparation', x: 'Le linge de lit tourne à 60 °C, deux peluches rejoignent le congélateur, les tiroirs du chevet sont vidés. Le père prévient les voisins du dessus et du dessous. Les meubles, eux, ne bougent pas de la pièce où ils se trouvent.' },
      { t: 'Le premier passage', x: 'Lits, canapé, plinthes et coffrage de la gaine sont inspectés, puis traités par le froid, la vapeur ou un protocole mixte. Chacun redort dans sa chambre.' },
      { t: 'La visite de contrôle', x: 'Dix à quinze jours après, le technicien reprend les foyers repérés et cherche les larves écloses. Vos observations de la quinzaine orientent ses premiers gestes, et vous pouvez profiter de sa présence pour montrer un meuble qui vous inquiète.' },
      { t: 'L’année de garantie', x: 'L’attestation est rangée avec les papiers du logement. Un signe réapparaît dans une pièce traitée ? Un message suffit pour demander notre retour.' },
    ],
  },
  choisir: {
    titre: 'Choisir son entreprise contre les punaises de lit à Saint-Gratien : six preuves à demander',
    intro: 'Vous confiez vos chambres à quelqu’un que vous n’avez jamais vu. Voici ce qu’une société de désinsectisation doit pouvoir vous montrer.',
    criteres: [
      { t: 'Un devis que l’on comprend seul', x: 'Surface, pièces, méthode, nombre de visites : si vous devez rappeler pour déchiffrer une ligne, demandez qu’elle soit réécrite.' },
      { t: 'La date du retour', x: 'La seconde séance doit être prévue dès le départ, dix à quinze jours après la première. Chez nous, elle fait partie du même prix.' },
      { t: 'Une réponse sur les voisins', x: 'Dans une tour, demandez comment seront vérifiés les logements mitoyens. Un exterminateur qui n’aborde jamais ce sujet oublie la moitié du problème.' },
      { t: 'Le Certibiocide', x: 'Ce certificat concerne l’emploi des insecticides professionnels. Demandez à le voir ; notre technicien le présentera sans se formaliser.' },
      { t: 'Une consigne écrite avant la visite', x: 'Que laver, que laisser, que ne surtout pas déplacer avant un traitement des punaises de lit : la liste doit vous parvenir assez tôt pour être suivie sans courir.' },
      { t: 'Ce qui se passe après', x: 'Lisez la durée et les conditions de la garantie. La nôtre dure un an et s’accompagne d’une attestation datée, utile aux locataires comme aux vendeurs.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles monter jusqu’au dernier étage d’une tour ?', a: 'Oui, la hauteur ne les arrête pas. Elles avancent le long des tuyaux et des plinthes, ou arrivent directement dans une valise ou un meuble. Un appartement tout en haut est donc exposé comme celui du premier. Ce qui compte, c’est ce qui y entre et l’état des logements qui le touchent.' },
    { q: 'Faut-il quitter son appartement à Saint-Gratien entre les deux passages ?', a: 'Non, il vaut mieux continuer à y dormir. Une chambre vide n’affame pas la colonie en deux semaines, puisqu’un adulte jeûne plusieurs mois. Votre présence garde en plus les insectes près des zones traitées. Partir chez des proches risque surtout d’ouvrir une seconde adresse à contrôler.' },
    { q: 'Que faire des livres rangés au-dessus du lit ?', a: 'Laissez-les dans la chambre et feuilletez-les sous une lampe, dos et reliure compris. Des points noirs sur la tranche signalent un abri. Les ouvrages sans trace vont dans un sac fermé, rangé à l’écart du lit. Signalez au technicien ceux qui sont tachés : le froid de la neige carbonique ne laisse pas de résidu et peut convenir selon leur état.' },
    { q: 'Mon enfant de six ans a peur de dormir : que lui dire ?', a: 'Dites-lui la vérité avec des mots simples : ce sont de petits insectes, ils ne transmettent pas de maladie connue et quelqu’un vient les enlever. Montrez-lui le drap propre et la lampe qui sert à vérifier. Évitez de lui faire changer de lit, cela déplacerait aussi le problème.' },
    { q: 'Les piqûres ont cessé : puis-je annuler la visite ?', a: 'Attendez avant de conclure. Une punaise ne se nourrit pas chaque nuit et une peau peut cesser de réagir. Inspectez coutures, lattes et chevets, puis envoyez-nous des photos. Si des traces fraîches ou des insectes sont visibles, le traitement des punaises de lit reste utile ; sinon, une surveillance de quelques semaines peut suffire.' },
    { q: 'Peut-on faire traiter l’appartement un dimanche à Saint-Gratien ?', a: 'Oui, nous travaillons sept jours sur sept, soirs et week-ends compris, sans majoration. En cas d’urgence, appelez le 07 68 07 72 19 en précisant la surface, l’étage et l’âge des enfants. Le prix vous est donné avant le déplacement, le dimanche comme en semaine, et la seconde visite reste comprise.' },
  ],
}
export default plus
