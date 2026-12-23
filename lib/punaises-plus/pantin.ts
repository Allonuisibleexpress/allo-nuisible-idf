import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93055',
  signes: {
    titre: 'Punaises de lit à Pantin : apprendre à les voir, du sommier à la bibliothèque',
    intro: 'La recherche ressemble à une lecture : on commence en haut à gauche du lit, on avance ligne par ligne, on ne saute rien. Ces six photos servent de vocabulaire.',
    items: [
      'Un disque brun de quelques millimètres, strié de fines bandes. Dans une maison de **brique** du faubourg, glissez un œil derrière le miroir posé contre le mur de la chambre.',
      'Elles ont la forme des grandes, en miniature et en plus clair. Un ruban adhésif appliqué sur la couture du matelas les décolle et permet de les photographier au calme.',
      'Des perles allongées, avec un petit couvercle visible à la loupe. Dans un appartement ancien des **Quatre-Chemins**, visez les nœuds du bois et les têtes de clous.',
      'Leur couleur tire vers le noir, pas vers le rouge. Aux **Courtillières**, suivez la plinthe depuis le lit jusqu’à la porte : la dernière tache montre la direction prise.',
      'Dos, épaules, mollets, selon la position du dormeur. Prenez la photo avant de mettre une crème, avec la date inscrite sur un papier à côté.',
      'Toute une famille d’insectes dans l’épaisseur d’un pli. Sur un canapé près du **canal**, retirez la housse et lisez la mousse comme une carte : les taches y dessinent les chemins.',
    ],
  },
  chiffres: {
    titre: 'Pantin par les chiffres : un parc d’appartements à lire avant de chasser la punaise de lit',
    intro: 'Pantin a grandi vers l’intérieur : des usines sont devenues logements, des studios se sont ajoutés aux deux-pièces. L’Insee garde la trace de ce mouvement. Le voici résumé pour qui veut protéger son lit, sans confondre logement et infestation.',
    lignes: [
      { i: 'Appartements', v: '27 391, soit 94,7 %', x: 'Autrement dit, il y a toujours quelqu’un au-dessus, au-dessous ou derrière. Prévenir fait partie du traitement.' },
      { i: 'Maisons', v: '1 037, soit 3,6 %', x: 'Elles étaient 1 417 en 2012. Celles qui restent se serrent entre deux immeubles et partagent un pignon.' },
      { i: 'Deux et trois-pièces', v: '8 430 et 9 119', x: 'Les deux formats dominants. Un couloir court relie les chambres : une porte fermée n’y arrête pas un insecte plat.' },
      { i: 'Logements HLM loués vides', v: '9 741, soit 36,1 %', x: 'Leur nombre atteignait 7 629 en 2012. Le bailleur connaît les gaines de ses immeubles, demandez-lui le plan de la colonne.' },
      { i: 'Chambres d’hôtel', v: '735, dans 8 hôtels', x: 'La Villette et ses salles sont voisines. Une nuit de concert suffit pour échanger une chambre et ses occupants.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 118 lits', x: 'On y cuisine, on y range, on y reste. Le contrôle porte aussi sur les placards, la banquette et les oreillers de réserve, ceux que l’on sort pour un invité et que personne ne regarde.' },
      { i: 'Habitants de 25 à 39 ans', v: '15 744, soit 25,4 %', x: 'Le quart de la population change de travail, de colocataire ou de ville. Le mobilier suit, d’occasion quand le budget est serré.' },
      { i: 'Emménagés depuis moins de deux ans', v: '3 487, soit 12,9 %', x: 'La fenêtre idéale pour vérifier un matelas : il est encore accessible, rien n’est coincé derrière.' },
      { i: 'Logements achevés avant 1919', v: '1 474, soit 5,6 %', x: 'Planchers sur solives, faïences, vieux enduits. Le technicien y travaille à la vapeur et à la lampe, à genoux plutôt que debout.' },
    ],
    note: 'Chiffres de l’Insee, recensement 2023 ; hôtels et résidence de tourisme au 1er janvier 2026. Études nationales, coûts et facteurs de risque sont détaillés dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traiter les punaises de lit selon l’adresse pantinoise : canal, faubourg ou grand ensemble',
    intro: 'Un même quartier peut réunir un ancien immeuble ouvrier et une résidence neuve. Voici nos repères pour un **traitement des punaises de lit**, avec ce que vous pouvez commencer dès ce soir.',
    lignes: [
      { l: 'Appartement aux Courtillières', risque: 'Murs non parallèles, gaine, chambre d’enfants', methode: 'Protocole **mixte** après inspection du palier', preparer: 'Dire au bailleur quels voisins sont prêts' },
      { l: 'Deux-pièces de faubourg aux Quatre-Chemins', risque: 'Solives, plancher, porte palière ancienne', methode: '**Vapeur sèche** sur toute la longueur des lames', preparer: 'Retirer le tapis et le garder en sac' },
      { l: 'Résidence récente au bord de l’eau', risque: 'Dressing ouvert, tête de lit fixée, prises', methode: 'Froid sur le textile, contrôle des appartements collés', preparer: 'Dévisser la tête de lit seulement si on vous le demande' },
      { l: 'Maison de ville en brique', risque: 'Pignon commun, trois petits niveaux', methode: 'Traitement niveau par niveau, du bas vers le haut', preparer: 'Laisser les portes de chambre fermées' },
      { l: 'Colocation près de Hoche', risque: 'Chambres inégales, canapé commun, vélos rentrés', methode: '**Cryogénie** chambre par chambre, dans la même visite', preparer: 'Choisir un seul interlocuteur' },
      { l: 'Atelier avec coin nuit', risque: 'Rideau de séparation, établi, stock', methode: 'Zone de couchage traitée, atelier inspecté', preparer: 'Faire la liste des matières fragiles' },
    ],
    fin: 'Le plus petit tarif concerne le studio et le T1 : **290 € TTC**, retour du technicien compris. Le reste dépend des pièces et de l’ancienneté du foyer, comme l’indique la page [prix des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Pantin contre les punaises de lit : guide d’une ville où l’on bouge, travaille et crée',
    intro: 'Dans cette ville voisine de Paris, on arrive par le métro, on habite parfois une ancienne usine et on reçoit après le concert. Sept situations types, et les gestes qui les accompagnent.',
    blocs: [
      {
        t: 'Aux Courtillières, un immeuble qui serpente : trouver le bon voisin',
        paras: [
          'Le long bâtiment ondule autour de son parc. Vu d’en haut, c’est un ruban ; vu de votre chambre, c’est un mur qui n’est pas tout à fait droit et des voisins dont on ne sait pas toujours de quelle entrée ils dépendent. Voilà la difficulté. L’appartement collé au vôtre peut porter un autre numéro, une autre cage, une autre boîte aux lettres. **La mitoyenneté ne suit pas l’ascenseur.**',
          'Faites le test du son : une musique douce contre la cloison, un voisin complice de l’autre côté. Ou demandez au gardien quel logement touche votre chambre. Notez ensuite les quatre portes concernées, celle d’à côté, celle d’en haut, celle d’en bas, et la surprise de l’autre cage. Transmettez cette liste au bailleur en même temps que vos photos.',
          'Pendant l’attente, occupez-vous des formes de votre pièce. Dans une chambre légèrement courbe, l’armoire laisse un vide et la plinthe a été posée en petits morceaux. Chaque raccord est une fente. Photographiez-les de près, le long du lit surtout. Le jour du traitement, le technicien les suivra une à une ; ensuite, un joint souple, qui accepte la courbure mieux qu’un enduit rigide, les fermera pour longtemps.',
        ],
      },
      {
        t: 'Au bord de l’Ourcq : une ancienne friche, des occupants tout neufs',
        paras: [
          'Des logements ont poussé là où l’on stockait farine et marchandises. Leurs habitants viennent d’un peu partout, avec des meubles de toutes les époques. Le hall sent encore la peinture que les premiers canapés de seconde main sont déjà montés. Dans ce genre d’immeuble, la punaise n’a pas d’histoire : elle a **une date d’arrivée**, que l’on peut retrouver si chacun s’en donne la peine.',
          'Tenez un journal d’emménagement. Une page suffit : le jour où le lit est entré, celui où le tapis a été livré, le nom du vendeur. En cas de piqûres, cette chronologie raccourcit l’enquête. Elle aide aussi à éviter les conclusions hâtives, comme accuser l’appartement d’en face parce qu’il a emménagé la même semaine.',
          'Côté aménagement, gardez une chambre facile à lire. Un dressing ouvert place cinquante vêtements à portée d’insecte ; un rideau lavable ou des portes simples limitent les dégâts. Une tête de lit collée au mur avec un adhésif de montage est jolie et presque impossible à inspecter. Préférez des vis apparentes, faciles à contrôler si vous suivez nos conseils pour [savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit). Vous vous en féliciterez le jour où un technicien vous demandera de regarder derrière. Pensez enfin aux stores et aux rideaux sur mesure : leur ourlet épais, au ras du matelas, se palpe et se lave avec le reste de la literie.',
        ],
      },
      {
        t: 'Artisan, graphiste, monteur : quand l’atelier contient aussi un lit',
        paras: [
          'Un rideau, une mezzanine, un matelas roulé : le coin nuit s’installe chez ceux qui travaillent tard. L’insecte y trouve un dormeur aux horaires changeants et des cachettes inhabituelles, établi, flight-case, rouleaux de papier, housses de projecteur. La première chose à faire est de **décider où finit le travail**. Une bande de sol dégagée d’un mètre autour du couchage crée une frontière que l’on peut surveiller.',
          'Le matériel voyage. Une caisse prêtée pour un tournage, un sac d’outils qui a dormi à l’hôtel, une couverture de déménageur utilisée pour protéger une enceinte : retournez-les avant de les ranger près du lit. Les mousses alvéolées des valises techniques se vérifient à la lampe, alvéole par alvéole, une fois par trimestre. Ce n’est pas plus long que de recharger une batterie.',
          'Si l’on découvre un foyer, dites-nous tout de suite ce que contient la pièce. Solvants, papiers anciens, instruments, prototypes : la vapeur ne convient pas à toutes les matières, le froid non plus sans un essai préalable. Nous pouvons concentrer la [neige carbonique](/services/cryogenie-punaises-de-lit) sur le couchage et inspecter le reste. Vos échéances comptent également. Même en urgence, un rendez-vous le dimanche ou en soirée, au même tarif, évite d’arrêter la production une semaine.',
        ],
      },
      {
        t: 'Après le concert à la Villette, trois amis sur le tapis',
        paras: [
          'Le dernier métro est parti, on déroule des duvets, on partage une couverture. C’est l’un des plaisirs d’habiter aux portes de Paris. Il suffit d’un cadre léger pour qu’il le reste. Les sacs et les manteaux vont sur les crochets de l’entrée, les duvets ne s’étalent pas sur votre lit, et la couverture commune passe à 60 °C le lendemain. **Personne ne remarquera que vous avez une règle.**',
          'Une salle de spectacle n’est pas un repaire. Les fauteuils accueillent un public éveillé, pour deux heures, et sont nettoyés. Vous pouvez y aller l’esprit léger, tout comme au cinéma ; nous l’avons expliqué dans un [article à part](/blog/punaises-de-lit-cinema). Le vrai point de contact se situe au vestiaire et chez l’ami de l’ami qui héberge, là où l’on s’endort sans connaître le lit.',
          'Le lendemain, un message de remerciement peut contenir une phrase utile : « si l’un de vous a des piqûres cette semaine, dites-le ». Ce ton léger ouvre une porte. Celui qui sait qu’il a un problème chez lui osera le dire, et vous gagnerez un mois. Si vous trouvez quelque chose de votre côté, prévenez-les tous, avec une photo. Mieux vaut un message gênant que trois foyers qui se découvrent séparément.',
        ],
      },
      {
        t: 'Séparation, nouveau couple, retour chez soi : partager les meubles sans partager l’insecte',
        paras: [
          'Une vie à deux qui se défait, c’est un lit à attribuer, une bibliothèque à couper en deux, des sacs déposés chez une amie. Une vie à deux qui commence, c’est l’inverse. Dans les deux cas, deux literies et deux histoires se croisent en quelques jours. On a la tête ailleurs, et c’est bien compréhensible. Donnez-vous malgré tout **une seule consigne : rien de rembourré ne change d’adresse sans avoir été retourné**.',
          'Pour les meubles durs, dix minutes suffisent. Pour le matelas, demandez-vous s’il vaut la peine d’être déplacé. S’il part, housse intégrale, fermeture scotchée, transport à plat. Les cartons de vêtements se lavent à l’arrivée, pas au départ, afin de ne pas les laisser dormir plusieurs semaines dans un couloir.',
          'Si l’un des deux logements a des punaises, le sujet devient délicat. Tenez-vous-en aux faits. Une photo, une date, une proposition d’inspection des deux côtés. Aucun des deux n’a « donné » l’insecte à l’autre exprès, et l’ordre d’apparition des piqûres ne désigne pas un responsable. Nous pouvons traiter deux adresses à la suite ; chacune reçoit son devis et son attestation, et le second logement peut n’avoir besoin que d’une inspection. Vous n’avez même pas à être présents ensemble.',
        ],
      },
      {
        t: 'Vieil immeuble de faubourg : planchers sonores, caves pleines, copropriétaires prudents',
        paras: [
          'Aux Quatre-Chemins ou près de l’église, on entend marcher au-dessus. Ce que le bruit traverse, l’air le traverse, et l’insecte peut le suivre à la faveur d’une solive ou d’un tuyau. L’immeuble ancien n’est pas condamné pour cela, et le traitement des punaises de lit y donne de bons résultats quand chacun ouvre sa porte. Il demande seulement que l’on pense **en volume, et non en surface**. Le plafond de l’un est le plancher de l’autre.',
          'Avant une assemblée, préparez un document d’une page. Le constat, les logements touchés, l’avis d’un professionnel, deux dates. Évitez les photos de bras rougis, qui effraient sans expliquer ; montrez plutôt la fente d’une plinthe et l’insecte à côté d’une règle. Une copropriété qui comprend le trajet accepte mieux de voter l’ouverture d’une gaine.',
          'La cave attire les soupçons à tort. Il y fait frais, personne n’y dort. Le danger tient à ce que l’on y descend : un matelas « au cas où », un fauteuil destiné à la brocante. Demandez à chacun de vérifier son lot avant l’hiver. Enfin, conservez les anciens carnets d’entretien. Savoir qu’un plancher a été doublé ou qu’une cheminée a été murée aide notre société de désinsectisation à deviner ce que les murs ne montrent plus.',
        ],
      },
      {
        t: 'Vélo dans l’entrée, sac au bureau, linge en laverie : les trajets d’une semaine ordinaire',
        paras: [
          'Quand on vit dans deux ou trois pièces, tout transite par le même mètre carré. Le vélo, la sacoche, les courses, le sac de linge. Organisez cette entrée comme une petite gare, avec un quai d’arrivée et un quai de départ. À droite ce qui revient du dehors, à gauche ce qui est propre. **Rien ne passe de l’un à l’autre sans être vidé.**',
          'La laverie mérite un détour. Vos draps suspects y voyagent dans un sac noué, que vous versez dans le tambour sans secouer. Choisissez 60 °C, puis le sèche-linge chaud. Le sac de transport se jette ou se lave dans la même machine. Posez votre linge propre dans un second sac, jamais sur la table de pliage nue. Et vérifiez le joint du tambour avant de charger : un coup d’œil suffit.',
          'Au bureau, la prudence reste mesurée. Une punaise ne s’installe pas sur un plateau où personne ne dort. Accrochez votre manteau à part, gardez votre sac sur une surface dure. Si vous traitez votre logement en ce moment, inutile de l’annoncer à toute l’équipe ; prévenir la personne avec qui vous partagez un canapé de réunion ou une voiture suffit. Vous trouverez nos repères pour les [transports](/blog/punaises-de-lit-transports-en-commun) si le trajet vous préoccupe.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Une colocation pantinoise traitée contre les punaises de lit : du premier message au dernier drap',
    intro: 'Situation type : trois colocataires dans un quatre-pièces du quartier Hoche. Le traitement des punaises de lit concerne trois personnes : une seule chambre infestée, un salon incertain, un propriétaire qui vit loin.',
    etapes: [
      { t: 'Réunion de cuisine', x: 'Ils comparent leurs bras, puis leurs matelas. L’un d’eux devient le contact unique et nous écrit, photo à l’appui, sur WhatsApp.' },
      { t: 'Propriétaire informé', x: 'Un courriel, puis un recommandé si nécessaire. Le devis gratuit est joint : pièces inspectées, pièce traitée, deux dates possibles.' },
      { t: 'Corvée partagée', x: 'Machine à 60 °C le lundi, le mercredi, le vendredi, un colocataire chaque fois. Le canapé reste au salon et chacun garde sa chambre.' },
      { t: 'Venue du technicien', x: 'Il inspecte les trois chambres, traite la première au froid, passe la vapeur autour du canapé et explique ce qu’il a trouvé.' },
      { t: 'Retour programmé', x: 'Dix à quinze jours ont passé. Il recontrôle les trois lits, car l’insecte a pu suivre une couette prêtée entre-temps.' },
      { t: 'Vie normale', x: 'Le propriétaire reçoit l’attestation. La garantie court sur un an, et un quatrième lit d’appoint ne rentrera plus sans avoir été retourné.' },
    ],
  },
  choisir: {
    titre: 'Six repères pour choisir une entreprise contre les punaises de lit à Pantin',
    intro: 'On compare mieux quand on sait quoi regarder. Voici notre grille pour un traitement des punaises de lit, à remplir au stylo pendant l’appel.',
    criteres: [
      { t: 'La clarté du premier échange', x: 'Au bout de cinq minutes, savez-vous ce qui va se passer chez vous ? Si la réponse est non, demandez à recommencer, sans jargon.' },
      { t: 'Le chiffrage à distance', x: 'Des photos et quelques mesures suffisent pour écrire un devis. Chez nous il est gratuit, et part de **290 € TTC** pour un studio ou un T1.' },
      { t: 'Le respect des matières', x: 'Brique, soie, contreplaqué : demandez quel essai est fait avant de traiter un objet fragile. Un exterminateur attentif ne travaille pas à l’aveugle.' },
      { t: 'La conformité', x: 'Tout produit professionnel passe par un technicien titulaire du **Certibiocide**. Le document doit être en cours de validité.' },
      { t: 'Le rythme', x: 'Une visite unique laisse les œufs éclore derrière elle. Exigez un second passage daté ; il est déjà compris dans notre prix.' },
      { t: 'La trace écrite', x: 'Attestation, zones traitées, garantie d’un an. Trois informations qui servent au locataire, au syndic et au futur occupant.' },
    ],
  },
  faq: [
    { q: 'Peut-on laver des draps infestés dans une laverie automatique ?', a: 'Oui : gardez-les dans un sac bien noué et versez-les directement dans le tambour. Choisissez un cycle à 60 °C, suivi d’un séchage chaud. Jetez le sac ou lavez-le avec le reste. Rapportez le linge propre dans un sac neuf. Ne secouez rien sur place, par respect pour les personnes suivantes.' },
    { q: 'Les colocataires doivent-ils partager le prix du traitement ?', a: 'En location, c’est en principe au bailleur de prendre en charge le traitement, comme pour tout logement décent. Prévenez-le ensemble, par écrit, avec des photos. Évitez d’avancer l’argent sans accord. Si la réponse tarde, le 0806 706 806 informe sur les étapes suivantes. Entre vous, partagez surtout la préparation du linge et des chambres.' },
    { q: 'Un vélo ou une trottinette peut-il ramener des punaises de lit ?', a: 'C’est très improbable. L’insecte cherche un dormeur et des fentes tranquilles, pas un cadre métallique exposé. Une sacoche en tissu posée au pied d’un lit infesté pourrait en revanche en transporter une. Videz-la régulièrement, regardez les coutures et accrochez-la dans l’entrée. Le vélo lui-même ne demande aucun traitement.' },
    { q: 'Peut-on traiter un atelier où l’on dort de temps en temps ?', a: 'Oui, en ciblant d’abord le couchage et ce qui l’entoure. Les zones de travail sont inspectées et traitées seulement si l’insecte y est trouvé. Signalez les solvants, les papiers et les machines sensibles à l’humidité. Le technicien choisit alors entre froid et vapeur, après un essai discret sur les matières délicates.' },
    { q: 'Après une séparation, faut-il traiter les deux logements ?', a: 'Seulement si des traces sont trouvées dans les deux. Une inspection du second logement reste conseillée quand un matelas, un canapé ou des vêtements ont voyagé. Chaque adresse a son propre devis. Pendant la période de contrôle, évitez les échanges de linge et de coussins, et vérifiez les affaires des enfants à chaque passage.' },
    { q: 'Comment inspecter une chambre dont les murs ne sont pas droits ?', a: 'Filmez derrière les meubles avec la lampe de votre téléphone, lentement, à hauteur de plinthe. Les raccords et les vides en triangle sont les premiers endroits à regarder. Ne forcez pas un meuble lourd. Envoyez-nous la vidéo : elle permet de préparer le bon matériel et d’éviter de déplacer inutilement ce qui abrite l’insecte.' },
  ],
}
export default plus
