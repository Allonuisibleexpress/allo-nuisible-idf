import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78172',
  signes: {
    titre: 'Punaises de lit à Conflans-Sainte-Honorine : où poser la lampe, étage par étage',
    intro: 'Une maison laisse plus de cachettes qu’un studio, mais les indices restent les mêmes. Faites le tour en chaussettes claires, un étage par soirée, sans rien déplacer.',
    items: [
      'Aplatie à jeun, bombée après son repas, elle mesure 5 à 7 mm. Dans une maison du **centre ancien**, la première se trouve sous la lame qui grince près du lit.',
      'Elles changent de peau cinq fois avant d’être adultes. Cherchez-les dans le tunnel de tissu où passe le cordon d’un rideau ou l’élastique d’un drap-housse.',
      'Collés par petits paquets, ils résistent à l’éponge. Un meuble bas monté du sous-sol en cache parfois au revers de son dernier tiroir.',
      'Ce sont des déjections de sang digéré : elles bavent au doigt mouillé. Sur le **plateau**, inspectez la baguette d’angle qui raccorde deux plaques de plâtre.',
      'Un bouton isolé ne dit rien. Trois matins de suite, sur la même personne et dans la même chambre, voilà une information.',
      'Un coin de sommier noirci, piqué de blanc, avec des peaux sèches. Laissez la porte entrouverte et le lit en place jusqu’à notre visite.',
    ],
  },
  chiffres: {
    titre: 'Conflans-Sainte-Honorine en chiffres : une ville de maisons face aux punaises de lit',
    intro: 'Un grand logement familial, des racines dans la ville, des chambres en plus : le profil conflanais tient en quelques lignes de l’Insee. Lisez-les comme un plan de visite, jamais comme un taux d’infestation.',
    lignes: [
      { i: 'Maisons', v: '8 315, soit 52,1 %', x: 'Plus d’une adresse sur deux. Le chemin à surveiller n’est plus la gaine du voisin, c’est le palier de l’étage.' },
      { i: 'Logements de cinq pièces ou plus', v: '4 856, soit 32,5 %', x: 'Presque un logement occupé sur trois. Nous vous demandons de compter les lits, pas les pièces.' },
      { i: 'Propriétaires', v: '9 118 ménages, soit 61,1 %', x: 'Installés depuis 18,3 ans en moyenne : ils décident seuls, et peuvent donc agir dès la première photo.' },
      { i: 'Locataires', v: '5 566 ménages', x: 'Leur ancienneté moyenne est de 10,1 ans. Le courrier au bailleur part avant la commande, pas après.' },
      { i: 'Couples avec enfants', v: '4 907, soit 32,9 % des ménages', x: 'Trois cartables, deux sacs de sport, une tente : autant l’avouer, l’entrée de la maison est une gare de tri.' },
      { i: 'Habitants de 15 à 24 ans', v: '4 325, soit 11,7 %', x: 'Ils partent en stage, en camp, en colocation, puis reviennent dormir dans leur ancienne chambre.' },
      { i: 'Construits de 2006 à 2020', v: '2 297, soit 15,6 %', x: 'Des murs droits et des plinthes jointives. Le mobilier devient alors le premier suspect.' },
      { i: 'Construits de 1946 à 1970', v: '4 480, soit 30,4 %', x: 'Des maisons agrandies au fil des années, où un ancien garage est devenu chambre.' },
      { i: 'Appartements', v: '7 369, soit 46,1 %', x: 'Ils étaient 6 592 en 2012. Leur part progresse, et avec elle les questions de palier.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 51 chambres', x: 'Cousins et amis dorment donc chez vous : la chambre du haut accueille plus de voyageurs que vous ne le pensez.' },
    ],
    note: 'Insee, recensement 2023, et capacité hôtelière au 1er janvier 2026. Ces nombres décrivent des toits et des familles. Le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) rassemble, lui, les études sur l’insecte et leurs sources officielles.',
  },
  logements: {
    titre: 'Haut du bourg, Fin d’Oise, Chennevières : quel traitement des punaises de lit à Conflans-Sainte-Honorine ?',
    intro: 'Voici six profils de logements présents dans la commune. Le vôtre emprunte peut-être à deux lignes ; dites-le, le devis en tiendra compte.',
    lignes: [
      { l: 'Maison de bourg sous l’église Saint-Maclou', risque: 'Planchers, escalier tournant, mur de pierre derrière le lit', methode: '**Vapeur sèche** dans les joints, neige carbonique sur la literie', preparer: 'Écarter le lit du mur de pierre, décrocher les tentures' },
      { l: 'Pavillon de Chennevières', risque: 'Palier, chambres d’enfants, garage transformé', methode: 'Visite de tous les couchages, pièces atteintes traitées', preparer: 'Faire la liste des lits, canapés compris' },
      { l: 'Résidence proche des gares de Fin d’Oise', risque: 'Coffre de lit, dressing, cloison mitoyenne', methode: '**Froid** sur les textiles, contrôle chez le voisin s’il accepte', preparer: 'Vider le coffre, garder les vêtements par personne' },
      { l: 'Collectif du plateau, logement social', risque: 'Lits jumeaux, gaine de l’entrée, placards remplis', methode: 'Protocole **mixte** selon l’ancienneté', preparer: 'Prévenir le bailleur et préparer une chambre à la fois' },
      { l: 'Studio aménagé au rez-de-jardin', risque: 'Porte de communication, literie d’origine inconnue', methode: 'Studio et chambre du dessus vus le même jour', preparer: 'Retrouver les dates de tous les occupants' },
      { l: 'Maison achetée, encore vide', risque: 'Plinthes, prises, placards intégrés', methode: 'Inspection avant l’arrivée des meubles', preparer: 'Laisser le chauffage et l’électricité en service' },
    ],
    fin: 'Le studio et le T1 ont un prix de départ connu, 290 € TTC. Une maison se chiffre autrement, d’après le nombre de couchages et l’étendue constatée : voyez les explications sur la page [prix contre les punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Protéger sa maison des punaises de lit à Conflans-Sainte-Honorine : le guide des familles',
    intro: 'La maison rassure, elle disperse aussi. Du grenier au rez-de-jardin, huit scènes ordinaires et la petite habitude qui évite les ennuis.',
    blocs: [
      {
        t: 'La chambre de l’adolescent, territoire interdit',
        paras: [
          'Un écriteau sur la porte, un tas de vêtements, un matelas qui a perdu son drap. Les parents n’entrent plus, et personne ne s’étonne que le jeune se gratte. Or c’est lui qui voyage le plus : week-end sportif, camp d’été, nuits chez les copains. Quand une infestation démarre dans une maison, cette chambre a de bonnes raisons d’être la première.',
          'Négociez un accord clair : **dix minutes de lampe par mois**, en sa présence, sans remarque sur le rangement. On soulève le matelas, on regarde le cadre, on vérifie le dessous du bureau si le lit est en mezzanine. Montrez-lui une photo de l’insecte et laissez-le chercher ; à quinze ans, on aime trouver avant les adultes.',
          'Le sac de sport suit un régime à part. Il se vide dans la buanderie, jamais sur la moquette, et reste ouvert la nuit loin du lit. Après un camp, duvet et tapis de sol passent en machine ou au congélateur selon leur étiquette. Et si votre enfant trouve quelque chose, remerciez-le avant de poser des questions. Celui qui craint d’être grondé attend, et l’insecte profite de l’attente pour gagner le palier.',
        ],
      },
      {
        t: 'Un week-end sur deux : la chambre qui dort entre deux séjours',
        paras: [
          'Dans une famille recomposée, un lit peut rester vide dix nuits puis servir trois. On le fait à la hâte le vendredi, on le défait le lundi, parfois plus tard. Le rythme n’attire pas l’insecte, mais il masque les signes : l’enfant arrive déjà piqué, ou repart avec ses boutons, et chaque foyer soupçonne l’autre.',
          'Coupez court au soupçon avec un repère commun. Un drap blanc posé le vendredi, photographié le dimanche soir, envoyé aux deux adresses. Aucune tache, l’enquête se poursuit ailleurs ; un point noir, on sait dans quelle chambre il se trouvait. L’image **ne juge personne**, elle date.',
          'Pour le reste, réduisez ce qui circule. Des vêtements en double, une paire de chaussons par maison, un sac dont la doublure se retourne et se lave. Quand un traitement est décidé d’un côté, informez l’autre dès que le rendez-vous est pris et non après la seconde visite. Les deux chambres peuvent être contrôlées dans la même période, même si une seule est traitée. Le repérage sur la peau est expliqué dans [les piqûres de punaises de lit](/blog/piqures-de-punaises-de-lit).',
        ],
      },
      {
        t: 'Acheter une maison à Conflans : les questions que l’annonce ne pose pas',
        paras: [
          'Une annonce vante la vue sur la confluence, les combles, le garage. Elle oublie de dire où l’on dormait. Posez la question pièce par pièce : qui occupait cette chambre, jusqu’à quand, le lit était-il contre ce mur ? Une ancienne chambre d’enfant devenue bureau, une chambre louée, un sous-sol qui a dépanné un cousin, tout cela compte.',
          'Pendant la visite, regardez les endroits que l’on ne prépare pas pour l’acheteur. L’intérieur des placards intégrés, le revers des plinthes au droit des lits, le pourtour des prises. Un éclairage bas suffit, et personne ne vous reprochera cinq minutes d’attention pour l’achat d’une vie. Si une trace vous arrête, prenez-la en photo et demandez au vendeur ce qu’il en sait.',
          'Entre la signature et l’emménagement, une maison vide est facile à contrôler. Gardez l’électricité ouverte et un accès à chaque niveau. Un spécialiste voit en une fois ce que des meubles cacheront pendant vingt ans ; une détection canine peut aussi être demandée, sur devis. Montez les lits en dernier, une fois les pièces validées, et conservez le compte rendu avec les plans.',
        ],
      },
      {
        t: 'Petite maison, murs épais, ruelle en pente : intervenir dans le bourg',
        paras: [
          'Sous la tour Montjoie, les maisons se tiennent par l’épaule. Une seule façade étroite, trois niveaux, des planchers de bois et un escalier qui tourne. Tout ce qui entre passe par la porte de la rue et par les marches. Quand un matelas infesté est descendu à la va-vite, il frotte chaque angle, et la trace suit la descente.',
          'Laissez donc la literie dans sa chambre. Nos appareils montent, le matelas ne descend pas. La vapeur sèche suit les joints du plancher et le dessous des marches, la neige carbonique traite le sommier là où il se trouve. Commencez à y penser tôt, car une urgence déclarée un dimanche soir se règle mieux quand personne n’a encore bougé un meuble. Vous n’avez pas à vider les étages : dégagez seulement un mètre autour des lits et la rampe de l’escalier.',
          'Signalez-nous l’accès avec précision : ruelle sans stationnement, porte basse, sonnette du voisin. Un véhicule discret est possible sur demande si la rue est étroite et les fenêtres proches. Du côté des mitoyens, une seule question suffit : « votre lit est-il contre notre mur ? » Si la réponse est oui, ils ont tout intérêt à regarder leur matelas la même semaine que vous.',
        ],
      },
      {
        t: 'Louer le rez-de-jardin : un studio sous vos propres chambres',
        paras: [
          'Un ancien garage bien isolé, une douche, une entrée séparée, et voilà un logement pour un étudiant ou un salarié en mission. On oublie que la cloison est commune et que la porte de communication, condamnée par un meuble, laisse passer un insecte plat de quelques millimètres. Vous êtes à la fois bailleur et voisin du dessus.',
          'Meublez simple. Un cadre en métal sans tubes ouverts, un sommier à lattes, une housse blanche zippée, une penderie sur pieds. Entre deux occupants, prenez une heure pour tout ouvrir, la lampe à la main, et notez la date. Un logement remis propre et contrôlé répond à l’obligation de louer sans nuisibles, inscrite dans la loi du 6 juillet 1989.',
          'Si votre locataire signale une piqûre, descendez le voir le soir même. Inspectez son lit, puis le vôtre, puis les deux côtés de la porte condamnée. Un traitement isolé du studio laisserait votre chambre en réserve, et l’inverse est vrai aussi. Demandez un **devis pour l’ensemble**, avec les deux passages, afin que tout avance au même rythme. Le partage des frais est détaillé dans [qui paie en location](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Le grenier, la malle, la commode de l’oncle : hériter d’objets',
        paras: [
          'Une maison finit par recevoir les meubles de toute une famille. On les monte au grenier « pour plus tard », avec leurs coussins et leurs matelas de laine. Tant qu’ils restent là-haut, ils ne gênent personne. Le jour où l’on en descend un dans une chambre, il quitte un lieu sans dormeur pour un lieu idéal.',
          'Prévoyez une étape intermédiaire. L’objet s’arrête une journée sur le palier, sur un drap clair, et passe entre vos mains. Pour une commode : tiroirs dehors, fonds retournés, glissières éclairées. Pour une malle : charnières, doublure de papier, poignées de cuir. Un cadre ou un miroir se décolle du mur et se regarde par l’arrière, car la feutrine y forme un abri étroit et tiède.',
          'Profitez-en pour écrire l’histoire de l’objet au dos, sur une étiquette : de qui il vient, dans quelle pièce il se trouvait, quand il est entré. Dans une maison où les propriétaires restent dix-huit ans en moyenne, la mémoire s’efface plus vite que les meubles. Le jour où un doute surgit, ces trois lignes disent s’il faut regarder la commode ou la valise de l’été.',
          'Tout ce qui est rembourré demande un autre traitement. Un fauteuil garni se confie au froid avant d’entrer au salon ; un matelas ancien n’a, lui, plus rien à faire dans la maison. Si l’objet vient d’un logement où quelqu’un se grattait, dites-le nous : l’information vaut mieux que l’examen. Vous trouverez d’autres scénarios d’arrivée dans [comment les punaises de lit entrent chez vous](/blog/comment-attrape-t-on-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Deux gares, deux vies : partir à l’aube sans négliger la chambre',
        paras: [
          'Entre la ligne J et le RER A, bien des Conflanais quittent la maison avant le jour et rentrent à la nuit. Ils ne voient leur chambre que sous une lampe de chevet. Les draps se changent dans la pénombre, les marques sur les bras se découvrent au bureau. Un problème peut ainsi grandir trois semaines sans que personne ait été négligent.',
          'Réservez le contrôle au samedi matin, volets ouverts. La lumière du jour révèle les points sombres bien mieux qu’une ampoule tiède. Profitez du changement de draps : un regard à la tête du lit, un autre aux pieds, un chiffon blanc le long de la baguette. La régularité compte plus que la durée. Notez une croix sur le calendrier de l’entrée, à côté des horaires de train : quatre croix d’affilée, et la chambre a passé un cycle complet sous surveillance, puisqu’il faut un mois environ pour passer de l’œuf à l’adulte.',
          'Si vous passez certaines nuits à l’hôtel, donnez à la valise une place fixe dans la buanderie ou l’entrée, et une couleur que toute la famille reconnaît. Le reste du temps, l’inquiétude des transports n’a pas lieu d’être, comme l’explique notre article sur [les transports en commun](/blog/punaises-de-lit-transports-en-commun). Et quand il faut agir, nos horaires suivent les vôtres : en soirée, le samedi, le dimanche, au tarif de la semaine.',
        ],
      },
      {
        t: 'Refaire une chambre : dans quel ordre appeler le peintre et le désinsectiseur',
        paras: [
          'On profite d’un doute pour tout refaire. Mauvaise chronologie : arracher un papier peint ou poser un sol flottant sur une pièce infestée enferme une partie des insectes et chasse l’autre. L’ordre juste est court. **On contrôle, on traite deux fois, on peint ensuite.** Un traitement des punaises de lit gagne à trouver les murs dans leur état habituel, taches comprises. Dix à quinze jours séparent les deux passages, le peintre peut attendre.',
          'Une fois la chambre saine, les travaux deviennent une bonne occasion. Une plinthe recollée sur toute sa longueur, un joint au ras du parquet, une prise bien plaquée au mur retirent des abris. Choisissez une couleur claire près du lit : elle vous fera gagner des semaines à la moindre alerte. Côté meubles, préférez les pieds fins aux socles pleins, plus difficiles à inspecter.',
          'Prévenez les artisans si un traitement vient d’avoir lieu, et gardez une photo des murs avant leur passage. Vos chutes de moquette et vos vieux tasseaux partent directement à la benne, emballés, sans séjour au garage. Une [housse anti-punaises](/blog/housse-anti-punaises-de-lit) posée sur le matelas complète l’ensemble : elle ne tue rien, elle rend visible ce qui arrive.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Combattre les punaises de lit à Conflans-Sainte-Honorine : le fil des rendez-vous',
    intro: 'Situation type : une maison du plateau, trois chambres à l’étage, deux adolescents, un lit touché et un palier à surveiller.',
    etapes: [
      { t: 'Une image vaut une visite', x: 'Le soir de la découverte, vous nous écrivez sur WhatsApp ou au 07 68 07 72 19. L’insecte est identifié, le plan de la maison noté en trois lignes.' },
      { t: 'Le prix, noir sur blanc', x: 'Le devis gratuit distingue la chambre à traiter et les couchages à contrôler. Vous l’acceptez avant que nous prenions la route.' },
      { t: 'La maison se prépare', x: 'Un étage suffit. Linge des trois chambres à 60 °C, palier dégagé, sacs fermés laissés à côté du lit de leur propriétaire.' },
      { t: 'Le technicien monte', x: 'Il éclaire, confirme, traite au froid et à la vapeur, puis redescend marche après marche. Le canapé du séjour est vérifié avant son départ.' },
      { t: 'Il remonte', x: 'Dix à quinze jours plus tard, même parcours. Les larves nées depuis la première visite sont visées, sans supplément.' },
      { t: 'Vous gardez la main', x: 'Attestation, garantie d’un an, un contrôle le premier samedi du mois. La chambre d’ado redevient un territoire interdit.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Conflans-Sainte-Honorine : six conditions avant de retenir une entreprise',
    intro: 'Quand on est propriétaire, on signe et on paie seul le traitement des punaises de lit. Raison de plus pour vérifier ces points noir sur blanc.',
    criteres: [
      { t: 'Le devis compte des lits', x: 'Une maison de cinq pièces peut n’avoir qu’un couchage atteint. Le document doit le montrer et ne pas facturer l’ensemble par réflexe.' },
      { t: 'La visite de contrôle est dedans', x: 'Deux passages compris, dix à quinze jours d’écart : demandez que cette phrase figure avant le total.' },
      { t: 'Les outils sont nommés', x: 'Neige carbonique, vapeur sèche, insecticide professionnel. Une société de désinsectisation dit lequel elle emploie, dans quelle pièce et pour quelle raison.' },
      { t: 'Le diplôme suit le technicien', x: 'Le **Certibiocide** concerne la personne qui applique le produit. Un exterminateur qui vient chez vous doit pouvoir le présenter.' },
      { t: 'Le budget est connu tôt', x: 'Studio ou T1 à partir de **290 € TTC**, maison sur devis gratuit. Dans les deux cas, vous avez le chiffre avant le rendez-vous.' },
      { t: 'L’après est prévu', x: 'Une garantie d’un an et une attestation permettent de rappeler sans renégocier. Classez-les avec le carnet d’entretien de la maison.' },
    ],
  },
  faq: [
    { q: 'Un duvet de camping peut-il ramener des punaises de lit à la maison ?', a: 'Oui, s’il a servi dans un dortoir, un gîte ou sur un matelas prêté. Sous une tente personnelle, le risque est faible. Au retour, ouvrez-le dans la buanderie, retournez-le et regardez les coutures. Lavez-le à 60 °C si l’étiquette l’autorise, sinon placez-le trois jours à −20 °C. Rangez-le ensuite fermé, loin des lits.' },
    { q: 'Les punaises de lit descendent-elles d’un étage à l’autre dans une maison ?', a: 'Oui, elles suivent les dormeurs, les objets et parfois les passages de tuyaux. L’escalier devient une route dès que l’occupant d’une chambre touchée va dormir ailleurs. Restez donc dans votre lit jusqu’au traitement. Le technicien contrôle tous les couchages, y compris celui du rez-de-chaussée, puis ne traite que les zones où il trouve des traces.' },
    { q: 'Faut-il couper le chauffage de la chambre infestée ?', a: 'Non, cela ne règle rien. Une pièce plus fraîche ralentit leur développement sans tuer les insectes, qui peuvent patienter plusieurs mois. Vous risquez surtout de pousser les dormeurs vers une autre chambre. Gardez une température normale, dormez à votre place et prenez rendez-vous. Le froid de la cryogénie, lui, atteint environ −78 °C au contact.' },
    { q: 'Une maison restée vide six mois est-elle débarrassée de ses punaises ?', a: 'Rien ne permet de l’affirmer, puisqu’un adulte peut jeûner plusieurs mois. Avant d’emménager, regardez les plinthes des chambres, les placards et tout meuble laissé sur place. Installez ensuite un lit seulement, avec un drap blanc, et observez-le quelques semaines. Un contrôle professionnel ou canin, sur devis, donne une réponse plus rapide avant l’arrivée des meubles.' },
    { q: 'Peut-on organiser un anniversaire avec nuit sur place après un traitement ?', a: 'Attendez au moins le second passage et le contrôle du technicien. Avant cela, une larve éclose tardivement peut se glisser dans un sac d’invité. Après la remise de l’attestation, lavez les couvertures prêtées, installez les enfants dans une pièce saine et gardez les bagages dans l’entrée. Un regard sur les matelas le lendemain clôt l’affaire.' },
    { q: 'Le traitement des punaises de lit laisse-t-il des traces sur les lambris ?', a: 'La vapeur sèche contient très peu d’eau et la neige carbonique passe à l’état de gaz sans mouiller. Montrez néanmoins au technicien un vernis écaillé, une peinture ancienne ou un bois ciré : il en tiendra compte pour choisir l’outil et vous le dira avant de commencer. Si un insecticide est nécessaire, il se place dans la fente et non sur la surface visible.' },
  ],
}
export default plus
