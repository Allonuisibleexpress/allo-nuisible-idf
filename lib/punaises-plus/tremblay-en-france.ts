import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93073',
  signes: {
    titre: 'Punaises de lit à Tremblay-en-France : que montrent ces six images ?',
    intro: 'Dans une maison à étage, on ne sait jamais par quelle chambre commencer. Prenez celle où quelqu’un se gratte, agenouillez-vous à hauteur de sommier et comparez. Pour savoir à quel âge correspond chaque forme, jetez un œil au [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit).',
    items: [
      'Un petit disque brun-rouge de 5 à 7 mm, assez plat pour entrer dans la rainure d’un parquet flottant. Dans un pavillon des **Cottages**, regardez sous la barre de seuil de la chambre.',
      'Couleur miel, puis tachées de rouge dès qu’elles ont mangé. Retournez l’oreiller, ouvrez la fermeture de la taie de protection et suivez l’ourlet intérieur.',
      'Allongés comme de minuscules capsules, d’un blanc nacré. Au **Vieux-Pays**, passez la lampe sous les poutres basses qui frôlent la tête de lit.',
      'Elles forment des coulures sur le bois verni et des auréoles sur le coton. Contrôlez l’arrière du cadre fixé au mur : personne ne le décroche jamais.',
      'Des plaques en relief, au réveil, sur les parties que la couette ne couvrait pas. Après une nuit d’hôtel avant un vol, elles peuvent n’apparaître que plusieurs jours plus tard.',
      'Le carrefour de la colonie : on y voit des insectes de toutes les tailles. Si vous en trouvez un à l’étage, vérifiez aussi la chambre d’en face avant de conclure à un seul foyer.',
    ],
  },
  chiffres: {
    titre: 'Tremblay-en-France, ville de maisons et d’hôtels : les chiffres utiles contre les punaises de lit',
    intro: 'Rares sont les communes qui réunissent autant : des pavillons occupés depuis près de vingt ans et des milliers de lits qui changent de dormeur chaque soir. L’Insee mesure ces deux mondes, sans rien dire des insectes. À nous d’en tirer des conseils.',
    lignes: [
      { i: 'Chambres d’hôtel au 1er janvier 2026', v: '2 197, dans 9 hôtels', x: 'L’aéroport explique ce volume. Une nuit avant un départ matinal suffit à ramener un passager clandestin dans la doublure d’un sac.' },
      { i: 'Maisons', v: '7 535, soit 50,4 % des logements', x: 'Un logement sur deux n’a ni palier ni voisin du dessus. L’enquête se mène à l’intérieur, chambre après chambre.' },
      { i: 'Ménages propriétaires', v: '8 065, soit 57,0 %', x: 'Pas de bailleur à convaincre : la décision vous appartient, et le calendrier aussi.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,4 ans', x: 'Deux décennies de mobilier accumulé, dont des lits d’enfants que plus personne n’utilise mais que l’on garde montés.' },
      { i: 'Logements de quatre pièces', v: '4 291, soit 30,3 %', x: 'La taille la plus répandue de la commune : trois chambres possibles, donc trois inspections avant de choisir où traiter.' },
      { i: 'Logements achevés de 1971 à 1990', v: '5 595, soit 40,4 %', x: 'Moquettes d’origine, plinthes creuses, placards intégrés : ces équipements cachent bien ce que l’on ne regarde pas.' },
      { i: 'Appartements', v: '7 270, contre 6 157 en 2012', x: 'La part du collectif progresse. Au Mikado ou rue Pierre-Lescot, la recherche inclut les murs mitoyens.' },
      { i: 'Personnes vivant seules', v: '4 385 ménages, soit 30,9 %', x: 'Un quart des ménages en 2012, exactement 25,6 %. Sans témoin à la maison, une photo envoyée tôt remplace le deuxième avis.' },
      { i: 'Jeunes de 15 à 24 ans', v: '5 197 habitants', x: 'Internats, stages, nuits chez des amis : leur sac voyage plus que celui des parents et finit au pied du lit.' },
    ],
    note: 'Lecture des sources : recensement 2023 de l’Insee pour l’habitat et la population, fichier du 1er janvier 2026 pour les hôtels. Aucune de ces données ne compte les punaises. Les seules estimations nationales sérieuses figurent dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quel traitement contre les punaises de lit selon votre toit à Tremblay-en-France',
    intro: 'De la longère à la chambre d’aéroport, le plan d’attaque n’a rien de commun. Ce tableau résume ce que nous ferions chez vous et ce que vous pouvez préparer sans déplacer un seul meuble lourd.',
    lignes: [
      { l: 'Pavillon à étage du Vert-Galant', risque: 'Chambres, moquette de l’escalier, placards sous pente', methode: '**Froid** pour chaque lit atteint, vapeur sur les marches et les seuils', preparer: 'Tracer un plan à la main avec le nom de chaque dormeur' },
      { l: 'Longère ou maison de village', risque: 'Poutres basses, planchers larges, tête de lit maçonnée', methode: '**Vapeur sèche** le long des bois, passages rapprochés', preparer: 'Décrocher les cadres et les poser à plat dans la pièce' },
      { l: 'Appartement du Mikado', risque: 'Chambre d’enfants, coffrage de tuyaux', methode: 'Protocole **mixte**, avis aux logements qui touchent le vôtre', preparer: 'Écrire au bailleur ou au syndic avec deux photos' },
      { l: 'Chambre louée chez l’habitant', risque: 'Lit, penderie, valise du locataire', methode: 'Neige carbonique, puis contrôle des chambres de la famille', preparer: 'Fixer une date où locataire et propriétaire sont présents' },
      { l: 'Chambre d’hôtel proche de Roissy', risque: 'Tête de lit murale, repose-valise, rideau occultant', methode: '**Cryogénie** sans odeur, examen des chambres contiguës', preparer: 'Noter l’heure de départ du dernier client' },
      { l: 'Studio de salarié en horaires décalés', risque: 'Lit occupé de jour, vêtements de travail', methode: 'Froid sur l’ensemble du couchage, plinthes à la vapeur', preparer: 'Indiquer vos créneaux de repos avant la prise de rendez-vous' },
    ],
    fin: 'Vous hésitez entre deux lignes ? Envoyez une photo de la pièce prise depuis la porte, puis une autre du lit. Le tarif dépend de ce que l’on y voit ; la page [prix punaises de lit](/tarifs/punaises-de-lit) en détaille la logique.',
  },
  guide: {
    titre: 'Entre pavillon et aéroport : le guide tremblaysien contre les punaises de lit',
    intro: 'Acheter une maison, loger un inconnu, dormir près des pistes, voir partir ses enfants : à Tremblay, l’insecte profite de moments très ordinaires. Voici comment les traverser sans l’inviter.',
    blocs: [
      {
        t: 'La dernière nuit avant l’avion : dix minutes d’inspection qui valent le détour',
        paras: [
          'Avec 2 197 chambres sur la commune, Tremblay-en-France vit au rythme des décollages. On arrive tard, on pose tout sur le second lit, on règle le réveil. Le matin, on referme la valise dans le noir. C’est exactement ainsi que l’on part avec quelque chose que l’on n’avait pas en arrivant.',
          'Changez l’ordre des gestes. **La valise d’abord dans la salle d’eau**, sur le carrelage, fermée. Ensuite, tirez le drap du côté du mur et regardez la couture du matelas, le bord de la tête de lit, l’arrière du chevet. Une tache isolée ne veut rien dire ; plusieurs points noirs groupés justifient de demander une autre chambre, si possible dans une aile différente et non juste à côté.',
          'Gardez vos vêtements suspendus plutôt qu’étalés sur un fauteuil. Le matin, allumez toutes les lampes avant de plier. Et si vous découvrez vos boutons trois jours après l’atterrissage, écrivez à l’hôtel : il a besoin de l’information pour isoler la chambre. Un traitement des punaises de lit engagé tôt, là-bas comme chez vous, reste limité à quelques couchages. De votre côté, traitez le bagage comme un suspect jusqu’au retour, dans un grand sac fermé. Les étapes complètes figurent dans notre article [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Acheter un pavillon : la question que personne n’ose poser au vendeur',
        paras: [
          'On interroge le vendeur sur la chaudière, la toiture, les voisins. Jamais sur les lits. Pourtant une maison habitée se visite meublée, et l’on peut observer sans être indiscret : des matelas sous housse intégrale dans toutes les chambres, des lits éloignés des murs, des sacs fermés empilés dans un coin. Rien de tout cela n’est une preuve. Cela mérite une question posée gentiment.',
          'Demandez si la maison a déjà été traitée contre un nuisible, quand, et s’il existe **une attestation avec les pièces concernées**. Un vendeur qui répond « oui, il y a deux ans, voici le document » rassure plus qu’un autre qui se vexe. Une infestation ancienne, correctement traitée et suivie, ne doit pas faire échouer un achat.',
          'Entre la signature et l’emménagement, vous disposez d’un moment rare : des chambres nues. Aspirez les plinthes, jetez le sac, passez la lampe dans les placards intégrés. Si le vendeur vous laisse un lit ou une armoire, décidez à ce moment-là de les garder ou non. En cas de doute, une [détection canine](/blog/detection-canine-punaises-de-lit), possible sur devis, donne une réponse avant l’arrivée du camion. Pensez également au garage et au cabanon, où dorment parfois un vieux canapé ou un matelas de camping laissés par politesse. Demandez qu’ils soient enlevés avant la remise des clés : un objet dont personne ne connaît l’histoire n’a pas sa place à côté de vos cartons.',
        ],
      },
      {
        t: 'Louer une chambre à un salarié de l’aéroport : cohabiter clairement',
        paras: [
          'Prenons une situation type : une chambre libre au premier étage, un locataire qui travaille sur la plate-forme, des horaires qui ne se croisent jamais. L’arrangement convient aux deux. Mais la salle de bain est commune, l’escalier aussi, et le linge sèche dans la même buanderie. Vos deux literies sont donc liées, que vous le vouliez ou non.',
          'Dès l’arrivée, mettez à disposition un matelas propre sous housse et une étagère pour la valise. Convenez d’une règle dans les deux sens : **le premier qui trouve un insecte prévient l’autre dans la journée**. Le locataire doit savoir qu’il ne risque pas sa chambre en parlant. Sans cette assurance, il se taira, achètera une bombe et poussera la colonie sous votre porte.',
          'Côté droit, la règle est celle de toute location : le logement remis doit être exempt de nuisibles, selon la loi du 6 juillet 1989. Le propriétaire organise donc le traitement, et chacun prépare ses affaires. Faites contrôler votre propre chambre à la même occasion, même sans piqûre. Un traitement des punaises de lit limité à la chambre louée laisserait un doute sur tout l’étage, et ce doute finit toujours par peser sur la bonne entente. Une réponse à vos questions de locataire ou de bailleur s’obtient au 0806 706 806, numéro national d’information. Au départ du locataire, refaites un tour complet de la chambre, matelas dressé, avant de publier une nouvelle annonce. Cinq photos datées du lit nu, prises ce jour-là, vous éviteront bien des discussions avec l’occupant suivant.',
        ],
      },
      {
        t: 'Les enfants sont partis, leurs lits sont restés',
        paras: [
          'Plus d’un ménage tremblaysien sur deux habite au même endroit depuis dix ans ou davantage, soit 51,6 %. Dans ces maisons, la chambre du grand est devenue un musée : posters, lit une place, couette pliée. On y dort trois nuits à Noël et une semaine en août. Le reste de l’année, la porte est fermée.',
          'Une chambre vide n’attire pas la punaise. Une chambre **occupée de temps en temps** peut la garder en vie, car un adulte supporte plusieurs mois sans repas. Il suffit d’un étudiant revenu de colocation avec son sac de linge, d’une nuit, puis d’un long silence. Au printemps suivant, une nièce dort là et se réveille couverte de boutons ; tout le monde accuse le jardin.',
          'Deux fois par an, prenez un quart d’heure. Ôtez la literie, dressez le matelas contre le mur, regardez l’envers du sommier, puis les vis. Profitez-en pour alléger la pièce : chaque carton glissé sous le lit est un refuge de plus à contrôler. Et lors du retour d’un enfant, demandez-lui simplement si quelqu’un s’est plaint dans son logement. La question paraît banale ; elle a le mérite d’être posée avant d’ouvrir le sac dans l’escalier. Si une trace apparaît dans cette pièce endormie, le traitement des punaises de lit la concerne au même titre que les autres, même si personne n’y a passé la nuit depuis Pâques. Laissez alors la literie sur place et la porte fermée.',
        ],
      },
      {
        t: 'Dormir sous les poutres au Vieux-Pays : charme et angles morts',
        paras: [
          'Les anciennes maisons du village n’ont pas été dessinées pour nos sommiers. Le lit se cale sous une pente, la tête touche une poutre, un tapis masque un plancher inégal. L’ensemble est superbe et difficile à inspecter, car trois surfaces de bois se rejoignent à vingt centimètres de l’oreiller.',
          'Reculez d’abord le lit. Même une largeur de main change la donne : l’insecte doit alors passer par les pieds du sommier, où il devient visible. Éclairez ensuite le dessous de la poutre **de bas en haut**, et non de face, pour que les reliefs fassent de l’ombre. Des taches noires dans une fissure, une peau translucide accrochée à une écharde : voilà ce que l’on cherche.',
          'N’appliquez ni vernis, ni huile, ni essence sur ces bois en espérant étouffer la colonie. Vous encrasseriez la fente, et certains de ces produits prennent feu facilement. La vapeur sèche traite la fissure par la chaleur, sans produit et avec très peu d’eau ; la neige carbonique prend le relais sur le matelas et les coussins. Le second passage, dix à quinze jours plus tard, revoit exactement les mêmes joints, plan en main. Pour comprendre pourquoi ce réglage lent compte, lisez notre page sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit). Pour la suite, gardez un lit sur pieds, dégagé du mur, avec une couette qui ne touche pas le sol. Vous conservez le charme des bois, sans offrir de pont. Un simple balai microfibre passé sur les poutres au printemps et à l’automne permet aussi de remarquer une tache nouvelle avant qu’elle ne devienne une rangée.',
        ],
      },
      {
        t: 'Cinéma, bus, salle d’attente : le vrai risque d’un siège en tissu',
        paras: [
          'Le Vert-Galant a son cinéma, la commune son propre réseau de bus. Faut-il s’inquiéter de s’asseoir ? Soyons mesurés. Une punaise de lit vit près d’un endroit où quelqu’un dort longtemps. Un fauteuil occupé deux heures peut en porter une, déposée par un manteau, mais il ne lui offre ni nuit complète ni repas régulier.',
          'Le bon réflexe consiste à **ne pas transformer sa chambre en vestiaire**. Le manteau reste dans l’entrée, le sac à dos aussi. On évite de s’allonger sur la couette en tenue de sortie, surtout chez les adolescents qui font tout sur leur lit. Ces deux habitudes couvrent le cinéma, le RER et la salle d’attente du dentiste, sans qu’il soit besoin d’inspecter chaque siège à la lampe.',
          'Si vous apercevez réellement un insecte dans un lieu public, photographiez-le et signalez-le au personnel, calmement. À la maison, passez vos vêtements à 60 °C lorsque l’étiquette l’autorise. Pas besoin de traiter votre logement par précaution : on n’intervient que devant un insecte ou des traces. Si l’inquiétude persiste, contrôlez votre lit une fois par semaine pendant un mois, puis passez à autre chose. Pour aller plus loin, voyez [punaises de lit et cinéma](/blog/punaises-de-lit-cinema), écrit pour répondre à cette peur sans la nourrir.',
        ],
      },
      {
        t: 'Adolescents et jeunes adultes : le sac de sport a sa propre vie',
        paras: [
          'Tremblay-en-France compte 5 197 habitants de 15 à 24 ans. À cet âge, on dort chez l’un, chez l’autre, en stage, en tournoi. Le sac reste ouvert au milieu de la chambre du lundi au dimanche. Les parents découvrent le problème en changeant les draps, parfois après des semaines pendant lesquelles l’intéressé « n’a pas voulu faire d’histoires ».',
          'Évitez l’interrogatoire. Montrez plutôt une photo de l’insecte et demandez si elle lui rappelle quelque chose. Puis donnez une responsabilité précise : **vider le sac dans la machine le soir du retour**, l’accrocher dehors ou dans le garage, signaler tout bouton qui dure. Un jeune averti fait un excellent guetteur, à condition que son récit ne déclenche ni punition ni grand ménage collectif.',
          'S’il quitte la maison pour un premier logement, offrez-lui une housse intégrale et une lampe de poche avec les casseroles. Dites-lui aussi que son bailleur lui doit un logement sans nuisibles. Il saura quoi répondre si quelqu’un prétend lui facturer le traitement des punaises de lit dès la première semaine. Et le jour où il revient dîner avec son linge, la machine tourne avant le dessert : ce rituel amuse tout le monde et protège deux logements à la fois. Pour les retours de colonie des plus petits, la même méthode fonctionne, avec un sac au nom de l’enfant et une vérification du duvet, coutures et fermeture éclair comprises.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Tremblay-en-France : comment se passe un traitement en maison',
    intro: 'Cas de figure imaginaire : un quatre-pièces à étage du Bois-Saint-Denis, deux chambres sur trois avec des traces, un retour de voyage au début du mois.',
    etapes: [
      { t: 'Vous nous écrivez', x: 'Photo du matelas, nombre de chambres, date du voyage. Un exterminateur habitué distingue en un regard une punaise d’un petit scarabée domestique.' },
      { t: 'Nous donnons le prix', x: 'Le devis part par message ou par courriel, sans frais. Vous le lisez tranquillement ; aucun technicien ne se déplace sans votre feu vert.' },
      { t: 'Vous préparez deux chambres, pas la maison', x: 'Linge à 60 °C, sacs noués, chevets dégagés. La troisième pièce reste telle quelle : elle sera contrôlée, et rien ne doit y être entreposé.' },
      { t: 'Nous traitons', x: 'Inspection de tous les niveaux, froid sur les matelas, vapeur sur les seuils et les placards. L’escalier est examiné, car il relie les deux foyers.' },
      { t: 'Vous observez', x: 'Durant dix à quinze jours, gardez des draps clairs et notez toute nouveauté. Nous revenons ensuite pour les larves nées entre-temps, sans supplément.' },
      { t: 'Vous êtes couvert un an', x: 'Le document final mentionne les pièces et les dates. Partez en vacances l’esprit libre, avec la valise rangée au garage à votre retour.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir son entreprise anti-punaises de lit à Tremblay-en-France',
    intro: 'Une maison coûte plus cher à mal traiter qu’un studio, car il faut recommencer partout. Prenez le temps de vérifier ces six points avant de dire oui.',
    criteres: [
      { t: 'L’inspection couvre tous les niveaux', x: 'Traiter la seule chambre où l’on se gratte, sans regarder les autres, laisse un foyer possible à l’étage. Faites préciser ce qui sera contrôlé.' },
      { t: 'Le tarif arrive avant la camionnette', x: 'Studio ou T1 : **290 € TTC** comme point de départ chez nous. Pour une maison, un devis gratuit fixe la somme avant toute visite.' },
      { t: 'Le deuxième rendez-vous est écrit', x: 'Nos deux passages sont compris, avec dix à quinze jours entre eux. Cherchez cette mention sur tout devis que l’on vous remet.' },
      { t: 'La méthode respecte vos matériaux', x: 'Bois ancien, moquette, literie récente : une société de désinsectisation doit dire ce qu’elle fera sur chacun, et avec quel outil.' },
      { t: 'Le technicien est certifié', x: 'Le **Certibiocide** concerne l’usage professionnel des insecticides. Réclamer ce certificat n’a rien d’impoli, on vous le montrera.' },
      { t: 'La suite est garantie', x: 'Douze mois de garantie chez nous sur les pièces traitées, avec une attestation. Conservez-la : elle servira le jour où vous vendrez la maison.' },
    ],
  },
  faq: [
    { q: 'Une punaise de lit peut-elle voyager en soute dans ma valise ?', a: 'Oui. Une valise pleine de vêtements la protège, et elle peut rester plusieurs mois sans manger. Le trajet n’est donc pas un traitement. À l’arrivée, videz le bagage hors de la chambre, lavez à 60 °C ce qui le permet et mettez les objets délicats 72 heures au moins dans un congélateur réglé à −20 °C.' },
    { q: 'Faut-il déclarer d’anciennes punaises de lit quand on vend sa maison ?', a: 'Mieux vaut en parler, surtout si le traitement est récent. Une attestation datée montre que le nécessaire a été fait et évite un reproche après la vente. Pour connaître vos obligations exactes, interrogez votre notaire. Si des traces sont encore visibles, faites intervenir une entreprise avant les visites, meubles en place.' },
    { q: 'Les punaises montent-elles à l’étage d’une maison ?', a: 'Oui, à pied ou transportées par le linge, les coussins et les dormeurs qui changent de pièce. Elles ne volent pas et ne sautent pas. C’est pourquoi nous contrôlons chaque niveau, même quand une seule chambre se plaint. Gardez chacun dans son lit jusqu’à la visite pour ne pas leur faciliter le trajet.' },
    { q: 'La moquette de mon pavillon doit-elle être arrachée ?', a: 'Non, pas pour cette raison. L’insecte se tient surtout au bord, là où la moquette rejoint la plinthe, et la vapeur sèche atteint cette ligne. Aspirez doucement avant notre venue, puis jetez le sac dehors dans un emballage fermé. Arracher le revêtement disperserait poussières et insectes dans tout l’étage.' },
    { q: 'Mon locataire a rapporté des punaises : qui organise le traitement ?', a: 'C’est au propriétaire de l’organiser, car il doit fournir un logement exempt de nuisibles. Chercher qui a apporté l’insecte est long et rarement concluant. Convenez plutôt d’une date, préparez les deux chambres et faites contrôler le reste de la maison. L’attestation sera utile aux deux parties en cas de désaccord.' },
    { q: 'En cas d’urgence avant un départ en vacances, que faut-il faire ?', a: 'Envoyez une photo au 07 68 07 72 19 et indiquez la date du départ. Ne partez pas avec un sac resté au pied du lit : lavez vos vêtements à 60 °C et bouclez la valise hors de la chambre. Nous intervenons sept jours sur sept, et le second passage se cale à votre retour.' },
  ],
}
export default plus
