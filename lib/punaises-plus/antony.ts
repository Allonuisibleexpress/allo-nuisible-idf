import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92002',
  signes: {
    titre: 'Antony : six traces de punaises de lit à savoir lire dans une chambre',
    intro: 'Une chambre d’étudiant et une chambre de pavillon ne cachent pas l’insecte aux mêmes endroits, et la [liste des cachettes](/blog/ou-se-cachent-les-punaises-de-lit) est longue. Pour chaque photo, voici le recoin à éclairer en premier dans un logement antonien.',
    items: [
      'Brune, plate, de 5 à 7 mm : à jeun, on dirait une petite lentille. Dans un lit étroit de résidence, cherchez-la là où le cadre métallique touche le mur.',
      'De 1,5 à 4,5 mm et presque incolores, elles rougissent après leur repas. Sur la housse claire d’un lit d’enfant, inclinez la lampe : c’est leur ombre qui les trahit.',
      'Un millimètre, blanc nacré, collé au support. Dans une maison des **Castors** agrandie, regardez la fente laissée entre la cloison ajoutée et l’ancienne plinthe.',
      'On les confond avec du feutre ou de la moisissure. Passez un coton mouillé : si la tache brunit et s’étale sur le bois du sommier, photographiez-la.',
      'Trois ou quatre boutons rapprochés, sur l’avant-bras ou la cheville restés hors du drap. Un moustique du jardin peut faire pareil : examinez le lit avant de conclure.',
      'Peaux vides, œufs et adultes réunis dans l’angle d’un tiroir de lit : la colonie vit là. Refermez doucement, laissez le meuble en place et envoyez une photo.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Antony : ce que le recensement dit de vos chambres',
    intro: 'Deux villes cohabitent dans ces lignes : celle des propriétaires installés depuis longtemps et celle des arrivants, dans de petits logements. L’Insee mesure ici l’habitat, jamais l’insecte.',
    lignes: [
      { i: 'Ménages présents depuis dix ans ou plus', v: '13 746, soit 49,3 %', x: 'Les objets s’accumulent sous les lits et dans les combles. Un tri par pièce, étalé sur une semaine, rend l’inspection possible sans épuiser la maisonnée.' },
      { i: 'Logements de cinq pièces ou plus', v: '7 772, soit 27,8 %', x: 'Autant prévoir la visite de chaque étage : le lit que personne n’utilise se contrôle aussi.' },
      { i: 'Maisons', v: '9 063, soit 29,2 %', x: 'Pas de palier, mais un escalier intérieur : c’est par lui que passent couettes, peluches et insectes.' },
      { i: 'Logements d’une pièce', v: '2 476, soit 8,9 %', x: 'On y mange, on y travaille et on y dort au même endroit ; le sac de cours finit contre l’oreiller. Toute la pièce se traite.' },
      { i: 'Même donnée en 2012', v: '1 858', x: 'Les petites surfaces progressent, et avec elles les lits qui changent de dormeur en juin ou en septembre.' },
      { i: 'Antoniens de 15 à 24 ans', v: '7 963, soit 12,4 %', x: 'L’âge des stages, des échanges et des matelas prêtés. Une lampe de poche vaut bien un cadeau de départ.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,5 ans', x: 'La literie a parfois le même âge. Un vieux sommier tapissier offre plus de replis qu’un cadre à lattes, et sa toile du dessous cache tout.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '8 941, soit 32,4 %', x: 'Conduits, plinthes creuses, prises dos à dos : dans un immeuble de cet âge, la cloison du voisin se regarde.' },
      { i: 'Hôtels au 1er janvier 2026', v: '4 établissements, 272 chambres', x: 'Des voyageurs y passent une nuit avant l’avion. Un contrôle de la tête de lit au ménage protège le client suivant.' },
    ],
    note: 'Source des valeurs : recensement de 2023 pour l’habitat, parc hôtelier du 1er janvier 2026. Pour situer le phénomène à l’échelle du pays, consultez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Chambre étudiante, pavillon, tour : contre les punaises de lit, Antony demande six réponses',
    intro: 'Le protocole ne se choisit pas sur catalogue. Il dépend du bâti, du nombre de lits et de la durée de l’infestation. Voici six situations types, avec ce que nous regardons d’abord et ce qui vous revient avant notre arrivée. Le traitement des punaises de lit y change d’outil, pas d’exigence : deux visites, toujours.',
    lignes: [
      { l: 'Chambre de 9 m² en résidence universitaire', risque: 'Cadre du lit, dessous de bureau, étagère fixée au mur', methode: '**Neige carbonique** sur tout le couchage, chambres contiguës vérifiées', preparer: 'Prévenir le gestionnaire, garder les livres dans la pièce' },
      { l: 'Maison mitoyenne des Castors', risque: 'Palier, chambres sous toit, jonction des extensions', methode: 'Vapeur sur les raccords de cloison, froid sur les matelas', preparer: 'Dégager l’escalier et le pied de chaque lit' },
      { l: 'Grand appartement du Noyer-Doré', risque: 'Plusieurs couchages, plinthes, prises du mur commun', methode: 'Protocole **mixte** quand la colonie est ancienne', preparer: 'Signaler au bailleur, compter tous les matelas' },
      { l: 'Maison de vignerons du centre', risque: 'Planches, poutres, portes de placard anciennes', methode: '**Vapeur sèche** lente dans les fentes du bois', preparer: 'Vider les niches murales, ôter les tapis' },
      { l: 'Studio loué près d’une gare du RER B', risque: 'Convertible, valise posée au pied du lit', methode: 'Cryogénie du canapé et des coutures', preparer: 'Rassembler le linge dans des sacs, vider la valise' },
      { l: 'Chambre d’hôtel avant un vol', risque: 'Tête de lit, porte-bagages, fauteuil', methode: 'Froid, contrôle des pièces voisines et du dessous', preparer: 'Sortir la chambre de la vente, noter les dates' },
    ],
    fin: 'Studio ou T1 : dès 290 € TTC, deux passages compris. Pour un pavillon, envoyez le nombre de chambres et trois photos ; le [détail des tarifs](/tarifs/punaises-de-lit) explique ce qui pèse dans le devis.',
  },
  guide: {
    titre: 'Habiter Antony et tenir les punaises de lit à distance : sept situations concrètes',
    intro: 'De la chambre que l’on rend en juin au grenier que l’on n’ouvre plus, des scènes ordinaires où quelques gestes changent la suite.',
    blocs: [
      {
        t: 'Rendre sa chambre d’étudiant : le coffre de la voiture n’est pas neutre',
        paras: [
          'Juin, neuf mètres carrés à vider, un parent en double file. Tout descend en vrac : couette, ordinateur, plante verte, sac de linge sale. C’est l’instant où une chambre infestée peut en contaminer une autre, à cent kilomètres. Avant de charger, retournez le matelas de la résidence et éclairez le cadre. Dix minutes suffisent dans une pièce aussi petite. Pensez aussi au tiroir de rangement glissé dessous, que l’on oublie de tirer jusqu’au bout.',
          'Si tout est net, rangez quand même par destination. Le textile part dans des sacs noués qui iront droit à la machine ; les livres dans un carton fermé ; l’oreiller, vieux de trois ans, à la poubelle. À l’arrivée, rien ne monte dans la chambre d’enfant avant la lessive à **60 °C**. Le sac à dos, lui, se vide et s’aspire dans l’entrée, poche par poche.',
          'Vous trouvez des points noirs ? Prévenez le gestionnaire **avant** de rendre la clé, photos datées à l’appui. Le prochain occupant arrivera en septembre, et une chambre vide tout l’été n’est pas une chambre assainie : un adulte peut patienter plusieurs mois. Notre article [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble) vous évitera de signaler un simple anthrène. Et si le doute persiste, joignez une pièce de monnaie à la photo : la taille se juge d’un coup d’œil.',
        ],
      },
      {
        t: 'La veille d’un vol : où ouvrez-vous votre valise ?',
        paras: [
          'Sur le lit, comme tout le monde. Elle descend du placard, s’étale sur la couette et y reste jusqu’au matin. Or une valise qui a déjà voyagé a touché des tapis de soute, des sols d’hôtel, des porte-bagages. Installez-la plutôt sur une table ou sur un carrelage, et glissez-y deux grands sacs vides : ils serviront au linge porté. Vos vêtements propres, eux, restent dans des pochettes : on les sort sans les poser partout.',
          'Avec Orlyval au bout du quai, certains partent d’Antony plusieurs fois par an. Une valise réservée à la cave ou à l’entrée, jamais sous le sommier, coupe déjà un chemin. Avant de la ranger, aspirez les soufflets et la doublure, puis jetez le sac de l’aspirateur dehors. Comptez cinq minutes, montre en main, une fois la lessive lancée.',
          'Dans la chambre louée, gardez vos affaires fermées tant que le lit n’a pas été examiné : coutures, tête de lit, dessous du cadre. Une mauvaise surprise ? Changez de chambre, en évitant celle qui touche la première. Que faire ensuite et quoi demander à la réception : lisez [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire). Au retour, un trajet en RER ou en taxi ne change rien à l’affaire : seul compte ce que contient le bagage.',
        ],
      },
      {
        t: 'Manuels, romans, classeurs : faut-il soupçonner la bibliothèque ?',
        paras: [
          'Un livre n’attire pas la punaise. Il ne respire pas, ne chauffe pas, ne nourrit personne. Mais posé chaque soir sur la table de nuit, il devient un abri commode, à quarante centimètres du dormeur. Regardez d’abord le creux du dos relié et l’intérieur de la couverture, là où le carton se décolle. Un marque-page en tissu ou un sac de bibliothèque posé sur l’oreiller se vérifie du même geste.',
          'Inutile de vider les étagères du couloir. L’inspection se concentre sur les volumes qui dorment près du lit : l’album du soir, le manuel d’anatomie, la pile de bandes dessinées sous le lit mezzanine. Feuilletez-les au-dessus d’une feuille blanche. Un livre suspect passe **72 heures au congélateur**, à −20 °C, dans un sac bien fermé ; laissez-le revenir à température avant de l’ouvrir. Un ouvrage emprunté se rend une fois contrôlé, avec un mot à l’accueil si vous y avez trouvé une trace.',
          'Pendant l’intervention, ces ouvrages restent à leur place. La neige carbonique est sèche et ne gondole pas le papier, un avantage certain quand les examens approchent. Prévenez simplement le technicien si une édition ancienne ou un cahier fragile se trouve dans la pièce. L’étagère fixée au-dessus du lit sera examinée côté mur, là où les vis laissent un jour.',
        ],
      },
      {
        t: 'Une seule punaise, au milieu du couloir : alerte ou hasard ?',
        paras: [
          'Vous l’avez vue traverser le parquet, en plein après-midi. Une bête isolée loin d’un lit peut signifier deux choses opposées : une arrivée récente, tombée d’un sac, ou une colonie si serrée que certaines s’éloignent. Impossible de trancher sans regarder les couchages. Commencez par capturer l’insecte sous un ruban adhésif transparent. Écrasée au mouchoir, elle ne dirait plus rien à personne.',
          'Observez sa taille et sa forme. Une larve minuscule raconte une naissance sur place, donc des œufs quelque part ; un adulte seul laisse un doute. Contrôlez alors les deux lits les plus proches du couloir, puis le canapé. Notez aussi qui est rentré de voyage, qui a reçu un colis de vêtements, quel ami a dormi là. Ces trois réponses orientent la recherche plus sûrement qu’un grand nettoyage lancé dans la panique.',
          'Rien trouvé ? Gardez l’insecte scotché, envoyez-nous sa photo et surveillez les draps pendant un mois, durée approximative d’un cycle entre 21 et 27 °C. Le [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit) explique pourquoi cette patience a du sens. Une **détection canine**, sur devis, peut aussi lever l’hésitation. Le chien indique une zone ; c’est ensuite au technicien de confirmer, lampe à la main.',
        ],
      },
      {
        t: 'Maisons des Castors : la conversation par-dessus la clôture',
        paras: [
          'Mitoyen ne veut pas dire commun. Le mur qui sépare deux maisons arrête la punaise ; ce sont les percements qui posent question, un ancien conduit, une gaine partagée, un raccord de toiture. Avant de soupçonner l’autre côté, dessinez les pièces où l’on dort chez vous et demandez à votre voisin où se trouvent les siennes. Cinq minutes au portail valent un long message écrit le soir, sous le coup de la fatigue.',
          'Si les deux chambres sont dos à dos, l’échange prend de la valeur. Proposez-lui un calendrier plutôt qu’un reproche : une inspection chez chacun la même semaine, chacun son devis, chacun son attestation. Un traitement des punaises de lit réussi d’un seul côté reste un bon traitement, à condition que le passage soit repéré et rebouché. Le mastic vient après la seconde visite, jamais avant : fermer trop tôt enferme des insectes vivants.',
          'Et si le voisin n’a rien ? Tant mieux, l’origine est à chercher sous votre toit. Une chambre ajoutée dans les combles, un canapé descendu au sous-sol, le lit d’un aîné revenu pour les fêtes : le plan que vous avez dessiné servira au technicien dès son arrivée. Ajoutez-y une date par pièce, celle des premières démangeaisons.',
        ],
      },
      {
        t: 'Vingt ans de rangement au-dessus de votre tête : le grenier et ses cartons',
        paras: [
          'Près de la moitié des ménages antoniens occupent leur logement depuis dix ans ou plus. Le grenier s’en souvient : lit de bébé démonté, matelas de camping, valises, couvertures de laine. La punaise n’y vit pas, faute de dormeur. Elle peut en revanche y attendre, repliée dans une literie que l’on a montée là pour ne plus la voir. L’hiver sous les tuiles ne la tue pas à coup sûr, et l’été non plus.',
          'La règle tient en une question : cet objet a-t-il dormi dans une chambre piquée ? Si oui, il reste où il est et figure sur la liste de l’inspection. Sinon, laissez-le tranquille : ouvrir vingt cartons propres ne ferait que fatiguer tout le monde. Marquez d’une croix de couleur ceux qui contiennent du tissu. Ils seront les seuls à ouvrir si une chambre est un jour atteinte, et vous gagnerez une matinée.',
          'Quand un petit-enfant réclame le vieux lit pliant, examinez charnières et toile sur la terrasse, en plein jour. Le bois et le métal se nettoient et se vérifient. La mousse fatiguée, elle, ne mérite pas de seconde carrière : rendez-la inutilisable avant de la déposer aux encombrants. Une housse lacérée et une mention au feutre évitent qu’un voisin la rapporte chez lui.',
        ],
      },
      {
        t: 'Retour de clinique : installer un lit au rez-de-chaussée sans rien apporter avec lui',
        paras: [
          'Après une opération, l’escalier devient un obstacle et le salon se transforme en chambre pour quelques semaines. On descend un matelas, on emprunte un lit à une cousine, on récupère un fauteuil. Chaque pièce rapportée mérite le même coup de lampe que la literie d’un hôtel, avant d’entrer et non après la première nuit. Le lit prêté se contrôle chez la cousine, au moment de le démonter : c’est là que les vis se voient.',
          'Placez le lit à une main du mur, le chevet dégagé, la couverture bordée au-dessus du sol. Vous verrez mieux d’éventuelles traces, et l’infirmière circulera plus facilement. Si des boutons apparaissent sous un pansement ou autour d’une cicatrice, montrez-les d’abord au soignant : tout ce qui gratte n’est pas un insecte. Un pansement irrite, un médicament aussi.',
          'Un traitement est nécessaire pendant la convalescence ? Le froid et la vapeur évitent les produits, et nous convenons d’une heure compatible avec les soins. Dites-nous si la personne peut quitter la pièce, même pour s’asseoir dans la cuisine. Quand la chambre de l’étage redeviendra accessible, contrôlez les deux couchages avant le retour en haut. Le lit du salon se plie ensuite dans une housse, et le fauteuil repart chez son propriétaire avec la même vérification qu’à l’aller.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un pavillon d’Antony débarrassé de ses punaises de lit : les étapes d’un traitement type',
    intro: 'Imaginons une maison de quatre chambres, deux adolescents, des taches découvertes chez l’aînée après un séjour linguistique. L’exemple est inventé, l’ordre des étapes ne l’est pas.',
    etapes: [
      { t: 'La trouvaille', x: 'Un samedi, en changeant les draps. Personne ne change de lit ; une photo part sur WhatsApp, ou un appel au 07 68 07 72 19.' },
      { t: 'Le chiffrage', x: 'Nous demandons le nombre de couchages et les pièces suspectes. Le devis est gratuit, écrit, et annonce les deux passages compris.' },
      { t: 'La préparation à quatre', x: 'Chacun s’occupe de sa chambre : linge à 60 °C, sacs noués, sol libre. Rien ne descend au garage, rien ne passe d’une chambre à l’autre, et l’aspirateur est vidé dehors.' },
      { t: 'Le premier traitement', x: 'Inspection des quatre chambres, puis action là où l’insecte est présent. Le technicien commente ce qu’il trouve, tiroir après tiroir, et note les pièces atteintes sur le compte rendu.' },
      { t: 'La deuxième visite', x: 'De 10 à 15 jours plus tard, elle cible les larves écloses entre-temps. Les lits jugés propres la première fois sont revus.' },
      { t: 'L’année qui suit', x: 'L’attestation rejoint les papiers de la maison. La garantie d’un an court : au moindre signe dans une pièce traitée, vous nous rappelez et la recherche reprend à cet endroit.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un traitement des punaises de lit à Antony ? Les six preuves à demander',
    intro: 'Une promesse s’oublie, un papier se conserve. Avant d’ouvrir votre porte à une société de désinsectisation, vérifiez ces points.',
    criteres: [
      { t: 'Un devis qui nomme les pièces', x: 'Chambre bleue, bureau, salon : le document doit dire où l’on traite et à quel prix. Chez nous, il arrive avant le déplacement.' },
      { t: 'Une question sur votre maison', x: 'Un professionnel qui n’interroge ni la surface ni l’étage chiffre à l’aveugle. Attendez-vous à décrire vos couchages, vos étages et l’ancienneté des premières traces.' },
      { t: 'Le retour programmé', x: 'Les œufs éclosent en 7 à 15 jours. Sans seconde visite inscrite dès le départ, le traitement des punaises de lit s’arrête à mi-chemin : personne ne s’occupe des jeunes larves.' },
      { t: 'Le Certibiocide en main', x: 'Ce certificat encadre l’emploi des insecticides professionnels. Un exterminateur habilité le montre sans se faire prier.' },
      { t: 'Une garantie datée', x: 'Demandez son point de départ, sa durée et les pièces concernées. La nôtre dure un an et s’appuie sur une attestation.' },
      { t: 'Le même tarif le dimanche', x: 'Une famille réunie, c’est le week-end. Nous intervenons 7j/7, soirs compris, sans majoration.' },
    ],
  },
  faq: [
    { q: 'Puis-je rapporter mon matelas d’étudiant chez mes parents à Antony ?', a: 'Oui, s’il a été inspecté et ne porte aucune trace. Contrôlez les coutures, l’étiquette et les poignées à la lampe, puis transportez-le dans une housse fermée. En cas de points noirs, laissez-le sur place et prévenez-nous : un traitement avant le voyage évite d’installer la colonie dans la maison familiale.' },
    { q: 'Une punaise de lit peut-elle vivre dans un livre ?', a: 'Elle peut s’y cacher, pas s’y nourrir. Les ouvrages rangés près de l’oreiller sont les seuls à surveiller, surtout au creux de la reliure. Placez un livre suspect dans un sac étanche, au congélateur à −20 °C pendant 72 heures au moins. Ceux du salon ou du couloir n’ont pas besoin de quarantaine.' },
    { q: 'J’ai trouvé une seule punaise : faut-il traiter toute la maison ?', a: 'Non, il faut d’abord inspecter. Conservez l’insecte sous un adhésif, photographiez-le, puis examinez les lits voisins du lieu de la découverte. Si aucun foyer n’apparaît, une surveillance d’un mois est raisonnable. Nous ne traitons que ce qui le justifie, après un devis gratuit établi sur vos photos et vos réponses.' },
    { q: 'Les punaises de lit peuvent-elles rester dans un grenier ?', a: 'Elles peuvent y survivre plusieurs mois dans une literie stockée, sans s’y reproduire durablement faute de repas. Le risque apparaît quand l’objet redescend. Inspectez donc matelas pliants, couvertures et lits démontés avant de les réutiliser, et signalez au technicien tout ce qui a quitté une chambre touchée.' },
    { q: 'Faut-il prévenir la clinique avant une hospitalisation ?', a: 'Oui, un mot à l’admission permet au personnel de s’organiser, sans jugement. Emportez peu d’affaires, lavées à 60 °C et transportées dans un sac fermé. Laissez l’oreiller à la maison. Profitez de votre absence pour prévoir l’intervention, si un proche peut nous ouvrir et suivre les consignes à votre place.' },
    { q: 'Peut-on obtenir une intervention en urgence avant un départ en vacances ?', a: 'Appelez dès la découverte au 07 68 07 72 19 : nous vous indiquons les créneaux disponibles, week-end compris. Si le départ arrive avant, ne remplissez pas la valise dans la chambre touchée et lavez à 60 °C ce que vous emportez. Le second passage se cale à votre retour, dans l’intervalle prévu.' },
  ],
}
export default plus
