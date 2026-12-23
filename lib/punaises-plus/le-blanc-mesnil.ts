import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93007',
  signes: {
    titre: 'Punaises de lit au Blanc-Mesnil : les six traces à savoir lire chez soi',
    intro: 'Un pavillon du sud de la ville et un appartement des Tilleuls ne cachent pas l’insecte aux mêmes endroits. Voici, photo par photo, où poser le regard en premier. En cas d’hésitation, notre page [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble) complète ces repères.',
    items: [
      'Brune, plate, sans ailes : 5 à 7 mm une fois adulte. Dans une chambre de pavillon, éclairez la jonction entre le cadre du lit et ses pieds, là où le bois forme un angle sombre.',
      'Elles ressemblent à des grains de sésame qui marcheraient. Dans un lit superposé, cherchez-les sous les lattes du haut : l’enfant du bas les reçoit, celui du dessus les nourrit.',
      'Un millimètre, couleur de lait, collés par petits groupes. La **cité en bois** et les escaliers du **Vieux Pays** offrent des fentes où seule une lampe rasante les révèle.',
      'On dirait que quelqu’un a tapoté le tissu avec un feutre fin. Regardez le galon du matelas, puis le mur derrière l’oreiller, juste au-dessus de la plinthe.',
      'Trois ou quatre boutons rapprochés sur un bras resté hors de la couette : un indice, pas un verdict. Notez la date et la pièce où la personne a dormi.',
      'Taches, mues et insectes vivants réunis dans le même recoin : c’est le cœur du nid. Photographiez-le de près, reposez la literie comme elle était et n’aspirez rien avant notre avis.',
    ],
  },
  chiffres: {
    titre: 'Le Blanc-Mesnil en chiffres : ce que le logement change face aux punaises de lit',
    intro: 'Le recensement ne dit rien des insectes. Il raconte en revanche une ville de familles, où l’on reste longtemps et où les petits logements se multiplient. Trois traits qui pèsent sur la façon de chercher, puis de traiter.',
    lignes: [
      { i: 'Couples avec enfants', v: '8 388, soit 37,1 % des ménages', x: 'Plus il y a de lits, plus l’inspection est longue : chaque enfant a son matelas, ses peluches et ses cachettes.' },
      { i: 'Maisons', v: '8 299, soit 34,3 % des logements', x: 'Une part élevée pour une ville de grands ensembles. Ici, l’étage et le sous-sol aménagé comptent autant que la chambre des parents.' },
      { i: 'Appartements', v: '15 554, soit 64,3 %', x: 'Ils étaient 11 381 en 2012. Les immeubles gagnent du terrain, et avec eux les murs mitoyens à vérifier.' },
      { i: 'Deux-pièces occupés', v: '4 149, contre 2 883 en 2012', x: 'Dans ce format, le salon sert de seconde chambre : le convertible se contrôle comme un lit.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '7 554, soit 36,5 %', x: 'Plinthes refixées, tuyaux qui traversent les planchers, prises déplacées : un demi-siècle de travaux laisse des ouvertures.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '10 876, soit 48,4 %', x: 'Armoires remplies, literie de rechange sous les sommiers : la place manque pour bien inspecter, il faut désencombrer d’abord.' },
      { i: 'Locataires HLM', v: '7 612 ménages, installés depuis 15,0 ans en moyenne', x: 'Le bailleur dispose des plans et des accès : son aide fait gagner du temps quand plusieurs portes sont concernées.' },
      { i: 'Jeunes de 15 à 24 ans', v: '8 735 habitants', x: 'Premier studio, colocation, retour chez les parents le week-end : le sac de linge fait la navette entre deux adresses.' },
      { i: 'Hôtels au 1er janvier 2026', v: '7 hôtels, 739 chambres', x: 'S’y ajoute une résidence de tourisme de 330 places. Voyageurs et personnel hôtelier ont donc tout intérêt à connaître l’insecte.' },
    ],
    note: 'Source : Insee, recensement de 2023, et parc touristique au 1er janvier 2026. Ces valeurs décrivent les logements, jamais le nombre de foyers infestés. Les données nationales sur l’insecte sont réunies dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit au Blanc-Mesnil : à chaque logement sa méthode',
    intro: 'Cherchez la ligne la plus proche de chez vous. Elle indique les cachettes probables, l’outil que nous sortons en premier et la seule chose à préparer si vous n’avez qu’une heure.',
    lignes: [
      { l: 'Pavillon familial du centre ou du sud', risque: 'Chambres d’enfants, clic-clac du sous-sol, palier', methode: '**Froid** sur les lits, vapeur le long des plinthes et de l’escalier', preparer: 'Dresser la liste des couchages, même ceux qui servent peu' },
      { l: 'Quatre-pièces en grand ensemble', risque: 'Lits superposés, cloison commune avec le voisin', methode: 'Protocole **mixte**, avec un produit professionnel limité aux fissures', preparer: 'Demander au gardien si d’autres étages se plaignent' },
      { l: 'Logement à ossature bois', risque: 'Assemblages, lames, dessous de fenêtre', methode: '**Vapeur sèche**, passée lentement sur chaque jonction', preparer: 'Dégager trente centimètres le long des murs' },
      { l: 'Deux-pièces récent acheté à crédit', risque: 'Tête de lit capitonnée, canapé du séjour', methode: 'Neige carbonique dans les deux pièces à la suite', preparer: 'Retirer les housses et les passer à 60 °C' },
      { l: 'Studio proche du RER', risque: 'Couchage unique, penderie ouverte, sac de voyage', methode: '**Cryogénie** du lit, des rideaux et de l’assise', preparer: 'Mettre la penderie en sacs, sans la vider ailleurs' },
      { l: 'Chambre d’hôtel ou de résidence', risque: 'Panneau mural, banquette, dessous de table de nuit', methode: 'Froid sans odeur, puis contrôle des chambres qui la touchent', preparer: 'Suspendre la réservation et garder les draps en sac fermé' },
    ],
    fin: 'Une même maison peut réunir deux lignes du tableau, par exemple un lit superposé à l’étage et un canapé au sous-sol. Le devis en tient compte pièce par pièce. Pour comprendre notre façon de travailler, voyez le [service punaises de lit](/services/punaises-de-lit).',
  },
  guide: {
    titre: 'Habiter Le Blanc-Mesnil et tenir les punaises de lit à distance : le guide',
    intro: 'Horaires décalés, fratries qui partagent une chambre, pavillons agrandis, premier achat : sept réalités de la ville, et ce qu’elles changent quand l’insecte s’invite.',
    blocs: [
      {
        t: 'Travailler de nuit près des aéroports : quand on dort à midi, l’insecte s’adapte',
        paras: [
          'Entre Le Bourget et Roissy, des Blanc-Mesnilois partent au travail quand la ville se couche. On leur répète que la punaise ne sort que la nuit ; ils en concluent que leurs boutons du matin viennent d’ailleurs. L’erreur est compréhensible. L’insecte préfère l’obscurité, mais il suit avant tout la chaleur et le souffle d’un dormeur. Une chambre aux volets clos à midi lui convient très bien.',
          'Dans un couple dont l’un dort le jour et l’autre la nuit, le lit reste occupé presque sans pause. La colonie trouve à se nourrir à toute heure et l’on tarde à faire le lien entre les deux séries de piqûres. **Comparez vos bras, notez l’heure du coucher de chacun**, et regardez les draps au moment où vous changez de tour, lampe allumée.',
          'Le vestiaire mérite aussi une habitude. Accrochez la veste de travail dans l’entrée, gardez le sac à dos sur une chaise plutôt que sur la couette, et lavez la tenue à part si un collègue a signalé un cas. Notre article sur les [punaises de lit au travail](/blog/punaises-de-lit-au-travail) explique comment en parler à l’employeur. Lors de la prise de rendez-vous, donnez-nous vos horaires : nous intervenons aussi le soir et le week-end, sans majoration. Un traitement des punaises de lit se cale sans difficulté entre deux postes, à condition de connaître votre planning.',
        ],
      },
      {
        t: 'Trois enfants, deux chambres : organiser les lits d’une grande famille',
        paras: [
          'Avec 8 388 couples vivant avec enfants, Le Blanc-Mesnil est une ville où l’on partage sa chambre. Lits superposés, tiroir-lit, matelas sorti pour le cousin : la surface reste petite, mais les couchages s’additionnent. Or une punaise ne fait pas la différence entre un vrai lit et une mousse posée au sol le samedi.',
          'Commencez par l’enfant qui se gratte le plus, sans vous arrêter à lui. Certains réagissent fort, d’autres pas du tout : le petit frère sans bouton dort peut-être sur le matelas le plus atteint. Inspectez **tous les couchages de la chambre le même soir**, du plus haut au plus bas, et prenez une photo de chaque couture suspecte, avec le prénom de l’enfant en légende.',
          'En attendant le technicien, laissez chacun à sa place. Déplacer le petit dans le lit des parents ouvre une deuxième pièce à l’insecte. Pour les peluches, un tri rapide suffit : celles qui dorment avec l’enfant partent à 60 °C ou passent 72 heures au congélateur, les autres attendent dans un sac fermé. Et pour l’école, vêtements propres sortis du sac le matin, rien de plus. Expliquez-lui la situation avec des mots simples : une petite bête s’est installée dans le lit, quelqu’un vient s’en occuper, ce n’est la faute de personne. Un enfant n’a pas à porter la honte d’un insecte que les adultes mettent parfois des semaines à identifier. Le traitement des punaises de lit dans une chambre d’enfants se fait en priorité au froid et à la vapeur, couchage par couchage.',
        ],
      },
      {
        t: 'Pavillon agrandi, sous-sol aménagé, étage loué : une maison, plusieurs foyers',
        paras: [
          'Imaginons un pavillon qui n’a plus son plan d’origine. On a gagné une chambre sous le toit, installé un fils au sous-sol, loué l’étage à un jeune couple. Chaque ajout crée un logement dans le logement, avec sa literie, ses visiteurs et ses habitudes. Pour l’insecte, l’escalier commun joue le rôle d’un palier d’immeuble.',
          'Quand une piqûre apparaît, réunissez les occupants autour de la table avant de sortir l’aspirateur. Qui a dormi où ? Quel lit a été déplacé depuis l’été ? Un meuble est-il passé d’un niveau à l’autre ? En dix minutes, vous saurez si l’affaire concerne une chambre ou **toute la verticale de la maison**.',
          'Si une partie est louée, les règles changent. Le locataire doit être logé sans nuisibles, au titre de la loi du 6 juillet 1989, même quand son propriétaire vit au rez-de-chaussée. Écrivez-vous, fût-ce par simple message, et choisissez une date commune. Traiter l’étage en semaine et le bas quinze jours plus tard, c’est laisser à la colonie le temps de redescendre. Une seule venue pour les deux niveaux, puis un second passage commun, règle la question proprement. Gardez une copie de l’attestation pour chaque foyer : le locataire en aura besoin s’il déménage, et vous si vous relouez.',
        ],
      },
      {
        t: 'Vivre dans une cité en bois : la fente compte plus que la matière',
        paras: [
          'La ville possède, selon Wikipédia, le plus grand ensemble de logements collectifs en bois de France. Des habitants s’inquiètent : le bois attirerait-il les punaises ? Non. Elles ne le mangent pas, ne le creusent pas et n’y laissent pas de sciure. Si vous trouvez de la poussière claire sous une poutre, cherchez un autre insecte.',
          'Ce qui les intéresse, c’est **l’épaisseur d’une carte bancaire**. Un assemblage qui a travaillé, une lame disjointe, l’arrière d’un habillage de fenêtre leur suffisent. Un mur de béton fendu près d’une prise ferait aussi bien l’affaire. Commencez donc par les jonctions les plus proches de l’oreiller, puis éloignez-vous peu à peu du lit.',
          'Évitez de mastiquer dans la panique. Un joint posé sur une fissure habitée enferme quelques insectes et en laisse filer d’autres vers la pièce voisine. L’ordre logique est inverse : chaleur de la vapeur sèche d’abord, deuxième passage ensuite, rebouchage à la fin, quand plus rien ne bouge. Même prudence avec les liquides vendus en jardinerie, qui tachent les lames sans atteindre les œufs. Pensez enfin aux objets de bois rapportés d’ailleurs : tête de lit chinée, coffre à jouets, cadre ancien. Dans un décor où tout se ressemble, on oublie de les inspecter. Notre page sur les [cachettes des punaises](/blog/ou-se-cachent-les-punaises-de-lit) montre où regarder, matériau par matériau.',
        ],
      },
      {
        t: 'Quinze ans dans le même appartement : trier sans disperser',
        paras: [
          'Les ménages en HLM vivent ici depuis 15,0 ans en moyenne. En quinze ans, un trois-pièces se remplit : valises sur l’armoire, couvertures sous le lit, chaise couverte de vêtements. Ce n’est ni du désordre ni de la saleté, c’est une vie. Mais chaque pile collée au sommier donne à l’insecte un étage supplémentaire.',
          'Le tri se fait **dans la chambre, portes fermées**, jamais dans le couloir. Prenez trois sacs : à laver, à garder tel quel, à jeter. Fermez chacun avant de le sortir de la pièce. Ce qui part aux ordures doit être emballé et marqué, pour que personne ne le récupère au local poubelles. Une demi-heure par soir pendant une semaine vaut mieux qu’un dimanche entier passé à tout remuer.',
          'Si vous manquez de force ou de temps, commencez par le mètre qui entoure le lit et laissez les placards éloignés. Un proche peut aider, à condition de garder les sacs fermés et de ne rien emporter chez lui le soir même. Nous vous dirons au téléphone ce qui est indispensable et ce qui peut attendre. Prévenez aussi votre bailleur, photo à l’appui, car un traitement des punaises de lit en immeuble réussit mieux quand le voisin du dessous ouvre sa porte la même semaine. Les démarches côté locataire sont résumées dans notre article sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Premier achat dans une résidence neuve : le danger arrive en livraison',
        paras: [
          'Entre 2012 et 2023, le nombre de deux-pièces occupés est passé de 2 883 à 4 149. Des immeubles neufs, des cloisons droites, une odeur de peinture : difficile d’imaginer un parasite dans ce décor. Le bâtiment n’y est effectivement pour rien. Ce sont les cartons, le vieux fauteuil de famille et le matelas prêté qui l’amènent.',
          'Au moment d’aménager, séparez **ce qui est neuf de ce qui a déjà servi**. Le mobilier emballé peut gagner la chambre. Celui qui vient d’un parent, d’une annonce ou d’un garde-meuble reste une soirée dans l’entrée, retourné, vis apparentes. Lors de la reprise de votre ancien lit par un livreur, demandez si le camion transporte des matelas usagés à côté des neufs, et gardez le film plastique jusqu’à la porte de la chambre.',
          'Dans une résidence jeune, les voisins ne se connaissent pas encore. Profitez de la première réunion de copropriété pour poser une règle simple : tout signalement va au syndic, sans nom affiché. Le jour où un cas se présente, le syndic sait quoi faire et personne ne perd de temps à chercher un coupable. Profitez aussi des finitions pour faire reboucher les passages de câbles et de tuyaux : c’est vite fait dans un logement vide, et cela ferme un chemin vers l’appartement d’à côté.',
        ],
      },
      {
        t: 'Sept hôtels, une résidence de tourisme : si votre métier passe par les chambres',
        paras: [
          'La ville compte 739 chambres d’hôtel. Derrière chacune, il y a un client de passage, mais aussi quelqu’un qui fait le lit, change les draps et rentre chez soi le soir. Cette personne est la mieux placée pour **donner l’alerte avant tout le monde**. Encore faut-il qu’elle sache à qui parler et qu’on ne la soupçonne de rien.',
          'Si vous êtes salarié, isolez le linge de la chambre douteuse dans un sac noué et ne le posez pas sur le chariot commun. Votre propre sac reste au vestiaire, suspendu, jamais au pied d’un lit que vous refaites. Si vous dirigez l’établissement, désignez une seule personne chargée de recevoir les signalements, avec un carnet où figurent la date et le numéro de chambre. Pour le voyageur déjà piqué, nos conseils sont dans [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
          'Le froid a ici un avantage pratique : la neige carbonique passe directement à l’état de gaz et ne mouille ni la moquette ni le panneau capitonné. Une chambre peut donc être contrôlée, traitée, puis remise en ordre sans odeur de produit. Les chambres qui partagent une cloison avec elle, à gauche, à droite, au-dessus et au-dessous, sont vérifiées dans la foulée. Cette règle des quatre voisines évite de courir après l’insecte d’un étage à l’autre pendant toute une saison.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un pavillon du Blanc-Mesnil : les étapes, semaine après semaine',
    intro: 'Situation type : une maison de cinq pièces au sud de la ville, parents à l’étage, deux enfants en lits superposés, canapé-lit au sous-sol. Le premier bouton remonte à trois semaines.',
    etapes: [
      { t: 'Le soir du doute', x: 'Vous photographiez le galon du matelas et nous l’envoyez sur WhatsApp. Nous disons s’il s’agit bien d’une punaise ou si la piste est ailleurs.' },
      { t: 'Le chiffrage', x: 'Nous demandons le nombre de couchages et de niveaux, puis établissons un devis gratuit. Le montant est connu avant que le véhicule ne prenne la route.' },
      { t: 'La préparation', x: 'Draps, couettes et pyjamas à 60 °C ; jouets de lit au congélateur ; un passage libre autour de chaque sommier. La maison n’a pas à être vidée.' },
      { t: 'La première visite', x: 'Le technicien inspecte du sous-sol aux combles, puis traite les pièces atteintes au froid et à la vapeur. Un produit professionnel ne sert qu’en complément, dans une fissure.' },
      { t: 'L’entre-deux', x: 'Pendant dix à quinze jours, chacun garde son lit. Une piqûre isolée peut encore survenir : des œufs éclosent, et c’est précisément pour eux que nous revenons.' },
      { t: 'La clôture', x: 'Second passage, contrôle des lits et du canapé, puis remise de l’attestation. La garantie d’un an démarre ; un simple appel suffit à la faire jouer.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit au Blanc-Mesnil : six preuves à demander',
    intro: 'Les promesses se ressemblent toutes au téléphone. Demandez plutôt des choses qui se lisent, se montrent ou se comptent.',
    criteres: [
      { t: 'Un devis qui compte les lits', x: 'Dans une maison, le nombre de couchages pèse plus que les mètres carrés. Un chiffrage sérieux les énumère, sous-sol compris.' },
      { t: 'Une carte professionnelle', x: 'Le **Certibiocide** autorise l’emploi d’insecticides réservés aux professionnels. Demandez à le voir à l’arrivée du technicien : c’est un geste normal.' },
      { t: 'Deux dates, pas une', x: 'La première visite ne suffit pas à atteindre tous les œufs. Vérifiez que la seconde est déjà prévue et comptée. Chez nous, les deux passages sont compris.' },
      { t: 'Un tarif d’entrée affiché', x: 'Notre intervention pour un studio ou un T1 débute à **290 € TTC**. Le [détail des prix](/tarifs/punaises-de-lit) explique ce qui fait bouger le devis ensuite.' },
      { t: 'Une réponse à « et les voisins ? »', x: 'Une société de désinsectisation habituée aux immeubles vous parlera du palier et du bailleur avant même que vous posiez la question.' },
      { t: 'Une trace écrite à la fin', x: 'Attestation datée, pièces traitées, durée de la garantie. Rangez ce document avec le bail ou l’acte de vente : il répondra pour vous plus tard.' },
    ],
  },
  faq: [
    { q: 'Je travaille de nuit : les punaises de lit peuvent-elles piquer en plein jour ?', a: 'Oui, si vous dormez le jour dans une pièce sombre. L’insecte sort de préférence la nuit, mais il se guide sur la chaleur et la respiration du dormeur. Volets fermés, il peut donc se nourrir à midi. Inspectez vos draps au réveil, quelle que soit l’heure, et proposez-nous un rendez-vous adapté à votre planning.' },
    { q: 'Mon fils a des boutons et pas sa sœur, qui dort dans la même chambre : est-ce possible ?', a: 'Oui, et cela ne prouve pas que son lit soit épargné. La réaction à la piqûre change d’une personne à l’autre ; certaines n’ont aucune marque. Contrôlez les deux couchages le même soir, surtout les lattes et les vis d’un lit superposé. Nous inspectons toujours l’ensemble de la chambre avant de décider du traitement.' },
    { q: 'Les punaises de lit abîment-elles une maison en bois ?', a: 'Non. Elles se glissent dans les fentes, mais ne rongent rien et n’affaiblissent aucune structure. De la sciure ou de petits trous ronds orientent vers un insecte du bois, pas vers une punaise de lit. Une photo suffit à les distinguer. Côté traitement, la vapeur sèche atteint les assemblages sans tremper le matériau.' },
    { q: 'Faut-il vider le sous-sol d’un pavillon avant l’intervention ?', a: 'Non, sauf si quelqu’un y dort. Une cave sans dormeur intéresse peu l’insecte, et remonter des dizaines de cartons vers les chambres risquerait d’étendre le problème. Signalez-nous simplement la présence d’un canapé, d’un matelas entreposé ou d’une chambre d’appoint : ce sont les seuls points que nous irons examiner en bas.' },
    { q: 'Combien de temps attendre avant de racheter un matelas au Blanc-Mesnil ?', a: 'Attendez la fin du second passage. Un matelas neuf posé dans une chambre encore infestée est colonisé à son tour. Dans bien des cas, l’ancien se traite par le froid et reste utilisable. Si vous tenez à le remplacer, faites livrer le nouveau après le contrôle et protégez-le aussitôt avec une [housse intégrale](/blog/housse-anti-punaises-de-lit).' },
    { q: 'Que faire en urgence si je découvre des punaises un dimanche soir ?', a: 'Gardez votre calme et votre lit. Prenez deux photos nettes, enfermez le drap dans un sac jusqu’à la machine à 60 °C, écartez le sommier du mur et n’utilisez aucune bombe. Envoyez-nous les images au 07 68 07 72 19 : notre exterminateur répond aussi le week-end et vous dira quelles pièces surveiller.' },
  ],
}
export default plus
