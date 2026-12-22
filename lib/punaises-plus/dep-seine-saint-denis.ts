import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: 'DEP-93',
  signes: {
    titre: 'Six preuves de punaises de lit à rechercher en Seine-Saint-Denis',
    intro: 'Un doute se vérifie en dix minutes, avec une lampe et un peu de patience. Suivez l’ordre des photos : il va du plus visible au plus parlant.',
    items: [
      'Elle court, elle ne vole pas. Dans une chambre partagée de Bobigny ou de Stains, soulevez le **matelas du bas** d’un lit superposé, côté cloison.',
      'Pâles et minuscules, elles se tiennent près du dormeur. Regardez l’ourlet de l’alèse et les boutons d’un **matelas capitonné**.',
      'On les prendrait pour du sel collé. Vérifiez sous l’agrafage de la toile d’un **siège chiné** à Saint-Ouen, avant même de l’essayer.',
      'Une série de points foncés le long d’une plinthe indique un trajet. Dans une tour, suivez-la : elle mène au mur du voisin ou au tuyau.',
      'Bras, cou, chevilles : ce que la couverture laisse dehors. Photographiez au réveil, puis comparez trois jours plus tard, avant d’accuser la lessive.',
      'Le lieu où tout se mêle, insectes, mues et taches. Dans un pavillon de **Gagny** ou de Drancy, pensez au lit d’appoint du sous-sol. Refermez doucement et appelez.',
    ],
  },
  chiffres: {
    titre: 'La Seine-Saint-Denis en dix chiffres utiles contre les punaises de lit',
    intro: 'Nous avons lu le recensement comme un plan d’immeuble : où sont les murs communs, qui vient d’arriver, qui n’a pas bougé depuis longtemps. Ces données parlent de logements et d’habitants, jamais du nombre d’infestations.',
    lignes: [
      { i: 'Appartements', v: '551 376, soit 75,7 %', x: 'Pantin arrive en tête des villes que nous avons comparées, avec un parc presque entièrement collectif. Coubron est à l’autre bout, où dominent les maisons.' },
      { i: 'Maisons', v: '160 836, soit 22,1 %', x: 'Un escalier, un sous-sol, parfois une extension. À Coubron et à Montfermeil, elles forment plus de la moitié du parc : on y suit les habitudes de sommeil, pas les gaines.' },
      { i: 'Couples avec enfants', v: '202 025, soit 29,9 % des ménages', x: 'Plus de couchages par logement, donc plus de coutures à ouvrir. Le devis se fait au nombre de pièces, pas au nombre de têtes.' },
      { i: 'Enfants de moins de 15 ans', v: '364 507, soit 21,4 % des habitants', x: 'Un habitant sur cinq dort avec un doudou ou un cartable à proximité. Nous privilégions alors le froid et la vapeur.' },
      { i: 'Logements d’une seule pièce', v: '73 423, soit 10,9 %', x: 'Aubervilliers en a la plus forte part parmi les villes étudiées, Clichy-sous-Bois la plus faible.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '71 996, soit 10,7 %', x: 'Saint-Ouen-sur-Seine se renouvelle le plus vite, Sevran et Clichy-sous-Bois le plus lentement. À chaque arrivée son contrôle de literie.' },
      { i: 'Ancienneté moyenne en HLM', v: '15,0 ans', x: 'Quinze ans de voisinage : on sait qui prévenir, à condition d’oser. C’est un atout pour organiser une visite groupée.' },
      { i: 'Logements achevés de 2006 à 2020', v: '111 941, soit 17,0 %', x: 'Peu de fissures, des plinthes droites. L’inspection va plus vite et se concentre sur le mobilier.' },
      { i: 'Logements vacants', v: '43 944', x: 'Entre deux locataires, l’appartement se tait. Une visite de contrôle avant la remise des clés évite de découvrir la colonie avec le nouveau bail.' },
      { i: 'Chambres d’hôtel', v: '12 634, dont 4 003 en quatre étoiles', x: 'Saint-Denis et Bagnolet en réunissent une large part. Le confort n’y change rien : la punaise voyage aussi en classe affaires.' },
    ],
    note: 'Données de l’Insee : recensement 2023 et capacité hôtelière au 1er janvier 2026. Le palmarès entre villes ne porte que sur les communes dont nous avons étudié la fiche. Pour mesurer le phénomène à l’échelle du pays, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Votre logement en Seine-Saint-Denis et la réponse aux punaises de lit',
    intro: 'Du dixième étage de La Courneuve au jardin de Gournay, six cas typiques. Pour chacun : l’endroit suspect, l’outil principal, et ce que vous préparez.',
    lignes: [
      { l: 'T4 familial dans un grand ensemble', risque: 'Chambre des enfants, coffre technique, mur du voisin', methode: 'Toutes les chambres dans la même visite, protocole **mixte**', preparer: 'Rassembler peluches et vêtements par chambre, en sacs' },
      { l: 'Ancien atelier ou loft à Montreuil ou Pantin', risque: 'Mezzanine, briques apparentes, poutres', methode: '**Vapeur sèche** dans les joints, froid sur le couchage', preparer: 'Prévoir un accès sous la mezzanine' },
      { l: 'Maison de meulière à Drancy ou Villemomble', risque: 'Chambres du haut, sous-sol aménagé, vieux parquet', methode: 'Inspection étage par étage, chaleur sur le bois', preparer: 'Indiquer qui dort où depuis trois mois' },
      { l: 'Chambre en résidence étudiante', risque: 'Matelas de la résidence, bureau fixé au mur', methode: '**Neige carbonique**, contrôle des chambres mitoyennes', preparer: 'Avertir l’accueil, garder les affaires dans la chambre' },
      { l: 'Appartement en cité-jardin à Stains ou Dugny', risque: 'Plinthes disjointes, placards d’origine', methode: 'Vapeur puis rebouchage, insecticide si le foyer est ancien', preparer: 'Vider le bas des placards proches du lit' },
      { l: 'Chambre d’hôtel vers Villepinte ou Le Bourget', risque: 'Sommier coffre, fauteuil, rideaux occultants', methode: 'Froid, puis tour des chambres voisines', preparer: 'Conserver le linge sur place, en sacs fermés' },
    ],
    fin: 'Un studio ou un T1 commence à **290 € TTC**, contrôle compris. Pour les autres lignes du tableau, le devis est gratuit : le nombre de pièces, l’étendue et l’accès font la différence, comme l’explique notre page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Sept scènes de la vie en Seine-Saint-Denis où l’on croise une punaise de lit',
    intro: 'Pas de grands principes, mais des situations où le bon **traitement des punaises de lit** commence par un bon réflexe. Lisez celle qui vous ressemble ; elle vous dira quoi faire ce soir et quoi laisser au technicien.',
    blocs: [
      {
        t: 'Le fauteuil des Puces : cinq minutes d’examen avant de payer',
        paras: [
          'Saint-Ouen fait rêver, et l’on en repart avec un fauteuil club sur l’épaule. Avant de sortir l’argent, demandez à le poser à l’envers. Le dessous d’un siège est fermé par une toile fine, agrafée : c’est là que tout se joue. Écartez-la d’un doigt, éclairez, regardez les sangles et les angles du cadre. Des grains noirs, une peau translucide, un insecte immobile ? Reposez, remerciez, partez.',
          'Un vendeur sérieux ne s’offusque pas de cet examen. Il peut même vous dire si la mousse a été changée. Un siège entièrement regarni, avec un tissu neuf, présente un risque bien plus faible qu’un fauteuil « dans son jus ». Pour un lit ancien, vérifiez les mortaises, ces entailles où les montants s’emboîtent. Un cure-dent passé dedans en ressort propre, ou non.',
          'Une fois rentré, laissez le meuble quelques jours dans une pièce où personne ne dort, posé sur un drap blanc. Le drap parle à votre place : le moindre point sombre s’y voit ([lire ces taches](/blog/taches-noires-draps-punaises-de-lit)). Si quelque chose apparaît, n’essayez pas de vapeur ménagère ni d’essence. Emballez, photographiez, écrivez-nous. Un seul fauteuil se traite bien mieux qu’un salon entier, et une belle pièce mérite d’être gardée.',
        ],
      },
      {
        t: 'Trois enfants, une chambre : dormir serrés sans partager les piqûres',
        paras: [
          'Lits superposés, tiroir-lit, matelas posé pour le petit dernier : la chambre des enfants est la plus dense du logement. Une punaise y trouve trois repas sans quitter la pièce. Le premier qui se gratte n’est pas forcément celui dont le lit est atteint. Il est peut-être seulement le plus sensible.',
          'Procédez comme pour un inventaire. Un lit à la fois, draps retirés, un parent qui éclaire, l’autre qui note. Commencez par le couchage collé au mur, puis descendez. Les vis des lits superposés méritent un regard une par une, car leurs trous traversent le montant. Pendant ce temps, les enfants jouent ailleurs, mais **reviennent dormir dans leur chambre** : les éparpiller dans le salon étendrait le problème.',
          'Pour l’école, restez simple. Un cartable accroché, un manteau secoué, un mot à l’enseignant seulement si un insecte a été vu dans les affaires. Un enfant piqué n’est pas contagieux, et personne ne doit le laisser croire qu’il l’est. Dites-lui la vérité avec ses mots : une petite bête cherche à manger la nuit, un technicien va venir avec un appareil très froid. Les cauchemars s’arrêtent plus vite que les démangeaisons.',
        ],
      },
      {
        t: 'Accueillir quelqu’un chez soi, longtemps ou une seule nuit',
        paras: [
          'On fait de la place, on ajoute un matelas, on ne pose pas de questions. Cette générosité n’a pas à disparaître à cause d’un insecte de quelques millimètres. Elle peut simplement s’organiser. Préparez à l’avance un bac fermé pour les affaires de votre invité, une patère à son nom et un tour de machine à 60 °C le premier soir, présenté comme un service.',
          'Si la personne arrive d’un hôtel social, d’un foyer ou d’un logement difficile, elle sait peut-être déjà ce qu’est une punaise de lit. Parlez-en la première, d’un ton neutre. Elle sera soulagée de ne pas avoir à l’avouer. Son couchage se regarde ensemble au bout d’une semaine, puis encore une fois quinze jours plus tard, le temps que d’éventuels œufs aient éclos.',
          'Et si les punaises arrivent quand même ? Ne mettez personne dehors : déplacer la personne déplace le problème, chez vous comme chez l’hôte suivant. Traitez le logement avec tous ses occupants, le même jour, en incluant sacs et chaussures. Côté bail, prévenez votre bailleur du fait lui-même, sans détailler votre vie privée. Il doit s’occuper du logement ; il n’a pas à commenter vos invités.',
        ],
      },
      {
        t: 'Un vol, une valise : revenir de Roissy sans clandestin',
        paras: [
          'La valise a passé la nuit contre un mur d’hôtel, sur une moquette, dans une soute. À la maison, elle devrait passer sa première nuit **debout dans la salle de bains**. Le carrelage clair ne laisse aucune cachette et l’on voit tout de suite ce qui bouge. Ouvrez-la là, jamais sur le lit, même après douze heures de vol.',
          'Triez en deux tas. Ce qui se lave part à 60 °C, y compris ce qui n’a pas été porté. Ce qui ne se lave pas, chaussures, trousse, livre, est secoué au-dessus de la baignoire et regardé à la lampe. Une voiture partagée après l’aéroport se regarde aussi ([dans la voiture](/blog/punaises-de-lit-voiture)). Aspirez ensuite les roulettes, la doublure, les poches et les fermetures, puis sortez le contenu de l’aspirateur dans un sac noué. Rangez enfin la valise vide loin des chambres.',
          'Pendant les quatre semaines suivantes, gardez l’œil sur votre lit. Entre 21 et 27 °C, il faut environ un mois à un œuf pour devenir adulte : passé ce délai sans indice, l’affaire est close. Si un bouton suspect apparaît, comparez-le avec nos photos de [piqûres de punaises](/blog/piqures-de-punaises-de-lit) avant de tout laver une seconde fois. Travailler dans l’avion ou à l’hôtel demande les mêmes gestes, simplement plus réguliers.',
        ],
      },
      {
        t: 'La grande copropriété : quand il faut convaincre avant de traiter',
        paras: [
          'Clichy-sous-Bois et Montfermeil ont vu naître de très grandes résidences privées. Des centaines de lots, des propriétaires qui habitent loin, des charges qui inquiètent tout le monde. Quand une punaise y circule, le syndic reçoit trois versions de la même histoire et repousse la décision. Le remède porte un nom peu glorieux : le tableau.',
          'Une ligne par porte, une colonne pour la date du signalement, une pour la pièce atteinte, une pour la visite. Trois voisins volontaires suffisent à le remplir. Présenté en conseil syndical, il change la conversation. On ne débat plus d’une rumeur, on choisit un ordre de passage. L’assemblée peut alors voter l’inspection des gaines communes, tandis que chaque propriétaire garde la charge de son lot.',
          'Que faire en attendant le vote ? Protéger votre propre appartement. Bouchez le tour des tuyaux, posez un joint au bas du mur mitoyen, écartez les lits. Puis faites établir un constat, même si votre voisin refuse le sien : daté, il prouve que vous avez agi. Une **société de désinsectisation** qui connaît la copropriété peut aussi rencontrer le conseil, expliquer les deux passages et répondre aux questions gênantes sans prendre parti.',
        ],
      },
      {
        t: 'Première chambre, premier bail : le guide de l’étudiant du 93',
        paras: [
          'Villetaneuse, Saint-Denis, Condorcet : la rentrée se joue en une semaine, entre un dossier de logement et un emploi du temps qui change. Personne ne vous dira de regarder sous le matelas. Faites-le pourtant le premier soir, avant de mettre vos draps. Prenez une photo des quatre coins, une du sommier, une de la prise. Si tout est net, vous avez une preuve ; si quelque chose cloche, vous aussi.',
          'En colocation, fixez une règle dès le départ : celui qui voit un insecte le dit au groupe aussitôt, et personne ne se moque. Les sofas récupérés, eux, passent devant un vote. Le canapé gratuit devient cher lorsqu’il faut traiter quatre chambres. Et si le budget est serré, rappelez-vous que le bailleur, public ou privé, reste votre premier interlocuteur : prévenez-le avant d’engager une dépense, par exemple avec notre guide [logement social](/blog/punaises-de-lit-hlm-logement-social).',
          'Reste la question des révisions. On peut étudier, dormir et passer un examen avec un traitement en cours. Vos cours restent dans la chambre, le technicien les passe au froid si besoin. Évitez surtout de vous réfugier chez vos parents avec votre couette : c’est ainsi qu’un studio et un pavillon familial se retrouvent sur la même feuille de route.',
        ],
      },
      {
        t: 'Soir de match, salon, concert : louer sans mauvaise surprise',
        paras: [
          'Quand le stade affiche complet, chaque lit libre du secteur trouve preneur. Une chambre louée à trois voyageurs différents en une semaine reçoit trois valises, trois manteaux et aucun temps mort. Bloquez une heure entre deux séjours, non pour le ménage, mais pour l’inspection. Sommier relevé, tête de lit écartée, rideaux soulevés : la routine se prend vite.',
          'Équipez la pièce pour qu’elle se défende seule. Un lit à pieds métalliques, une housse intégrale blanche, un porte-bagages en métal plutôt qu’un banc de tissu. Laissez aussi un mot dans le livret d’accueil, qui invite à signaler tout insecte sans crainte d’être facturé. Un voyageur qui parle le matin vous évite trois commentaires le soir.',
          'En cas d’alerte, suspendez le calendrier et demandez une photo au voyageur. Nous traitons au froid, contrôlons les pièces proches, puis remettons l’attestation. Deux passages restent nécessaires : gardez le premier créneau libre après le second. Pour les règles propres à ce type de location, lisez notre article sur les [séjours de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) ; il détaille aussi les échanges avec la plateforme.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans le 93 : exemple type sur cinq semaines, un T4 à Aulnay-sous-Bois',
    intro: 'Situation type : deux parents, trois enfants, huit étages d’immeuble au-dessus de la tête, et un doute né un lundi matin. Voici la suite.',
    etapes: [
      { t: 'Lundi matin, le doute', x: 'La cadette a quatre boutons alignés. Le père soulève le matelas, voit des points noirs, prend une photo. L’image arrive chez nous et la réponse tombe : c’en est.' },
      { t: 'Le jour des papiers', x: 'Devis gratuit d’un côté, courriel au bailleur de l’autre. Les parents notent les couchages, l’étage, les voisins connus. Rien n’est signé sans avoir été lu.' },
      { t: 'La veille', x: 'La machine tourne à 60 °C, les peluches rejoignent leurs sacs. On débranche les lampes de chevet. Les meubles, eux, ne bougent pas.' },
      { t: 'La visite', x: 'Deux chambres sont atteintes, le salon est sain. Le froid passe sur les cinq matelas, la vapeur dans les barreaux des lits superposés. Une fissure proche de la gaine reçoit une barrière professionnelle.' },
      { t: 'Dix à quinze jours de patience', x: 'Chacun garde son lit. Une piqûre isolée est notée sur le calendrier de la cuisine. Le second passage atteint les larves qui viennent d’éclore, puis l’attestation est remise.' },
      { t: 'La vie normale', x: 'Le drap clair reste blanc. Le bailleur a fait visiter l’étage grâce au constat. Le document est rangé avec le bail, et la garantie court pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit en Seine-Saint-Denis : les six questions d’un client averti',
    intro: 'Vous n’avez pas à connaître les insectes pour bien choisir. Il suffit d’écouter la réponse à ces six questions, que vous pouvez nous poser à nous aussi.',
    criteres: [
      { t: '« Combien, et pour quoi ? »', x: 'Attendez un total TTC et la liste de ce qu’il couvre. Notre studio démarre à **290 € TTC**, le reste passe par un devis écrit et gratuit.' },
      { t: '« Reviendrez-vous ? »', x: 'La bonne réponse cite un intervalle. Dix à quinze jours, chez nous, avec deux passages compris dès le premier devis.' },
      { t: '« Qui va venir ? »', x: 'Un **exterminateur** qui emploie des biocides professionnels possède le Certibiocide. Demandez à le voir à l’ouverture de la porte, c’est une habitude saine.' },
      { t: '« Que faites-vous chez un enfant ? »', x: 'Nous répondons par le froid et la vapeur, et nous expliquons ce qui se passe si ces techniques ne suffisent pas.' },
      { t: '« Et si le voisin en a aussi ? »', x: 'L’entreprise doit s’y intéresser. Un constat qui mentionne les murs mitoyens protège votre logement et aide celui d’à côté.' },
      { t: '« Que me restera-t-il ? »', x: 'Une facture, une attestation, une garantie d’un an signée. Si l’on ne vous promet qu’un coup de fil, demandez mieux.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles venir d’une ressourcerie ?', a: 'Oui, comme de tout lieu où passent des meubles rembourrés, même si le tri limite le risque. Choisissez de préférence le bois, le métal et la vaisselle. Pour un textile, prévoyez un lavage à 60 °C dès le retour. Un siège se contrôle toile du dessous écartée, avec une lampe, et patiente quelques jours hors de la chambre.' },
    { q: 'Faut-il traiter le lit de chaque enfant si un seul est piqué ?', a: 'Tous les lits de la pièce doivent être inspectés, et ceux qui sont atteints traités pendant la même visite. La peau de chacun réagit à sa façon : un frère sans bouton peut dormir sur le foyer. Nous ouvrons donc chaque couchage, y compris le tiroir-lit et le matelas de secours rangé derrière la porte.' },
    { q: 'Urgence avant l’arrivée de voyageurs près du Stade de France : que faire ?', a: 'Suspendez la réservation, laissez la chambre fermée et envoyez une photo du sommier. Nous vous disons si l’insecte est bien une punaise, puis nous fixons les deux passages. Relouer entre les deux serait une erreur : des larves peuvent encore éclore, et le voyageur suivant repartirait avec elles dans son bagage.' },
    { q: 'Ma copropriété refuse d’inspecter les gaines : quels recours ?', a: 'Demandez par écrit l’inscription du point à l’assemblée générale et joignez un constat daté. Un relevé des portes touchées, établi avec vos voisins, pèse davantage qu’une plainte isolée. Dans l’intervalle, faites traiter votre lot et calfeutrer les passages de tuyaux. La ligne d’information de l’État peut vous orienter sur la suite.' },
    { q: 'Un hébergement chez un tiers est-il compatible avec un traitement ?', a: 'Oui, si personne ne part avec sa literie. Le mieux reste que tout le monde dorme sur place entre les deux visites. Lorsqu’une absence est inévitable, emportez peu de vêtements, lavés à 60 °C et mis dans un sac propre juste avant de sortir. Prévenez aussi la personne qui vous reçoit.' },
    { q: 'Les punaises de lit se cachent-elles dans les téléphones et les box ?', a: 'Dans un téléphone, c’est très rare. Une box, un réveil ou une multiprise posés contre le lit peuvent en revanche abriter quelques insectes, attirés par la proximité du dormeur plus que par la chaleur de l’appareil. Débranchez-les avant notre visite et laissez-les à leur place : le froid sec permet de les traiter sans les mouiller.' },
  ],
}

export default plus
