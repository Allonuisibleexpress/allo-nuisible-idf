import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77122',
  signes: {
    titre: 'Punaises de lit à Combs-la-Ville : les six indices que l’on trouve dans une maison de Sénart',
    intro: 'Ouvrez les rideaux, ôtez la couette, posez-la dans la baignoire. La chambre est maintenant une scène à lire, et ces six photos en sont la légende.',
    items: [
      'Petite, plate, couleur châtaigne, longue de 5 à 7 mm. Dans une chambre de **lotissement**, elle se tient dans le cadre du lit, côté mur, à hauteur du visage.',
      'Leur corps clair laisse deviner un point rouge après le repas. Regardez les replis du cache-sommier, surtout quand il traîne par terre et qu’on l’oublie à chaque lessive.',
      'Il faut de bons yeux : un millimètre, blanc, brillant. Dans les maisons du **vieux bourg**, la jonction entre deux lames de plancher les protège du balai.',
      'De l’encre, dirait-on, tombée goutte à goutte. Contrôlez le drap-housse sur l’envers, le molleton du matelas, puis la porte coulissante du placard voisin.',
      'Deux au poignet lundi, trois à l’épaule jeudi : c’est le retour régulier qui alerte. Comparez avec les nuits passées ailleurs avant de désigner la chambre.',
      'Le nid, comme on dit à tort, est un simple point de rassemblement. Si vous le trouvez, ne le balayez pas : les survivantes iraient refaire le leur sous la plinthe.',
    ],
  },
  chiffres: {
    titre: 'Combs-la-Ville et les punaises de lit : le portrait d’une ville de maisons en neuf lignes',
    intro: 'De la place, des escaliers, des propriétaires fidèles, et depuis quelques années davantage de petits logements. L’Insee mesure ce changement ; nous en tirons des consignes pratiques.',
    lignes: [
      { i: 'Propriétaires', v: '5 931 ménages, soit 62,0 %', x: 'La décision se prend à la table de la cuisine. Un devis clair évite d’y passer la soirée.' },
      { i: 'Maisons', v: '5 100, soit 50,7 %', x: 'Un logement sur deux, avec un étage à parcourir et un garage où l’on entrepose ce que l’on n’ose pas jeter.' },
      { i: 'Logements de cinq pièces ou plus', v: '3 103, soit 32,4 %', x: 'Près d’un tiers du parc : la chambre touchée peut se trouver à l’opposé de celle que l’on soupçonne.' },
      { i: 'Nombre moyen de pièces par personne, dix ans et plus d’occupation', v: '1,9', x: 'Des enfants sont partis, des chambres se sont libérées. Elles servent encore, un peu, donc elles se contrôlent.' },
      { i: 'Construction entre 1971 et 1990', v: '4 129, soit 44,1 %', x: 'Le cœur du parc combs-la-villais, avec ses plinthes en bois et ses portes de placard à galets.' },
      { i: 'Logements de deux pièces', v: '1 394, soit 14,6 %', x: 'Ils étaient 1 013 en 2012. Ce sont ceux qui changent le plus vite de décor et d’occupant.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,4 ans', x: 'Le bailleur voit donc passer plusieurs ménages : un contrôle à chaque départ garde une trace claire.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 765, soit 11,8 %', x: 'Ils étaient 2 004 en 2012. L’âge des voyages hors saison, en car, en gîte ou chez les enfants.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 hôtel, 70 chambres', x: 'Peu de voyageurs dorment ici ; ce sont plutôt les Combs-la-Villais qui dorment ailleurs.' },
    ],
    note: 'Lecture : recensement Insee 2023, sauf l’hôtel, compté au 1er janvier 2026. Ces lignes parlent de logements, l’insecte n’y figure nulle part. Pour l’ampleur du phénomène en France, ouvrez notre [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traiter les punaises de lit à Combs-la-Ville : le bon outil pour chaque chambre',
    intro: 'Voici six logements types de la commune, du vieux bourg à la gare. Chacun a son point faible, sa méthode de départ et son petit travail de préparation.',
    lignes: [
      { l: 'Maison de lotissement près de la Fresnaye', risque: 'Trois chambres à l’étage, placards coulissants', methode: '**Vapeur** dans les rails et plinthes, froid sur les lits', preparer: 'Faire coulisser chaque porte, dégager le bas des placards' },
      { l: 'Maison de village au pied de Saint-Vincent', risque: 'Plancher, alcôve, lit ancien', methode: '**Vapeur sèche** lame par lame', preparer: 'Rouler la descente de lit, éclairer l’alcôve' },
      { l: 'Deux-pièces dans une résidence récente', risque: 'Lit, dressing ouvert, canapé', methode: '**Neige carbonique** sur les textiles, contrôle du palier', preparer: 'Fermer les vêtements dans des housses' },
      { l: 'Logement social en collectif', risque: 'Chambre d’enfants, cloison mitoyenne', methode: 'Protocole **mixte** si l’infestation est installée', preparer: 'Prévenir le bailleur, noter les voisins directs' },
      { l: 'Maison de la vallée de l’Yerres', risque: 'Pièce d’appoint en rez-de-jardin, lit pliant', methode: 'Inspection des couchages rarement utilisés', preparer: 'Sortir le lit pliant et le laisser ouvert' },
      { l: 'Studio loué autour de la gare', risque: 'Canapé-lit, valise, tapis', methode: 'Froid sur l’ensemble, deux passages', preparer: 'Libérer le sol, laisser le canapé déplié' },
    ],
    fin: 'Vous hésitez entre deux lignes ? Dites-nous simplement où dort chaque personne. Cette information vaut plus que l’année de construction. Le rôle du froid, étape par étape, est présenté sur la page [cryogénie](/services/cryogenie-punaises-de-lit).',
  },
  guide: {
    titre: 'Combs-la-Ville : le guide de la maison sans punaises de lit, du garage à la chambre du bébé',
    intro: 'Le nom de la ville vient d’une combe, une vallée. On y descend vers l’Yerres, on remonte vers le plateau, et l’on rentre avec des affaires plein les bras. Voici où regarder.',
    blocs: [
      {
        t: 'La tournée du propriétaire, en sept arrêts',
        paras: [
          'Prenons une maison de lotissement telle qu’on en a construit ici avec la ville nouvelle. Premier arrêt, la chambre des parents : tête de lit, sommier, chevets. Deuxième, la chambre d’enfant la plus proche : lit, tiroir, coffre à jouets. Troisième, **le palier**, que tout le monde traverse et que personne n’inspecte, avec sa plinthe et sa barre de seuil.',
          'Quatrième arrêt, le placard coulissant. On regarde le rail du bas, le joint contre la cloison, la tablette où dorment les couvertures. Cinquième, la chambre d’appoint et son clic-clac. Sixième, le canapé du salon, coussins retirés, toile du dessous éclairée. Septième et dernier, le garage, uniquement pour les matelas, valises et fauteuils qui y attendent une décision.',
          'La tournée prend une petite heure. Faites-la dans cet ordre, sans rien transporter d’une pièce à l’autre, et notez un mot par arrêt : « rien » ou « douteux ». Emmenez un enfant curieux si vous en avez un sous la main, il se glissera sous les lits à votre place. À la fin, vous avez une feuille qui ressemble à celle de nos techniciens. Si un seul « douteux » subsiste, prenez-le en photo sous deux angles. Le schéma du [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit) vous dira à quel stade appartient ce que vous avez trouvé.',
        ],
      },
      {
        t: 'Un bébé arrive : préparer la chambre dans le bon ordre',
        paras: [
          'On repeint, on monte la commode, on accepte le lit de la cousine, la table à langer d’une collègue, trois cartons de bodies. À huit mois de grossesse, l’envie de tout installer l’emporte sur l’envie de tout vérifier. C’est humain. Alors déléguez : **quelqu’un d’autre inspecte**, vous dirigez depuis le fauteuil.',
          'Les textiles sont faciles. Une machine à 60 °C pour ce qui la supporte, un passage au congélateur à −20 °C, 72 heures au moins, pour le lapin tricoté par la grand-tante. Le mobilier prêté se contrôle au garage, démonté, sous une bonne lampe : perçages, lattes, roulettes, dessous du plan à langer. Une fois dans la chambre fraîchement peinte, plus personne ne retournera la commode. Demandez aussi à la cousine d’où vient le matelas : le sien, ou celui d’une autre famille encore avant ?',
          'Et si l’on découvre une punaise à trois semaines du terme ? Appelez sans attendre et dites-le d’emblée, c’est une situation que nous considérons comme une **urgence**. Dans la chambre d’un nourrisson, nous travaillons au froid et à la vapeur, sans insecticide. Le second passage se cale en fonction de la date prévue. Pour toute question de santé, la vôtre ou celle de l’enfant, votre médecin ou votre sage-femme reste le bon interlocuteur.',
        ],
      },
      {
        t: 'Tente, duvets, caravane : l’inventaire de septembre',
        paras: [
          'Le retour de camping se fait en deux temps. On décharge à la hâte le dimanche, puis on range vraiment le samedi suivant, ou jamais. Les duvets restent roulés, les matelas de mousse empilés contre le mur du garage. Or ils ont dormi dehors, certes, mais aussi dans **un mobil-home, un refuge, le salon d’amis** sur la route.',
          'Choisissez une matinée sèche et étalez tout sur la terrasse. Les duvets s’ouvrent à plat, doublure visible. Les matelas pliants se déplient, coutures vers la lumière. Ce qui se lave à 60 °C part en machine ; ce qui ne se lave pas est inspecté, brossé, puis rangé dans une caisse à couvercle. La tente, elle, pose rarement problème, mais secouez son sac de transport.',
          'Une caravane ou un véhicule aménagé mérite la même attention que la chambre, et ce contrôle est à votre portée. Banquettes relevées, housses retirées, coins du couchage éclairés, rideaux secoués à l’extérieur. Si vous l’avez louée ou prêtée dans la saison, demandez aux occupants s’ils ont remarqué des boutons. Faites-le avant l’hivernage, parce qu’un adulte à jeun peut patienter plusieurs mois. Et si vous trouvez une trace, laissez les coussins sur place : ne les montez pas dans la maison pour les examiner au chaud.',
        ],
      },
      {
        t: 'Retraités en voyage : l’autocar, le gîte, la chambre chez les enfants',
        paras: [
          'Une semaine au bord de la mer avec le club, un gîte entre amis, un séjour chez la fille en province : la retraite laisse enfin le temps de partir. Chaque étape a son lit, et chaque lit a eu d’autres dormeurs. Le voyage figure parmi les facteurs de risque retenus par l’Anses. Rien qui oblige à rester chez soi ; juste **un rituel d’arrivée**.',
          'Posez la valise dans la salle d’eau. Avant de vous asseoir, soulevez le coin du matelas du côté le plus sombre. Passez la lampe du téléphone derrière la tête de lit. Deux minutes, et vous défaites vos bagages l’esprit léger. En groupe, partagez l’astuce dans le car : il suffit d’un voyageur attentif pour prévenir tout le monde.',
          'Au retour, traitez la valise comme une invitée qu’on n’attendait pas. Elle s’arrête à la buanderie, se vide dans le tambour, se laisse inspecter, puis retourne en haut du placard dans une housse. Si la vue baisse ou si la peau ne réagit plus guère, demandez à un proche de regarder votre lit une fois par mois. Un drap clair l’aidera, et la visite sera l’occasion d’un café. Ce que l’on repère au début se règle dans une pièce ; ce que l’on repère tard en demande plusieurs.',
        ],
      },
      {
        t: 'Propriétaire d’un deux-pièces mis en location : votre côté de l’histoire',
        paras: [
          'Un message arrive un mardi : « Bonjour, nous avons des petites bêtes dans la chambre. » Le premier mouvement est de se demander qui les a apportées. La question n’a en général pas de réponse, et elle fait perdre du temps. Vous devez à votre locataire un logement exempt de nuisibles, d’après l’article 6 de la loi de 1989. **Répondez dans la journée, puis cherchez une date.**',
          'Demandez des photos, transmettez-les-nous, et réclamez un devis au nom du bien. Prévenez aussi le syndic si l’appartement se trouve en résidence. Votre locataire reçoit la liste de préparation et vous une copie, ce qui évite les malentendus sur qui devait laver quoi. Après le second passage, l’attestation rejoint le dossier du logement, avec les diagnostics et les états des lieux.',
          'Entre deux baux, prenez l’habitude d’une inspection à vide. Volets ouverts, placards ouverts, cache-prises éclairés : une demi-heure suffit dans une surface pareille, et quelques photos datées complètent l’état des lieux. Si vous louez meublé, préférez un sommier à lattes simple à un caisson capitonné, plus facile à contrôler et à traiter. Un logement que l’on peut lire d’un coup d’œil rassure le nouvel arrivant. Pour les gestionnaires de plusieurs lots, nos solutions sont sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Quitter la grande maison pour un appartement avec ascenseur',
        paras: [
          'Trente ans de vie ne tiennent pas dans trois pièces. Il faut choisir, donner, vendre, transmettre. Le tri dure des semaines, et les meubles partent dans six directions. C’est le moment de vérifier qu’ils ne sont pas accompagnés. **On inspecte avant de distribuer**, pas après, sinon la même histoire commencera chez chacun des enfants.',
          'Procédez par chambre. Le lit qui vous suivra passe en premier : montants, vis, lattes, sommier. Le petit canapé ensuite. Les armoires se vident, se retournent un peu, se regardent par-derrière, là où le fond en contreplaqué se décolle. Les objets donnés reçoivent la même attention que ceux que l’on garde, par simple correction envers celui qui les prend. Tenez une liste : quel meuble, chez qui, vu à quelle date. Elle paraît maniaque sur le moment, et précieuse six mois plus tard.',
          'Dans le nouvel appartement, vous aurez des voisins au-dessus et en dessous, ce qui change les habitudes. Présentez-vous, repérez le nom du syndic, gardez le numéro du gardien. Placez le lit à quelques centimètres du mur et évitez de tout entasser sous le sommier dès le premier soir. Si vous aviez eu des punaises dans la maison, faites terminer le traitement des punaises de lit avant le camion. L’attestation voyagera avec vous.',
        ],
      },
      {
        t: 'Donner à une association sans transmettre un problème',
        paras: [
          'Le garage déborde, une collecte est annoncée, et l’occasion est belle de faire de la place. Donner est un geste généreux ; il le reste si l’objet arrive en bon état et sans occupant. Celui qui recevra votre lit a peut-être peu de moyens, et une infestation lui coûterait bien plus cher que le meuble. **Vérifier fait partie du don.**',
          'Triez en trois tas. Le premier réunit ce qui se contrôle d’un regard : vaisselle, lampes, jeux, étagères métalliques. Le deuxième rassemble les textiles, qui passent à 60 °C puis partent dans des sacs neufs, fermés. Le troisième concerne ce qui a touché un lit : sommier, matelas, chevet, tête de lit capitonnée. Retournez chaque pièce au soleil, photographiez le dessous et renoncez au moindre point noir.',
          'Si un traitement des punaises de lit est en cours chez vous, reportez la collecte après la seconde visite. Prévenez l’association de la raison, elle appréciera la franchise. Et si vous êtes bénévole au tri, demandez à recevoir les dons dans un espace séparé, loin des lits et des canapés déjà prêts à repartir. Une lampe, un ruban adhésif et une affichette avec trois photos suffisent à former toute une équipe.',
        ],
      },
      {
        t: 'Tenir la distance entre les deux passages',
        paras: [
          'Ceux qui courent au stade Alain-Mimoun le savent : une longue distance ne se gagne pas au premier tour. Un traitement des punaises de lit y ressemble : le départ est spectaculaire, l’arrivée se joue sur la régularité. Entre la première et la seconde visite, dix à quinze jours s’écoulent, et c’est là que **les nerfs lâchent**.',
          'Que se passe-t-il pendant ce temps ? Des œufs éclosent encore, puisqu’ils mettent de 7 à 15 jours. De petites punaises, affamées et claires, peuvent apparaître. Cela ne signifie pas que tout recommence. Notez la date et l’endroit, prenez une photo, et résistez à deux tentations : changer de chambre et ajouter un produit par-dessus le nôtre.',
          'Gardez des gestes sobres. Le lit reste écarté du mur, les draps se changent à 60 °C, les sacs de linge propre ne s’ouvrent qu’au besoin. Prévenez la famille que les invitations à dormir attendront. Occupez vos soirées autrement qu’en scrutant le plafond : l’inspection du matin, à la lumière, vous apprendra davantage. Le jour du second passage, montrez-nous vos notes ; elles valent un plan. Ensuite, un contrôle au moment de refaire le lit suffit pour les semaines qui viennent. Notre article [pourquoi les punaises reviennent](/blog/punaises-de-lit-reviennent-apres-traitement) répond aux inquiétudes les plus courantes.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Combs-la-Ville : six dates pour se débarrasser des punaises de lit, exemple type',
    intro: 'Situation type : une maison de quatre chambres près du château de la Fresnaye, un couple de retraités, des petits-enfants aux vacances, un lit d’amis infesté après un séjour.',
    etapes: [
      { t: 'La découverte', x: 'En refaisant le lit d’amis, vous voyez des points noirs. Trois photos, un message, et la porte de la chambre reste fermée en attendant notre réponse.' },
      { t: 'Le prix', x: 'Nous le fixons d’après le nombre de chambres à traiter, par écrit et sans frais. Une maison de quatre chambres dont une seule est atteinte ne se chiffre pas comme une maison envahie ; les [critères de prix](/tarifs/punaises-de-lit) sont publics.' },
      { t: 'La préparation', x: 'Les draps de cette chambre partent à 60 °C. Les couvertures rangées sous le lit entrent dans un sac fermé. Vous dressez la liste des derniers invités.' },
      { t: 'Le premier rendez-vous', x: 'Nous inspectons la maison entière, traitons le lit d’amis et les plinthes de la pièce, et vérifions votre propre chambre, à l’autre bout du palier.' },
      { t: 'Le second rendez-vous', x: 'Dix à quinze jours après, contrôle des mêmes joints, des mêmes vis. Les enfants, prévenus, ont regardé leurs lits à la maison et donnent des nouvelles.' },
      { t: 'Les vacances suivantes', x: 'La chambre rouvre. Un drap clair, un coup d’œil après chaque séjour, l’attestation dans le tiroir du bureau, et une garantie qui court sur un an.' },
    ],
  },
  choisir: {
    titre: 'Comment choisir un professionnel des punaises de lit à Combs-la-Ville en six points',
    intro: 'Un voisin vous a donné un nom, une annonce vous en propose dix. Avant de trancher, passez chacun d’eux au même filtre.',
    criteres: [
      { t: 'Le chiffrage par pièce', x: 'Dans une maison, il doit distinguer ce qui est traité de ce qui est contrôlé. Pour un studio ou un T1, notre prix part de **290 € TTC**.' },
      { t: 'La seconde visite', x: 'Elle figure d’emblée dans le devis ou elle sera facturée un jour. Chez nous, les deux passages sont compris.' },
      { t: 'La qualification', x: 'Demandez le nom de l’exterminateur et son **Certibiocide**. Une société de désinsectisation l’indique sans se faire prier.' },
      { t: 'Le respect des lieux', x: 'Parquet ciré, poutre, lit de famille : la personne au téléphone doit savoir dire quelle technique convient, et pourquoi.' },
      { t: 'La disponibilité réelle', x: 'Un week-end, un soir, un jour férié : nous venons tous les jours, sans tarif de nuit ni supplément du dimanche.' },
      { t: 'Le suivi', x: 'Une attestation datée à la fin, puis une garantie d’un an sur les pièces traitées. Lisez les conditions tant que vous avez le stylo en main.' },
    ],
  },
  faq: [
    { q: 'Peut-on dormir dans une caravane en attendant le traitement de la maison ?', a: 'Nous le déconseillons. Vous risquez d’y transporter l’insecte dans la literie ou les vêtements, et d’avoir deux endroits à surveiller au lieu d’un. Restez dans votre chambre, lit écarté du mur, draps lavés à 60 °C. Si la caravane a déjà servi, contrôlez ses banquettes et ses rideaux avant de la remiser.' },
    { q: 'Faut-il vider les placards coulissants avant la visite ?', a: 'Seulement leur partie basse et la zone la plus proche du lit, sauf indication contraire dans la liste que nous envoyons. Mettez le contenu dans des sacs fermés, sans le changer de pièce. Le technicien a besoin d’accéder aux rails, au joint du mur et au fond. Le haut du placard se contrôle en général sans tout sortir.' },
    { q: 'Qui prévenir quand les punaises viennent d’un hébergement de vacances ?', a: 'L’hébergeur, le plus tôt possible, avec une photo, vos dates de séjour et le numéro de la chambre ou du logement. Il pourra vérifier avant l’arrivée d’autres personnes. Chez vous, isolez les bagages et lavez le linge à 60 °C. Conservez les échanges et, si un traitement des punaises de lit a lieu, notre attestation datée.' },
    { q: 'Les punaises de lit se cachent-elles dans un garage ?', a: 'Elles n’y vivent pas de leur plein gré, car personne n’y dort. En revanche, un matelas, un fauteuil ou une valise infestés peuvent y rester actifs pendant des mois. N’en faites pas une salle d’attente pour objets suspects. Laissez-les dans la chambre où vous les avez trouvés, nous les traiterons au même endroit.' },
    { q: 'Un traitement est-il possible pendant une grossesse ?', a: 'Oui. Signalez-le au moment du devis, afin que nous privilégiions la cryogénie et la vapeur sèche, qui agissent sans insecticide. Faites-vous aider pour la préparation, en particulier pour porter les sacs et écarter le lit. Pour les questions médicales, adressez-vous à la personne qui suit votre grossesse.' },
    { q: 'Pourquoi une seule chambre est-elle touchée chez nous ?', a: 'Parce que l’insecte reste près de celui qui dort et s’éloigne peu tant qu’il trouve de quoi se nourrir. Une infestation récente se concentre donc autour d’un lit. C’est la meilleure période pour agir : une pièce à traiter, les autres à contrôler. Changer de chambre serait le plus sûr moyen d’étendre le problème.' },
  ],
}
export default plus
