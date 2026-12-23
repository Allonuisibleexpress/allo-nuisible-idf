import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93062',
  signes: {
    titre: 'Six traces de punaises de lit à reconnaître dans une maison ou un appartement du Raincy',
    intro: 'Une villa des allées cache mieux qu’elle ne montre : lits hauts, dossiers sculptés, tentures doublées. Avant de démonter quoi que ce soit, regardez. Voici à quoi ressemble chaque indice et où il aime se placer dans ces intérieurs.',
    items: [
      'Sans ailes, ovale, d’un brun d’acajou qui se confond avec un vieux bois ciré. Sur un lit ancien, éclairez les moulures du dossier et la mortaise où s’emboîte le longeron.',
      'Il existe cinq tailles avant l’adulte, de 1,5 à 4,5 mm. Un fauteuil crapaud ou une bergère en abrite plusieurs à la fois sous le galon qui borde l’assise.',
      'Blanc nacré, long d’un millimètre, l’œuf adhère au bois. Dans les villas, on en trouve au dos des tableaux accrochés au-dessus du lit, le long de la baguette.',
      'Sur une tenture, elles ressemblent à un semis de poivre ; sur le lin d’un drap, à une goutte bue par le tissu. Contrôlez l’ourlet des doubles rideaux.',
      'Trois boutons sur l’avant-bras ne suffisent pas pour conclure. Ce qui compte : le même dormeur, la même chambre, des marques qui se renouvellent.',
      'Rassemblés au même point, adultes, larves, coques vides et déjections signent une présence ancienne. Dans une chambre sous les combles, regardez là où la pente du toit rejoint le plancher.',
    ],
  },
  chiffres: {
    titre: 'Grandes maisons, locataires de passage : Le Raincy face aux punaises de lit, chiffres en main',
    intro: 'Deux villes vivent côte à côte dans les tableaux de l’Insee : celle des propriétaires installés dans quatre pièces et plus, et celle des locataires qui changent d’adresse bien plus vite. Elles n’ont pas les mêmes points faibles.',
    lignes: [
      { i: 'Résidences principales de cinq pièces ou plus', v: '1 662, soit 24,8 %', x: 'Un logement sur quatre. Chaque pièce supplémentaire est un lit possible, donc une étape de plus dans l’inspection.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '4,2 pièces en moyenne, 2,0 par personne', x: 'De l’espace à revendre. Des chambres restent fermées des semaines, et ce qui s’y passe se remarque tard.' },
      { i: 'Locataires : ancienneté moyenne', v: '6,9 ans', x: 'Les propriétaires, eux, affichent 17,6 ans. La vérification entre deux baux revient donc plus vite qu’on ne le croit.' },
      { i: 'Logements achevés avant 1919', v: '957, soit 14,4 %', x: 'Les premières décennies de la commune. Parquets, lambris et escaliers tournants appellent une chaleur sèche et du temps.' },
      { i: 'Logements achevés de 1919 à 1945', v: '1 218, soit 18,3 %', x: 'Placards sous l’escalier, chambres en enfilade, radiateurs de fonte : trois endroits à éclairer.' },
      { i: 'Appartements', v: '5 337, soit 71,4 % des logements', x: 'La réputation de ville de villas fait oublier ce chiffre. Le mur mitoyen compte ici aussi.' },
      { i: 'Maisons', v: '2 085, contre 2 178 en 2017', x: 'Leur nombre recule un peu. Celles qui restent réunissent plusieurs générations de mobilier sous le même toit.' },
      { i: 'Moins de 15 ans', v: '2 741, contre 2 353 en 2012', x: 'Davantage d’enfants, donc davantage de nuits chez les copains, de sacs de couchage et de séjours scolaires.' },
      { i: 'Habitants de 80 ans ou plus', v: '812, soit 5,5 %', x: 'Des lits occupés de longue date et des peaux qui réagissent moins : la visite d’un proche fait office d’alarme.' },
    ],
    note: 'Tous ces nombres proviennent du recensement 2023 de l’Insee ou, quand l’année est précisée, d’un recensement antérieur. Ils dessinent un habitat ; ils ne mesurent aucune infestation. Pour des données sur l’insecte lui-même, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Villa, combles, résidence : adapter le traitement des punaises de lit au Raincy',
    intro: 'Un lit de style ne se traite pas comme un sommier de grande surface. Les matériaux et les volumes passent avant l’adresse ; ce tableau en donne six exemples.',
    lignes: [
      { l: 'Villa d’avant 1919, chambres à l’étage', risque: 'Lambris, cheminée, plinthes moulurées', methode: '**Vapeur sèche** le long des boiseries, froid sur la literie', preparer: 'Décrocher les tableaux et les laisser dans la chambre' },
      { l: 'Chambre indépendante sous les combles', risque: 'Rampant du toit, lit d’une place, petite armoire', methode: '**Cryogénie** pour le lit, chaleur à la jonction du plancher', preparer: 'Parler à la personne qui l’occupe avant toute chose' },
      { l: 'Maison du Plateau avec bureau et chambre d’amis', risque: 'Clic-clac, tapis, bibliothèque basse', methode: 'Froid sur le convertible, inspection de toute la maison', preparer: 'Dire quand le clic-clac a servi pour la dernière fois' },
      { l: 'Appartement loué près de la gare', risque: 'Sommier fourni, placard mural, cloison commune', methode: 'Protocole **mixte** quand les fentes sont occupées', preparer: 'Transmettre au bailleur photos et date d’entrée' },
      { l: 'Villa divisée en appartements', risque: 'Anciennes portes condamnées, escalier partagé', methode: 'Contrôle de chaque lot, traitement des lots atteints', preparer: 'Retrouver un plan d’avant la division, s’il existe' },
      { l: 'Lit ancien, sculpté ou à rouleaux', risque: 'Assemblages, vermoulures, garniture de crin', methode: 'Essai sur une zone cachée, puis chaleur dosée ou froid', preparer: 'Signaler vernis fragile, dorure ou tissu d’époque' },
    ],
    fin: 'Un meuble auquel vous tenez mérite une photo à part, avec un mot sur sa matière et son âge. Le technicien choisira son outil en conséquence. Le principe du froid est présenté sur la page [cryogénie](/services/cryogenie-punaises-de-lit), celui de la chaleur dans notre article sur la [vapeur](/blog/vapeur-seche-punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit au Raincy : sept histoires de chambres, du lit de famille au séjour linguistique',
    intro: 'Dans une ville bâtie sur le plan d’un parc, les maisons ont de la mémoire et les appartements du mouvement. Ces sept situations types parcourent l’une et l’autre.',
    blocs: [
      {
        t: 'Le lit de la grand-tante : aimer un meuble ancien sans fermer les yeux',
        paras: [
          'Il a traversé trois déménagements, un partage et une tempête familiale. Son dossier est sculpté, ses pieds tournés, son sommier refait vers on ne sait quand. Un lit pareil possède des dizaines d’assemblages, et chacun offre une ombre de quelques millimètres. Pour la punaise, c’est un immeuble entier avec vue sur le dormeur.',
          'Avant de l’installer, montez-le à moitié dans une pièce où personne ne dort. Regardez les mortaises vides, les tasseaux, le dessous des volutes. Les petits trous ronds du bois signalent plutôt un insecte mangeur de bois ; **les taches noires groupées autour d’une fente racontent une autre histoire**. Passez un pinceau clair et fin dans les reliefs, au-dessus d’une feuille blanche, et examinez ce qui tombe.',
          'Si le doute est sérieux, ne décapez pas, ne cirez pas, ne vaporisez rien du commerce. Un solvant abîme le vernis bien avant d’atteindre un œuf. Faites une photo générale, deux gros plans, et laissez le lit sur place. Le technicien peut alterner les outils : le froid pour la garniture, une chaleur contenue pour les emboîtements, après un essai discret derrière le dossier. Séparer le matelas du bois aide aussi : une [housse intégrale](/blog/housse-anti-punaises-de-lit), claire et bien fermée, transforme la partie molle en surface lisse, facile à lire. Vous garderez le meuble, et l’on saura qu’il dort seul.',
        ],
      },
      {
        t: 'Correspondants, séjours de langue, week-ends sportifs : la saison des sacs',
        paras: [
          'Deux lycées publics, un collège, des établissements privés et une ville jumelle dans le nord de Londres : au Raincy, l’année scolaire remplit des valises. Un adolescent part une semaine dans une famille inconnue, puis son correspondant prend sa chambre à la saison suivante. Les parents vérifient le passeport, la carte de santé, la monnaie. La couture du sac, jamais.',
          'Confiez cette tâche au voyageur lui-même. À quinze ans, on sait photographier un coin de matelas et l’envoyer sur le téléphone des parents. Expliquez-lui trois gestes : le sac reste fermé et surélevé, les vêtements portés vont dans une pochette à part, le lit se regarde le premier soir. **Pas pour l’inquiéter, pour lui donner la main.** S’il trouve quelque chose, il le dit à l’accompagnateur, qui préviendra la famille d’accueil.',
          'Le jour du retour, l’adolescent rêve de sa couette et jette son sac dessus. Tendez-lui plutôt un panier à linge dans l’entrée. Tout ce qui peut l’être part à 60 °C, y compris ce qu’il jure ne pas avoir porté. Les chaussures passent la nuit sur le paillasson. Dans l’autre sens, quand vous accueillez, préparez un couchage simple avec un drap clair et proposez une lessive à l’arrivée. Un regard rapide après le départ, avant que votre enfant ne récupère sa chambre, ferme le chapitre.',
        ],
      },
      {
        t: 'Une étudiante au dernier étage : la chambre indépendante et ses non-dits',
        paras: [
          'Garde d’enfants contre logement, location d’une pièce mansardée, parent hébergé quelques mois : le haut de la maison vit sa propre vie. Il a parfois son escalier, son frigo, sa serrure. Quand la personne qui l’occupe découvre des piqûres, elle se demande si on va l’accuser, si elle va perdre sa chambre. Alors elle attend.',
          'Prenez les devants. Dès l’arrivée, dites clairement que tout signalement sera bienvenu et que personne ne paiera pour avoir parlé. Contrôlez ensemble le lit et l’armoire le premier jour. **Ce quart d’heure partagé vaut mieux qu’un règlement intérieur.** Il établit aussi l’état de départ, ce qui apaise les discussions si une trace apparaît trois mois plus tard.',
          'Si le problème vient d’en haut, il ne reste pas en haut. L’enfant qui monte pour une histoire, la corbeille de linge commune, le plaid prêté un soir de froid relient les étages. À l’inverse, la chambre du bas peut contaminer celle du toit. Le technicien visitera donc les deux, avec l’accord de l’occupante, en commençant par l’endroit où l’on dort le plus régulièrement. Prévoyez qu’elle soit présente : elle sait où elle pose son sac, où elle étudie, quand elle a changé de drap. Rien n’est plus utile pour comprendre une petite pièce et y réussir un traitement des punaises de lit.',
        ],
      },
      {
        t: 'De la villa à l’appartement : quand quinze meubles doivent devenir six',
        paras: [
          'Le couple a élevé ses enfants dans une maison des allées ; il s’installe à présent près de la gare, de plain-pied, avec ascenseur. Il faut choisir. On garde le secrétaire, on donne les lits jumeaux, on hésite sur la méridienne. Au milieu de ces décisions pleines de souvenirs, prévoyez une petite colonne sur la liste : « vérifié ».',
          'Commencez par les chambres qui ne servent plus. L’insecte peut rester plusieurs mois sans repas, si bien qu’une pièce délaissée depuis l’été n’offre aucune garantie. Examinez les matelas avant de les proposer à une association ou à un neveu. **Un meuble que l’on donne engage votre parole** ; une photo du dessous, prise en pleine lumière, évite bien des regrets.',
          'Si l’inspection révèle une colonie, inversez le calendrier : traitement dans la maison, second passage, puis déménagement. Emporter les cartons entre les deux visites ferait voyager des œufs non éclos. Quand les dates sont impossibles à bouger, dites-le-nous dès le premier message, nous chercherons avec vous l’ordre le moins risqué. L’appartement neuf dans votre vie n’est peut-être pas neuf pour l’immeuble : demandez au syndic si un signalement a eu lieu. Un traitement des punaises de lit évité vaut mieux que deux réussis.',
        ],
      },
      {
        t: 'Bureau la semaine, chambre d’amis le samedi : la pièce aux deux métiers',
        paras: [
          'Avec 4,2 pièces en moyenne chez les ménages installés depuis dix ans ou plus, une chambre finit par changer de fonction. On y pose un ordinateur, on garde le clic-clac. Du lundi au vendredi, quelqu’un travaille à un mètre du couchage ; un week-end sur trois, un invité y dort. Personne n’a l’impression que cette pièce lui appartient, et donc personne ne la surveille.',
          'Donnez-lui un propriétaire. Celui qui y travaille soulève l’assise du convertible le premier lundi du mois, éclaire la charnière, regarde le tapis. Il ouvre aussi le tiroir du bas, où s’entassent câbles et adaptateurs. **Si des piqûres apparaissent au bureau et non au lit**, l’hypothèse devient sérieuse : un dormeur immobile attire l’insecte, mais une personne longuement assise à côté de sa cachette peut aussi être visée.',
          'Simplifiez le décor. Un sol nu sous le canapé, un plaid lavable, une lampe orientable à portée. Les archives en carton montent sur une étagère, loin de l’assise. Après chaque invité, le linge part directement à la machine et le couchage reste ouvert une heure, le temps du café. Si vous trouvez une trace, n’emportez pas votre ordinateur travailler dans la chambre des enfants. Fermez la porte, sans coller de ruban ni pulvériser quoi que ce soit, et appelez-nous. Le traitement des punaises de lit reste simple dans cette pièce modeste, tant que rien n’en sort.',
        ],
      },
      {
        t: 'Bailleur au Raincy : relouer sans transmettre un problème invisible',
        paras: [
          'Un locataire raincéen reste 6,9 ans en moyenne, contre 17,6 pour un propriétaire. Celui qui loue un deux-pièces verra donc défiler plusieurs occupants. À chaque départ, on compare les murs avec l’état des lieux d’entrée, on relève les compteurs, on commande un coup de peinture. L’inspection de la chambre n’est prévue nulle part, et c’est dommage.',
          'Ajoutez-la au rendez-vous. Demandez poliment à la personne qui part de dégager le lit et les placards ; proposez-lui de regarder avec vous. Un logement meublé réclame plus de soin qu’un logement vide, car **le sommier que vous fournissez relève de votre responsabilité**. Conservez une série de photos datées : elles serviront de référence si le locataire suivant signale quelque chose la première semaine.',
          'La loi du 6 juillet 1989 impose un logement exempt de toute infestation. Quand un occupant vous écrit, ne lui demandez pas de se débrouiller avec un produit de supermarché, qui disperserait les adultes dans l’immeuble. Répondez par écrit, fixez une visite sans délai si l’urgence le demande, faites établir un devis. Notre page [qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) rappelle la répartition des rôles. Nous pouvons traiter directement avec vous, y compris si vous vivez loin, à condition que le locataire ouvre aux deux dates. Et s’il s’agit d’une copropriété, avertissez le syndic en parallèle : 71,4 % des logements de la ville sont des appartements, et votre plancher est le plafond de quelqu’un.',
        ],
      },
      {
        t: 'Veiller sur un parent âgé sans fouiller sa chambre',
        paras: [
          'Il vit au rez-de-chaussée d’une villa devenue trop grande, elle reçoit l’infirmière le matin et l’aide-ménagère le jeudi. Les 812 Raincéens de 80 ans ou plus ne vivent pas tous seuls, mais un point les rapproche : on hésite à inspecter leur lit. Question de pudeur, et c’est bien normal.',
          'Proposez de refaire le lit ensemble. En tendant le drap, l’un tient la lampe et l’autre soulève l’angle du matelas. Regardez le fauteuil du salon avec la même simplicité, car certains après-midis s’y passent entièrement. **Une rougeur sur l’avant-bras ne sera pas forcément mentionnée** ; posez la question autrement, en demandant si les nuits sont bonnes et si quelque chose démange au réveil.',
          'Informez les personnes qui interviennent à domicile en cas de trace. Elles passent d’un logement à l’autre et sauront poser leur sac sur une chaise plutôt que sur le lit. Pour la visite, nous adaptons le rythme : une chambre à la fois, des explications à voix haute, un fauteuil propre installé à l’écart. Votre parent n’a pas à porter de sacs ni à déplacer un meuble. Dites-nous s’il est gêné par le bruit ou par la présence d’inconnus, et choisissons un horaire où vous serez là. L’exemple d’une [intervention chez une personne âgée](/blog/punaises-de-lit-ivry-sur-seine-personne-agee) montre comment cela se déroule.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit au Raincy : le calendrier d’un traitement dans une villa des allées',
    intro: 'Exemple type : six pièces, quatre habitants, une étudiante sous les combles et un lit ancien au premier étage. Les premières piqûres datent du retour d’un séjour scolaire.',
    etapes: [
      { t: 'Le jour du doute', x: 'Une mue trouvée au pied du dossier sculpté. La famille envoie trois images et prévient l’étudiante du dernier étage, qui vérifie son matelas le soir venu.' },
      { t: 'Le chiffrage', x: 'Nombre de chambres, matériaux, mobilier fragile : le devis écrit reprend tout cela. Il est gratuit et reste sans engagement jusqu’à votre signature.' },
      { t: 'La semaine d’attente', x: 'Le linge de la chambre part à 60 °C, les tableaux sont décrochés, le sac de voyage est enfermé. Chacun continue à dormir dans son propre lit.' },
      { t: 'La première journée', x: 'Le technicien teste la vapeur derrière le dossier, puis traite les assemblages. Le froid s’occupe du matelas et du fauteuil. Les autres pièces sont inspectées une à une.' },
      { t: 'La deuxième visite', x: 'Dix à quinze jours se sont écoulés. On rouvre le lit ancien, on relit les lambris, on remonte sous le toit. Les larves tardives sont traitées.' },
      { t: 'La vie reprend', x: 'Les tableaux retrouvent leur clou, l’attestation rejoint les papiers de la maison. Une nouvelle trace dans une pièce traitée, dans l’année, et nous revenons.' },
    ],
  },
  choisir: {
    titre: 'Au Raincy, à quelle entreprise confier ses punaises de lit ? Six critères concrets',
    intro: 'Confier sa maison, ses meubles et parfois ceux de ses aïeux demande un minimum de garanties. Voici celles que l’on peut vérifier sans rien connaître au métier.',
    criteres: [
      { t: 'L’attention aux matières', x: 'Vernis, dorure, papier peint ancien : la société de désinsectisation doit vous poser la question avant de sortir son appareil, et accepter un essai caché.' },
      { t: 'Un devis pièce par pièce', x: 'Chaque chambre apparaît, avec la méthode prévue. Le tarif démarre à **290 € TTC** pour un studio ou un T1 ; une villa reçoit un devis gratuit sur mesure.' },
      { t: 'Le retour déjà daté', x: 'La seconde visite se fixe en même temps que la première, dix à quinze jours après. Elle fait partie du prix et ne se renégocie pas sur le pas de la porte.' },
      { t: 'Un technicien identifié', x: 'Son **Certibiocide** doit être valide. Pour travailler autour d’un enfant ou d’une personne fragile, il doit aussi savoir se passer d’insecticide.' },
      { t: 'De la retenue', x: 'Un bon exterminateur traite où il trouve, et le dit. Méfiance devant celui qui veut tout pulvériser sans avoir soulevé un matelas.' },
      { t: 'Des papiers utiles', x: 'Garantie d’un an sur les pièces traitées, attestation datée, rappel des consignes. Trois documents qui servent encore quand la maison se vend ou se loue.' },
    ],
  },
  faq: [
    { q: 'Peut-on traiter un lit ancien ou un meuble de valeur contre les punaises ?', a: 'Oui, à condition de le signaler avant la visite. Le technicien examine le vernis, la dorure et le tissu, puis essaie son outil sur une zone cachée. Le froid et la chaleur sèche se choisissent selon la matière. Évitez de décaper ou de cirer auparavant : ces produits abîment la surface sans atteindre les œufs logés dans les assemblages.' },
    { q: 'Mon enfant rentre d’un voyage scolaire : que faire de sa valise ?', a: 'Gardez-la dans l’entrée ou sur un sol carrelé. Transférez les vêtements directement dans la machine, à 60 °C quand l’étiquette l’accepte, puis éclairez les coutures et les roulettes du bagage. Demandez à l’enfant s’il a eu des boutons sur place. Vérifiez son lit chaque semaine pendant un mois avant d’oublier le sujet.' },
    { q: 'Les petits trous dans mon meuble viennent-ils des punaises de lit ?', a: 'Non, la punaise ne creuse pas le bois et ne s’en nourrit pas. Elle profite seulement des fentes existantes. Des trous ronds et réguliers évoquent plutôt un insecte du bois. Ce qui trahit une punaise, ce sont des taches noires, des œufs collés ou des peaux vides autour de l’ouverture. Une photo rapprochée permet de faire la différence.' },
    { q: 'Je loge une étudiante dans ma maison : qui doit agir si elle a des punaises ?', a: 'C’est à vous d’organiser la démarche, puisque vous lui fournissez le logement. Faites contrôler sa chambre et les pièces où elle passe du temps, puis le reste des couchages. Évitez de chercher un responsable : l’origine reste difficile à établir. Pour une question sur vos obligations précises, le 0806 706 806 renseigne propriétaires et occupants.' },
    { q: 'Faut-il reporter son déménagement en cas de punaises ?', a: 'Si les dates le permettent, oui, jusqu’au second passage. Déplacer des meubles entre les deux visites transporterait des œufs prêts à éclore vers votre nouvelle adresse. Quand le report est impossible, prévenez-nous sans tarder. Nous établirons un ordre de passage et vous indiquerons quels objets emballer, laver ou laisser provisoirement en place.' },
    { q: 'Travailler dans une pièce infestée expose-t-il aux piqûres ?', a: 'C’est possible si votre siège se trouve près de la cachette, surtout le soir. La punaise préfère un dormeur, mais elle se dirige vers une personne immobile. Inspectez le canapé, le tapis et le dessous du bureau. Ne déplacez pas votre matériel dans une autre chambre avant contrôle, car les housses et les sacs peuvent la transporter.' },
  ],
}
export default plus
