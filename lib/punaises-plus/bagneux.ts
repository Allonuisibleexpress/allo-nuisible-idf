import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92007',
  signes: {
    titre: 'Bagneux : comment savoir si ce sont des punaises de lit ? Six indices à vérifier',
    intro: 'Avant d’acheter quoi que ce soit, regardez. Un drap blanc, un bâtonnet et une bonne lampe font l’affaire. Les six photos vont du plus évident au plus parlant ; voici où les retrouver dans un logement balnéolais.',
    items: [
      'Elle marche à l’allure d’une fourmi tranquille et fuit la lumière. Dans une tour des **Tertres**, éclairez d’abord l’espace entre le sommier et le mur qui donne sur la cage.',
      'La larve ressemble à un grain de sésame vivant, plus rouge après avoir mangé. Observez les chevilles en bois d’un lit d’enfant : elle se loge entre la tête et le montant.',
      'Un œuf mesure un millimètre et résiste au doigt qui le frotte. Au **vieux Bagneux**, penchez-vous sur les fentes d’un plancher large, dans le mètre qui entoure le lit.',
      'Une trace noire qui bave sur un tissu humide provient d’un insecte repu. Elle marque aussi le bas des rideaux et l’envers d’une housse de couette.',
      'Les marques sur la peau alertent, elles ne prouvent pas. Demandez aux autres occupants s’ils en ont, puis passez à la literie sans perdre de temps.',
      'Quand on trouve tout au même endroit, l’installation est avancée. Mesurez la zone avec un objet connu, une clé par exemple, et envoyez l’image telle quelle.',
    ],
  },
  chiffres: {
    titre: 'Bagneux : les logements en chiffres et leur lien avec les punaises de lit',
    intro: 'Des baux qui durent, des familles d’un seul parent, une ville sans hôtel et pourtant en plein mouvement. L’Insee décrit ici les foyers ; la colonne de droite dit ce que nous en retenons au moment d’inspecter.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun sur la commune', x: 'Les visiteurs dorment chez vous. Un matelas d’appoint bien rangé, dans une housse, vaut une chambre d’hôtel contrôlée.' },
      { i: 'Logements HLM loués vides', v: '9 741, soit 51,9 %', x: 'Un foyer sur deux passe par un organisme : votre signalement écrit déclenche la suite, pas votre carte bancaire.' },
      { i: 'Ancienneté des locataires HLM', v: '17,6 ans en moyenne', x: 'C’est presque une vie de placards. Le tri par couleur, avant un relogement, évite de tout emporter.' },
      { i: 'Familles monoparentales', v: '3 042, soit 16,2 % des ménages', x: 'Un seul adulte pour les lessives, les courriers et l’ouverture de la porte. Nous étalons la préparation si besoin.' },
      { i: 'Trois-pièces', v: '6 658, soit 35,5 %', x: 'Deux chambres dos à dos : une prise électrique commune suffit à relier les deux lits.' },
      { i: 'Logements achevés de 1971 à 1990', v: '5 128, soit 28,4 %', x: 'Gaines verticales et plinthes creuses : le dessus et le dessous se contrôlent avant l’autre bout du palier.' },
      { i: 'Maisons', v: '1 815, soit 9,0 %', x: 'Vérandas, combles, ajouts successifs : la jonction entre deux époques est toujours la première à éclairer.' },
      { i: 'Résidences principales', v: '18 763 en 2023, 15 935 en 2012', x: 'La ville se construit et se remplit : les meubles voyagent davantage que les habitants ne l’imaginent.' },
      { i: 'Habitants de 15 à 24 ans', v: '6 384, soit 14,3 %', x: 'Ils prêtent, empruntent, dépannent. Un duvet qui revient se lave avant de rejoindre l’étagère.' },
    ],
    note: 'Sources Insee : recensement de 2023, hébergement touristique au 1er janvier 2026. Ces tableaux ne disent rien du nombre d’appartements touchés ; pour les ordres de grandeur nationaux, reportez-vous au [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quel protocole contre les punaises de lit dans votre logement de Bagneux ?',
    intro: 'Deux appartements du même étage peuvent recevoir deux traitements différents, et c’est normal. Tout dépend de ce qui est trouvé. Ce tableau vous donne le point de départ.',
    lignes: [
      { l: 'Quatre-pièces aux Tertres ou aux Cuverons', risque: 'Chambres dos à dos, gaine, matelas d’appoint', methode: 'Protocole **mixte** si plusieurs lits sont pris, vapeur aux plinthes', preparer: 'Donner un double des clés, compter les couchages' },
      { l: 'Appartement à Pierre-Plate, un seul lit touché', risque: 'Sommier, chevet, prise murale', methode: '**Cryogénie** du couchage, contrôle du reste', preparer: 'Ne pas changer de chambre' },
      { l: 'Maison du vieux Bagneux agrandie', risque: 'Raccord entre l’ancien et la véranda, planches', methode: '**Vapeur sèche** sur les jonctions et le bois', preparer: 'Démonter les barres de seuil si elles bougent' },
      { l: 'Logement récent aux Mathurins', risque: 'Lit, canapé d’occasion, cartons', methode: 'Froid sur le meuble en cause', preparer: 'Isoler les cartons de linge dans une pièce' },
      { l: 'Chambre d’étudiant en résidence', risque: 'Cadre fixé au mur, étagère, valise', methode: 'Neige carbonique, chambres mitoyennes vues', preparer: 'Écrire au gestionnaire avant de bouger les affaires' },
      { l: 'Appartement en attente de relogement', risque: 'Objets stockés, meubles démontés', methode: 'Traitement complet avant le camion', preparer: 'Trier avec des gommettes, pièce après pièce' },
    ],
    fin: 'Le traitement des punaises de lit part de 290 € TTC pour un studio ou un T1, deux passages compris. Pour les grands logements, un devis gratuit s’appuie sur vos photos ; la page [tarifs](/tarifs/punaises-de-lit) explique le reste.',
  },
  guide: {
    titre: 'Bagneux face aux punaises de lit : un guide pour locataires, voisins et bricoleurs',
    intro: 'Où en est votre infestation ? Qui ouvrira la porte jeudi ? Pourquoi le voisin a-t-il reçu un autre traitement ? Sept réponses à des questions que l’on n’ose pas toujours poser.',
    blocs: [
      {
        t: 'Début, installation, débordement : situez-vous sur l’échelle',
        paras: [
          'Tout le monde dit « j’en suis infesté », qu’il ait vu un insecte ou cinquante. Trois paliers aident à parler le même langage. Au premier, une chambre, un lit, quelques points noirs sur une couture ; les insectes se comptent sur les doigts. C’est le meilleur moment pour agir : la recherche est courte et le froid peut suffire, sans produit. Le piège, c’est l’espoir que tout s’arrête tout seul.',
          'Au deuxième palier, les traces quittent la literie. On en trouve sur la plinthe, dans le chevet, derrière la prise ; des larves de tailles différentes cohabitent, signe que plusieurs pontes se sont succédé. Un œuf donne un adulte en un mois environ, entre 21 et 27 °C. Le traitement des punaises de lit couvre alors toute la pièce, et les chambres voisines passent sous la lampe. Bien des foyers se décident à téléphoner à ce stade, après plusieurs lessives sans résultat.',
          'Au troisième, on voit des insectes de jour, dans plusieurs pièces, parfois sur un mur du salon. Ce débordement impressionne, il se traite aussi. Le protocole devient mixte, la préparation compte davantage, et les appartements mitoyens doivent être visités. Dites-nous simplement où vous pensez en être : même si vous vous trompez d’un échelon, votre description oriente le matériel que nous apportons.',
        ],
      },
      {
        t: 'Avant un relogement : vert, orange, rouge',
        paras: [
          'La lettre annonce un nouvel appartement et une date. Dix-sept ans de souvenirs doivent entrer dans un camion. Achetez trois planches de gommettes. Vert pour ce qui n’a jamais approché un lit : vaisselle, outils, papiers. Orange pour les textiles lavables, à passer à **60 °C**. Rouge pour ce qui a dormi dans une chambre suspecte ou s’y trouve depuis des mois. Les enfants collent très bien les gommettes, à condition qu’un adulte passe derrière.',
          'Le vert s’emballe tout de suite, dans des cartons fermés au ruban et empilés loin des chambres. L’orange suit le rythme de la machine. Le rouge ne bouge pas : il attend le technicien, qui dira ce qui se traite, ce qui se surveille et ce qui ne vaut pas la peine d’être transporté. Vous évitez ainsi deux excès, tout jeter ou tout emporter. Un objet sans couleur est un objet oublié : faites un dernier tour, placards ouverts.',
          'Prévenez l’organisme dès qu’une gommette rouge apparaît. Il préférera décaler une date plutôt que d’équiper un logement refait à neuf en insectes. Demandez que l’appartement d’arrivée soit contrôlé lui aussi, murs nus. Le jour du départ, l’attestation voyage dans votre sac à main, pas au fond d’un carton : c’est elle que l’on vous réclamera en premier. Dans le nouveau logement, montez les lits en premier et laissez-les loin des murs quelques semaines.',
        ],
      },
      {
        t: 'Visite groupée : pourquoi le voisin d’en face n’a pas eu le même traitement',
        paras: [
          'Sur le palier, les conversations vont bon train. Chez l’une, le technicien a tout passé au froid et n’a rien pulvérisé. Chez l’autre, il a posé une barrière dans les fissures et demandé de s’absenter. Au bout du couloir, il a regardé, noté, et il est reparti. Trois portes, trois issues : non pas du favoritisme, mais trois constats différents. Le contraire serait plus inquiétant : une recette unique pour tout l’étage voudrait dire que personne n’a regardé.',
          'Le choix dépend du nombre de lits atteints, de l’état des murs, de l’ancienneté des traces et des personnes présentes. Un nourrisson oriente vers des méthodes sans produit ; une plinthe crevassée sur quatre mètres appelle autre chose. L’appartement où rien n’a été trouvé garde un rôle précieux : son occupant surveille, et préviendra le bailleur si une tache apparaît. Son lit sert en quelque sorte de sentinelle.',
          'Échangez vos comptes rendus plutôt que vos impressions. Si la case « logement non visité » concerne une porte, signalez-le poliment à l’organisme : ce trou dans la liste explique bien des rechutes. Notre dossier sur [l’insecticide en appartement](/blog/punaises-de-lit-traitement-insecticide-appartement) précise quand un produit est utile, et celui sur [le traitement sans insecticide](/blog/punaises-de-lit-sans-insecticide) quand on peut s’en passer.',
        ],
      },
      {
        t: 'Jeudi, 14 heures : qui ouvre la porte ?',
        paras: [
          'Vous travaillez, les enfants sont à l’école, et la visite tombe en pleine journée. Un rendez-vous manqué recule toute la cage d’escalier. Désignez quelqu’un à l’avance : une voisine de confiance, un frère, la grand-mère. Donnez-lui une feuille avec le nom de l’entreprise, l’horaire, votre numéro et le plan des lits. Un double des clés remis la veille évite la course du matin. Pensez au code de l’entrée, à l’interphone en panne, au chien qu’il faut enfermer.',
          'La personne présente n’a pas besoin de tout savoir. Elle doit pouvoir répondre à trois questions : qui dort où, quand les premières traces ont été vues, qui a un problème de santé. Écrivez les réponses sur le même papier. Précisez aussi ce qui ne doit pas être ouvert, un tiroir personnel ou un meuble fragile, afin d’épargner à chacun une situation gênante. Une photo de la feuille, envoyée la veille, nous permet de préparer le matériel.',
          'Pas de remplaçant possible ? Demandez un créneau le soir ou le samedi : nos tarifs ne bougent pas. Laissez un numéro où vous joindre : le technicien pourra vous dire ce qu’il a trouvé et fait. Le compte rendu reste sur la table de la cuisine. Vous rentrez, vous faites les lits avec du linge propre, et la soirée ressemble presque à une autre.',
        ],
      },
      {
        t: 'Une véranda, deux époques : le joint que les punaises de lit préfèrent',
        paras: [
          'Dans les rues de maisons, on a gagné de la place au fil des naissances. Une véranda devenue chambre, un appentis fermé, une cloison en plaques contre un mur de pierre. À l’endroit où le neuf s’appuie sur l’ancien, les matériaux ne bougent pas au même rythme. Une fissure fine court du sol au plafond, cachée par une baguette. Elle mérite un quart d’heure d’attention. La lumière du soir, rasante, la révèle mieux qu’une ampoule.',
          'Passez une carte rigide sous la baguette, sans forcer. Observez la barre de seuil entre les deux sols, puis l’angle où s’arrête l’isolant. Si le lit est poussé là pour profiter de la vue, vous avez réuni un dormeur et une cachette. Éloignez-le de quarante centimètres, dans la même pièce, et examinez ce que vous venez de découvrir en le déplaçant. Une photo avec une règle posée contre la fente nous donnera l’échelle.',
          'Côté technique, la vapeur suit la fissure centimètre par centimètre, tandis que la literie reçoit la neige carbonique. Une véranda se refroidit la nuit, mais ne comptez pas sur l’hiver pour faire le travail à notre place : le froid de la maison n’a rien de commun avec celui d’une cryogénie à −78 °C. Le joint sera refait au printemps, une fois la surveillance terminée.',
        ],
      },
      {
        t: 'Jeux, costumes, duvets : prêter sans transmettre',
        paras: [
          'Une ville où l’on s’entraide fait circuler des objets : le matelas gonflable pour un cousin, le déguisement du spectacle, le duvet de la classe verte, le tapis de sol. Tous ne se valent pas. Un jeu de société rangé au salon ne présente guère de risque. Un sac de couchage qui a servi trois nuits dans une chambre inconnue mérite un cycle à 60 °C avant de rejoindre l’armoire. La différence tient en un mot : quelqu’un y a dormi.',
          'Fixez une règle simple avec vos amis : ce qui touche un dormeur se rend lavé. Le gonflable s’essuie, s’examine à la valve et le long des soudures, puis se plie dans un sac fermé. Les costumes passent au sèche-linge chaud quand la matière le permet, sinon trois jours au congélateur, à −20 °C. Collez une étiquette « propre, le… » : elle évite les suppositions. Pensez aussi au sac de rangement, que l’on oublie toujours de laver.',
          'Et si l’on découvre des punaises chez l’un ? On arrête les prêts, on prévient ceux qui ont reçu un objet dans le mois, on ne dresse pas de tribunal. Un message neutre fonctionne bien : « Nous traitons notre appartement, regarde le duvet que je t’ai passé. » L’article sur [les causes d’une infestation](/blog/comment-attrape-t-on-des-punaises-de-lit) rappelle que cela arrive aux foyers les mieux tenus.',
        ],
      },
      {
        t: 'Au rayon insecticides : lisez l’étiquette jusqu’en bas',
        paras: [
          'Un samedi, devant dix aérosols, l’envie d’en finir l’emporte. Prenez deux minutes. Le flacon mentionne-t-il la punaise de lit, ou seulement les insectes rampants ? Indique-t-il un numéro d’autorisation, un temps d’aération, une interdiction sur la literie ? Bien des déceptions tiennent à cette dernière ligne, écrite en petits caractères : le produit n’est pas prévu pour l’endroit où vous comptiez l’employer.',
          'Un aérosol atteint ce qu’il touche. Il épargne les œufs, irrite l’insecte et le pousse vers une autre fente, parfois une autre chambre. Le [fumigène](/blog/fumigene-punaises-de-lit) pose le même problème à plus grande échelle, avec un risque pour les bronches. Quant au flacon sans étiquette en français, vendu sur un marché ou un réseau social, il ne doit pas franchir votre porte. Un produit professionnel suppose une formation, un dosage et des gants.',
          'Vous avez déjà pulvérisé ? Rien d’irrémédiable. Notez le nom du produit, la date, les pièces, aérez longuement et dites-le-nous à l’appel. Nous attendrons si nécessaire, puis nous choisirons une méthode compatible. L’argent d’un second flacon sera mieux employé en lessives. Un seul traitement des punaises de lit bien conduit, avec ses deux visites, vaut mieux qu’une étagère de bombes entamées.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Bagneux : du signalement à la garantie, un exemple type en six temps',
    intro: 'Exemple imaginé : une mère et trois enfants dans un quatre-pièces, un relogement prévu au printemps, des traces dans la chambre des deux aînés.',
    etapes: [
      { t: 'Deux messages', x: 'L’un au bailleur, avec photos et date. L’autre à nous, sur WhatsApp ou au 07 68 07 72 19, pour savoir à quoi s’en tenir.' },
      { t: 'L’évaluation', x: 'D’après les images, l’infestation en est au deuxième palier. Un devis gratuit nomme les pièces et compte les couchages.' },
      { t: 'Les gommettes', x: 'La famille trie en trois soirs. L’orange passe en machine, le vert part en cartons, le rouge ne quitte pas la chambre.' },
      { t: 'La tante ouvre', x: 'La mère travaille : une feuille et des clés suffisent. Les chambres sont traitées, le salon contrôlé, le compte rendu laissé en évidence.' },
      { t: 'Quinze jours au plus', x: 'La seconde visite tombe un samedi. Les zones notées la première fois sont rouvertes, et les jeunes larves éliminées.' },
      { t: 'Le déménagement', x: 'Il a lieu plusieurs semaines après, attestation en main. La garantie d’un an porte sur les pièces que nous avons traitées.' },
    ],
  },
  choisir: {
    titre: 'À Bagneux, à quelle entreprise confier ses punaises de lit ? Six vérifications simples',
    intro: 'Vous n’avez pas à être expert pour choisir. Une société de désinsectisation se juge sur des éléments que l’on peut lire, voir ou entendre.',
    criteres: [
      { t: 'Elle évalue avant de vendre', x: 'On vous demande des photos, le nombre de pièces, l’ancienneté des traces. Un tarif donné sans question ne veut rien dire.' },
      { t: 'Elle justifie la méthode', x: 'Un traitement des punaises de lit associe froid, vapeur et parfois insecticide : l’exterminateur doit pouvoir expliquer pourquoi chez vous et pas chez le voisin.' },
      { t: 'Elle accepte un tiers', x: 'Si vous travaillez, une autre personne peut ouvrir. L’entreprise doit alors vous rendre compte directement, par téléphone.' },
      { t: 'Elle écrit son prix', x: 'Le devis arrive avant la visite et inclut les deux passages. Rien ne s’ajoute le soir ou le dimanche. Gardez-en une copie sur votre téléphone.' },
      { t: 'Elle manipule des produits réglementés', x: 'Donc elle détient un **Certibiocide**. Demandez le nom du titulaire et comparez avec celui du technicien.' },
      { t: 'Elle s’engage dans le temps', x: 'Un an de garantie et une attestation, utiles si vous changez de logement ou si le bailleur demande un justificatif.' },
    ],
  },
  faq: [
    { q: 'Comment savoir si mon infestation de punaises de lit est grave ?', a: 'Regardez jusqu’où vont les traces. Limitées à la literie, elles signalent un début ; sur les plinthes et les meubles, une installation ; dans plusieurs pièces et en plein jour, une colonie étendue. Dans tous les cas, un traitement est possible. Envoyez des photos de chaque zone pour obtenir un devis adapté.' },
    { q: 'Le technicien peut-il venir si je ne suis pas chez moi ?', a: 'Oui, si un adulte de confiance ouvre et connaît les pièces concernées. Laissez-lui une feuille avec le plan des lits, la date des premières traces et votre numéro. Le technicien peut vous joindre pour expliquer ce qu’il a vu. À défaut, demandez un rendez-vous en soirée ou le samedi, sans majoration.' },
    { q: 'Pourquoi mon voisin a-t-il eu un insecticide et moi seulement du froid ?', a: 'Parce que la méthode suit le constat, pas l’adresse. Une colonie récente sur un seul lit se traite au froid ; des fissures occupées depuis longtemps peuvent demander un produit. L’âge des occupants entre aussi en compte. Lisez les deux comptes rendus : ils indiquent ce qui a été trouvé dans chaque logement.' },
    { q: 'J’ai déjà utilisé un spray : faut-il attendre avant de vous appeler ?', a: 'Non, appelez tout de suite et donnez le nom du produit, la date et les pièces traitées. Nous vous dirons s’il faut patienter avant l’intervention. En attendant, aérez, n’en remettez pas et évitez de changer de lit. Gardez le flacon : son étiquette nous renseigne mieux que sa couleur.' },
    { q: 'Un matelas gonflable peut-il abriter des punaises de lit ?', a: 'Moins facilement qu’un matelas en mousse, car il n’offre ni couture profonde ni garnissage. Elles peuvent toutefois se tenir près de la valve, dans les plis ou dans le sac de rangement. Essuyez-le, examinez-le gonflé, et lavez la housse à 60 °C. Rangez-le ensuite dans un contenant fermé, hors des chambres.' },
    { q: 'Mon relogement a lieu la semaine prochaine : que faire en urgence ?', a: 'Prévenez l’organisme et appelez-nous dès la découverte. Mieux vaut décaler le camion que d’installer des insectes dans un logement neuf. Emballez seulement ce qui n’a jamais séjourné dans une chambre. Les lits, matelas et canapés restent sur place jusqu’au traitement, puis partent sous film avec l’attestation.' },
  ],
}
export default plus
