import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78005',
  signes: {
    titre: 'Punaises de lit à Achères : six signaux à surveiller avant que le niveau ne monte',
    intro: 'La ville a appris à lire le fleuve : une marque sur une pierre, un chiffre sur une croix. Une chambre se lit de la même façon. Voici les six repères à relever, du plus évident au plus discret.',
    items: [
      'L’adulte, brun et ovale, se glisse là où passerait à peine une carte de transport. Aux **Champs-de-Villars**, éclairez la baguette qui sépare le lino du mur, à hauteur de la tête de lit.',
      'La larve, claire, de 1,5 à 4,5 mm. Un ruban adhésif posé sur la couture du matelas, puis retiré, en ramène parfois une ; collez-le sur du papier blanc et photographiez.',
      'L’œuf, blanc, de la taille d’un grain de sel. Dans un pavillon de **Montsouris**, retournez la planche du sommier où sont vissés les pieds : elle reste toujours dans l’ombre.',
      'La tache noire, trace d’un repas digéré. Une seule ne dit rien, dix alignées dessinent une limite de crue : l’insecte remonte jusque-là, puis redescend se cacher.',
      'La piqûre, relevée au réveil. Notez aussi les nuits sans rien. Une série irrégulière n’exclut pas l’insecte, elle invite seulement à regarder les draps de plus près.',
      'Le foyer : la source, enfin. Insectes de toutes tailles, œufs, mues. N’essayez pas de l’éponger vous-même, montrez-nous son emplacement exact.',
    ],
  },
  chiffres: {
    titre: 'Achères en chiffres : une ville qui grandit, et ce que cela change face aux punaises de lit',
    intro: 'Entre 2012 et 2023, la commune est passée de 8 020 à 9 860 logements, et les petits appartements ont pris une place nouvelle. De nouveaux voisins arrivent, d’autres sont là depuis longtemps. Les deux ont intérêt à se parler.',
    lignes: [
      { i: 'Ensemble des logements', v: '9 860, contre 8 020 en 2012', x: 'La ville s’étoffe vite. Chaque immeuble livré, c’est une série de déménagements concentrés sur quelques semaines.' },
      { i: 'Logements de deux pièces', v: '1 627, soit 17,4 %', x: 'Ils étaient 936 en 2012. Une chambre unique, parfois occupée à trois avec un bébé, où le lit touche deux murs.' },
      { i: 'Logements de trois pièces', v: '3 043, soit 32,6 %', x: 'Le format le plus répandu. Deux chambres voisines, une cloison mince et un couloir court : on inspecte l’ensemble.' },
      { i: 'Locataires d’un logement HLM', v: '3 746 ménages, soit 40,1 %', x: 'Un même interlocuteur pour des immeubles entiers, qui peut demander l’ouverture de plusieurs portes le même matin.' },
      { i: 'Ancienneté moyenne en HLM', v: '13,3 ans', x: 'On connaît les habitudes de l’escalier. Un rideau fermé depuis des semaines s’y remarque, et cela aide.' },
      { i: 'Familles monoparentales', v: '1 470, soit 15,6 % des ménages', x: 'La mère ou le père gère seul le bailleur, le linge et les enfants. Un rendez-vous en soirée peut tout changer.' },
      { i: 'Hommes vivant seuls', v: '1 490, soit 15,9 % des ménages', x: 'Ils étaient 995 en 2012. Sans témoin à la maison, on repousse facilement l’appel à la semaine suivante.' },
      { i: 'Maisons', v: '2 652, soit 26,9 %', x: 'Leur nombre ne bouge presque pas. Quand un pavillon se vend, la visite mérite un détour par les chambres du haut.' },
      { i: 'Hébergement de passage', v: '2 hôtels, 120 chambres, et une résidence de 28 places', x: 'Un parc réduit, utile aux équipes en déplacement. La valise et le sac d’outils y dorment côte à côte.' },
    ],
    note: 'Chiffres de l’Insee : recensement de 2023, comparé à celui de 2012 lorsque c’est indiqué, et hébergements au 1er janvier 2026. Ils mesurent la ville, pas l’insecte.',
  },
  logements: {
    titre: 'Punaises de lit à Achères : quel traitement pour votre appartement ou votre pavillon ?',
    intro: 'Sur une voie ferrée, un aiguillage décide de la suite. Ici, c’est la forme du logement. Trouvez votre ligne, puis suivez-la jusqu’au bout.',
    lignes: [
      { l: 'Deux-pièces récent de la Petite Arche', risque: 'Lit entre deux murs, berceau, penderie coulissante', methode: '**Cryogénie** sur le lit, vapeur au pied des cloisons', preparer: 'Dégager un côté du lit, un seul' },
      { l: 'Trois-pièces des Plantes d’Hennemont', risque: 'Chambre d’enfants, gaine du palier, plinthes', methode: 'Protocole **mixte** et inspection des voisins avec le bailleur', preparer: 'Confier un double des clés si vous travaillez ce matin-là' },
      { l: 'Grand appartement à la Barricade', risque: 'Plusieurs couchages, canapé du séjour', methode: 'Froid sur toutes les literies atteintes, vapeur dans le couloir', preparer: 'Mettre les couvertures de réserve en sacs' },
      { l: 'Pavillon de Rocourt ou du Chêne-Feuillu', risque: 'Chambres du haut, sous-pente, lit d’appoint', methode: 'Lits touchés traités, escalier suivi à la **vapeur sèche**', preparer: 'Ouvrir la trappe de la sous-pente' },
      { l: 'Logement ancien près de Saint-Martin', risque: 'Plancher, encadrement de porte, papier décollé', methode: 'Vapeur dans les joints, froid sur le matelas', preparer: 'Ne pas recoller le papier peint avant la visite' },
      { l: 'Logement partagé par une équipe', risque: 'Lits de camp, duvets, sacs au sol', methode: 'Tous les couchages au cours du même passage', preparer: 'Réunir les dates d’arrivée de chacun' },
    ],
    fin: 'Les petites surfaces, studio ou T1, démarrent à 290 € TTC. Pour les autres, envoyez une photo de chaque chambre et recevez un devis gratuit, chiffré avant tout déplacement.',
  },
  guide: {
    titre: 'Petits espaces, grandes tablées, portes fermées : le guide achérois contre les punaises de lit',
    intro: 'Une digue ne se construit pas le jour de la crue. Sept morceaux de digue, à poser quand tout est calme ; et si l’eau est déjà là, chacun dit aussi quoi faire.',
    blocs: [
      {
        t: 'Vivre à trois dans un deux-pièces : inspecter quand on ne peut pas tourner autour du lit',
        paras: [
          'Dans un appartement récent aux chambres compactes, le lit double occupe la chambre d’un mur à l’autre. Le berceau est coincé au pied, la penderie s’ouvre à moitié. On lit partout qu’il faut écarter le lit des murs. Certes. Encore faudrait-il qu’il y ait un endroit où l’écarter.',
          'Procédez comme au jeu du taquin, une pièce à la fois. Sortez d’abord ce qui se trouve sous le lit et posez-le sur le matelas, enveloppé dans un drap. Poussez ensuite l’ensemble vers la penderie et regardez le côté libéré : couture, sommier, plinthe, prise. Repoussez, recommencez de l’autre côté. **Deux demi-inspections valent une inspection complète.** Gardez le côté du berceau pour la fin, quand il est vide.',
          'Une petite chambre a aussi des avantages. Les cachettes y sont proches du lit et le traitement avance vite. Dites-nous simplement s’il reste un passage pour une personne et son matériel. Dans la chambre d’un tout-petit, le froid et la vapeur évitent de déposer un produit. L’enfant garde ainsi son coin, vous le vôtre. Après le second passage, réfléchissez à ce qui pourrait quitter la pièce : trois cartons de moins sous le sommier et la surveillance devient l’affaire d’un regard. Le guide sur les [punaises de lit et le bébé](/blog/punaises-de-lit-bebe) complète ces conseils.',
        ],
      },
      {
        t: 'Soirée pyjama : huit duvets sur la moquette du salon',
        paras: [
          'Un anniversaire de collégienne, huit amies, un film et des duvets en étoile. Le lendemain matin, on retrouve trois chaussettes orphelines, un oreiller inconnu et la certitude d’avoir trop mangé. Les parents ont pensé aux allergies et à l’heure du retour. Personne n’a pensé aux sacs, empilés toute la nuit sur le lit de la chambre voisine.',
          'Un peu d’organisation suffit, sans gâcher la fête. Annoncez que les sacs restent dans l’entrée et que chacune déroule son duvet à sa place. Proposez vos propres couvertures aux enfants qui n’en ont pas, plutôt que de faire circuler celles des autres. **Le matin, on secoue, on plie, on repart avec le sien.** Si l’oreiller mystérieux n’est réclamé par personne, il attend son propriétaire dans un sac fermé.',
          'Quand c’est votre enfant qui a été invité, videz son sac en rentrant et lavez le pyjama. Le duvet se regarde à la fermeture et à la capuche avant de regagner le placard. Et si, dix jours plus tard, une mère vous téléphone, un peu gênée, pour dire qu’elle a trouvé des punaises, ne raccrochez pas trop vite. Demandez dans quelle pièce les filles ont dormi, remerciez-la et contrôlez le lit de la vôtre. Une amitié de collège vaut mieux qu’un silence embarrassé, et une chambre prévenue tôt se remet vite. Expliquez aussi à votre fille que son amie n’y est pour rien, et invitez-la à nouveau dès que le second passage sera fait.',
        ],
      },
      {
        t: 'Le jour de la visite groupée, il manque toujours une porte',
        paras: [
          'Huit logements prévus, sept ouverts. Le huitième occupant travaille, dort, se méfie ou n’a pas lu l’avis glissé sous sa porte. Or c’est peut-être chez lui que se trouve la suite de l’histoire. Dans un grand ensemble, la réussite d’une journée d’inspection se joue moins dans les chambres que dans les jours qui précèdent.',
          'Si vous savez que vous serez absent, dites-le tout de suite. Proposez une autre heure, confiez vos clés à un proche, demandez un créneau en soirée ou le samedi : nous travaillons tous les jours, sans majoration. **Une absence annoncée est un simple réglage ; une absence découverte sur le palier coûte une seconde tournée.** Laissez un mot avec l’emplacement des lits et vos observations.',
          'Si c’est votre voisin qui n’ouvre pas, évitez de tambouriner. Il peut avoir honte, craindre une dépense ou redouter que l’on jette ses affaires. Rassurez-le sur ces trois points, qui font peur à tout le monde. La propreté n’est pas en cause. Un locataire peut rappeler que le bailleur lui doit un logement exempt de nuisibles, selon la loi du 6 juillet 1989. Et l’on ne vide pas son armoire sur le trottoir : les meubles et les matelas se traitent sur place dans bien des cas. Si le refus persiste, laissez le bailleur prendre la suite. De votre côté, indiquez au technicien quel mur vous partagez. Un traitement des punaises de lit peut commencer chez vous pendant que la porte voisine reste à ouvrir.',
        ],
      },
      {
        t: 'Seul avec le problème : parlez-en avant la dixième mauvaise nuit',
        paras: [
          'Il rentre du travail, dîne devant l’ordinateur, se couche tard. Un matin, des boutons sur l’avant-bras. Il achète une crème, change de lessive, retourne le matelas. Un mois passe. Il n’a rien dit à ses collègues, ni à sa sœur, ni au gardien, parce qu’il trouve l’affaire un peu ridicule. Plus d’un se reconnaîtra dans ce portrait imaginaire.',
          'Le silence a un prix, celui du temps. Une femelle pond de 200 à 500 œufs au cours de sa vie, et il faut environ un mois, entre 21 et 27 °C, pour qu’un œuf donne un adulte. Quatre semaines d’hésitation suffisent donc à faire naître une génération. **Un message de deux lignes interrompt ce calcul.** Pas besoin d’explications ni d’excuses : une photo, l’adresse, votre disponibilité. L’urgence est là, dans ce premier message ; le rendez-vous, lui, se choisit posément.',
          'Ensuite, laissez-vous aider. Demandez à un ami de tenir la lampe et de vérifier ce que vous ne pouvez pas voir, l’arrière de la tête de lit ou le dessous du sommier. Prévenez la personne chez qui vous passez vos week-ends. Dormez dans votre lit et non chez elle, pour ne pas déplacer le souci. Enfin, si l’inquiétude vous empêche de trouver le sommeil même après le traitement, parlez-en à un médecin ; cela arrive et n’a rien de honteux. L’insecte ne transmet pas de maladie connue, mais des nuits hachées finissent par peser. Pour vérifier seul, suivez [notre méthode de repérage](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Acheter un pavillon à Montsouris : regarder les chambres autrement',
        paras: [
          'Lors d’une visite, on ouvre les placards de la cuisine, on fait couler la douche, on imagine un potager. La chambre du haut reçoit un coup d’œil depuis la porte. C’est pourtant la pièce dont l’état est le plus facile à maquiller, puisqu’un lit bien fait et deux coussins cachent tout. Entrez, et prenez le temps de vous accroupir.',
          'Regardez ce qui appartient à la maison plutôt qu’aux vendeurs : la plinthe derrière le lit, l’angle du parquet, le cadre des prises, la trappe de la sous-pente. Ne touchez pas à leur literie, demandez-leur plutôt. « Avez-vous déjà fait traiter la maison contre des insectes ? » **Une attestation sortie d’un tiroir est une bonne nouvelle.** Elle dit quelles pièces ont été vues, quand, et si une garantie court encore.',
          'Une fois propriétaire, profitez des jours où la maison est vide. Faites le tour des chambres à la lampe avant de repeindre, car la peinture recouvre aussi les indices. Si un doute persiste, une détection canine peut être demandée sur devis ; elle prend tout son sens dans des pièces sans meubles. Apportez ensuite votre propre literie, contrôlée au départ. Il serait dommage de soupçonner les anciens occupants pour un passager arrivé dans votre camion. L’article sur la [détection canine](/blog/detection-canine-punaises-de-lit) précise dans quels cas elle aide à décider. Si l’insecte est trouvé, la maison vide offre les meilleures conditions pour un traitement des punaises de lit : tout est visible, rien n’est à déplacer.',
        ],
      },
      {
        t: 'Quatre ouvriers, un appartement, un chantier de trois mois',
        paras: [
          'Entre la zone d’activités, le fleuve et les projets de transport, Achères voit passer des équipes venues d’autres régions. Imaginons quatre collègues logés ensemble. Ils se lèvent à cinq heures, rentrent fatigués, dorment dans deux chambres et repartent le vendredi. Les lits changent d’occupant quand un chantier s’achève et qu’un autre commence.',
          'L’employeur ou le gestionnaire doit donc suivre les couchages, pas les personnes. Numérotez les lits, notez les dates d’arrivée, fournissez des housses claires et des draps en double. **À chaque changement d’occupant, le matelas est regardé avant d’être refait.** Prévoyez un meuble à casiers près de la porte pour les sacs, et une corde ou un séchoir pour les vêtements de travail, à bonne distance des lits.',
          'Côté équipe, une règle suffit : celui qui voit quelque chose le dit à table, sans plaisanter. L’insecte ne distingue ni le chef ni l’apprenti. Si une trace est confirmée, les quatre couchages sont inspectés ensemble, et les familles prévenues avant le trajet du vendredi. Le traitement peut se faire en fin de journée. Nous remettons une attestation au gestionnaire, qui pourra la montrer au propriétaire et à la prochaine équipe. Les entreprises trouveront nos modalités sur la page [professionnels](/professionnels), et les réflexes de voyage dans [que faire à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Après le traitement : réapprendre à dormir sans lampe de poche',
        paras: [
          'Le technicien est reparti, le second passage est fait, l’attestation est rangée. Pourtant, à deux heures du matin, vous soulevez encore le drap. La moindre miette devient suspecte, la moindre démangeaison relance l’enquête. Cette vigilance est compréhensible. Elle doit simplement trouver une forme supportable.',
          'Donnez-lui un horaire. Un contrôle par semaine, le jour des draps, pendant un mois environ. Dix minutes, lumière du jour, téléphone pour comparer avec la photo précédente. **En dehors de ce rendez-vous, on ne cherche plus.** Si vous partagez votre lit, décidez ensemble qui s’en charge ; deux inspecteurs inquiets s’alarment l’un l’autre.',
          'Apprenez aussi à trier ce que vous trouvez. Une ancienne tache lavée reste parfois visible, une mue peut tomber d’un recoin longtemps après la mort de l’insecte. Ce qui compte, c’est le nouveau : un point qui n’était pas sur la photo, un insecte vivant, des piqûres qui reprennent en série. Dans ce cas, écrivez-nous, la garantie d’un an est faite pour cela, et ne pulvérisez rien en attendant. Dans le cas contraire, remettez vos beaux draps, ressortez les coussins, invitez des amis. Le traitement des punaises de lit est réussi le jour où l’on n’y pense plus. Notre page [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser) donne les repères de cette période.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Exemple type à Achères : le traitement des punaises de lit gare après gare',
    intro: 'Prenons une mère et ses deux enfants dans un trois-pièces des Plantes d’Hennemont. Elle prend le RER à sept heures, rentre à dix-neuf, et découvre des taches un mardi soir.',
    etapes: [
      { t: 'Terminus du doute', x: 'Une photo prise au flash part au 07 68 07 72 19 avant minuit. La confirmation arrive, et avec elle deux questions : combien de lits, qui habite derrière la cloison ?' },
      { t: 'Première correspondance : le bailleur', x: 'Elle transmet l’image, la date et notre devis gratuit. Le gardien prévient les voisins de palier et note qui sera présent.' },
      { t: 'Quai de départ', x: 'Deux machines à 60 °C, des sacs fermés par prénom, un passage autour des lits. Les enfants dorment à leur place habituelle.' },
      { t: 'Premier arrêt, un samedi', x: 'Le lit de la mère et le superposé sont traités par le froid, la vapeur suit la cloison. Le logement voisin est inspecté, il ne montre rien.' },
      { t: 'Second arrêt, un soir de semaine', x: 'Dix à quinze jours plus tard, retour du technicien après le travail. Les larves sorties entre-temps sont éliminées, sans supplément pour l’horaire.' },
      { t: 'Voie libre', x: 'Attestation pour elle, copie pour le bailleur. Pendant un an, la garantie couvre les pièces traitées ; un message suffit à la faire jouer.' },
    ],
  },
  choisir: {
    titre: 'Achères : six pierres solides pour choisir son entreprise contre les punaises de lit',
    intro: 'Une digue cède par son point le plus faible, un traitement aussi. Vérifiez chaque pierre avant de confier votre logement à une société de désinsectisation.',
    criteres: [
      { t: 'La pierre du diagnostic', x: 'Quelqu’un a regardé votre photo et vous a répondu par un nom d’insecte. Si l’on vous propose un produit avant cela, passez votre chemin.' },
      { t: 'La pierre du prix', x: '**290 € TTC** pour commencer chez nous, en studio ou en T1. Les autres logements reçoivent un montant écrit, gratuit, avant le déplacement.' },
      { t: 'La pierre du calendrier', x: 'Deux dates, séparées de dix à quinze jours, inscrites sur le même devis. Nos deux passages sont compris, soir et week-end sans supplément.' },
      { t: 'La pierre du métier', x: 'L’exterminateur qui emploie un insecticide professionnel possède le **Certibiocide**. Il connaît aussi le froid et la vapeur, et sait dire non au produit.' },
      { t: 'La pierre du voisinage', x: 'En immeuble, demandez comment les logements contigus seront contrôlés et qui les préviendra. Le silence sur ce point est un mauvais signe.' },
      { t: 'La pierre du long terme', x: 'Un an de garantie écrite et une attestation datée. Six mois plus tard, c’est ce papier qui parlera pour vous.' },
    ],
  },
  faq: [
    { q: 'Comment inspecter un lit coincé entre deux murs ?', a: 'Travaillez en deux temps. Glissez le lit d’un côté pour examiner la couture, le sommier et la plinthe libérés, puis repoussez-le pour voir l’autre. Un miroir de poche et une lampe aident à regarder derrière la tête de lit. Si vous ne pouvez rien bouger, photographiez ce qui est accessible et dites-le-nous : le technicien s’occupera du reste.' },
    { q: 'Mon enfant a dormi chez une amie dont la maison est infestée : que faire ?', a: 'Lavez à 60 °C son pyjama et ses vêtements, videz le sac dans la salle de bains et contrôlez le duvet, couture par couture. Inspectez ensuite son lit une fois par semaine pendant un mois environ. L’enfant peut aller en classe et dormir chez lui normalement. Sans trace dans la literie, aucun traitement n’est nécessaire.' },
    { q: 'Je ne pourrai pas être présent le jour de l’inspection collective : comment faire ?', a: 'Prévenez le bailleur dès réception de l’avis et proposez une solution : clés confiées à un proche, autre créneau, visite en soirée ou le samedi. Laissez les lits accessibles et une note avec vos observations. Votre logement ne doit pas être sauté, car un seul appartement non contrôlé peut fausser le bilan de tout le palier.' },
    { q: 'Faut-il demander au vendeur d’un pavillon s’il a eu des punaises de lit ?', a: 'Oui, la question est simple et utile. Demandez aussi si une attestation existe, quelles pièces ont été traitées et à quelle date. Pendant la visite, regardez les plinthes, les prises et l’angle des parquets dans les chambres. Après la remise des clés, refaites un contrôle dans la maison vide, avant les peintures et l’arrivée de votre literie.' },
    { q: 'Je continue à me gratter après le traitement : est-ce un échec ?', a: 'Pas forcément. D’anciennes piqûres peuvent démanger encore, et l’inquiétude rend attentif à la moindre sensation. Fiez-vous à la literie plutôt qu’à la peau : un point noir nouveau ou un insecte vivant justifie un appel. Comparez avec vos photos précédentes. Si les lésions persistent ou s’étendent, demandez l’avis d’un médecin ou d’un pharmacien.' },
    { q: 'Une inondation ou un lavage à grande eau élimine-t-il les punaises ?', a: 'Non, l’eau froide versée sur un sol ne règle pas une infestation et abîme le logement. Les œufs restent collés dans les fentes et les insectes se tiennent près du lit, pas au milieu du carrelage. Seuls le linge lavé à 60 °C et un traitement au contact, par le froid, la vapeur ou un insecticide professionnel, agissent. Gardez la serpillière pour plus tard.' },
  ],
}
export default plus
