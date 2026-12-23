import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77108',
  signes: {
    titre: 'Punaises de lit à Chelles : six traces à lire dans une chambre, en pavillon comme en appartement',
    intro: 'Chaque photo montre un indice, chaque légende dit où le chercher ici. Allumez toutes les lampes, écartez le lit de vingt centimètres et prenez votre temps : dix minutes d’attention valent mieux qu’une nuit à guetter.',
    items: [
      'Brune, plate, longue de 5 à 7 mm, elle s’aligne dans le passepoil du matelas. Dans un deux-pièces de l’**avenue de la Résistance**, vérifiez aussi l’arrière de la tête de lit, côté cloison.',
      'Elles mesurent de 1,5 à 4,5 mm et changent cinq fois de peau avant l’âge adulte. Leurs enveloppes vides, couleur paille, s’accumulent dans l’angle des tiroirs-lits d’enfant.',
      'Un millimètre à peine, blanc nacré, collé au support. Dans une maison du **quartier Gambetta**, la face cachée des plinthes et le dessous des lames de plancher en gardent la trace.',
      'On dirait qu’un feutre fin a pointé le tissu. Dans les chambres mansardées, regardez le bois du sommier, puis le bas du mur, à hauteur d’oreiller.',
      'Trois ou quatre boutons alignés sur l’avant-bras intriguent, sans rien démontrer. Notez la date, photographiez, et poursuivez l’enquête du côté du lit.',
      'Insectes de toutes tailles, mues et points sombres serrés au même endroit : voilà le cœur de la colonie. Refermez doucement, laissez tout en place et envoyez-nous l’image.',
    ],
  },
  chiffres: {
    titre: 'Chelles en neuf chiffres : ce que le logement dit du risque de punaises de lit',
    intro: 'Le recensement ne dénombre aucun insecte. Il raconte qui habite où, depuis combien de temps et dans combien de pièces. Pour qui doit chercher une punaise, ce sont des renseignements précieux.',
    lignes: [
      { i: 'Maisons', v: '10 152, soit 41,3 %', x: 'Deux Chellois sur cinq, à peu de chose près, ont un escalier à inspecter en plus des chambres.' },
      { i: 'Appartements', v: '14 069, soit 57,3 %', x: 'Ils étaient 11 655 en 2012. La ville gagne des paliers, donc des voisins à prévenir quand un lit est touché.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '11 591, soit 50,7 %', x: 'Un foyer sur deux n’a pas déménagé depuis une décennie : l’insecte y entre par un objet ou un invité, rarement par les cartons.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,6 ans', x: 'En dix-huit ans, une chambre d’enfant devient bureau, puis chambre d’amis. C’est la pièce que l’on oublie de contrôler.' },
      { i: 'Logements de cinq pièces ou plus', v: '6 282, soit 27,5 %', x: 'Plus il y a de lits, plus il faut savoir qui dort où, week-ends compris, avant de fixer un devis.' },
      { i: 'Logements d’une pièce', v: '1 835, soit 8,0 %', x: 'Ils étaient 1 352 en 2012. Dans ces studios, le traitement concerne d’emblée tout l’espace de vie.' },
      { i: 'Construction entre 1971 et 1990', v: '7 251, soit 32,0 %', x: 'La période la plus représentée ici : placards encastrés, coffres de volets, plinthes longues, autant à démonter ou à éclairer.' },
      { i: 'Personnes vivant seules', v: '8 333, soit 36,3 % des ménages', x: 'Elles étaient 6 006 en 2012. Sans témoin à la maison, la photo du matin devient le meilleur second avis.' },
      { i: 'Hôtels et résidence de tourisme', v: '3 hôtels (155 chambres), 1 résidence (156 places)', x: 'Un visiteur de passage peut déposer l’insecte sans le savoir. Chaque départ mérite un coup d’œil au sommier.' },
    ],
    note: 'Source : Insee, recensement 2023 pour les logements et les ménages, 1er janvier 2026 pour l’hébergement touristique. Aucune de ces lignes ne mesure une infestation. Les données nationales sur l’insecte lui-même sont rassemblées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Maison, tour ou studio à Chelles : le traitement des punaises de lit adapté à chaque plan',
    intro: 'Le traitement des punaises de lit dépend moins de l’adresse que du plan. Voici six situations types rencontrées dans une ville comme Chelles, avec ce qu’il faut regarder et ce que vous pouvez préparer sans attendre.',
    lignes: [
      { l: 'Maison mitoyenne de la cité des Cheminots', risque: 'Chambre adossée au mur partagé, plancher de l’étage', methode: '**Vapeur sèche** au bas du mur commun, froid sur les lits', preparer: 'Parler au voisin, libérer un mètre le long du mur' },
      { l: 'Appartement familial de la Grande Prairie', risque: 'Lits d’enfants rapprochés, placards communs', methode: 'Protocole **mixte** si la colonie est ancienne', preparer: 'Mettre le linge propre en sacs, étiquetés par chambre' },
      { l: 'Studio loué près de Chelles-Gournay', risque: 'Banquette-lit, dessous de bureau, valise', methode: '**Neige carbonique** sur toutes les assises', preparer: 'Débarrasser le sol, garder la valise fermée' },
      { l: 'Pavillon des années 1980 au pied du fort', risque: 'Combles aménagés, clic-clac du sous-sol', methode: 'Contrôle niveau par niveau, traitement des pièces atteintes', preparer: 'Dresser la liste des couchages, même rarement utilisés' },
      { l: 'Maison ancienne d’un hameau de Chantereine', risque: 'Lames disjointes, armoires de famille', methode: 'Vapeur dans les joints, froid sur les textiles fragiles', preparer: 'Vider le bas des armoires, laisser les meubles au mur' },
      { l: 'Appartement en résidence de tourisme', risque: 'Canapé convertible, porte-bagages, rideaux', methode: 'Froid sans résidu, puis visite de contrôle', preparer: 'Suspendre la réservation, noter les derniers séjours' },
    ],
    fin: 'Entre deux lignes du tableau ? C’est courant : une maison divisée en appartements, un rez-de-chaussée transformé en studio. Racontez-nous le plan au téléphone, nous adaptons la visite. Les éléments qui composent un devis sont expliqués sur la page [tarifs des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Éviter et repérer les punaises de lit à Chelles : guide pratique, de la Grande Prairie à Chantereine',
    intro: 'Une ville moitié jardins, moitié paliers n’a pas un seul mode d’emploi. Voici sept scènes de la vie chelloise, avec le bon réflexe pour chacune.',
    blocs: [
      {
        t: 'La maison de famille et la chambre de l’enfant parti',
        paras: [
          'Elle a gardé son papier peint, son lit de quatre-vingt-dix et une étagère de bandes dessinées. Personne n’y dort de l’année, sauf à Noël et parfois un ami de passage. Dans une ville où les propriétaires sont installés depuis 18,6 ans en moyenne, on imagine sans peine cette pièce derrière plus d’un volet, des **Abbesses** aux **Monts-Chalats**. C’est aussi celle où une colonie peut grandir sans qu’on l’entende.',
          'Une punaise adulte tient plusieurs mois sans repas. Une chambre vide depuis l’été n’est donc pas une chambre saine. Deux fois par an, ôtez les draps, relevez le matelas contre le mur et éclairez les quatre coins du cadre. Profitez-en pour ouvrir le tiroir du chevet : les larves aiment son angle arrière, sombre et immobile.',
          'Si l’enfant rapporte ses affaires après des études ou une colocation, prévoyez un arrêt au garage ou dans l’entrée. Les vêtements passent à **60 °C**, le petit bazar est trié à la lumière, et le matelas de l’ancien logement ne franchit pas le seuil sans avoir été examiné sur ses deux faces. Un samedi de tri évite un hiver de démangeaisons. Et si la chambre doit accueillir un petit-enfant, contrôlez le lit à barreaux descendu du grenier comme vous le feriez pour un lit acheté d’occasion : vis, encoches, dessous du sommier.',
        ],
      },
      {
        t: 'Mur commun, jardins voisins : la conversation à avoir',
        paras: [
          'Dans la cité ouvrière née en **1926** près du triage, les maisons se tiennent par l’épaule. On se connaît, on se prête l’échelle, on s’entend tousser à travers la cloison. Cette proximité est une chance : une phrase dite devant le portail peut épargner des mois de va-et-vient à l’insecte.',
          'Que dire ? Les faits. « Nous avons trouvé des punaises dans la chambre du haut, celle qui touche la vôtre. Un technicien vient mardi. Avez-vous eu des piqûres ? » Précisez que cela n’a rien d’une question d’hygiène, car l’insecte cherche un dormeur et rien d’autre. Selon l’Anses, il ne transmet pas de maladie connue ; cela aide aussi à faire baisser la voix et la tension.',
          'Si le voisin a le moindre doute, proposez que son mur soit regardé pendant la même visite. Nous éclairons alors le pied de la cloison des deux côtés, les plinthes et les passages de tuyaux. Quand il n’y a rien, on le sait et l’on se concentre sur votre chambre. Quand il y a quelque chose, chacun reçoit son propre devis, et les deux logements avancent au même rythme. Reste la question du jardin, que l’on nous pose à chaque belle saison : la haie, l’abri et le tas de bois ne servent pas de relais. L’insecte vit au chaud, à l’intérieur, à quelques pas d’un lit. C’est donc bien par le bâti, et non par la pelouse, qu’il faut raisonner.',
        ],
      },
      {
        t: 'Foire à la photo, vide-greniers : les petits objets comptent aussi',
        paras: [
          'Chaque année, à la mi-mars, Chelles accueille une foire réputée de matériel photo de collection et d’occasion. On y achète un boîtier, un objectif, une vieille sacoche doublée de feutrine. On se méfie à raison des matelas récupérés, mais on oublie qu’un **étui rembourré** ou une valise ancienne offre les mêmes replis, en plus petit.',
          'Le bon geste tient dans une boîte en plastique à couvercle. Tout ce qui revient d’une brocante y attend son tour. Vous sortez les objets un par un, sous une lampe de bureau, en regardant les coutures, les charnières, les doublures décollées. Un tissu qui supporte la machine va à 60 °C ; un petit accessoire en textile peut passer au congélateur à **−20 °C pendant 72 heures** au minimum. Pour un appareil ou une optique, contentez-vous de l’examen visuel.',
          'Même logique pour les livres, les cadres et les jouets en bois. L’occasion figure parmi les facteurs de risque cités par l’Anses, avec les voyages et le logement partagé. Rien n’oblige à y renoncer : il suffit d’installer un sas entre la trouvaille et la chambre. Un rebord de fenêtre dans la cuisine, une étagère du garage ou la baignoire font très bien l’affaire, pourvu que l’objet n’y séjourne pas près d’un couchage. Pour les vêtements, notre fiche [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) donne la marche à suivre.',
        ],
      },
      {
        t: 'Vivre dans un ensemble de la Grande Prairie ou de Noue-Brossard',
        paras: [
          'Ici, le problème ne se pose plus par maison mais par **colonne**. Les salles de bains se superposent, les conduits aussi, et une punaise dérangée au troisième peut réapparaître au quatrième. Votre meilleur outil n’est pas un produit, c’est un carnet : qui a été piqué, dans quelle pièce, depuis quelle semaine.',
          'Transmettez ces notes au bailleur ou au syndic avec deux ou trois photos nettes. La ville compte 4 835 logements HLM loués vides, et leurs occupants y vivent depuis 14,8 ans en moyenne : les voisins de palier se connaissent, ce qui rend l’information plus facile à réunir. Demandez que les logements d’à côté, du dessus et du dessous soient visités en même temps que le vôtre.',
          'En attendant, gardez vos affaires chez vous. Descendre le matelas par l’ascenseur, entreposer des sacs dans la cave ou poser un fauteuil près des boîtes aux lettres, c’est offrir une promenade à la colonie. Gardez aussi le même lit. Le reste, c’est notre travail : contrôle des cloisons, traitement des punaises de lit dans chaque appartement touché, puis retour dix à quinze jours après. Pensez enfin aux absents : un logement dont l’occupant est en vacances ou à l’hôpital fait partie de la colonne comme les autres, et le gardien sait en général à qui demander la clé. L’article sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) aide à préparer l’échange.',
        ],
      },
      {
        t: 'Studio d’étudiant ou premier emploi, à deux pas du RER',
        paras: [
          'Grâce à ses trains, Chelles attire des étudiants, et des logements leur ont été réservés. On compte ici 6 820 habitants de 15 à 24 ans. Le premier chez-soi se remplit vite : un matelas cédé par le locataire sortant, une chaise trouvée en ligne, deux coussins offerts. Chaque don a une histoire que personne ne raconte.',
          'Avant d’accepter, posez deux questions simples : depuis quand, et pourquoi vous en séparez-vous ? Regardez ensuite l’objet vous-même, retourné, à la lumière du jour. Dans un studio meublé, l’état des lieux est le moment idéal pour soulever le couchage devant le propriétaire. Une remarque écrite ce jour-là, avec une photo, vaut mieux qu’un échange de messages six semaines plus tard.',
          'Et si les piqûres commencent en pleine période d’examens ? N’allez pas dormir chez un camarade, vous risqueriez d’emporter l’insecte dans votre sac. Un studio, chez nous, c’est **290 € TTC**, second passage compris, et la cryogénie n’imprègne ni les cours ni les vêtements. Prévenez aussi votre bailleur, à qui il revient de fournir un logement exempt de nuisibles.',
        ],
      },
      {
        t: 'Vous louez à des voyageurs, ou vous en recevez',
        paras: [
          'Entre trois hôtels, une résidence de tourisme et l’île de loisirs toute proche, Chelles loge aussi des gens de passage. Celui qui ouvre une chambre à la nuitée doit penser à la valise du client précédent autant qu’à celle du suivant.',
          'Installez un porte-bagages métallique, loin du lit, et retirez les dessus-de-lit épais dont personne ne lave jamais la doublure. À chaque changement, la personne qui refait le couchage passe la main sous le bord du matelas et regarde le drap-housse avant de le mettre en boule. Un point noir ? **La chambre s’arrête là**, et l’on nous envoie la photo avant de prendre la réservation suivante.',
          'Dans l’autre sens, vous êtes peut-être l’hôte de votre famille. Le canapé du salon devient un lit pour trois nuits, puis tout le monde repart. Le lendemain, dépliez-le entièrement, aspirez les plis et observez la toile du dessous. Pour un séjour chez les autres, gardez la valise fermée, sur un support dur. Une fois rentré, videz-la dans la salle de bains, le linge d’un côté, la trousse de l’autre, et passez une lampe dans les poches intérieures. Notre page [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) complète ces réflexes.',
        ],
      },
      {
        t: 'Après l’alerte : la soirée qui évite les erreurs',
        paras: [
          'Il est vingt-deux heures, vous venez d’écraser une bête brune sur l’oreiller. La tentation est grande de tout sortir sur la pelouse. Ne faites rien de tel. Capturez plutôt l’insecte sous un ruban adhésif transparent, collez-le sur une feuille et prenez une **photo nette**, avec une pièce de monnaie pour l’échelle.',
          'Changez ensuite les draps en les roulant vers l’intérieur, directement dans un sac que vous porterez jusqu’au tambour. Une lessive à 60 °C règle le sort de ce qui s’y trouvait. Décollez le lit du mur, rentrez les pans de la couette, et couchez-vous dans la même chambre. Passer sur le canapé reviendrait à inviter l’insecte dans une pièce de plus : il cherche le dormeur, où que vous alliez.',
          'Le lendemain matin, listez les couchages, les derniers voyages, les derniers achats d’occasion. Cette demi-page nous fait gagner un temps considérable : elle dit si le foyer est récent, si d’autres chambres sont concernées et par où commencer. Si vous hésitez encore sur l’identité de la bête, comparez avec notre fiche [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble). En cas de vraie **urgence**, un enfant couvert de boutons ou un déménagement dans la semaine, dites-le dès la première phrase.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Chelles : exemple type dans un pavillon de deux étages',
    intro: 'Imaginons une maison des Coudreaux : quatre personnes, trois chambres, un bureau avec canapé-lit, des traces dans une seule pièce. Voici l’enchaînement.',
    etapes: [
      { t: 'Dimanche soir, la photo', x: 'Vous l’envoyez par WhatsApp. Nous disons s’il s’agit bien d’une punaise de lit, puis nous demandons combien de couchages compte la maison et qui y dort.' },
      { t: 'Le prix, noir sur blanc', x: 'Un devis gratuit détaille les pièces à traiter et celles à contrôler. Vous avez le montant sous les yeux avant de réserver une date.' },
      { t: 'La veille, chacun sa mission', x: 'Un adulte lance les lessives, un autre dégage le pourtour des lits, les enfants rangent leurs jouets dans des caisses fermées. Les meubles, eux, ne changent pas d’étage.' },
      { t: 'Premier passage', x: 'Le technicien commence par la chambre signalée, poursuit par le palier et finit par le canapé-lit. Froid sur les tissus, vapeur dans les bois, insecticide seulement si l’ampleur le justifie.' },
      { t: 'L’entre-deux', x: 'Pendant dix à quinze jours, des œufs peuvent encore éclore. Une piqûre isolée ne signifie pas un échec : notez-la, continuez à dormir au même endroit et attendez la seconde visite, comprise dans le prix.' },
      { t: 'Un an de recul', x: 'Attestation rangée avec les papiers de la maison, garantie en cours. À Noël, quand la famille remplit de nouveau les chambres, un simple contrôle des lits après le départ suffit.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Chelles : six questions pour choisir votre exterminateur',
    intro: 'Vous allez ouvrir vos placards et vos chambres à un inconnu. Il est normal de l’interroger d’abord. Notez les réponses, elles se comparent très bien sur une feuille.',
    criteres: [
      { t: '« Combien, et pour quelles pièces ? »', x: 'Le devis doit nommer chaque chambre. Pour une maison de cinq pièces, un total sans détail ne permet pas de savoir ce qui sera réellement traité.' },
      { t: '« Quand revenez-vous ? »', x: 'La seconde visite est liée à l’éclosion des œufs, en 7 à 15 jours. Elle doit être prévue dès le départ. La nôtre est comprise.' },
      { t: '« Qui manipule les produits ? »', x: 'Une personne titulaire du **Certibiocide**. Faites-vous montrer le certificat, surtout si des enfants vivent dans la maison.' },
      { t: '« Que ferez-vous du matelas ? »', x: 'La réponse attendue est un traitement, pas une benne. Le froid et la vapeur évitent de jeter une literie en bon état.' },
      { t: '« Que se passe-t-il si j’en revois une ? »', x: 'Demandez la durée de la garantie et les pièces couvertes, par écrit. Notre engagement est d’**un an** dans les pièces traitées.' },
      { t: '« Quel papier me restera-t-il ? »', x: 'Une société de désinsectisation remet une attestation datée. Elle servira auprès d’un bailleur, d’un syndic ou d’un futur acquéreur.' },
    ],
  },
  faq: [
    { q: 'Faut-il prévenir les parents dont l’enfant a dormi chez nous à Chelles ?', a: 'Oui, dès que l’insecte est confirmé. Un message court suffit : la date de la soirée, le conseil de laver le pyjama et le duvet à 60 °C, et l’idée de regarder le lit pendant quelques semaines. Vous leur rendez service, et vous évitez qu’une punaise fasse l’aller-retour entre deux maisons à la prochaine invitation.' },
    { q: 'Un sous-sol aménagé en chambre est-il plus exposé aux punaises ?', a: 'Non, pas par nature : l’insecte suit les dormeurs, pas l’humidité ni l’obscurité d’un étage. Ce qui compte est l’usage. Un clic-clac prêté à plusieurs personnes dans l’année mérite plus d’attention qu’un lit occupé par la même personne. Lors d’une visite, signalez ce couchage, il est facile à oublier dans la liste.' },
    { q: 'Combien de temps peut-on héberger des punaises sans s’en apercevoir ?', a: 'Plusieurs semaines, parfois davantage. Certaines personnes ne réagissent pas aux piqûres, et l’insecte ne sort que la nuit. Entre 21 et 27 °C, il faut environ un mois pour passer de l’œuf à l’adulte. Quand les premiers points noirs se voient sur le drap, une génération a donc déjà pu grandir près du lit.' },
    { q: 'Peut-on continuer à prendre le train avec des punaises chez soi ?', a: 'Oui. Prenez simplement quelques précautions pour ne pas transporter l’insecte : un manteau accroché dans l’entrée plutôt que jeté sur le lit, un sac qui ne traîne pas au pied du matelas, des vêtements propres rangés dans une poche fermée. Les wagons ne sont pas l’endroit où les colonies s’installent ; les chambres, si.' },
    { q: 'Le propriétaire d’un meublé à Chelles doit-il changer la literie ?', a: 'Pas forcément : un matelas et un sommier se traitent par le froid ou la vapeur. Le bailleur doit en revanche fournir un logement exempt de nuisibles, selon l’article 6 de la loi du 6 juillet 1989. Pour connaître vos droits de locataire, appelez le 0806 706 806, le numéro d’information sur les punaises.' },
    { q: 'Quelle différence entre une punaise de lit et un petit cafard ?', a: 'La silhouette. La punaise adulte est ovale, aplatie, brun rouge, et mesure de 5 à 7 mm ; elle reste près du couchage. Le cafard, plus allongé, avec de longues antennes, se rencontre surtout en cuisine. Une photo suffit à trancher. Si c’est un cafard, voyez notre page [cafards à Chelles](/cafards/chelles).' },
  ],
}
export default plus
