import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77058',
  signes: {
    titre: 'Punaises de lit à Bussy-Saint-Georges : les six signes à vérifier dans un appartement récent',
    intro: 'Murs lisses, sols clairs, peu de fissures : les logements buxangeorgiens ont un avantage, les traces s’y voient. Encore faut-il regarder aux bons endroits, dans l’ordre de ces six photos.',
    items: [
      'Son corps ovale, long de 5 à 7 mm, rougit après un repas. Dans un deux-pièces du **centre**, glissez une lampe entre la tête de lit et la cloison : c’est là qu’elle attend la nuit.',
      'Les plus petites font 1,5 mm, une graine de pavot allongée. Une chambre au sol stratifié permet de les voir marcher, à condition de s’accroupir avec un éclairage rasant.',
      'Une bande de grains blancs dans la rainure d’un lit coffre, sous le tissu agrafé. Un millimètre chacun : prenez la photo en mode macro.',
      'Des points brun noir sur la fermeture du matelas ou le long d’une **baguette de plinthe**. Sur un mur récent, peint en clair, ils ressortent comme des coups de stylo.',
      'Elles apparaissent sur les épaules, les chevilles, le cou. Leur dessin varie d’une personne à l’autre ; seule la recherche dans la chambre permet de conclure.',
      'Voilà ce que l’on découvre en dévissant une tête de lit : tous les âges réunis sur quelques centimètres. Revissez, ne secouez rien, et appelez.',
    ],
  },
  chiffres: {
    titre: 'Bussy-Saint-Georges, ville jeune : ce que l’Insee apprend à qui cherche des punaises de lit',
    intro: 'Une ville sortie de terre en une génération, où l’on arrive tôt dans sa vie et où l’on reste moins longtemps que dans les communes anciennes. Chaque ligne se traduit en geste concret.',
    lignes: [
      { i: 'Construction entre 1991 et 2005', v: '6 435, soit 58,4 %', x: 'Plus d’une résidence principale sur deux date de ces quinze années. Mêmes cloisons, mêmes placards, donc mêmes cachettes à connaître.' },
      { i: 'Construction entre 2006 et 2020', v: '3 534, soit 32,0 %', x: 'Un bâtiment récent simplifie l’inspection : moins de fissures à suivre, davantage de meubles à démonter.' },
      { i: 'Ancienneté moyenne des locataires', v: '5,6 ans', x: 'C’est court. Entre deux occupants, le logement vide se contrôle en un regard, encore faut-il le prévoir.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 620, soit 14,1 %', x: 'Ils ont acheté, transporté ou reçu des meubles il y a peu. Leur chambre mérite un contrôle dans les premières semaines.' },
      { i: 'Appartements', v: '9 006, soit 72,7 %', x: 'Ils étaient 6 465 en 2012. Les paliers se sont multipliés, et avec eux les murs partagés.' },
      { i: 'Logements d’une pièce', v: '1 242, soit 10,8 %', x: 'Ils étaient 728 en 2012. Un studio se traite en entier, car la cuisine y est à trois pas de l’oreiller.' },
      { i: 'Hôtels au 1er janvier 2026', v: '4 hôtels, 434 chambres', x: 'Un parc hôtelier important pour une ville de cette taille, avec des bagages qui se succèdent chaque jour.' },
      { i: 'Habitants de 25 à 39 ans', v: '7 093, soit 25,8 %', x: 'C’est la plus grosse tranche d’âge de la commune : jeunes couples, premiers achats, voyages.' },
      { i: 'Personnes vivant seules', v: '4 033, soit 34,8 % des ménages', x: 'Leur nombre atteignait 2 419 en 2012. Quand on dort seul, on doute seul : l’avis d’un technicien sur photo est gratuit.' },
    ],
    note: 'Origine des valeurs : Insee, recensement 2023 et capacité hôtelière au 1er janvier 2026. Elles éclairent la vie des logements, elles ne comptent pas d’insectes. Pour cela, consultez les études réunies dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Studio, résidence, maison du golf : traiter les punaises de lit selon le logement à Bussy-Saint-Georges',
    intro: 'Voici six cas types. Ils montrent comment la même équipe change d’outil d’une adresse à l’autre, et ce que chacun peut préparer.',
    lignes: [
      { l: 'Studio meublé sous la verrière de la gare', risque: 'Lit escamotable, charnières, rideau épais', methode: '**Froid** sur le mécanisme et les textiles', preparer: 'Déplier le lit la veille, retirer les coussins' },
      { l: 'Deux-pièces avec bureau dans la chambre', risque: 'Fauteuil de travail, câbles, lit', methode: 'Neige carbonique, sans humidité près du matériel', preparer: 'Débrancher ce qui touche le lit, trier les papiers' },
      { l: 'Appartement familial en copropriété', risque: 'Chambres d’enfants, cloison du voisin', methode: 'Protocole **mixte** en cas de foyer ancien', preparer: 'Prévenir le syndic, noter les lots mitoyens' },
      { l: 'Maison de l’avenue du Golf', risque: 'Suite parentale, chambre d’amis, palier', methode: 'Inspection de l’étage entier, vapeur sur les plinthes', preparer: 'Lister les invités des deux derniers mois' },
      { l: 'Maison de pierre du vieux village', risque: 'Solives apparentes, escalier étroit', methode: '**Vapeur sèche** dans les fentes du bois', preparer: 'Décrocher tentures et tableaux proches du lit' },
      { l: 'Meublé loué à la nuit', risque: 'Canapé-lit, valises, linge partagé', methode: 'Cryogénie, puis contrôle au second passage', preparer: 'Fermer le calendrier, isoler le linge utilisé' },
    ],
    fin: 'Aucun traitement des punaises de lit ne se décide sur un tableau. Ces lignes vous aident à décrire votre situation avec les bons mots, et le devis en devient plus juste. Le déroulé complet de nos méthodes est présenté sur la page [punaises de lit](/services/punaises-de-lit).',
  },
  guide: {
    titre: 'Bussy-Saint-Georges sans punaises de lit : le guide d’une ville qui bouge',
    intro: 'Une gare, des hôtels, des brocantes, des emménagements toute l’année. L’insecte profite du mouvement, puisqu’il voyage avec nos affaires. Huit occasions de lui barrer la route.',
    blocs: [
      {
        t: 'Premier occupant, deuxième, troisième : à qui succédez-vous ?',
        paras: [
          'Un logement construit il y a vingt ans a déjà une biographie. Des couples s’y sont formés, des enfants y sont nés, des colocataires y ont laissé une étagère. À Bussy, un locataire reste en moyenne **5,6 ans** : la fiche d’un appartement compte donc plusieurs chapitres, et personne ne vous les remet avec les clés.',
          'Demandez-les. « Qui habitait là, quand sont-ils partis, le logement a-t-il été traité pour des insectes ? » L’agence ou le propriétaire peut répondre en une ligne. Pendant l’état des lieux, laissez l’équipement de cuisine à quelqu’un d’autre et concentrez-vous sur la chambre. Placards ouverts, tablettes levées, trous de réglage éclairés un à un : une peau vide ou un point noir s’y repère très bien.',
          'Puis vient votre propre mobilier. Un lit neuf livré à plat n’inquiète pas ; celui qui sort d’un garde-meuble, d’un ancien logement partagé ou du camion d’un ami mérite une vérification. Faites-la sur le balcon ou dans l’entrée, avant le montage, pendant que les vis sont encore dans leur sachet et que chaque trou reste visible. Si vous trouvez quelque chose, **arrêtez l’emménagement à cette pièce-là** et envoyez une photo. Un appartement encore vide se traite plus simplement qu’un appartement habité depuis six mois, parce que l’on voit chaque angle et que rien n’est encore posé contre les murs.',
        ],
      },
      {
        t: 'Travailler dans un hôtel, dormir chez soi',
        paras: [
          'Quatre hôtels, 434 chambres : derrière chacune, quelqu’un a tiré des draps, porté une valise, réparé une tête de lit. Ces salariés connaissent mieux l’insecte que la clientèle, et ils craignent à juste titre de le ramener. Quelques habitudes de vestiaire suffisent à dormir tranquille.',
          'La tenue de travail reste au travail aussi longtemps que possible. Quand il faut l’emporter, elle voyage dans un sac fermé, distinct du sac à main, et ce sac s’ouvre au-dessus du tambour. Les chaussures ne franchissent pas la porte de la chambre, et la veste a son crochet dans l’entrée, loin des couettes. Une fois par mois, vous faites chez vous ce que vous faites dix fois par jour ailleurs : soulever un coin de matelas, passer la main, regarder.',
          'Si vous découvrez une trace en service, signalez-la par écrit, avec le numéro de chambre et l’heure. Vous protégez les clients, vos collègues et votre propre logement. Et si l’insecte arrive malgré tout chez vous, n’en déduisez rien sur votre sérieux : l’Anses cite les voyages et le logement partagé parmi les facteurs de risque. L’article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) développe ces situations.',
        ],
      },
      {
        t: 'Louer à des vacanciers sans héberger leurs passagers',
        paras: [
          'Le parc à thème est à sept kilomètres à vol d’oiseau, et la tentation de louer une chambre, un studio, un appartement entier se comprend. Le modèle a une faiblesse : trois nuits pour l’un, une semaine pour l’autre, et entre les deux **une heure de ménage chronométrée**. L’inspection saute en premier.',
          'Réintroduisez-la en la rendant minuscule. Un protège-matelas blanc, un sommier dont on voit les lattes, une tête de lit que l’on décroche sans outil. La personne chargée du ménage prend deux photos à chaque départ, l’angle du matelas et la couture du canapé. Les images datées s’empilent dans un dossier. Le jour d’une réclamation, vous savez répondre, dates à l’appui, et vous savez aussi depuis quand le problème existe.',
          'Un voyageur qui signale des piqûres mérite une réponse le soir même, pas une discussion sur les moustiques. Remerciez, demandez une photo, fermez les réservations le temps d’un contrôle. Le froid convient à ces logements : pas d’odeur, rien sur le linge, une pièce rendue rapidement. Notre guide pour la [location de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) reprend chaque étape, du premier message à la remise en ligne.',
        ],
      },
      {
        t: 'La grande brocante de juin, côté acheteur et côté vendeur',
        paras: [
          'Deux fois par an, en juin et en septembre, la ville déballe ses placards sur le trottoir. On y trouve des vélos, des vases, une paire de chevets. Achetez les vélos et les vases les yeux fermés, ou presque. Pour le chevet, prenez le temps d’un café.',
          'Retournez-le. Tirez le tiroir jusqu’au bout, posez-le à l’envers, éclairez les angles et les coulisses. Passez un mouchoir blanc dans la rainure du fond : une tache brune ou un grain clair, et l’on repose l’objet, poliment. Demandez aussi d’où il vient : une chambre d’enfant devenue bureau n’a rien d’inquiétant, un logement vidé à la hâte pose davantage de questions. Un **pouf, un fauteuil ou un coussin** ne se contrôlent pas sur un trottoir ; laissez-les à quelqu’un qui pourra les ouvrir. Le meuble retenu passe ensuite une inspection plus longue, chez vous, hors des chambres : vis retirées, fond décloué s’il bouge, lampe dans chaque trou de cheville.',
          'Vous vendez ? Même honnêteté. Ne mettez pas sur votre étal un lit qui sort d’une pièce où l’on se grattait, même s’il paraît net. L’insecte se déplace avec ce que l’on donne et ce que l’on vend, ce qui rend chaque brocante plus sûre si chaque exposant regarde avant de charger. En rentrant, vérifiez aussi la couverture sur laquelle vous aviez posé la marchandise, puis lavez-la à 60 °C.',
        ],
      },
      {
        t: 'Deux pièces, deux salariés, un canapé qui fait tout',
        paras: [
          'Dans un deux-pièces de ville nouvelle, le canapé est bureau le matin, table à midi, salle de cinéma le soir et lit pour la belle-sœur le samedi. La ville compte 2 640 logements de cette taille. Quand les piqûres commencent, on inspecte le matelas, on ne trouve rien, et l’on conclut trop vite qu’il s’agit d’autre chose. L’enquête s’est simplement arrêtée une pièce trop tôt.',
          'Regardez l’endroit où vous restez **immobile**. Si vous somnolez devant un écran, l’insecte n’a aucune raison de marcher jusqu’à la chambre. Ôtez les assises, retournez-les, suivez la couture du dossier, puis la toile noire agrafée dessous. Un convertible cache aussi quatre articulations métalliques ; prenez-les en photo ouvertes, puis fermées. Le fauteuil de bureau mérite le même examen, surtout s’il a été racheté à un collègue ou récupéré lors d’un déménagement d’entreprise.',
          'Quand les deux pièces sont touchées, inutile de vous replier de l’une à l’autre. Restez au lit, laissez le canapé libre quelques jours, évitez d’y poser vos manteaux. Le traitement des punaises de lit concerne alors tout l’appartement, ce que le devis indique clairement. Pour le matériel informatique, la neige carbonique a un atout : elle ne mouille pas. L’article sur les [punaises dans un canapé](/blog/punaises-de-lit-canape) montre les points à démonter.',
        ],
      },
      {
        t: 'La copropriété de vingt ans : digicodes, syndic et bonne intelligence',
        paras: [
          'Les résidences buxangeorgiennes ont des halls propres, des boîtes aux lettres alignées, un ascenseur qui parle. Elles ont aussi des colonnes techniques et des cloisons communes, que l’on oublie parce qu’on ne les voit pas. Une colonie installée au deuxième étage ne lit pas le règlement de copropriété : elle suit une plinthe, un tuyau, un câble.',
          'Le bon circuit tient en trois messages. Le premier au propriétaire si vous louez. Le deuxième au syndic, avec le numéro du lot et les photos, pour qu’il puisse interroger les logements voisins. Le troisième à nous, pour l’identification et le devis. **Envoyez-les le même jour**. Attendre la réponse de l’un pour écrire à l’autre coûte facilement trois semaines, soit presque le temps qu’il faut à un œuf pour devenir adulte entre 21 et 27 °C.',
          'Lorsque plusieurs lots sont concernés, un planning commun évite les trous. Chaque occupant reçoit une heure, une liste de préparation, un contact. Le technicien passe d’une porte à l’autre et garde en tête ce qu’il a vu à l’étage du dessous. Un logement resté fermé ce jour-là est noté, puis reprogrammé : c’est lui, sinon, qui relancerait toute l’histoire. À la fin, chaque logement a sa propre attestation. Pour organiser cela à l’échelle d’un immeuble, voyez la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Le garde-meuble entre deux adresses',
        paras: [
          'On vend avant d’acheter, on attend la livraison d’un programme neuf, on loge deux mois chez des parents. Pendant ce temps, le lit, le canapé et vingt cartons patientent dans un box. Personne n’y dort, donc rien ne s’y passe, pense-t-on. Une punaise adulte y tiendra pourtant plusieurs mois, repliée dans une couture, **à attendre la même chose que vous** : un nouveau logement.',
          'L’inspection utile est celle qui précède le stockage. Le lit se démonte, chaque pièce se regarde, les vis vont dans un sachet transparent. Le matelas voyage dans une housse fermée, étiquetée avec la date et la chambre d’origine. Évitez de glisser des coussins ou des couvertures dans les tiroirs vides : vous gagneriez de la place et perdriez toute visibilité.',
          'À la sortie du box, prenez le chemin inverse. Le camion se décharge dans une seule pièce, au sol clair, et chaque meuble rembourré se contrôle avant de rejoindre la sienne. Si votre ancien logement avait connu des punaises, montrez-nous l’attestation ou racontez-nous ce qui avait été fait. Nous vous dirons si une visite se justifie avant de remonter les lits, ou si une surveillance de quelques semaines suffit.',
        ],
      },
      {
        t: 'Recevoir la famille qui vient de loin',
        paras: [
          'Des parents atterrissent, restent trois semaines, repartent avec une valise de plus. Entre-temps, ils ont dormi dans un avion, un hôtel d’étape, le lit de la petite et le vôtre. Personne ne songe à inspecter leurs bagages, et l’on a raison de ne pas en faire une cérémonie. Mais l’on peut s’organiser **avant** qu’ils sonnent.',
          'Préparez une place pour les valises : une bâche dans le garage, la buanderie, le cellier. Proposez de lancer une machine à leur arrivée, geste d’hospitalité qui rend un autre service. Donnez-leur une corbeille pour le linge porté plutôt que le pied du lit. Tout cela se fait sans un mot sur les punaises, avec le sourire. Si l’étape à l’hôtel les a inquiétés, ils vous en parleront d’eux-mêmes, et vous aurez déjà la bonne réponse sous la main.',
          'Quand ils sont repartis, refaites la chambre pour de bon. Draps à 60 °C, matelas relevé, sommier éclairé, dessous de lit aspiré. Recommencez l’inspection deux semaines plus tard, puis au bout d’un mois. Si l’un d’eux vous écrit qu’il a des boutons depuis son retour, prenez-le comme un renseignement précieux : mieux vaut un message un peu gêné qu’une colonie que l’on découvre à l’automne.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De la photo à l’attestation : un traitement des punaises de lit type à Bussy-Saint-Georges',
    intro: 'Prenons un deux-pièces au troisième étage, près de la gare. Un couple, un canapé convertible, des boutons depuis le retour d’un séjour.',
    etapes: [
      { t: 'Au petit matin', x: 'Une tache sur l’oreiller, un insecte sous un verre. Vous nous envoyez l’image avant de partir travailler, et vous laissez la chambre telle quelle.' },
      { t: 'Dans l’échange qui suit', x: 'Nous posons des questions brèves : surface, étage, voyage récent, animaux, allergies. Le prix est donné par écrit et ne dépend pas de l’heure choisie.' },
      { t: 'La veille au soir', x: 'Le linge est lavé à 60 °C ou enfermé. Le canapé est déplié, le tour du lit dégagé. À deux, la soirée suffit, sans porter un seul meuble.' },
      { t: 'Le rendez-vous', x: 'Le technicien démonte la tête de lit, ouvre le convertible, éclaire les plinthes. Il traite au froid, complète à la vapeur et vous montre ce qu’il a trouvé.' },
      { t: 'Deux semaines, à peu près', x: 'Entre dix et quinze jours, la contre-visite cherche les larves tout juste écloses. Vous avez noté les piqûres, s’il y en a eu, avec leur date.' },
      { t: 'Jusqu’à l’anniversaire', x: 'La garantie accompagne le logement pendant un an. Vous partez de nouveau en voyage ? Contrôlez la valise au retour, c’est la seule habitude à garder.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un traitement de punaises de lit à Bussy-Saint-Georges ? Nos six conseils',
    intro: 'Les résultats de recherche se ressemblent, les engagements moins. Voici ce qui se vérifie en quelques minutes.',
    criteres: [
      { t: 'Lisez le devis à voix haute', x: 'Pièces, méthode, dates, total : si une phrase vous échappe, demandez une explication. Un document clair ne craint pas les questions.' },
      { t: 'Repérez le point de départ des prix', x: 'Le nôtre est public : **290 € TTC** pour un studio ou un T1, deux passages compris. Au-delà, le chiffrage est gratuit.' },
      { t: 'Demandez qui viendra', x: 'Un exterminateur titulaire du **Certibiocide**, identifié, joignable. Le même interlocuteur du premier au second rendez-vous fait gagner du temps.' },
      { t: 'Interrogez la méthode', x: 'Pourquoi du froid sur ce canapé, pourquoi de la vapeur sur cette plinthe ? Une réponse en deux phrases montre que le choix est réfléchi.' },
      { t: 'Regardez la durée d’engagement', x: 'Une garantie se compte en mois et porte sur des pièces précises. Chez nous, douze mois sur toutes celles qui ont été traitées.' },
      { t: 'Pensez au dossier', x: 'Bailleur, syndic, voyageur, futur acquéreur : une société de désinsectisation doit vous laisser une attestation que vous pourrez produire plus tard.' },
    ],
  },
  faq: [
    { q: 'Un lit escamotable peut-il être traité sans être déposé ?', a: 'Oui, en règle générale nous travaillons lit ouvert, puis lit fermé, pour atteindre les charnières, le fond du meuble et les sangles. Évitez de le démonter vous-même, car vous disperseriez les insectes. Envoyez une photo du mécanisme avec votre demande : nous saurons quel matériel prévoir et combien de temps réserver.' },
    { q: 'Le chauffage au sol favorise-t-il les punaises de lit ?', a: 'Il ne les attire pas, mais une chambre chaude accélère leur développement : entre 21 et 27 °C, il faut environ un mois pour passer de l’œuf à l’adulte. Baisser la température ne les élimine pas non plus, puisqu’elles supportent de longues périodes sans manger. Seul un traitement des punaises de lit bien ciblé règle la question.' },
    { q: 'Comment contrôler une valise en rentrant de l’aéroport ?', a: 'Posez-la sur un sol dur, ouvrez-la entièrement et videz-la vers la machine. Éclairez les coutures, la doublure, les roulettes et les poches intérieures. Le linge part à 60 °C, même celui qui n’a pas servi. Rangez ensuite la valise loin des chambres, fermée. En tout, comptez un quart d’heure.' },
    { q: 'Mon agence peut-elle refuser un locataire qui a eu des punaises ?', a: 'Nous ne sommes pas juristes : pour ce type de question, le 0806 706 806 oriente les occupants et les propriétaires. Ce que nous pouvons vous remettre, c’est une attestation datée, qui montre que le logement précédent a été traité. Présentée avec simplicité, elle rassure davantage qu’un silence découvert plus tard.' },
    { q: 'À quelle heure les punaises de lit piquent-elles ?', a: 'La nuit, quand le dormeur ne bouge plus. Le jour, elles restent cachées près du couchage, ce qui explique qu’on puisse vivre plusieurs semaines avec elles sans en croiser une. Si vous voulez en surprendre, allumez brusquement une lampe au milieu de la nuit et regardez l’oreiller, puis le bord du matelas.' },
    { q: 'Un technicien peut-il venir quand personne n’est disponible en semaine ?', a: 'Oui. Nous travaillons aussi le soir, le samedi et le dimanche, sans supplément. Vous pouvez également confier les clés à un proche, à condition de rester joignable par téléphone pour les questions pratiques. En cas d’urgence, un départ en voyage ou l’arrivée d’un nourrisson par exemple, précisez la date limite.' },
  ],
}
export default plus
