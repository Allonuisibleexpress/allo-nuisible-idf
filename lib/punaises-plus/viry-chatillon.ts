import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91687',
  signes: {
    titre: 'Les six visages des punaises de lit, observés dans les chambres de Viry-Châtillon',
    intro: 'Regarder une chambre, c’est comme déchiffrer une partition : on suit les lignes. Celle du matelas d’abord, celle du sommier ensuite, celle de la plinthe pour finir. Notez tout ce qui s’en écarte.',
    items: [
      'Un ovale rayé de fins anneaux, brun roux, que l’on découvre en retournant le matelas. Dans un pavillon de **Port-Aviation**, éclairez aussi l’arrière du chevet et les pieds creux du lit.',
      'Des copies réduites, presque blondes, qui restent groupées. Elles évitent la lumière : allumez d’un coup, regardez dans la seconde, et photographiez avant qu’elles ne gagnent la couture.',
      'Un semis blanc, collé dans une fente à l’abri des frottements. Sur un lit coffre, ouvrez le caisson et inspectez les équerres une par une.',
      'Des ponctuations noires, sans traînée. Au **Plateau**, dans une chambre qui donne sur la gaine, cherchez-les au ras du sol autant que sur le lit.',
      'Des marques qui changent de place d’un matin à l’autre. Entourez-les au stylo : si de nouvelles apparaissent hors du cercle, la cause est toujours active.',
      'Une petite foule de tailles mélangées sous la même agrafe. C’est le cœur du problème. N’appuyez pas, n’aspirez pas, prévenez et laissez la pièce en l’état.',
    ],
  },
  chiffres: {
    titre: 'Bas-Viry et Plateau en chiffres : lire Viry-Châtillon avant de chercher les punaises de lit',
    intro: 'Moins de studios qu’il y a onze ans, davantage de personnes seules, et un ménage sur deux établi depuis plus de dix ans : la commune ne correspond à aucun cliché. Ses chiffres méritent donc une lecture lente.',
    lignes: [
      { i: 'Appartements', v: '10 443, soit 69,4 %', x: 'Près de sept logements sur dix. Le premier réflexe utile est de savoir qui vit de l’autre côté de la cloison.' },
      { i: 'Maisons', v: '4 396, soit 29,2 %', x: 'Des pavillons retouchés par chaque génération : une véranda ici, une chambre là, et des raccords partout.' },
      { i: 'Personnes seules', v: '4 897, soit 37,1 % des ménages', x: 'Elles étaient 4 199 en 2012. Pour elles, retourner un matelas devient une tâche à deux : appelez un ami.' },
      { i: 'Logements d’une pièce', v: '679, soit 5,2 %', x: 'Ils étaient 728 en 2012. On vit donc seul, ici, dans un deux ou trois-pièces, avec une chambre où personne d’autre n’entre.' },
      { i: 'Ancienneté des propriétaires', v: '19,3 ans en moyenne', x: 'Le temps de changer deux fois de literie, ou de ne pas l’avoir fait. L’âge du sommier est une bonne première question.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '6 534, soit 49,9 %', x: 'La moitié des foyers. Leur maison change par petites touches : un fauteuil, un tapis, un petit-enfant qui dort.' },
      { i: 'Logements de 1971 à 1990', v: '4 375, soit 33,5 %', x: 'Un tiers du parc, avec ses moquettes tendues, ses placards coulissants et ses faux plafonds de salle d’eau.' },
      { i: 'Logements vides loués par un bailleur social', v: '3 485, soit 26,6 %', x: 'Un logement sur quatre environ. Une demande écrite y déclenche un contrôle au-delà de votre porte.' },
      { i: 'Hôtels', v: '3 établissements, 166 chambres', x: 'Une capacité réelle pour la ville. Une chambre douteuse se ferme avant l’arrivée du client suivant.' },
    ],
    note: 'Sources Insee : recensement de 2023, rappel de 2012, hôtels au 1er janvier 2026. Rien, dans ces tableaux, n’indique où se trouvent les insectes. Ils disent comment les logements se remplissent, se partagent et se quittent.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Viry-Châtillon : le bon outil au bon endroit',
    intro: 'Une vapeur trop humide abîme un placage, un froid mal dirigé rate une fente. Le savoir-faire tient au choix de l’outil et à la vitesse du geste. Exemples par type de logement.',
    lignes: [
      { l: 'Appartement en étage au Plateau', risque: 'Gaine, moquette tendue, placard coulissant', methode: 'Protocole **mixte**, voisins immédiats contrôlés', preparer: 'Faire coulisser et bloquer les portes du placard' },
      { l: 'Pavillon de Port-Aviation avec extension', risque: 'Raccord entre ancien et neuf, chambre en mezzanine', methode: '**Vapeur sèche** aux jonctions, froid sur le couchage haut', preparer: 'Stabiliser l’échelle, dégager le dessous de la mezzanine' },
      { l: 'Maison de bourg du vieux Viry', risque: 'Escalier de bois, plancher, volets intérieurs', methode: 'Vapeur sur les bois, neige carbonique sur la literie', preparer: 'Vider le chevet, le laisser ouvert à sa place' },
      { l: 'Résidence des Coteaux de l’Orge', risque: 'Canapé d’angle, tête de lit, cloison mitoyenne', methode: 'Cryogénie sur les tissus, plinthes à la vapeur', preparer: 'Écarter le canapé d’une largeur de main' },
      { l: 'Logement à remettre en location', risque: 'Fissures, prises, placards vides', methode: 'Inspection logement nu, traitement avant la remise des clés', preparer: 'Laisser électricité et eau en service' },
      { l: 'Maison de bord de fleuve à Châtillon', risque: 'Lambris, literie de réserve, plancher ancien', methode: 'Chaleur sèche à faible débit, froid sur les textiles', preparer: 'Aérer les pièces, sortir la literie de réserve de l’armoire' },
    ],
    fin: 'La méthode définitive se décide après inspection, pas dans un tableau. En revanche, le prix se prépare dès maintenant : une photo du lit, le nombre de pièces, votre étage. Tout ce qui entre dans le calcul figure sur [la page des tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Du lac au Plateau : le guide castelvirois pour débusquer les punaises de lit et passer à autre chose',
    intro: 'Un étui de violon, un voisin qui dit non, un diagnostic d’acariens un peu rapide. Voici huit cas concrets, dont certains ne figurent dans aucun manuel.',
    blocs: [
      {
        t: 'L’étui du violon : un bagage que l’on ne vide jamais',
        paras: [
          'Doublure de velours, compartiments à colophane, couverture pour l’archet : un étui d’instrument est une petite valise, transportée deux fois par semaine et posée au retour sur le lit. Les familles de jeunes musiciens connaissent la scène. L’insecte n’a rien contre la musique, et il aime les replis.',
          'Sortez l’instrument, rangez-le en lieu sûr, puis examinez l’étui à vide. Passez un pinceau doux sous les rubans, soulevez le petit coffre à accessoires, regardez la jonction entre la mousse et le velours. N’y vaporisez **aucun produit**, qui attaquerait le vernis ou les colles. Et ne placez pas l’étui au congélateur avec le violon dedans, même un jour de grande inquiétude. Si le doute persiste, parlez-en à un luthier avant tout traitement.',
          'Ensuite, changez l’adresse de l’étui. Un support mural, une chaise dédiée, le dessus d’un buffet : tout sauf la couette et le sol de la chambre. Entre deux cours, un sac extérieur lavable le protège des bancs et des vestiaires. Pour une guitare, une clarinette ou un accordéon, le principe reste le même. Un quart d’heure par trimestre, et la seule chose qui dérangera la nuit sera la gamme de do.',
        ],
      },
      {
        t: '« Ce sont des acariens » : quand le premier diagnostic brouille la suite',
        paras: [
          'On se gratte, on tousse un peu, quelqu’un prononce le mot acariens et l’on commande une housse. Trois mois plus tard, on se gratte toujours. Les deux problèmes habitent le même matelas, ils n’ont ni la même taille ni les mêmes effets. L’acarien est invisible à l’œil nu et ne pique pas ; il provoque des allergies. La punaise de lit se voit, se nourrit de sang et laisse des taches.',
          'La question à se poser est donc simple : y a-t-il **quelque chose à voir** ? Des points noirs, des peaux, un insecte orientent vers la punaise. Un nez bouché au réveil sans aucune trace dans le lit fait plutôt penser aux acariens. Rien n’empêche de cumuler ; dans ce cas, commencez par les punaises, car elles s’étendent, tandis que la gestion des acariens se fait dans la durée.',
          'Demandez au médecin ce qu’il pense de la peau, au technicien ce qu’il pense du lit. Chacun son terrain. Nous avons comparé les deux dans [acariens ou punaises de lit](/blog/acariens-ou-punaises-de-lit), et une page est consacrée aux [acariens à Viry-Châtillon](/acariens/viry-chatillon). En une demi-heure de lecture et un tour de matelas, vous saurez quelle porte pousser, sans acheter de housse au hasard.',
        ],
      },
      {
        t: 'Des piqûres, pas une trace : que faire quand le lit ne dit rien',
        paras: [
          'Vous avez tout retourné et rien trouvé. Trois explications restent sur la table. L’infestation est très jeune, avec deux ou trois insectes habiles. Elle se cache ailleurs que dans le lit. Ou ce n’est pas elle. Relisez d’abord [comment savoir si l’on en a](/blog/comment-savoir-si-on-a-des-punaises-de-lit). Aucune de ces pistes ne justifie un traitement à l’aveugle, qui coûterait de l’argent sans rien prouver.',
          'Mettez en place une surveillance propre. Un drap uni, clair, changé chaque semaine ; les pieds du lit isolés du mur ; une lampe et un carnet à portée de main. Réveillez-vous une fois vers quatre heures, si vous en avez le courage, et allumez aussitôt. Pendant ces quelques jours, regardez aussi **le fauteuil où vous vous assoupissez** devant un film. On oublie qu’il s’agit d’un second lit.',
          'Si les marques continuent sans preuve, la détection canine, proposée sur devis, peut départager. Un chien formé signale une odeur là où l’œil s’arrête à une plinthe. Sa réponse demande ensuite une vérification humaine. Consultez également un médecin, car plusieurs affections de la peau miment des piqûres. L’article sur [la détection canine](/blog/detection-canine-punaises-de-lit) précise dans quels cas elle rend service, et dans quels cas une photo suffit.',
        ],
      },
      {
        t: 'Port-Aviation : la maison agrandie et ses coutures cachées',
        paras: [
          'Un pavillon de l’entre-deux-guerres, puis une cuisine poussée vers le jardin, une chambre sur le garage, une mezzanine pour le petit dernier. Chaque agrandissement a posé un mur contre un autre. Sous la baguette ou derrière l’enduit, il reste une couture. Elle n’attire pas l’insecte, mais elle peut l’abriter si l’on dort tout près.',
          'Dressez l’inventaire de ces raccords dans les seules pièces à coucher. Posez la main : un filet d’air, un jour, une baguette qui bouge. Notez-les sur un plan dessiné à main levée, avec l’emplacement des lits. Ce dessin nous fait gagner un temps réel, car nous savons **où la vapeur doit ralentir**. Pensez à la mezzanine, dont l’échelle et les vis d’assemblage sont rarement regardées.',
          'Ne vous lancez pas dans une rénovation générale pour deux punaises. L’ordre raisonnable est le suivant : inspection, premier passage, second passage, puis menuiserie. Les baguettes se recollent en une matinée, une fois le traitement des punaises de lit terminé. Et la prochaine fois que vous agrandirez, demandez à l’artisan un joint souple au raccord des planchers. C’est un détail à quelques minutes de travail qui vous rendra service contre bien d’autres visiteurs que celui-ci.',
        ],
      },
      {
        t: 'Vous louez votre ancien appartement : l’entre-deux est votre meilleur allié',
        paras: [
          'Un locataire part un samedi, le suivant arrive le premier du mois. Dans l’intervalle, le logement est nu. Aucune armoire, aucun rideau, la lumière jusque dans les angles. Vous ne retrouverez pas ces conditions avant des années. Consacrez-y une heure, au lieu de foncer sur la peinture.',
          'Suivez les plinthes de la chambre, puis celles du séjour. Regardez l’arrière des portes de placard, les rails, les caches de prises, le dessous des tablettes de fenêtre. Si vous louez meublé, démontez le lit. Une trace ancienne n’est pas un drame : elle vous évite de **signer un bail sur un problème**. Un traitement des punaises de lit se fait alors sans bousculer personne, et l’attestation datée rejoint le dossier remis à l’occupant.',
          'Rappelez-vous que la loi du 6 juillet 1989 impose un logement exempt de nuisibles, et que votre locataire vous écrira à la première piqûre. Répondez dans la journée, demandez une photo, proposez une date. Un bailleur réactif limite l’affaire à une chambre et garde une bonne relation. Celui qui discute l’origine de l’insecte pendant un mois finit avec un appartement entier à traiter, et un courrier recommandé dans sa boîte.',
        ],
      },
      {
        t: 'Il ne veut pas ouvrir : dialoguer avec un voisin réticent',
        paras: [
          'Vous avez frappé, laissé un mot, tenté l’ascenseur. La réponse ne varie pas : « Je n’ai rien chez moi. » Derrière cette phrase, il y a rarement de la mauvaise volonté. Il y a la peur d’être jugé, un logement encombré, un souvenir de visite désagréable, ou la crainte d’une facture.',
          'Répondez à la crainte, pas à la phrase. Dites que la visite consiste à regarder un lit, que nul ne photographiera son salon, que l’on peut venir un soir ou un samedi. Si l’immeuble appartient à un bailleur, précisez que la demande passe par lui. Offrez-lui **le choix entre deux dates plutôt qu’entre oui et non** ; la conversation change aussitôt de ton. Un voisin commun, apprécié de tous, réussit parfois là où trois courriers ont échoué.',
          'Et s’il refuse encore ? Lancez le traitement des punaises de lit chez vous, sans attendre. Signalez le refus par écrit au gestionnaire, qui dispose de moyens que vous n’avez pas. Nous porterons une attention particulière au mur commun lors des deux visites. Restez cordial, votre meilleure chance se trouve là : le jour où il se grattera, c’est à vous qu’il viendra parler, et il se souviendra que vous n’avez pas haussé la voix.',
        ],
      },
      {
        t: 'S’il faut vraiment jeter : sortir un meuble sans semer d’insectes',
        paras: [
          'Commençons par le doute : on jette trop tôt, sous le coup de la colère. Un matelas de deux ans, un canapé solide peuvent être traités, comme l’explique [cette page sur le canapé](/blog/punaises-de-lit-canape). Attendez l’avis du technicien. Mais un sommier éventré, une banquette dont la mousse s’effrite n’ont plus grand-chose à offrir, sinon des cachettes. Là, l’abandon est raisonnable, à condition de le faire proprement.',
          'Emballez dans la chambre. Film étirable, deux tours, ruban sur chaque ouverture, puis seulement le couloir. Inscrivez **« punaises, ne pas récupérer »** au gros feutre sur les deux faces et rendez l’objet inutilisable, une latte sciée ou un tissu tranché. Ce geste paraît brutal ; il protège celui qui passerait tenter sa chance à la nuit tombée. Renseignez-vous ensuite sur le dépôt : un rendez-vous d’enlèvement ou un passage en déchèterie vaut mieux qu’un trottoir.',
          'Ne laissez pas de vide trop vite. Un matelas neuf livré dans une chambre encore infestée connaîtra le sort du précédent. Patientez jusqu’au second passage, dormez sur l’ancien ou sur un couchage que nous aurons contrôlé, et commandez ensuite l’esprit tranquille. La dépense la plus utile n’est pas toujours celle à laquelle on pense à trois heures du matin.',
        ],
      },
      {
        t: 'Seul dans un trois-pièces : le coup de main d’un ami vaut une expertise',
        paras: [
          'On compte 4 897 ménages d’une personne à Viry-Châtillon. Combien de matelas n’ont pas été retournés depuis l’emménagement, faute de bras ? Un modèle à deux places pèse lourd et glisse des mains. Demander de l’aide semble excessif pour une simple rougeur ; c’est pourtant ce qui sépare une semaine de doute d’un après-midi de vérité.',
          'Invitez quelqu’un pour un café, et annoncez la couleur : on soulève le matelas, on regarde, on le repose. L’un tient, l’autre éclaire. Un regard neuf remarque ce que l’habitude efface, **une ligne sombre sur le bois, un fil tiré, une peau transparente**. Rassurez votre visiteur : regarder un lit pendant cinq minutes ne l’expose pas. Il laisse sa veste à l’entrée et ne s’assoit pas sur le couvre-lit.',
          'Si vous n’avez personne à portée de téléphone, envoyez-nous simplement des images prises à bout de bras. Un exterminateur habitué lit une photo floue mieux que vous ne le pensez. Le jour de l’intervention, le technicien s’occupe de la literie, et vous n’avez à déplacer aucun meuble lourd. La solitude rend l’insecte plus envahissant dans la tête que dans la chambre ; en parler suffit parfois à remettre les proportions en place.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Viry-Châtillon : un exemple type au Plateau, chez une personne qui vit seule',
    intro: 'Imaginons un locataire de soixante ans, trois pièces, huitième étage. Il dort mal depuis un mois et soupçonnait des acariens.',
    etapes: [
      { t: 'Le matelas se soulève', x: 'Un ami tient le bord, il éclaire. Une rangée de points noirs court sur le sommier. Deux photos partent, l’une nette, l’autre moins. Les deux nous servent.' },
      { t: 'Le courrier s’écrit', x: 'Il joint notre devis gratuit à sa lettre au bailleur. Celui-ci donne son accord et propose le contrôle de l’appartement du dessous.' },
      { t: 'Le voisin accepte', x: 'Après une hésitation, le locataire du septième choisit entre deux dates. Son lit sera regardé en dix minutes, à la suite du premier logement.' },
      { t: 'La première séance se déroule', x: 'Sommier et fauteuil de lecture traités par le froid, plinthes à la vapeur, prise du chevet examinée. Le septième étage n’a rien.' },
      { t: 'Le sommeil revient par étapes', x: 'Il reste dans sa chambre et note ses nuits. Le retour est fixé dix à quinze jours plus tard, un samedi, au même tarif.' },
      { t: 'La dernière page se tourne', x: 'Second passage, attestation transmise au bailleur, un an de garantie. Le matelas est resté, la housse contre les acariens a trouvé son utilité.' },
    ],
  },
  choisir: {
    titre: 'À Viry-Châtillon, six bons signes chez une entreprise qui traite les punaises de lit',
    intro: 'On parle toujours des signaux d’alerte. Retenons plutôt les signes encourageants, ceux qui permettent de dire oui sans se forcer.',
    criteres: [
      { t: 'Elle commence par douter', x: 'Elle veut être sûre de l’insecte, demande une image et vous oriente ailleurs s’il s’agit d’acariens ou d’une allergie.' },
      { t: 'Elle donne un repère de prix', x: 'Vous savez dès l’appel qu’un studio ou un T1 démarre à **290 € TTC**, et que le reste fait l’objet d’un devis gratuit.' },
      { t: 'Elle parle du retour avant l’aller', x: 'Dix à quinze jours séparent les deux séances. Quand la seconde est comprise dans le prix, l’entreprise a intérêt à réussir la première.' },
      { t: 'Elle montre patte blanche', x: 'Technicien titulaire du **Certibiocide**, nom de l’entreprise sur le devis, coordonnées complètes. Rien qu’il faille aller chercher.' },
      { t: 'Elle s’adapte à votre dos', x: 'Aucun meuble lourd à déplacer, une liste courte, des horaires en soirée ou le week-end sans majoration.' },
      { t: 'Elle pense déjà à la suite', x: 'Une société de désinsectisation sérieuse remet une attestation et garantit son travail un an. Elle vous dit aussi quoi surveiller ensuite.' },
    ],
  },
  faq: [
    { q: 'Acariens ou punaises de lit : comment savoir ce que j’ai à Viry-Châtillon ?', a: 'Cherchez une trace visible. L’acarien ne se voit pas à l’œil nu et ne pique pas, il déclenche surtout des allergies. La punaise de lit mesure 5 à 7 mm à l’âge adulte et laisse des points noirs, des peaux et des boutons. Une photo des coutures du matelas suffit en général à trancher.' },
    { q: 'Que faire si mon voisin refuse le contrôle de son appartement ?', a: 'Faites traiter le vôtre sans attendre et prévenez le bailleur ou le syndic par écrit. Lui seul peut organiser une visite avec l’accord de l’occupant ou engager une démarche. De votre côté, proposez deux dates, expliquez que l’on regarde uniquement le lit. Nous insisterons sur le mur commun pendant les deux passages.' },
    { q: 'Un étui d’instrument de musique peut-il transporter des punaises de lit ?', a: 'Oui, comme un petit bagage garni de tissu. Sortez l’instrument, inspectez la doublure et les compartiments à la lampe, puis aspirez doucement avec un embout fin. N’utilisez ni aérosol, ni vapeur, ni congélateur sur l’instrument. Prenez l’habitude de poser l’étui sur une chaise ou un support, jamais sur le lit.' },
    { q: 'Peut-on être piqué sans trouver aucune punaise ?', a: 'Oui, surtout au début, quand elles ne sont que quelques-unes. Changez le drap pour un modèle clair, éclairez les coutures plusieurs matins de suite et contrôlez aussi le fauteuil où vous vous endormez. Sans preuve après deux semaines, une détection canine sur devis ou un avis médical permettra d’avancer sans traiter au hasard.' },
    { q: 'Comment se débarrasser d’un matelas infesté sans contaminer l’immeuble ?', a: 'Emballez-le entièrement dans la chambre, sous film ou housse fermée, avant de franchir la porte. Marquez-le comme infesté et rendez-le inutilisable. Demandez ensuite à votre commune les modalités d’enlèvement ou de dépôt. Vérifiez d’abord auprès de nous qu’il faut le jeter : la cryogénie et la vapeur permettent de conserver des matelas en bon état.' },
    { q: 'Puis-je obtenir une intervention en urgence si je vis seul et que je suis âgé ?', a: 'Oui, dites-le dès l’appel au 07 68 07 72 19 : nous en tenons compte pour fixer le créneau et réduire votre préparation. Le technicien soulève la literie lui-même. Demandez à un proche d’être joignable ce jour-là, et signalez vos traitements ou une assistance respiratoire. Le tarif ne change ni le soir, ni le dimanche.' },
  ],
}
export default plus
