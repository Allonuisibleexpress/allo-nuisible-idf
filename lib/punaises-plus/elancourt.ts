import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78208',
  signes: {
    titre: 'Punaises de lit à Élancourt : prendre de la hauteur, puis se pencher sur six indices',
    intro: 'Du sommet de la colline, on voit toute la ville. Pour une punaise, il faut faire l’inverse : s’agenouiller, coller la joue au matelas et suivre les coutures. Six arrêts sont prévus sur le parcours.',
    items: [
      'Arrêt n° 1, l’adulte. Il ressemble à une lentille brune qui aurait des pattes. Dans une maison mitoyenne des **Réaux**, dirigez la lampe vers le pan de mur que vous partagez avec le voisin.',
      'Arrêt n° 2, les larves. Il leur faut un repas avant chaque mue : plusieurs tailles réunies signifient que quelqu’un dort là depuis un moment.',
      'Arrêt n° 3, les œufs. Sous un lit en hauteur, allongez-vous sur le dos et regardez les trous de fixation. Le blanc se détache bien sur un bois foncé, mal sur un bois clair.',
      'Arrêt n° 4, les taches. Au **village**, une poutre peinte ou une plinthe en bois brut peut en porter depuis longtemps ; passez un doigt humide pour voir si la marque se dissout.',
      'Arrêt n° 5, la peau. Une personne marque dès le lendemain, une autre jamais. Dans un couple, le partenaire « épargné » dort peut-être simplement sans réagir.',
      'Arrêt n° 6, le campement : tout ce qui précède, au même endroit. À ce stade, on redescend, on ferme la porte de la chambre et on nous envoie la photo.',
    ],
  },
  chiffres: {
    titre: 'Élancourt en neuf altitudes : les chiffres du logement utiles contre les punaises de lit',
    intro: 'En 1968, la commune comptait 240 logements. Elle en compte aujourd’hui 12 100. Cette croissance éclair a produit des quartiers entiers du même âge, et une population qui vieillit avec ses maisons.',
    lignes: [
      { i: 'Logements bâtis de 1971 à 1990', v: '6 272, soit 55,3 %', x: 'Plus d’un logement sur deux. Lambris, dalles de sol collées, placards bas : des intérieurs refaits par endroits, d’origine ailleurs.' },
      { i: 'Personnes vivant seules', v: '4 366, soit 38,2 % des ménages', x: 'Elles étaient 2 935 en 2012. Une hausse nette, qui veut dire davantage de premiers équipements et de meubles repris.' },
      { i: 'Propriétaires', v: '7 294 ménages, soit 64,0 %', x: 'Celui qui décide est celui qui dort sur place. Le devis se discute directement, sans intermédiaire.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '16,4 ans', x: 'Les travaux se sont faits par étapes. Chaque doublage de mur ajouté au fil des ans crée un vide derrière lui.' },
      { i: 'Ancienneté moyenne en HLM', v: '14,8 ans', x: 'Des voisins de longue date, donc faciles à joindre : un atout quand il faut contrôler un palier entier.' },
      { i: 'Logements d’une pièce', v: '1 045, soit 9,2 %', x: 'Ils étaient 711 en 2017. La cuisine, le lit et l’armoire s’y tiennent la main ; tout passe à l’inspection.' },
      { i: 'Maisons', v: '3 916, soit 32,4 %', x: 'Isolées ou en bande. Dans le second cas, on compte aussi les murs, pas seulement les pièces.' },
      { i: 'Jeunes de 15 à 24 ans', v: '3 571, soit 13,5 % des habitants', x: 'Lits mezzanine, sacs de sport, week-ends chez les amis : leurs chambres demandent un regard régulier.' },
      { i: 'Hôtel', v: '1 hôtel, 70 chambres', x: 'Un unique établissement, où un court séjour peut côtoyer une attente de logement plus longue.' },
    ],
    note: 'Tous ces nombres viennent de l’Insee (recensement de 2023, avec les valeurs de 2012 et 2017 quand elles sont citées ; hôtel au 1er janvier 2026). Ils parlent de murs et d’habitants. Aucun ne signifie que votre rue est touchée.',
  },
  logements: {
    titre: 'Quel traitement des punaises de lit choisir, du vieux village au plateau d’Élancourt ?',
    intro: 'Le relief de la commune se retrouve dans ses logements. En bas, la pierre et le bois ; en haut, le béton, le placoplâtre et les rangées de maisons. Le matériel suit.',
    lignes: [
      { l: 'Maison en bande du plateau', risque: 'Chambres dos à dos, escalier central, combles perdus', methode: '**Neige carbonique** sur les lits, vapeur sur les deux murs partagés', preparer: 'Prévenir à gauche et à droite' },
      { l: 'Meulière d’Élancourt Village', risque: 'Solives, plancher, volets intérieurs', methode: '**Vapeur sèche** à allure lente, froid sur les textiles', preparer: 'Déposer les voilages dans un sac fermé' },
      { l: 'Appartement des Sept-Mares ou de la Villeparc', risque: 'Colonne, faux plafond du couloir, chambres', methode: 'Protocole **mixte** si la colonie est ancienne', preparer: 'Repérer les logements de la même colonne' },
      { l: 'Chambre d’adolescent avec lit mezzanine', risque: 'Vis, échelle, panneau mural, lattes', methode: 'Froid sur la structure, montée et descente, sans démontage', preparer: 'Vider le bureau placé dessous' },
      { l: 'Studio d’une personne qui vient de s’installer', risque: 'Meubles repris, matelas au sol, cartons', methode: 'Cryogénie de la literie, inspection de chaque meuble d’occasion', preparer: 'Dire d’où vient chaque pièce' },
      { l: 'Logement récent de la Clef de Saint-Pierre', risque: 'Tête de lit fixée, fentes de plinthes, dressing', methode: 'Vapeur fine en périphérie, froid sur le lit', preparer: 'Baisser la barre du dressing la plus proche du lit' },
    ],
    fin: 'Prix de départ : 290 € TTC en studio ou en T1. Pour les autres logements, comptez un message, quelques photos et un devis gratuit. Rien ne vous engage avant votre signature.',
  },
  guide: {
    titre: 'Rangées, mezzanines, horaires de nuit : le topo élancourtois contre les punaises de lit',
    intro: 'Sept passages délicats dans la vie d’un foyer du plateau ou de la vallée. À chaque fois, une prise solide pour ne pas glisser.',
    blocs: [
      {
        t: 'Une rangée de maisons est un immeuble couché',
        paras: [
          'Quand on habite une maison en bande, on a une porte à soi, un escalier à soi, un carré de jardin. On oublie que l’on a aussi deux voisins de lit. Couchez mentalement un immeuble sur le côté : les paliers disparaissent, mais les murs communs restent. Le voisin du dessus est devenu celui de gauche. Si la vôtre se trouve au bout de la rangée, vous n’en avez qu’un seul à prévenir, et c’est déjà une bonne nouvelle.',
          'Cette image change l’organisation. En copropriété, on alerte un syndic ; ici, personne ne centralise. **Prenez donc l’initiative, sans attendre qu’un autre le fasse.** Allez voir les deux maisons mitoyennes avec une photo de l’insecte sur votre téléphone. Demandez dans quelle pièce se trouve leur lit et contre quel mur. En deux minutes, vous savez si la question les concerne ou si leur chambre donne de l’autre côté.',
          'Si l’inspection montre un foyer unique, loin des murs partagés, la rangée peut dormir tranquille. Si les traces longent la cloison, proposez des visites le même jour ou la même semaine. Chacun signe son propre devis, chacun reçoit son attestation. Pensez enfin aux prêts entre voisins : le lit parapluie, l’escabeau garni de tissu, la banquette pour la communion passent par les jardins bien plus vite qu’un insecte par un mur. Aussi longtemps qu’un doute subsiste, laissez ces objets chez celui qui les a.',
        ],
      },
      {
        t: 'Se séparer et partager les meubles : deux logements à surveiller',
        paras: [
          'Le nombre de personnes seules a fortement augmenté dans la commune. Derrière ces chiffres, il y a des étudiants, des veuves, et aussi des couples qui se séparent. Une maison du plateau se vide alors en deux moitiés. Le lit part d’un côté, le canapé de l’autre, et chacun emporte un peu de ce qui se trouvait dans la chambre.',
          'Si des piqûres ont eu lieu pendant la vie commune, dites-le **avant** le partage, même quand la conversation est difficile. Traiter une chambre avant le départ du camion évite d’en traiter deux après. À défaut, rédigez au moins une liste : tel meuble est allé à telle adresse, à telle date. Ce papier sans charge affective permet au technicien de comprendre deux foyers comme un seul.',
          'Dans le nouveau logement, on dort au début sur un matelas posé au sol, entouré de cartons. C’est la configuration la moins commode à surveiller, car les bords touchent la plinthe. Surélevez-le dès que possible sur un cadre à pieds, même simple. Achetez une [housse claire](/blog/housse-anti-punaises-de-lit) avant d’acheter des rideaux. Et n’acceptez pas trop vite les dons de l’entourage, qui voudra bien faire : une chaise se regarde en deux minutes, un canapé demande plus de temps que vous n’en avez en ce moment. Remettez cette décision à plus tard, elle ne presse pas.',
        ],
      },
      {
        t: 'Le lit mezzanine, sommet de la chambre et angle mort de la famille',
        paras: [
          'Il a libéré de la place pour un bureau et il plaît aux adolescents. Il a aussi un défaut : aucun adulte n’y monte. On change les draps à bout de bras, depuis l’échelle, sans jamais voir le fond du matelas ni la face intérieure de la barrière. Une petite colonie peut y passer un trimestre dans la plus grande discrétion.',
          'Fixez un rendez-vous par saison. Grimpez, retirez tout le couchage, éclairez les lattes par au-dessus puis par en dessous. Arrêtez-vous sur chaque vis, chaque bouchon de plastique, et sur le contact avec le mur. Regardez également les affiches : leur bord inférieur, tout près de l’oreiller, forme une fente à la bonne dimension. Les autres recoins à connaître sont décrits dans [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit). **Confiez la lampe à l’adolescent**, il a l’œil et la souplesse.',
          'En cas de découverte, ne démontez rien. Un lit mezzanine démonté fait descendre l’insecte à hauteur du bureau, du tapis et de la penderie. Nous le traitons debout, montant après montant, en insistant sur les assemblages. L’adolescent garde son lit et n’a pas à migrer dans la chambre de son frère, ce qui tomberait mal pour la suite. Pour lui expliquer ce qui se passe entre les deux visites, montrez-lui le [cycle de vie de l’insecte](/blog/cycle-de-vie-punaise-de-lit) ; les plus réticents deviennent alors d’excellents observateurs.',
        ],
      },
      {
        t: 'Lambris, doublages, tête de lit maison : les travaux du dimanche des années 1980',
        paras: [
          'Une maison du plateau a rarement gardé son aspect d’origine. Un père bricoleur a posé du lambris dans la chambre du fond, un autre a doublé un mur froid, un troisième a construit une tête de lit avec étagères et spots intégrés. Ces ouvrages tiennent encore bon. Ils ont ajouté derrière eux une lame d’air que personne n’a revue depuis.',
          'Signalez-les-nous lors du premier contact, avec une photo. Pour un lambris, montrez la rencontre entre deux planches et la baguette du bas. Pour un doublage, indiquez les prises et les trous de cheville. Le technicien peut alors prévoir **le temps nécessaire et la bonne buse**, plutôt que de le découvrir le jour de sa venue. Notre page sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) montre comment elle suit une rainure.',
          'N’arrachez pas le bois dans un moment de colère. L’insecte n’occupe pas forcément toute la surface, et un mur mis à nu ne règle rien si le lit est atteint. Traitez d’abord, attendez le second passage, puis décidez en connaissance de cause. Si vous comptez refaire la pièce, choisissez un lit autoportant plutôt qu’une construction fixée au mur : on le déplace d’une main pour contrôler derrière. Entre les deux visites, évitez aussi le mastic et la peinture. Une fente bouchée trop tôt masque les traces dont nous avons besoin pour vérifier que tout est fini.',
        ],
      },
      {
        t: 'Travailler de nuit, dormir de jour : trouver le bon créneau',
        paras: [
          'Les zones d’activités du plateau emploient des équipes à horaires décalés. Prenons un technicien de maintenance qui rentre à six heures du matin et se couche volets fermés. Sa conjointe dort la nuit, lui le jour. Le lit n’est presque jamais vide, et chacun attribue à l’autre les taches qu’il découvre.',
          'Comparez vos observations par écrit, sur la même feuille, avec deux couleurs. L’insecte se nourrit d’ordinaire la nuit, mais une chambre obscure en permanence brouille les repères ; mieux vaut donc noter **le drap, pas l’heure**. Changez-le au moment où l’un remplace l’autre et regardez-le en pleine lumière, près de la fenêtre. Vous saurez vite si les traces apparaissent dans une période ou dans les deux.',
          'Pour l’intervention, dites-nous vos plages de sommeil dès la demande de devis. Un créneau de fin de journée, un samedi, un jour de repos compensateur : nous venons tous les jours, sans supplément le soir ni le week-end. Après un traitement par le froid ou la vapeur, la chambre reste utilisable ; si un insecticide est nécessaire dans une fente, le technicien vous indique combien de temps attendre avant de vous recoucher. Notez aussi la seconde date en tenant compte de votre rotation. Un planning d’équipe change, un passage prévu entre dix et quinze jours se déplace moins facilement. Dans l’urgence d’un lundi matin, un simple message suffit pour bloquer les deux.',
        ],
      },
      {
        t: 'Le sac de sport qui passe ses nuits sous le lit',
        paras: [
          'Entraînement le mercredi, match le samedi, tournoi à l’autre bout du pays au printemps. Dans une commune qui s’est dotée d’une colline pour courir et pédaler, le sac de sport fait partie du mobilier. Il voyage en car, s’entasse dans un vestiaire, dort parfois au pied d’un lit d’internat, puis retrouve sa place habituelle : sous celui de son propriétaire.',
          'Déménagez-le. Une patère dans l’entrée ou un crochet au garage suffisent. Après un déplacement **avec nuitée**, videz-le entièrement, retournez les poches et secouez-le au-dessus du carrelage. Les tenues partent au lavage à 60 °C si l’étiquette l’autorise. Les chaussures et les protections se regardent à la lampe, surtout les mousses et les bandes auto-agrippantes.',
          'Les déplacements d’une seule journée posent moins de questions, puisque l’insecte cherche des dormeurs et non des sportifs. Inutile donc d’imposer un protocole à toute l’équipe chaque samedi. En revanche, après un stage, un message de l’encadrant rend service à vingt familles d’un coup : « pensez à vérifier les sacs ». Si l’un des parents signale une découverte, pas de jugement sur la maison des uns ou des autres. L’Anses rappelle que la punaise de lit ne transmet pas de maladie connue, et sa présence ne dit rien de la propreté d’un foyer. Les [voies de contamination](/blog/comment-attrape-t-on-des-punaises-de-lit) sont plus banales qu’on ne le croit.',
        ],
      },
      {
        t: 'Attendre un logement à l’hôtel, puis s’installer enfin',
        paras: [
          'Une séparation, un sinistre, une mutation accélérée : il arrive que l’on passe plusieurs semaines dans une chambre d’hôtel avec un enfant et cinq sacs. Ces séjours n’ont pas le confort des vacances. On y cuisine peu, on y lave mal, et l’on garde tout à portée de main, donc sur les lits.',
          'Organisez la chambre en deux zones. Les lits et leurs draps d’un côté ; les sacs, fermés, de l’autre, sur une table ou contre la baignoire. Ne laissez dehors que le nécessaire du jour. **Une fois par semaine, faites le tour des matelas avec l’enfant**, comme un jeu de piste, en regardant les coins et la tête de lit. Le moindre point suspect se signale à la réception avec une photo.',
          'Le jour où l’on obtient enfin des clés, l’envie est grande de tout vider dans la nouvelle chambre. Accordez-vous une heure de patience. Lavez à 60 °C ce qui peut l’être, dans une laverie si besoin, et transportez le linge propre dans des sacs neufs. Inspectez les autres affaires dans la cuisine ou la salle de bains. Le premier soir, un matelas, des draps chauds et des murs nus suffisent. Le reste entrera au fil des jours, vérifié. Un traitement des punaises de lit dans un logement presque vide est aussi le plus simple à conduire, si jamais il devenait nécessaire. Pour l’hôtel, voyez [les bons réflexes sur place](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Élancourt, exemple type : les six paliers d’un traitement des punaises de lit',
    intro: 'Imaginons une maison en bande des Nouveaux Horizons. Une lycéenne dort en mezzanine, ses parents dans la chambre voisine, contre le mur des voisins.',
    etapes: [
      { t: 'Le camp de base', x: 'La lycéenne grimpe avec une lampe et photographie quatre insectes sur une latte. Le message part au 07 68 07 72 19 ; l’identification est confirmée et l’on demande une vue de la chambre des parents.' },
      { t: 'Premier palier : le chiffrage', x: 'Deux chambres, une mezzanine, un mur partagé. Le devis écrit et gratuit distingue ce qui sera traité de ce qui sera seulement contrôlé.' },
      { t: 'Deuxième palier : l’équipement', x: 'Literies à 60 °C, vêtements en sacs, bureau vidé. Les affiches restent accrochées, elles seront regardées sur place.' },
      { t: 'Troisième palier : la première visite', x: 'La mezzanine est traitée debout, par le froid, puis la vapeur suit la plinthe. Chez les parents, aucune trace. Les voisins ont inspecté leur côté.' },
      { t: 'Quatrième palier : le retour', x: 'Dix à quinze jours plus tard, le technicien remonte à l’échelle. Il élimine les larves nouvellement sorties et vérifie chaque assemblage.' },
      { t: 'Le sommet', x: 'L’attestation est remise, la garantie d’un an commence. La lycéenne garde la lampe et le rendez-vous de chaque saison.' },
    ],
  },
  choisir: {
    titre: 'S’encorder avec la bonne entreprise contre les punaises de lit à Élancourt : six points d’assurage',
    intro: 'Avant une ascension, on vérifie le matériel et le partenaire. Avant de confier votre maison à une société de désinsectisation, faites les mêmes vérifications, à voix haute s’il le faut.',
    criteres: [
      { t: 'Le premier contact', x: 'Vous a-t-on demandé une image, la disposition des lits et la présence de murs mitoyens ? Trois questions simples montrent que l’on s’intéresse à votre maison.' },
      { t: 'Le montant total', x: 'Il doit tenir sur une ligne et ne plus bouger. En studio ou en T1, nous partons de **290 € TTC** ; ailleurs, le devis fixe la somme avant la visite.' },
      { t: 'Le nombre de montées', x: 'Une seule intervention laisse passer les œufs à naître. Nos deux passages, espacés de dix à quinze jours, sont compris dès le départ.' },
      { t: 'Le matériel', x: 'Demandez à l’exterminateur s’il dispose du froid et de la vapeur en plus de l’insecticide. Avec une seule technique, on finit par l’utiliser partout.' },
      { t: 'La qualification', x: 'Le **Certibiocide** est exigé pour les insecticides professionnels. Demandez à voir celui de la personne présente, c’est lui qui vous intéresse.' },
      { t: 'La corde de rappel', x: 'Garantie d’un an et attestation, écrites et datées. En cas de réapparition dans une pièce traitée, ce sont elles qui vous permettent de nous faire revenir.' },
    ],
  },
  faq: [
    { q: 'Comment vérifier un lit mezzanine sans le démonter ?', a: 'Retirez le couchage, puis inspectez la structure en deux temps. D’abord d’en haut : bord du matelas, barrière, contact avec le mur. Ensuite d’en dessous, allongé sur le bureau ou au sol, avec une lampe dirigée vers les lattes et les vis. Terminez par l’échelle. Photographiez tout point noir et ne desserrez aucune fixation avant notre avis.' },
    { q: 'Nous nous séparons : qui doit faire traiter les meubles partagés ?', a: 'Le mieux est de traiter la chambre avant le partage, dans le logement d’origine, avec un seul devis. Si les meubles sont déjà partis, chaque adresse doit être inspectée. Échangez la liste de ce qui a été emporté et la date du départ. Le règlement entre vous relève de votre accord ; pour nous, l’essentiel est de voir les deux lits. Un traitement des punaises de lit mené d’un seul côté laisserait l’autre dans l’incertitude.' },
    { q: 'Du lambris au mur empêche-t-il d’éliminer les punaises de lit ?', a: 'Non, mais il demande plus de temps. Les rainures et la baguette basse sont suivies à la vapeur sèche, et un insecticide professionnel peut compléter dans les fentes si la colonie est ancienne. Inutile de tout déposer avant la visite. Envoyez-nous une photo du mur entier et une autre du raccord avec le sol, le devis en tiendra compte.' },
    { q: 'Je dors le jour : les punaises vont-elles changer leurs habitudes ?', a: 'Elles sont surtout actives la nuit, mais elles ont besoin d’un dormeur et peuvent sortir dans une chambre sombre. Ne vous fiez donc pas à l’heure des piqûres. Observez le drap après chaque période de sommeil et cherchez les traces dans la literie. Indiquez vos horaires en demandant le devis, nous adapterons le rendez-vous.' },
    { q: 'Le sac de sport de mon enfant peut-il rapporter des punaises ?', a: 'C’est possible après un stage ou un tournoi avec nuit sur place, si le lieu d’hébergement était infesté. Videz alors le sac sur un sol dur, lavez les tenues à 60 °C quand c’est autorisé et contrôlez les mousses. Pour un simple entraînement, le risque est faible. Dans tous les cas, rangez le sac ailleurs que sous le lit.' },
    { q: 'Doit-on prévenir toute la rue quand une maison en bande est touchée ?', a: 'Non, commencez par les deux maisons qui partagent un mur avec la vôtre. Elles seules ont un contact direct avec vos chambres. Si l’une d’elles trouve des traces, elle préviendra à son tour la suivante. Une annonce générale inquiète sans aider. Restez factuel : ce que vous avez vu, la date de la visite et un numéro où vous joindre.' },
  ],
}
export default plus
