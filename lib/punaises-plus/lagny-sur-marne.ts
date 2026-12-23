import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77243',
  signes: {
    titre: 'À quoi ressemblent des punaises de lit dans un logement de Lagny-sur-Marne : six images commentées',
    intro: 'Comparez avec ce que vous voyez chez vous, au bord de la Marne ou sur les coteaux. Un seul signe invite à chercher encore ; deux signes différents au même endroit justifient de nous écrire.',
    items: [
      'L’adulte, 5 à 7 mm, couleur de thé fort. Au-dessus d’une boutique du **centre ancien**, il se tient dans la rainure qui sépare le parquet du mur.',
      'Une jeune punaise à jeun laisse voir la lumière à travers son corps. Glissez une feuille blanche sous la couture du matelas, puis tapotez : la larve tombe et se remarque enfin.',
      'La ponte tient dans un angle, brillante, minuscule. Retournez le tiroir de la table de nuit chinée : son fond en contreplaqué est un abri classique.',
      'Une constellation brune sur la taie, le mur ou l’envers d’un tableau. Sur les **coteaux**, contrôlez aussi le lit d’appoint du bureau.',
      'Rougeurs groupées, sur une zone que le pyjama ne couvre pas. Leur nombre ne renseigne pas sur la quantité d’insectes présents.',
      'Un foyer ancien se reconnaît à son désordre : enveloppes sèches, points noirs superposés, vivants et morts mêlés. Photographiez avant de reposer la planche.',
    ],
  },
  chiffres: {
    titre: 'Lagny-sur-Marne en données : appartements, voisins et punaises de lit',
    intro: 'Pas un seul hôtel, une ville qui construit en hauteur, quatre foyers sur dix composés d’une seule personne : la fiche Insee de Lagny réserve des surprises. Chacune a une conséquence concrète le jour où l’on trouve un insecte.',
    lignes: [
      { i: 'Appartements', v: '7 230, soit 65,2 %', x: 'Ils étaient 5 923 en 2012. Chaque nouvel étage ajoute un plancher commun entre deux familles.' },
      { i: 'Maisons', v: '3 703, soit 33,4 %', x: 'Un tiers du parc : escaliers, combles et chambres d’enfants devenues bureaux y allongent la visite.' },
      { i: 'Ménages d’une personne', v: '4 115, soit 41,1 %', x: 'Quand on habite seul, personne ne confirme la piqûre au petit déjeuner. Un carnet daté remplace ce témoin.' },
      { i: 'Femmes vivant seules', v: '2 438, soit 24,3 % des ménages', x: 'Près d’un foyer sur quatre. Le technicien déplace lui-même le lit et les chevets, inutile de forcer avant son arrivée.' },
      { i: 'Installés depuis moins de deux ans', v: '1 206, soit 12,1 %', x: 'Le renouvellement est rapide : l’histoire du logement se perd entre deux signatures.' },
      { i: 'Installés depuis dix ans ou plus', v: '4 511, soit 45,4 %', x: 'Ils occupent 4,2 pièces en moyenne. De la place, donc des couchages auxquels on ne pense plus.' },
      { i: 'Logements vacants', v: '902, contre 640 en 2012', x: 'Un bien fermé se contrôle avant d’être reloué, matelas du meublé compris.' },
      { i: 'Bâti antérieur à 1919', v: '735 résidences principales, soit 7,5 %', x: 'Le cœur ancien, avec ses boiseries : terrain de la vapeur sèche plus que du chiffon.' },
      { i: 'Hôtels au 1er janvier 2026', v: '0', x: 'La famille de passage dort chez vous. Le canapé du salon mérite les mêmes égards qu’une chambre louée.' },
    ],
    note: 'Ces valeurs sont celles du recensement 2023 de l’Insee ; la ligne hôtelière est arrêtée au 1er janvier 2026. Elles aident à préparer une recherche, elles ne disent pas où se trouvent les insectes. Le contexte national est exposé dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Lagny-sur-Marne : le bon traitement, de la mansarde au pavillon',
    intro: 'Voici les configurations que l’on croise dans une ville de pente comme celle-ci. Pour chacune, le tableau résume en une ligne ce que nous regarderions en premier.',
    lignes: [
      { l: 'Petit appartement au-dessus d’un commerce', risque: 'Parquet ancien, mur de la cage d’escalier, canapé-lit', methode: '**Vapeur** lame par lame, froid sur le couchage', preparer: 'Demander au syndic l’accès aux paliers voisins' },
      { l: 'Chambre sous les toits', risque: 'Lambris, poutre près de l’oreiller, trappe', methode: 'Vapeur dans les assemblages, **cryogénie** du matelas', preparer: 'Dégager le bas de la pente, retirer les cadres' },
      { l: 'Résidence récente des quartiers sud', risque: 'Lit coffre, placard coulissant, cloison du voisin', methode: 'Froid sur la literie, contrôle du palier', preparer: 'Vider le coffre du lit dans des sacs numérotés' },
      { l: 'Pavillon des coteaux', risque: 'Chambres de l’étage, canapé du bureau', methode: 'Traitement ciblé après inspection de chaque niveau', preparer: 'Noter la dernière date d’usage de chaque lit' },
      { l: 'Meublé loué à l’année', risque: 'Literie laissée par le bailleur, tête de lit fixée', methode: '**Neige carbonique**, puis visite de contrôle', preparer: 'Joindre l’inventaire des meubles au devis' },
      { l: 'Maison de famille à vider', risque: 'Sommiers, fauteuils, cartons de linge', methode: 'Inspection avant tout départ de meuble', preparer: 'Ne rien distribuer aux proches avant le contrôle' },
    ],
    fin: 'Une mansarde qui sert aussi d’atelier, un duplex avec mezzanine ? Envoyez trois photos larges, prises depuis chaque angle. Pour savoir ce qui entre dans le calcul, lisez la page [combien coûte un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Guide anti-punaises de lit pour les Latignaciens : chiner, louer, hériter, recevoir',
    intro: 'Ici, l’insecte n’arrive ni par la rivière ni par les vieilles pierres. Il arrive par des gestes que l’on fait tous. En voici sept, observés de près.',
    blocs: [
      {
        t: 'Foire aux jouets, troc et puces : revenir avec des trouvailles, pas avec des œufs',
        paras: [
          'Lagny fut une ville de foire au Moyen Âge et n’a pas perdu la main : un « Troc et Puces » au printemps, une foire aux jouets en septembre. On y remplit un cabas en une heure. Peluche ancienne, petit lit de poupée garni, coffret doublé de velours : le jouet textile est un **objet de chambre**, et il finira la soirée sur une couette.',
          'Séparez vos achats dès le stand. Un sac pour ce qui se lave, un autre pour le bois, le métal et le plastique. À la maison, le premier se vide dans le tambour à 60 °C. La peluche trop fragile pour la machine passe au congélateur, dans une pochette hermétique, à −20 °C et pour 72 heures au minimum. Écrivez l’heure de début sur la pochette, car tout le monde oublie.',
          'Pour le bois, travaillez à la loupe : un berceau de poupée a les mêmes recoins qu’un vrai, en miniature. Éclairez les charnières, soulevez le papier collé au fond des boîtes. L’exposant ne vous en voudra pas de regarder longuement, c’est même le plaisir du lieu. Et si vous vendez vous-même, montrez l’exemple : un article sorti d’une chambre touchée ne se met pas sur la table, il attend la fin du traitement. Le soir de la foire, terminez par le cabas lui-même. Retourné, secoué au-dessus de la baignoire, puis lavé avec le premier lot, il sera prêt pour l’année suivante. C’est lui, au fond, qui a côtoyé tous les étals.',
        ],
      },
      {
        t: 'Habiter au-dessus d’une boutique, entre un escalier étroit et un voisin inconnu',
        paras: [
          'Dans les rues qui montent vers l’abbatiale, l’entrée de l’immeuble se glisse entre deux vitrines. Derrière, un escalier tournant dessert trois ou quatre logements, parfois sans boîte aux lettres à jour. Le commerçant ferme à dix-neuf heures, l’occupant du second travaille de nuit, et chacun ignore le nom de l’autre. C’est dans ces maisons que l’insecte prend le plus d’avance.',
          'Commencez par reconstituer la **coupe de l’immeuble** : qui dort au-dessus de votre lit, qui dort dessous ? Le local commercial n’a pas de dormeur la nuit, il intéresse peu une punaise. Le logement du dessus, si. Glissez un mot sous sa porte avec votre numéro, proposez un horaire tardif, évitez les affiches alarmantes dans l’entrée.',
          'Le syndic, lui, tient les clés du reste : placard technique, combles, palier condamné. Donnez-lui un résumé en trois lignes et une photo nette. Lors de la visite, nous suivons les planchers dans l’ordre des étages, puis nous traitons les pièces atteintes, à la vapeur pour le bois et au froid pour la literie. Un petit immeuble a un avantage sur une tour : il suffit de trois ou quatre portes ouvertes le même jour pour en avoir le cœur net. Celui qui refuse a peut-être peur d’être montré du doigt. Rappelez-lui que l’insecte cherche un dormeur, pas la poussière, et que la visite reste entre lui et le technicien.',
        ],
      },
      {
        t: 'Vider la maison d’un parent sur les coteaux',
        paras: [
          'Les propriétaires de Lagny occupent leur logement depuis 17,9 ans en moyenne. Un jour, une maison se vide : décès, départ en résidence, vente. En deux week-ends, la fratrie se partage l’armoire, le lit de noyer, les fauteuils du salon. Chaque pièce part dans un foyer différent, avec ce qu’elle contient. Peu de scènes dispersent aussi vite un insecte resté discret.',
          'Avant le premier chargement, faites **le tour des couchages**, même ceux que personne n’a utilisés depuis longtemps. Une punaise adulte supporte plusieurs mois sans repas ; le calme d’une chambre ne prouve rien. Soulevez les matelas à deux, regardez les lattes, ouvrez les tiroirs vides. Notez pièce par pièce ce qui a été vu. Cette feuille rassurera aussi la belle-sœur qui hésite à prendre le canapé.',
          'Le linge de maison, conservé en piles, se lave à 60 °C avant d’être réparti. Les couvertures de laine attendent un avis dans un sac fermé. Si vous trouvez un signe, suspendez le déménagement : quelques jours de retard coûtent moins que quatre appartements à traiter. Nous intervenons alors dans la maison meublée, et l’attestation accompagne ensuite les papiers de la vente.',
          'Un dernier conseil, plus humain que technique : désignez une seule personne pour nous parler. Dans une période déjà lourde, une voix unique évite les consignes contradictoires. Elle garde les clés, ouvre au technicien, prévient les autres du résultat. Chacun pourra ensuite emporter le lit de noyer ou le fauteuil du grand-père l’esprit tranquille.',
        ],
      },
      {
        t: 'Ni hôtel ni auberge : la famille dort chez vous',
        paras: [
          'L’Insee ne recense aucun hôtel à Lagny. Quand un mariage, un baptême ou la Fête de la Marne rassemble tout le monde, on ouvre donc le canapé, on gonfle un matelas, on prête la chambre du petit. Pendant trois jours, la maison fonctionne comme une auberge, sans personne pour contrôler les lits entre deux clients.',
          'Avant l’arrivée, préparez un **coin bagages** : une table pliante dans le couloir, un tabouret, un porte-manteau. Dites simplement que c’est plus pratique, ce qui est vrai : on trébuche moins et l’on referme les sacs. Personne n’a besoin d’un cours sur les insectes au moment des embrassades. Prévoyez des draps clairs pour les couchages d’appoint, ils racontent la nuit mieux qu’un tissu imprimé.',
          'Le lundi, prenez vingt minutes. Matelas gonflable essuyé puis plié, housse retirée, canapé ouvert en grand sous la lampe du salon. Regardez surtout les plis du tissu, près de la charnière. Recommencez trois semaines plus tard : c’est le temps pour qu’un œuf éclose, en 7 à 15 jours, et que la larve ait laissé des traces. Si vous partez à votre tour chez des proches, faites-leur la même grâce avec votre valise. Nos conseils pour le [canapé](/blog/punaises-de-lit-canape) détaillent les points à ouvrir.',
        ],
      },
      {
        t: 'Remettre en location un appartement resté vide',
        paras: [
          'Avec 902 logements vacants, soit davantage qu’en 2017, Lagny compte des propriétaires qui s’apprêtent à relouer. La peinture est refaite, la chaudière vérifiée, la literie du meublé recouverte d’une housse neuve. Et sous la housse ? C’est la question à laquelle il faut savoir répondre **avant l’annonce**, pas après la première plainte.',
          'Procédez dans l’ordre inverse des travaux. D’abord l’inspection, ensuite la peinture : un technicien lit mieux un mur qui porte encore ses marques. Débranchez les lampes de chevet, dévissez la tête de lit, ouvrez les placards jusqu’au fond. Si le locataire précédent a parlé de piqûres, même au passage, dites-le-nous. En cas d’hésitation, la [détection canine](/blog/detection-canine-punaises-de-lit) peut compléter l’examen, sur devis.',
          'Le jour de l’entrée dans les lieux, remettez au nouvel occupant la date du contrôle et ce qui a été constaté. Il sera plus enclin à vous prévenir tôt. Un bailleur informé la première semaine traite une pièce ; informé au bout de trois mois, il découvre un logement entier et un voisinage inquiet. Donnez aussi un numéro qui répond, et précisez que personne ne lui reprochera une fausse alerte. La loi lui demande de fournir un logement exempt de nuisibles : autant s’y prendre quand les lieux sont vides et que tout est accessible.',
        ],
      },
      {
        t: 'Seul face au matelas : une méthode sans second avis',
        paras: [
          'Plus de quatre foyers latignaciens sur dix se composent d’une seule personne. Passé la surprise du premier bouton, on doute de soi. On change de gel douche, on accuse le chauffage, on dort avec la lampe allumée. Plutôt que de tourner en rond, donnez-vous **sept jours et trois preuves à réunir**.',
          'Première preuve, la peau : une photo des marques, avec la date, sans chercher à les interpréter. Deuxième preuve, le tissu : un drap uni, regardé chaque matin à la fenêtre. Troisième preuve, l’insecte ou sa mue : dix minutes de recherche au coucher, au même endroit, sous la même lampe. Au bout d’une semaine, soit vous n’avez rien et vous pouvez envisager une autre cause, soit un détail revient, toujours du même côté du lit.',
          'Envoyez-nous alors l’ensemble, même s’il vous paraît maigre. Nous ne jugeons pas une chambre en désordre, nous cherchons un point noir de la taille d’une tête d’épingle. Si vous préférez parler, appelez : décrire l’heure des démangeaisons, l’âge du lit et le dernier week-end ailleurs suffit à orienter la suite. Et ne prenez pas de décision radicale entre-temps : jeter son lit un dimanche soir, seul dans l’escalier, est rarement une bonne idée. L’article [comment savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit) peut servir de liste de contrôle.',
        ],
      },
      {
        t: 'Un lit neuf dans une vieille chambre',
        paras: [
          'Changer de matelas ne règle pas une infestation. L’insecte loge aussi dans le cadre, la plinthe, la prise de la lampe de chevet. Le beau matelas livré le jeudi serait visité dès la nuit suivante. Dans une maison ancienne du centre comme dans une résidence récente, l’ordre reste donc le même : **on traite, on contrôle, puis on achète** si c’est encore utile.',
          'Le jour de la livraison, gardez l’emballage fermé jusqu’à la chambre. Refusez que le vieux matelas soit posé contre le neuf dans le camion ou dans l’entrée. Examinez le cadre avant de poser quoi que ce soit dessus : vis, équerres, dessous des lattes. Si vous conservez le sommier, il doit avoir été inspecté lui aussi. Quant à l’ancienne literie, une fois traitée, elle peut parfaitement continuer à servir : nous conseillons rarement de s’en séparer, et vous éviterez une dépense au plus mauvais moment.',
          'Une housse intégrale, à fermeture complète, a deux mérites. Elle supprime les coutures où l’insecte se faufile et offre une surface unie que l’on inspecte en quelques secondes. Elle ne tue rien par elle-même et ne remplace pas un traitement des punaises de lit. Choisissez-la blanche, laissez-la en place, et consultez notre page sur les [housses anti-punaises](/blog/housse-anti-punaises-de-lit) pour savoir ce qu’elle peut faire et ce qu’elle ne fera jamais.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Le calendrier d’un traitement des punaises de lit à Lagny-sur-Marne, sur un exemple type',
    intro: 'Exemple type : un deux-pièces du centre, parquet ancien, une locataire seule, des traces découvertes sous la tête de lit.',
    etapes: [
      { t: 'Premier contact', x: 'Elle envoie deux images depuis son palier. Nous reconnaissons une mue, demandons l’âge de l’immeuble et le nombre de logements par étage.' },
      { t: 'Chiffrage', x: 'Le devis gratuit part vers elle, puis vers son bailleur. Le prix est fixé avant notre venue et ne dépend pas de l’heure du rendez-vous.' },
      { t: 'Avant-veille', x: 'Rideaux et draps à 60 °C, livres laissés dans la bibliothèque, tapis roulé et ficelé. Le voisin du dessous accepte d’ouvrir sa porte.' },
      { t: 'Jour J', x: 'Lampe, démontage de la tête de lit, froid sur le matelas, puis vapeur le long du parquet. Le technicien explique chaque geste et répond aux questions.' },
      { t: 'La quinzaine d’attente', x: 'Elle garde son lit et note ce qu’elle observe. Entre le dixième et le quinzième jour, seconde visite : les jeunes larves sorties entre-temps sont éliminées.' },
      { t: 'La suite', x: 'Une attestation pour elle, une copie pour le bailleur. Pendant un an, la chambre et le séjour traités restent couverts par la garantie.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un problème de punaises de lit à Lagny-sur-Marne ? Six vérifications simples',
    intro: 'Vous n’avez pas à devenir spécialiste. Il suffit d’écouter comment l’on vous répond, et de demander que les réponses soient écrites.',
    criteres: [
      { t: 'On vous demande une photo', x: 'C’est bon signe. Une société de désinsectisation consciencieuse veut voir l’insecte avant de parler de produit.' },
      { t: 'On vous parle de vos parquets', x: 'Le bois ancien, le lambris et le tissu ne reçoivent pas le même traitement. La méthode doit être décrite pour votre chambre.' },
      { t: 'On vous donne un montant', x: 'Avant la visite, et par écrit. Notre premier prix est de **290 € TTC** pour un studio ou un T1 ; les surfaces supérieures font l’objet d’un devis.' },
      { t: 'On vous fixe deux dates', x: 'La première pour traiter, la seconde pour vérifier. Les deux passages sont compris dans la somme que vous avez acceptée.' },
      { t: 'On vous montre un certificat', x: 'Le **Certibiocide** du technicien. Un bon exterminateur le sort de lui-même quand la conversation arrive sur les insecticides.' },
      { t: 'On vous laisse un dossier', x: 'Attestation datée, conditions de la garantie d’un an, coordonnées. Un bailleur ou un acquéreur comprendra d’un coup d’œil.' },
    ],
  },
  faq: [
    { q: 'Un livre pris dans une boîte à livres de Lagny peut-il contenir des punaises de lit ?', a: 'C’est possible en théorie, mais peu probable : une boîte en plein air n’abrite aucun dormeur. Feuilletez le livre, regardez le dos et la reliure, puis rangez-le sur une étagère éloignée du lit pendant quelques jours. Un ouvrage qui sort d’une chambre touchée demande plus d’attention, surtout s’il servait de livre de chevet.' },
    { q: 'Peut-on relouer un appartement juste après un traitement ?', a: 'Attendez au moins la seconde visite, dix à quinze jours après la première. Elle permet de vérifier que les larves nées entre-temps ont été éliminées. Remettez ensuite l’attestation au nouveau locataire et demandez-lui de signaler toute trace. Un logement reloué trop tôt remet un dormeur au contact d’un problème pas encore refermé.' },
    { q: 'Une mansarde lambrissée se traite-t-elle sans démonter le lambris ?', a: 'Oui, en règle générale. La vapeur sèche pénètre dans les jours entre les lames et le froid s’applique sur la literie. Si l’inspection montre un foyer derrière un panneau, le technicien vous en parle avant de toucher à quoi que ce soit. Dégagez simplement le bas de la pente et retirez les affiches.' },
    { q: 'Faut-il traiter le magasin situé sous mon appartement ?', a: 'Pas d’office. Une punaise recherche un dormeur, et une boutique est vide la nuit. On regarde en revanche une arrière-salle où quelqu’un se repose, un canapé, un fauteuil rembourré. Prévenez le commerçant avec tact, sans rien afficher en vitrine. Le contrôle porte surtout sur les logements situés au-dessus, au-dessous et à côté du vôtre.' },
    { q: 'Les punaises de lit reviennent-elles à la même saison chaque année ?', a: 'Non, il n’existe pas de rendez-vous annuel. À l’intérieur, entre 21 et 27 °C, le cycle de l’œuf à l’adulte prend environ un mois en toute saison. Si des piqûres réapparaissent chaque été, cherchez plutôt un moustique, un départ en voyage ou un couchage que l’on ressort à cette période.' },
    { q: 'Je vends mon appartement : dois-je parler d’un ancien traitement ?', a: 'Jouez la transparence : montrez la facture, l’attestation datée et la durée de garantie restante. Un acheteur s’inquiète davantage d’une rumeur de palier que d’un problème réglé et documenté. Si le traitement date de quelques semaines, proposez-lui de venir après la seconde visite. Il pourra ainsi constater que les chambres sont calmes.' },
  ],
}
export default plus
