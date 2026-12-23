import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78165',
  signes: {
    titre: 'Les Clayes-sous-Bois : six indices de punaises de lit entre les lattes',
    intro: 'Une claie, en vieux français, c’est un treillis de bois, une clôture à claire-voie. Votre sommier en est une. Glissez-vous dessous, sur le dos s’il le faut : les meilleurs indices se lisent d’en bas.',
    items: [
      'Un insecte de 5 à 7 mm, de la couleur d’une écorce, calé dans l’embout qui tient la latte. Dans un **pavillon à étage**, regardez aussi la traverse centrale, celle que l’on ne voit jamais debout.',
      'De plus jeunes, 1,5 mm pour les premières, presque sans couleur. Glissez une feuille blanche sous l’embout d’une latte, tapotez le bois du doigt, puis comptez ce qui marche.',
      'Des œufs semés dans les pores du bois, d’un blanc brillant. Une **maison de meulière** en offre d’autres abris : la rainure du parquet, l’arrière d’un lambris, le pied d’une armoire haute.',
      'De petites coulures noires, comme laissées par un feutre fin. Sur du pin clair, elles sautent aux yeux ; sur un sommier foncé, passez un mouchoir humide et regardez sa couleur.',
      'Des boutons en grappe ou en ligne, sur le bras resté hors de la couette. Ils invitent à regarder le lit, pas à changer de lessive ni de chambre.',
      'Une jonction de bois où les peaux vides se superposent, avec des insectes de tous âges. Ne démontez plus rien : chaque latte déplacée ferait tomber une partie du groupe sur le sol.',
    ],
  },
  chiffres: {
    titre: 'Neuf relevés sur le logement aux Clayes-sous-Bois, pour situer les punaises de lit',
    intro: 'La commune a grandi en pavillons, puis elle s’est posée. Les tableaux de l’Insee montrent des familles stables, des retraités plus présents qu’hier et des maisons aux multiples chambres. Ils parlent d’habitat, jamais d’infestation.',
    lignes: [
      { i: 'Ménages installés depuis dix ans ou plus', v: '4 079, soit 57,1 %', x: 'Plus d’un sur deux. Le lit de la chambre d’amis a parfois l’âge de la première voiture du petit dernier.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 267, soit 13,5 %', x: 'Ils étaient 1 858 en 2012. L’âge des voyages hors saison et des petits-enfants gardés le mercredi.' },
      { i: 'Maisons', v: '3 245, soit 42,5 %', x: 'Une haie en sépare certaines, un mur mitoyen en relie d’autres. La propagation dépend d’abord de ce que les gens transportent.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 312, soit 32,4 %', x: 'Le nombre de couchages y dépasse parfois celui des habitants. L’inspection inclut les lits où personne ne dort en semaine.' },
      { i: 'Résidences principales bâties de 1971 à 1990', v: '2 817, soit 39,5 %', x: 'La première tranche, juste devant celle de 1946 à 1970, qui en compte 2 687. Deux époques, deux façons de poser une plinthe.' },
      { i: 'Ancienneté en logement social loué vide', v: '15,7 ans', x: 'Une moyenne élevée : on change plus aisément d’étage que de quartier, et les meubles suivent dans l’ascenseur.' },
      { i: 'Couples avec enfants', v: '2 224, soit 30,9 % des ménages', x: 'Lits cabanes, lits gigognes, matelas pour les copains : le mobilier d’enfant multiplie les assemblages à contrôler.' },
      { i: 'Studios et logements d’une pièce', v: '289, soit 4,0 %', x: 'Une rareté dans la commune. L’insecte y trouve peu d’issues, et nous toute la pièce à portée de main.' },
      { i: 'Hôtels et résidences de tourisme', v: '0', x: 'Au 1er janvier 2026, aucun établissement recensé. Les bagages qui entrent dans la ville sont ceux de ses habitants.' },
    ],
    note: 'Lignes tirées du recensement 2023 de l’Insee et de son relevé des hébergements. Une ville calme et pavillonnaire n’est ni protégée ni condamnée. Pour mesurer le phénomène à l’échelle du pays, reportez-vous au [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traiter les punaises de lit aux Clayes-sous-Bois : six clôtures, six points faibles',
    intro: 'Une bonne clôture se répare à l’endroit du trou. Trouvez le logement qui ressemble au vôtre, puis lisez de gauche à droite : le point faible, notre outil, votre coup de main.',
    lignes: [
      { l: 'Pavillon des années 1970, trois chambres à l’étage', risque: 'Sommiers à lattes, palier, lit d’appoint', methode: '**Cryogénie** sur chaque couchage atteint, vapeur sur les plinthes', preparer: 'Descendre les jouets rangés sous les lits, en bac fermé' },
      { l: 'Meulière de la rue Henri-Prou', risque: 'Parquet à lames, lambris, escalier de bois', methode: '**Vapeur sèche** dans les rainures, froid sur la literie', preparer: 'Ne pas cirer le sol dans les jours qui précèdent' },
      { l: 'Appartement dans une tour de l’Avre', risque: 'Gaines, chambre contre le mur du voisin', methode: 'Froid et vapeur, voisins inspectés avec le bailleur', preparer: 'Dire si un déménagement interne a eu lieu récemment' },
      { l: 'Chambre d’enfant avec lit cabane', risque: 'Planches ajoutées, tissu tendu, guirlande', methode: 'Neige carbonique dans les assemblages, sans produit', preparer: 'Laver le tissu à 60 °C, laisser la structure montée' },
      { l: 'Maison de retraités voyageurs', risque: 'Valises, sac de marche, chambre à deux lits', methode: 'Contrôle des bagages et des lits, traitement ciblé', preparer: 'Sortir la valise du dessus de l’armoire, sans l’ouvrir dans la chambre' },
      { l: 'Rez-de-chaussée transformé en studio', risque: 'Canapé convertible, porte vers la maison', methode: 'Pièce entière traitée, chambres du dessus vérifiées', preparer: 'Laisser fermée la porte de communication' },
    ],
    fin: 'Pour un studio ou un T1, comptez dès 290 € TTC, les deux passages étant compris. Une maison reçoit un devis gratuit, chambre par chambre. Voyez la page [combien coûte le traitement](/tarifs/punaises-de-lit) pour comprendre le calcul.',
  },
  guide: {
    titre: 'Boucher les trous de la clôture : le guide clétien contre les punaises de lit',
    intro: 'La forêt au sud, l’aqueduc sous les pieds, des haies bien taillées : la ville aime les limites nettes. L’insecte, lui, passe toujours par la porte, dans les bras de quelqu’un. Sept brèches et la façon de les refermer.',
    blocs: [
      {
        t: 'Dix minutes sous un sommier à lattes',
        paras: [
          'Tout le monde soulève le matelas, presque personne ne regarde dessous. C’est pourtant là que le sommier à lattes livre ses secrets. Il réunit du bois, du plastique, des rivets et de la pénombre, le tout à quelques centimètres du dormeur. Une punaise de lit y trouve ce qu’elle cherche sans avoir à marcher longtemps.',
          'Procédez dans cet ordre. Retirez les draps et roulez-les sur eux-mêmes. Dressez le matelas contre le mur le plus proche, sans quitter la chambre. Éclairez les embouts un par un, puis la barre centrale, puis les coins métalliques. Couchez-vous enfin par terre et regardez **la face inférieure du cadre**, avec la lampe rasante. Terminez par les pieds : ils sont creux, vissés, et touchent le sol.',
          'Rien trouvé ? Écrivez la date au crayon sur une latte et recommencez dans deux semaines, en cas de piqûres nouvelles. Trouvé quelque chose ? Reposez le matelas sans le retourner, prenez votre photo et arrêtez là. Vouloir démonter la structure sur-le-champ est tentant, mais cela disperse ce que vous venez de repérer et complique le traitement des punaises de lit. Un exemple de foyer découvert à cet endroit figure dans notre article sur un [sommier à lattes à Créteil](/blog/punaises-de-lit-creteil-sommier-lattes).',
        ],
      },
      {
        t: 'Le voyage organisé de septembre et la valise qui revient',
        paras: [
          'Les enfants sont élevés, les hôtels sont moins chers, l’autocar part à six heures du matin. Quatre villes en huit nuits, quatre chambres, une valise ouverte chaque soir. Les plus de 65 ans sont nettement plus présents dans la commune qu’en 2012, et une partie d’entre eux prend la route quand les autres reprennent l’école.',
          'En chambre d’hôtel, gardez un rite de couple. L’un pose la valise dans la baignoire ou sur le carrelage, l’autre tire le drap du dessous au niveau de l’oreiller et regarde la couture. Trente secondes par lit. **Une chambre qui vous déplaît se change le soir de l’arrivée**, pas le lendemain matin. Gardez votre pyjama dans un sachet fermé pendant la journée.',
          'Au retour, évitez de monter les bagages à l’étage par fierté ou par habitude. Le garage carrelé ou la buanderie conviennent. Videz tout, lavez à 60 °C ce qui l’accepte, brossez les roulettes et les poches, puis laissez la valise ouverte quelques jours loin des chambres. Si un compagnon de voyage vous appelle parce qu’il a trouvé des traces, contrôlez votre lit le soir, sans céder à l’inquiétude. Les réflexes sur place sont décrits dans [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Mercredi chez les grands-parents : la chambre qui ne sert qu’un jour',
        paras: [
          'Ils arrivent à huit heures avec un cartable, un goûter et une peluche borgne. Ils font la sieste dans l’ancienne chambre de leur mère, sur son petit lit de jeune fille. Le soir, la porte se referme pour une semaine. Une pièce ainsi utilisée peut cacher un début d’infestation, car personne n’y passe assez de nuits pour se plaindre.',
          'Donnez à cette chambre un entretien léger mais régulier. Un drap uni, changé après chaque visite. Le dessus-de-lit au lavage chaud une fois par mois. Une peluche qui habite là en permanence, pour que l’autre reste chez elle ou voyage moins. **Après la sieste, un regard sur le drap** : c’est l’instant idéal, il fait jour et l’enfant raconte sa matinée.',
          'Entre générations, la parole doit circuler sans gêne. Si les parents ont un doute à la maison, qu’ils le disent au téléphone avant le mercredi. Vous pourrez laver la peluche, prévoir des vêtements de rechange sur place, et garder l’enfant comme d’habitude. À l’inverse, si vous découvrez une tache chez vous, prévenez-les tout de suite. Les deux logements seront inspectés, un seul sera peut-être traité, et la garde du mercredi ne sera pas suspendue pour longtemps.',
        ],
      },
      {
        t: 'Lit cabane, tête de lit en palettes : le bricolage qui dort avec nous',
        paras: [
          'Le garage clétien est un atelier. On y scie, on y ponce, et un samedi naît un lit cabane pour la cadette ou une tête de lit en bois de palette. L’idée est belle, le matériau gratuit. Il faut seulement se souvenir qu’une planche récupérée a déjà eu une vie, parfois dehors, parfois dans une chambre.',
          'Choisissez le bois au grand jour. Écartez les panneaux qui proviennent d’un lit, d’un sommier ou d’un canapé démonté, sauf si vous connaissez la maison d’où ils sortent. Sur les autres, brossez les fentes, inspectez les trous de clous, puis comblez-les avant de peindre. **Moins la structure a de creux, plus elle sera facile à surveiller.** Des vis apparentes valent mieux qu’un assemblage collé que l’on ne pourra plus ouvrir.',
          'Laissez aussi un espace entre la construction et le mur, de quoi passer la main. Le tissu tendu sur le toit de la cabane se décroche et se lave à 60 °C ; la guirlande tient par des crochets, non par des agrafes. Si une punaise de lit s’y installe un jour, tout reste accessible. Le traitement des punaises de lit se fait alors sur la structure montée, par le [froid de la neige carbonique](/services/cryogenie-punaises-de-lit), sans la démolir ni décevoir son architecte. Et la photo de l’atelier, avec les planches étalées, vous dira plus tard ce que contient chaque recoin.',
        ],
      },
      {
        t: 'Changer d’étage dans la même tour : un déménagement de quatre paliers',
        paras: [
          'Un enfant de plus, un genou qui fatigue, un logement qui se libère au troisième. Dans le parc social clétien, où l’on reste 15,7 ans en moyenne, on finit par changer d’appartement sans changer d’adresse. Pas de camion, pas de cartons solides : des bras, un diable et trente voyages d’ascenseur.',
          'Cette simplicité pousse à négliger l’essentiel. Un déménagement interne mérite les mêmes précautions qu’un départ pour Marseille. Avant le premier voyage, inspectez **votre ancien logement**, puis le nouveau pendant qu’il est vide. Emballez la literie dans une housse, même pour quatre étages : la cabine sert à tout l’immeuble. Et ne laissez pas un matelas « cinq minutes » sur le palier.',
          'Si l’appartement que vous quittez est atteint, dites-le au bailleur avant l’échange des clés. Le traitement des punaises de lit aura lieu dans les pièces encore meublées, ce qui permet de trouver le foyer. Emporter le lit d’abord et traiter ensuite reviendrait à ouvrir un second front à un autre étage. Le bailleur a la même raison que vous d’agir dans l’ordre, puisqu’il relouera le premier logement. Notez les dates, gardez une copie des échanges, et réclamez l’attestation : elle servira aux deux adresses.',
        ],
      },
      {
        t: 'Cabines d’essayage et fauteuils d’exposition : que craindre vraiment ?',
        paras: [
          'Avec ses zones commerciales, la ville attire des clients de tout le secteur. On essaie un manteau, on s’assoit dans dix canapés, on ressort avec un oreiller sous le bras. Certains s’inquiètent après une vidéo vue la veille, et inspectent leur manche dans le parking. Remettons les choses à leur taille.',
          'La punaise de lit recherche un endroit où quelqu’un dort, nuit après nuit. Un magasin fermé à vingt heures ne lui offre pas ce confort. Une rencontre reste concevable, comme dans tout lieu de passage ; elle n’a rien d’une règle. **Le meuble neuf, emballé, ne pose pas la même question que le retour sans carton** ou la bonne affaire de fin de série. Pour ces deux derniers, demandez d’où vient l’article et regardez les coutures avant de payer.',
          'Chez vous, accrochez le vêtement acheté, lavez-le selon son étiquette, déballez l’oreiller sur la table. Rien de plus. Gardez votre énergie pour les vraies brèches : un matelas récupéré, une nuit ailleurs, un proche déjà touché. L’Anses cite parmi les facteurs de risque les voyages, les meubles d’occasion, le logement partagé et la location. Les fauteuils rouges des salles obscures suscitent la même peur, et l’article [punaises de lit au cinéma](/blog/punaises-de-lit-cinema) y répond.',
        ],
      },
      {
        t: 'Par-dessus la haie : le dire aux voisins sans refroidir l’apéritif',
        paras: [
          'Dans une rue de pavillons, une camionnette inconnue se remarque. On vous demandera ce qu’il se passe, avec gentillesse, un sécateur à la main. Vous pouvez répondre « un problème d’eau » et passer une mauvaise soirée. Vous pouvez aussi dire la vérité en une phrase et changer de sujet.',
          'Essayez ceci : « Nous avons ramené des punaises de lit, c’est traité jeudi, vous avez dormi chez nous en mai, jetez un œil à votre lit. » La phrase est complète. Elle donne la cause probable, la date, et la seule action utile. **Elle ne demande pas pardon**, car il n’y a rien à pardonner : l’insecte s’installe chez des gens soigneux comme chez les autres.',
          'Réservez cette franchise à ceux que cela concerne. Les amis qui ont passé une nuit, la famille qui a prêté le lit pliant, la personne qui garde vos clés et arrose les plantes. Le reste de la rue n’a pas besoin d’un bulletin. Si vous préférez une arrivée sans publicité, demandez-nous un véhicule discret au moment du rendez-vous. Quand tout sera terminé, rendez le lit pliant avec un mot : contrôlé, lavé, rien à signaler. Voilà une haie bien entretenue des deux côtés.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit aux Clayes-sous-Bois, exemple type planche après planche',
    intro: 'Imaginons un pavillon où vivent un couple et deux filles. Le lit cabane de la cadette, fabriqué au printemps avec du bois récupéré, vient de livrer trois insectes et une rangée de points noirs.',
    etapes: [
      { t: 'La brèche', x: 'Le père envoie ses clichés par WhatsApp. Au 07 68 07 72 19, nous lui demandons l’origine des planches et la liste des autres lits de la maison.' },
      { t: 'Le plan', x: 'Un devis gratuit, écrit, porte sur la chambre de la cadette et prévoit l’inspection des trois autres couchages. Il est validé avant que l’on fixe l’heure.' },
      { t: 'Le terrain', x: 'Tissu du toit et draps à 60 °C, jouets en bac fermé, tour du lit dégagé. La cabane reste debout, malgré l’envie de la mettre dehors.' },
      { t: 'La pose', x: 'La neige carbonique est appliquée dans les fentes des planches et sur le matelas, la vapeur au bas des murs. Le lit de l’aînée, voisin de la cloison, est contrôlé puis épargné.' },
      { t: 'La reprise', x: 'Dix à quinze jours après, second passage. Les œufs qui restaient ont éclos ; les jeunes larves sont traitées avant de pouvoir pondre à leur tour.' },
      { t: 'L’entretien', x: 'La famille reçoit son attestation. Elle regarde les lattes chaque semaine pendant un mois, puis oublie. La garantie, elle, veille durant un an.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit aux Clayes-sous-Bois : six barreaux qu’une entreprise solide ne saute pas',
    intro: 'Une échelle tient par ses barreaux. Même quand l’urgence vous pousse, montez-les dans l’ordre avec chaque société de désinsectisation que vous contactez, la nôtre au même titre que les autres.',
    criteres: [
      { t: 'Premier barreau : l’identification', x: 'Avant de vendre, on regarde. Une photo doit être demandée et commentée. Si l’insecte n’est pas une punaise de lit, on vous le dit et l’affaire s’arrête.' },
      { t: 'Deuxième barreau : le devis', x: 'Écrit et gratuit, il annonce la somme due. Le nôtre débute à **290 € TTC** pour un studio ou un T1 ; un pavillon est chiffré selon ses chambres.' },
      { t: 'Troisième barreau : la qualification', x: 'Demandez à voir le **Certibiocide** du technicien. Un exterminateur habitué à la question l’a dans sa sacoche.' },
      { t: 'Quatrième barreau : l’accord sur la méthode', x: 'Bois peint, matelas en mousse, tapis de laine : vous savez ce qui sera utilisé sur chacun, et pourquoi un insecticide est ou n’est pas nécessaire.' },
      { t: 'Cinquième barreau : la seconde visite', x: 'Datée, comprise, placée dix à quinze jours après la première. Un seul passage laisserait les œufs décider de la suite.' },
      { t: 'Sixième barreau : la trace écrite', x: 'Attestation et garantie d’un an, avec le nom des pièces. En cas de vente ou de départ, vous n’aurez rien à reconstituer.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit préfèrent-elles les sommiers à lattes ?', a: 'Elles s’installent dans tout couchage qui offre des fentes proches du dormeur. Le sommier à lattes en possède plusieurs : embouts, traverse, coins du cadre. Il présente cependant un avantage sur un modèle tapissé, car tout s’y inspecte à l’œil nu. Éclairez-le par-dessous une fois par mois, surtout après un voyage ou une visite, et gardez l’espace libre sous le lit.' },
    { q: 'Peut-on fabriquer un lit avec des palettes sans attirer les punaises ?', a: 'Oui, si le bois ne vient pas d’une chambre infestée. Le matériau n’attire pas l’insecte par lui-même ; ses fentes lui offrent simplement des cachettes. Contrôlez chaque planche en plein jour, comblez les trous et préférez des vis accessibles. Évitez le bois issu d’un ancien lit dont l’histoire est inconnue. Une housse intégrale sur le matelas simplifiera la surveillance.' },
    { q: 'Risque-t-on des punaises de lit en essayant des vêtements en magasin ?', a: 'Le risque est faible, car personne ne dort dans une cabine. Une présence passagère n’est pas impossible, mais elle ne justifie pas de renoncer à vos achats. Accrochez vos affaires plutôt que de les poser sur le tabouret, puis lavez le vêtement neuf selon son étiquette. Soyez bien plus attentif à un meuble d’occasion ou à un matelas de seconde main.' },
    { q: 'Je change d’appartement dans la même tour : que vérifier ?', a: 'Inspectez les deux logements. Dans l’ancien, contrôlez les lits avant de les démonter ; dans le nouveau, regardez les plinthes et les placards vides. Transportez matelas et sommier sous housse fermée. Si vous trouvez des traces, prévenez le bailleur avant de déplacer un seul meuble, afin que le traitement ait lieu dans l’appartement d’origine.' },
    { q: 'Les punaises de lit passent-elles d’un pavillon à l’autre par le jardin ?', a: 'Non, ce n’est pas leur façon de voyager. Elles vivent à l’intérieur, près des dormeurs, et se déplacent d’une maison à l’autre avec des bagages, des vêtements ou du mobilier. Entre maisons accolées, un mur partagé mérite une vérification si l’infestation est ancienne. Prévenez surtout les voisins qui ont dormi chez vous ou à qui vous avez prêté un couchage.' },
    { q: 'Peut-on garder ses petits-enfants quand on a des punaises de lit ?', a: 'Oui en journée, en évitant la sieste dans une chambre infestée. Laissez leur sac dans l’entrée, prévoyez une tenue de rechange et prévenez leurs parents. Pour les nuits, attendez la fin du second passage et le contrôle des couchages. Aucune maladie connue n’est transmise par cette espèce, d’après l’Anses, mais une peluche pourrait emporter un insecte.' },
  ],
}
export default plus
