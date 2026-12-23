import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93066',
  signes: {
    titre: 'Punaises de lit à Saint-Denis : ce que chaque photo doit vous faire vérifier',
    intro: 'Six images, six endroits à inspecter. Gardez votre téléphone en main : un cliché net, pris avant de nettoyer, nous en apprend plus qu’une longue description.',
    items: [
      'Plate, brune, large comme une lentille. Au **Franc-Moisin** ou aux Cosmonautes, inspectez le dessous du lit côté cloison, puis le tour du tuyau de chauffage qui monte de chez le voisin.',
      'Couleur paille, elles deviennent rouges après leur repas. Dans une chambre partagée, ouvrez la fermeture éclair de la housse du matelas : la glissière est un abri à leur taille.',
      'Un millimètre à peine, d’un blanc de nacre. Dans les immeubles anciens près de la **basilique**, éclairez les fentes du parquet et l’envers des plinthes décollées.',
      'Des pointillés sombres sur la toile du sommier, comme si un stylo avait fui. Dans un studio de la **Plaine**, retournez les coussins du clic-clac et regardez la charnière.',
      'Des boutons au réveil, sur la peau que le drap ne couvrait pas. Notez la date et la pièce où vous avez dormi, puis cherchez l’insecte : la peau seule ne suffit pas à conclure.',
      'Mues, œufs et adultes réunis dans un angle de tête de lit. Dans un pavillon de **Pierrefitte**, ce rassemblement se trouve parfois dans la chambre que plus personne n’occupe.',
    ],
  },
  chiffres: {
    titre: 'Logement et punaises de lit à Saint-Denis : neuf données pour comprendre',
    intro: 'La commune nouvelle réunit un centre ancien, des tours, des résidences livrées hier et des rues pavillonnaires. Les tableaux de l’Insee permettent de voir qui vit où, et donc par quelle porte l’insecte se présente. Ils décrivent des logements, jamais des infestations.',
    lignes: [
      { i: 'Chambres d’hôtel au 1er janvier 2026', v: '2 058, dans 17 hôtels', x: 'Un soir de finale, elles se remplissent toutes. Le lendemain matin, les valises repartent et chaque matelas mérite un regard avant le client suivant.' },
      { i: 'Dont chambres quatre étoiles', v: '1 104', x: 'Une tête de lit matelassée offre plus de plis qu’un lit de camp : le standing ne change rien à l’inspection.' },
      { i: 'Logements d’une seule pièce', v: '9 194, soit 15,5 %', x: 'Ils étaient 6 545 en 2012. Dans un studio, le lit, la table et la penderie partagent les mêmes punaises.' },
      { i: 'Habitants de 15 à 24 ans', v: '22 893, soit 15,4 %', x: 'Premier bail, colocation, canapé d’un ami : c’est l’âge où l’on dort dans le plus d’endroits différents.' },
      { i: 'Familles monoparentales', v: '10 262, soit 17,2 % des ménages', x: 'Un seul adulte pour vider les chambres et laver le linge. Nous répartissons la préparation sur plusieurs soirs.' },
      { i: 'Logements achevés de 2006 à 2020', v: '12 594, soit 21,6 %', x: 'Cloisons lisses et plinthes neuves : la recherche porte d’abord sur les meubles, les lits et les goulottes.' },
      { i: 'Logements achevés avant 1919', v: '3 356, soit 5,7 %', x: 'Peu en nombre, exigeants à traiter. Chaque jointure de bois demande un passage lent de la buse à vapeur.' },
      { i: 'Ancienneté moyenne en HLM', v: '14,9 ans', x: 'Les voisins de palier se connaissent depuis longtemps. Cette confiance aide à parler de l’insecte avant qu’il ne change d’étage.' },
      { i: 'Logements vacants', v: '4 645', x: 'Une porte close sur un palier touché doit être signalée au bailleur : derrière elle, personne ne verra les taches.' },
    ],
    note: 'Source des valeurs : Insee, recensement 2023 dans les limites de la commune nouvelle, Pierrefitte comprise, et parc hôtelier 2026. Nos autres données, avec leurs références, sont réunies dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'À chaque logement dionysien son traitement des punaises de lit',
    intro: 'Un même protocole appliqué partout donnerait de mauvais résultats partout. Entre la porte de Paris et la butte Pinson, le **traitement des punaises de lit** s’adapte aux murs : voici six logements, et la façon de les aborder.',
    lignes: [
      { l: 'Deux-pièces ancien rue piétonne', risque: 'Parquet disjoint, dessous d’évier, moulures de la chambre', methode: '**Vapeur sèche** lente sur le bois, cryogénie sur le lit', preparer: 'Libérer un mètre le long des murs' },
      { l: 'Appartement aux Cosmonautes ou à Floréal', risque: 'Chambres d’enfants, colonne de chauffage, palier', methode: 'Protocole **mixte** et visite des lots contigus', preparer: 'Relever les noms des voisins d’accord pour ouvrir' },
      { l: 'Studio récent à la Plaine', risque: 'Lit escamotable, placard intégré, goulotte', methode: '**Neige carbonique** dans toute la pièce', preparer: 'Mettre les vêtements en sacs, laisser le lit déplié' },
      { l: 'Colocation près de l’université', risque: 'Salon commun, linge mélangé, matelas au sol', methode: 'Toutes les chambres pendant la même visite', preparer: 'Une étiquette par sac et par colocataire' },
      { l: 'Maison à Mutualité ou à Pierrefitte', risque: 'Palier, chambre d’amis, combles aménagés', methode: 'Recherche du foyer, puis traitement par étage', preparer: 'Dessiner le plan des couchages, même occasionnels' },
      { l: 'Chambre louée les soirs de match', risque: 'Sommier, banquette, porte-bagages', methode: 'Froid sans odeur, contrôle des pièces voisines', preparer: 'Suspendre les réservations de la chambre' },
    ],
    fin: 'Pour un studio ou un T1, le prix commence à **290 € TTC**, avec les deux passages compris. Au-delà, le devis est gratuit et fixé avant le déplacement : la page [tarifs punaises de lit](/tarifs/punaises-de-lit) montre ce que nous prenons en compte.',
  },
  guide: {
    titre: 'Saint-Denis sans punaises de lit : sept moments où tout se décide',
    intro: 'Une ville où l’on arrive, où l’on étudie, où l’on reçoit et où l’on chine. Voici comment garder ces habitudes en laissant l’insecte dehors.',
    blocs: [
      {
        t: 'Mardi, vendredi, dimanche : revenir du marché avec un tissu, pas avec un problème',
        paras: [
          'Sous la halle de 1893 et autour, on trouve de tout : des légumes, des rideaux, des vestes, parfois un pouf ou une couverture. Un textile neuf plié sous film ne pose guère de question. Un vêtement déjà porté, lui, a vécu dans une armoire inconnue. Prévoyez un cabas réservé à ces achats et videz-le **directement dans le tambour**, sans escale sur le lit ni sur le canapé.',
          'La température compte plus que la lessive. À 60 °C, œufs et adultes meurent ; à 30 °C, ils ressortent propres et vivants. Une laine qui ne supporte pas cette chaleur va au congélateur, à −20 °C, pendant 72 heures au moins, dans un sac bien fermé. Notre article sur les [vêtements et le linge](/blog/traiter-vetements-punaises-de-lit) détaille les cas délicats, du manteau doublé au voile brodé.',
          'Pour un pouf, une valise ancienne ou un tapis roulé, demandez à voir l’envers en plein jour. Les coutures doubles, les passepoils et les franges cachent mieux l’insecte que la surface. Un vendeur pressé n’est pas forcément de mauvaise foi, mais vous n’êtes pas obligé d’acheter ce que vous n’avez pas pu retourner. Et si le doute vient après, dans l’entrée, laissez l’objet dans son sac et photographiez-le avant de l’ouvrir en grand.',
        ],
      },
      {
        t: 'Dans une résidence neuve de la Plaine ou de Pleyel, le premier occupant apporte tout',
        paras: [
          'On croit au logement vierge : peinture fraîche, joints blancs, aucune trace. C’est vrai le jour des clés. Une semaine plus tard, trente ménages ont emménagé dans la même cage, avec trente histoires de meubles différentes. Le bâtiment n’apporte rien, les camions si. L’inspection utile est donc celle de **vos propres affaires**, la veille du départ, dans l’ancien appartement.',
          'Démontez le lit vous-même et regardez chaque trou de vis. Emballez le matelas dans une housse scellée. Notez sur les cartons la pièce d’origine : si un insecte se montre dans la chambre neuve, vous saurez lesquels rouvrir en premier. Les meubles livrés à plat, eux, voyagent sans dormeur et méritent moins d’attention.',
          'Profitez aussi des premières semaines pour faire connaissance. Dans une copropriété naissante, le groupe de messages des résidents sert surtout à parler des ascenseurs et des boîtes aux lettres. Ajoutez-y une règle simple : toute piqûre suspecte se signale au syndic, sans désigner personne. Un étage prévenu en mars évite une cage entière en juin. Quant aux réserves de livraison, un joint absent autour d’un tuyau se fait reprendre par le constructeur ; il fermera du même coup un passage à la punaise.',
        ],
      },
      {
        t: 'Aux Cosmonautes, à Floréal ou au Franc-Moisin : utiliser quinze ans de bon voisinage',
        paras: [
          'Dans le parc social dionysien, un locataire est installé depuis 14,9 ans en moyenne. On a gardé les enfants des autres, prêté une perceuse, échangé des plats. C’est une vraie ressource contre un insecte qui profite du silence. Commencez par la personne en qui vous avez confiance, dites les choses sans détour, puis allez voir ensemble les logements qui partagent un mur avec le vôtre.',
          'Le bailleur a besoin de faits. Donnez-lui le bâtiment, l’étage, les pièces, la date des premières traces et deux photos. Demandez-lui par écrit la visite des appartements **au-dessus, au-dessous et de chaque côté**. Notre dossier sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) explique comment suivre cette demande si la réponse tarde.',
          'Reste l’obstacle dont on parle peu : l’appartement très meublé. Quinze ans de vie, ce sont des valises sur l’armoire, des couvertures d’hiver, des cartons sous chaque lit. Nul besoin de tout jeter. Triez par sacs, un pour ce qui se lave, un pour ce qui attend au froid, un pour ce que vous donnerez après traitement, jamais avant. Un meuble déposé au pied de l’immeuble avec ses punaises peut remonter chez quelqu’un d’autre dans l’heure. Si l’effort vous dépasse, dites-le au téléphone : nous vous indiquerons par quelle pièce commencer.',
        ],
      },
      {
        t: 'Étudier à Paris 8, partager un salon : le pacte entre colocataires',
        paras: [
          'Trois chambres, un canapé, une seule machine à laver. En colocation, le premier piqué se demande qui accuser, et la discussion tourne mal avant que quiconque ait soulevé un matelas. Posez donc la règle à la signature du bail, quand tout va bien : celui qui voit une trace la montre aux autres le soir même, et **personne ne cherche de coupable**. Origine et responsabilité sont deux choses différentes.',
          'Inspectez ensuite toutes les chambres le même jour, porte par porte. Celui qui ne réagit pas aux piqûres peut très bien dormir au-dessus du foyer. Échangez les rôles, chacun vérifie le lit d’un autre : on regarde mieux ce qui n’est pas à soi. Les matelas posés au sol, à même le lino, seront relevés, car l’insecte y accède sans même grimper.',
          'Dernière précaution, le départ de l’été. Une chambre sous-louée en juillet, un ami hébergé pour les rattrapages, et la situation change sans que les titulaires du bail soient présents. Laissez au remplaçant une fiche de trois lignes : où dorment les gens, comment laver les draps, qui appeler. Avant de rentrer en famille, passez votre sac à dos au crible. Les affaires de cours ne se lavent pas, mais elles se vident, se secouent et se regardent à la lampe.',
        ],
      },
      {
        t: 'Soir de match, soir de concert : héberger des inconnus sans mauvaise surprise',
        paras: [
          'Le Stade de France fait monter la demande en quelques heures. Des habitants louent une chambre, d’autres prêtent leur salon à des cousins venus de loin. Dans les deux cas, le couchage a servi une nuit à des gens partis avant midi. Vous disposez alors d’un moment précieux : **le lit est encore défait**. Regardez les draps à l’endroit, puis à l’envers, avant de les rouler dans le panier.',
          'Équipez la pièce pour que rien ne vous échappe. Un sommier à lattes claires, un chevet sans fond collé au mur, une chaise pour poser le sac à la place du lit. Retirez le jeté de canapé et les cinq coussins décoratifs, qui passent rarement à la machine. Une housse intégrale à fermeture fine facilite aussi le contrôle ; notre [guide des housses](/blog/housse-anti-punaises-de-lit) dit à quoi elle sert et ce qu’elle ne fait pas.',
          'Si un voyageur vous écrit qu’il a été piqué, répondez vite et sans promettre. Demandez une photo, bloquez les dates suivantes, laissez la literie en place. Nous passons vérifier, et si l’insecte est là, une attestation datée après traitement vous permettra de rouvrir la chambre avec un document en main. Les hôteliers de la ville, eux, trouveront nos formules de suivi sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Seul adulte à la maison : préparer le logement sans s’épuiser',
        paras: [
          'L’Insee compte 10 262 familles monoparentales dans la commune. Pour elles, la liste de préparation arrive après la journée de travail, les devoirs et le dîner. Mieux vaut donc trois petites soirées qu’un dimanche impossible. Premier soir, les draps et les pyjamas ; deuxième soir, les vêtements du bas de l’armoire ; troisième soir, les jouets en tissu et le dessous des lits.',
          'Donnez un rôle aux enfants, même petits. L’un colle les étiquettes, l’autre compte les peluches qui partent « en vacances au pôle Nord », c’est-à-dire au congélateur. Expliquez que la bestiole n’est pas venue par leur faute. Un enfant rassuré dort dans son lit, et c’est exactement ce qu’il faut : quand toute la famille se replie dans la même chambre, **les punaises suivent la chaleur et le souffle**.',
          'Faites-vous aider pour le lourd, pas pour le stockage. Accepter qu’une sœur garde trois sacs de linge non lavé, c’est lui confier aussi ce qu’ils contiennent. Si le budget inquiète, rappelez-vous qu’un locataire n’a pas à porter seul cette dépense et que le numéro public 0806 706 806 répond à ce type de question. Le jour de la visite, nous nous chargeons d’écarter les meubles.',
        ],
      },
      {
        t: 'Pierrefitte et la butte Pinson : dans une maison, suivre la piste des lits',
        paras: [
          'La commune recense 7 051 maisons, dont celles du nord, rejointes par Pierrefitte en 2025. Pas de gaine ni de palier commun ici, mais des habitudes : le grand qui descend dormir au salon l’été, la grand-mère installée au rez-de-chaussée après une opération, le lit parapluie qu’on déplie pour les petits-enfants. Chaque changement de couchage ouvre une nouvelle étape à l’insecte.',
          'Avant notre venue, notez sur une feuille **qui a dormi où** depuis deux mois, y compris les siestes sur le canapé. Ajoutez les séjours, les visites, les meubles entrés. Ce relevé fait gagner du temps à l’inspection, car le lit le plus piqué n’est pas toujours le lit le plus habité. Le technicien remonte alors la piste depuis le plus ancien indice.',
          'Les dépendances demandent un peu de discipline. N’y transportez pas le matelas suspect, ne videz pas la chambre dans la véranda. Un traitement des punaises de lit se fait autour du mobilier tel qu’il était, parce que ses emplacements racontent l’infestation. Une fois l’affaire réglée, profitez-en pour condamner les fentes du plancher et supprimer le lit d’appoint que personne n’aime. Moins de couchages oubliés, c’est moins de recoins à surveiller l’année suivante.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement contre les punaises de lit à Saint-Denis, semaine après semaine',
    intro: 'Situation type : un F4 au sixième étage d’une cité, une mère et trois enfants, des piqûres dans deux chambres. Le bailleur est prévenu.',
    etapes: [
      { t: 'Jour du signalement', x: 'Deux photos partent sur WhatsApp, l’une de l’insecte, l’autre du sommier. Nous répondons par une identification et quelques questions sur les pièces, l’étage et les voisins.' },
      { t: 'Devis et accord', x: 'Le chiffrage écrit est transmis à la locataire, qui l’envoie à son bailleur. Le rendez-vous se place un soir ou un samedi, sans supplément. En urgence, dites-le dès le premier message.' },
      { t: 'La semaine de préparation', x: 'Linge à 60 °C, sacs noués, jouets triés. Les lits restent à leur place et chacun continue d’y dormir.' },
      { t: 'Premier passage', x: 'Repérage des foyers dans les quatre pièces, froid sur les matelas, chaleur sur les plinthes. Un insecticide ne sert que dans les fentes, si la colonie est ancienne.' },
      { t: 'Deuxième passage', x: 'Il a lieu 10 à 15 jours après, quand les œufs restants ont donné des larves. Nous revoyons aussi les points de contact avec les logements voisins.' },
      { t: 'L’année qui suit', x: 'L’attestation rejoint le dossier du bailleur. La garantie dure 12 mois : une nouvelle trace dans une pièce traitée, et nous revenons.' },
    ],
  },
  choisir: {
    titre: 'Choisir une entreprise contre les punaises de lit à Saint-Denis : six vérifications',
    intro: 'Quand on n’a pas dormi, on signe vite. Un traitement des punaises de lit engage votre sommeil : prenez dix minutes et cochez ces six points, avec nous comme avec toute société de désinsectisation.',
    criteres: [
      { t: 'Un interlocuteur qui questionne', x: 'Combien de couchages, quel étage, depuis quand ? Un chiffrage sans aucune question ne peut pas correspondre à votre logement.' },
      { t: 'Une somme connue d’avance', x: 'Le total doit figurer par écrit avant la visite. Chez nous : dès **290 € TTC** pour un studio ou un T1, sur devis ensuite.' },
      { t: 'Deux visites sur la même ligne', x: 'La seconde est indispensable, puisque les œufs éclosent en 7 à 15 jours. Vérifiez qu’elle est comprise dans le total.' },
      { t: 'Un technicien certifié', x: 'Le **Certibiocide** est obligatoire pour manier un insecticide professionnel. Demandez à le voir, la question n’a rien d’impoli.' },
      { t: 'Une garantie qui se lit', x: 'Durée, pièces couvertes, conditions de retour. Notre exterminateur vous remet ces lignes noir sur blanc, pour un an.' },
      { t: 'De la discrétion, si vous y tenez', x: 'Dans une rue commerçante ou une cité, un véhicule sans inscription évite les commentaires. Il suffit de le demander au téléphone.' },
    ],
  },
  faq: [
    { q: 'Peut-on attraper des punaises de lit au Stade de France ?', a: 'C’est possible, mais un gradin n’est pas un lieu où elles s’installent, car personne n’y dort. Le risque vient plutôt du sac ou du manteau d’un voisin déjà infesté. En rentrant, suspendez la veste loin de la chambre et videz le sac sur un sol clair. Inutile de laver toute la maison après chaque rencontre.' },
    { q: 'Combien de temps faut-il pour préparer un F4 avant le traitement ?', a: 'Comptez plusieurs soirées plutôt qu’une seule journée, surtout avec des enfants. Commencez par les draps, puis les vêtements proches des lits, enfin les peluches. Tout ce qui est propre part en sacs fermés. Nous vous envoyons une consigne claire, et le technicien déplace lui-même les meubles lourds une fois sur place.' },
    { q: 'Les punaises de lit montent-elles d’un étage à l’autre dans une tour ?', a: 'Oui, elles peuvent passer par les gaines, les fourreaux électriques et le pourtour des tuyaux. Elles se déplacent surtout quand la colonie grossit ou qu’un produit du commerce les disperse. C’est pourquoi l’inspection inclut les logements situés au-dessus, au-dessous et sur les côtés. Fermer le tour des tuyaux au mastic complète utilement le traitement.' },
    { q: 'Faut-il jeter le canapé acheté sur le marché s’il est infesté ?', a: 'Non, pas avant notre avis. Un canapé se traite au froid et à la vapeur, couture par couture, mécanisme compris. Le descendre sur le trottoir ferait circuler les punaises dans la cage d’escalier et chez celui qui le ramasserait. Laissez-le dans la pièce, continuez à vous en servir normalement et envoyez-nous une photo de l’envers.' },
    { q: 'Puis-je partir en vacances pendant un traitement à Saint-Denis ?', a: 'Mieux vaut attendre le second passage. Entre les deux visites, les larves tout juste écloses doivent sortir se nourrir et rencontrer les zones traitées. Un logement vide retarde ce moment. Si le départ est déjà réservé, prévenez-nous : nous calons le premier rendez-vous à votre retour, et vos bagages seront lavés à 60 °C dès l’arrivée.' },
    { q: 'Une chambre d’étudiant peut-elle être traitée sans prévenir la résidence ?', a: 'Il faut prévenir le gestionnaire, car les chambres mitoyennes doivent être inspectées et l’accès aux gaines dépend de lui. Un message daté avec une photo suffit. Vous n’avez pas à craindre pour votre logement : signaler tôt montre que vous en prenez soin. Demandez ensuite une copie de l’attestation, utile à la fin du bail.' },
  ],
}
export default plus
