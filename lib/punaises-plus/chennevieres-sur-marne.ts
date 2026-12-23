import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94019',
  signes: {
    titre: 'Punaises de lit à Chennevières-sur-Marne : les reconnaître en six coups d’œil',
    intro: 'Une loupe de philatéliste, un carnet, une lampe de poche : voilà l’équipement. Commencez par la chambre où l’on dort le plus et notez l’emplacement de chaque trace, même douteuse.',
    items: [
      'Son abdomen porte de fines rayures et s’allonge quand elle a mangé. Dans une maison des **coteaux**, regardez sous le nez des marches en bois qui mènent aux chambres.',
      'Sans repas, les larves ne grandissent pas : elles restent donc près du dormeur. Contrôlez le galon d’un matelas d’enfant et la fente entre le lit et la commode.',
      'Chacun mesure un millimètre et se soude à son support. Près de l’**église Saint-Pierre**, dans les maisons anciennes, éclairez la rainure des portes d’armoire.',
      'Une trace pâlie par les lavages peut dater de l’an dernier, une trace foncée et bombée est récente. Au **Bois-l’Abbé**, relevez aussi celles qui bordent la porte de la gaine.',
      'Deux personnes couchées côte à côte ne réagissent pas de la même façon. Celui qui n’a rien sur la peau doit inspecter le lit avec le même soin.',
      'Vous soulevez une latte et tout y est, du plus petit au plus gros. Reposez-la doucement : la colonie doit rester à cet endroit jusqu’à la visite.',
    ],
  },
  chiffres: {
    titre: 'Habiter Chennevières-sur-Marne : neuf chiffres utiles face aux punaises de lit',
    intro: 'Une ville de belvédère où l’on s’installe pour longtemps, dans des logements dont près de la moitié ont vu le jour entre 1971 et 1990. Le recensement confirme cette stabilité et révèle aussi des foyers de plus en plus petits.',
    lignes: [
      { i: 'Logements bâtis de 1971 à 1990', v: '3 462, soit 44,6 %', x: 'La génération dominante, avec ses faux plafonds de salle d’eau, ses placards maçonnés et ses plinthes clouées.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '4 039, soit 51,3 %', x: 'Un sur deux. Les meubles ne bougent plus, ce qui protège des apports mais laisse les recoins sans surveillance.' },
      { i: 'Ancienneté en logement HLM', v: '18,7 ans en moyenne', x: 'Près de deux décennies au même étage. Ces habitants sont la meilleure mémoire de l’immeuble.' },
      { i: 'Propriétaires', v: '4 427 ménages, soit 56,2 %', x: 'La décision se prend en famille, autour d’un devis, sans courrier préalable.' },
      { i: 'Personnes vivant seules', v: '2 854, contre 2 022 en 2012', x: 'Dont 1 595 femmes. Certaines occupent une maison entière et n’en utilisent plus que deux pièces.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 385, soit 12,7 %', x: 'L’âge des voyages hors saison. Une valise qui part cinq fois par an demande une place fixe à la maison.' },
      { i: 'Appartements', v: '5 724, soit 66,6 %', x: 'Deux logements sur trois, au Bois-l’Abbé mais aussi dans les résidences du plateau.' },
      { i: 'Maisons', v: '2 819, soit 32,8 %', x: 'Sur un terrain en pente, elles s’organisent en demi-niveaux que l’inspection doit tous couvrir.' },
      { i: 'Logements vacants', v: '544', x: 'Une maison en vente reste parfois meublée des mois. Ses lits se vérifient avant d’être donnés ou débarrassés.' },
    ],
    note: 'Ces données viennent du recensement de 2023. Elles éclairent la manière de chercher, elles ne disent rien de la fréquence des punaises dans la commune, que personne ne mesure.',
  },
  logements: {
    titre: 'Tour, maison, résidence : traiter les punaises de lit à Chennevières-sur-Marne sans se tromper de méthode',
    intro: 'Chaque ligne part d’un lieu précis et se termine par un geste. Le reste, démontage et traitement, revient au technicien.',
    lignes: [
      { l: 'Maison en demi-niveaux sur les coteaux', risque: 'Chambres, marches en bois, coin télévision', methode: '**Vapeur sèche** dans l’escalier, froid sur les lits', preparer: 'Laisser les tapis d’escalier en place' },
      { l: 'Appartement d’une tour du Bois-l’Abbé', risque: 'Porte de gaine, plinthes, chambres', methode: 'Protocole **mixte**, signalement de la colonne au bailleur', preparer: 'Demander aux voisins s’ils ont des traces' },
      { l: 'Maison ancienne du vieux village', risque: 'Planchers, armoires, lit d’époque', methode: 'Vapeur lente, neige carbonique sur la literie', preparer: 'Vider les armoires qui touchent le lit' },
      { l: 'Résidence des Hauts ou des Bordes', risque: 'Placards maçonnés, tête de lit, canapé', methode: '**Cryogénie** et contrôle des trappes', preparer: 'Prévenir le syndic, libérer l’accès aux trappes' },
      { l: 'Grande maison occupée par une seule personne', risque: 'Lit, fauteuil, chambre fermée à l’étage', methode: 'Traitement des pièces utilisées, contrôle des autres', preparer: 'Se faire aider pour le linge et les escaliers' },
      { l: 'Maison meublée mise en vente', risque: 'Literies, canapés, tapis roulés', methode: 'Inspection, puis traitement avant de débarrasser', preparer: 'Suspendre les dons et les ramassages' },
    ],
    fin: 'Un doute sur la ligne qui vous concerne ? Écrivez-nous l’année approximative de votre logement et le nombre de personnes qui y dorment. Le prix dépend surtout de ce second point, comme l’explique la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Chennevières-sur-Marne : mener l’enquête, protéger la maison, tenir toute l’année',
    intro: 'Certains problèmes se règlent avec de la méthode plus qu’avec des produits. Ce guide apprend à remonter une piste, à voyager léger, à jeter sans contaminer et à répartir l’effort sur douze mois.',
    blocs: [
      {
        t: 'Quatre questions pour remonter la piste dans une maison en pente',
        paras: [
          'Qui s’est gratté le premier ? La réponse désigne une chambre, pas un coupable. Où cette personne a-t-elle dormi dans les semaines précédentes ? Vous tenez peut-être l’origine. Quel objet est entré dans la maison à la même période ? Un matelas de camping, un sac de voyage, une caisse de jouets. Enfin, qui a changé de lit depuis ? Cette dernière question indique où la colonie a pu se rendre.',
          'Reportez les réponses sur un croquis de profil, niveau par niveau, comme une coupe d’architecte. Les maisons des coteaux ont des demi-étages, un palier qui sert de salon, une chambre au niveau du jardin. Les insectes suivent ces enchaînements : du lit vers la marche, de la marche vers le fauteuil où l’on lit. Un trait au crayon entre les points touchés montre **un sens de circulation**, et donc les pièces à contrôler ensuite.',
          'Confiez ce croquis au technicien. Il gagnera du temps et vous poserez de meilleures questions. S’il trouve un foyer là où vous n’aviez rien noté, l’enquête reprend : quelqu’un y a dormi, ne serait-ce qu’un après-midi. Pour vous guider dans la recherche des recoins, gardez à portée de main la page [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit) et cochez les emplacements au fur et à mesure.',
        ],
      },
      {
        t: 'Croisières, circuits, cures : voyager à la retraite sans rien rapporter',
        paras: [
          'Entre 65 et 79 ans, on part en mai, on repart en octobre, et la valise reste ouverte dans la chambre d’amis entre deux billets. Or c’est justement cette pièce qui reçoit les petits-enfants. Rangez vos bagages ailleurs, debout, fermés, sur une étagère du cellier. Une grande housse de vêtements à fermeture éclair fait un excellent placard à valises.',
          'Dans un circuit organisé, on change de lit chaque soir ou presque. Impossible de tout démonter à chaque étape. Tenez-vous à un geste unique, toujours le même : le sac sur le porte-bagages ou dans la baignoire, **jamais sur le second lit**. Le linge porté va dans une poche étanche. Si un compagnon de voyage évoque des boutons, ne changez pas de place dans le car, vérifiez simplement vos affaires le soir.',
          'Au retour, la fatigue commande. Laissez la valise dans l’entrée, prenez une douche, mettez au lavage ce que vous portiez. Le tri attendra demain, à la lumière du jour. Traitez à 60 °C ce qui peut l’être, passez l’aspirateur dans la doublure. Et prévenez votre conjoint resté à la maison si vous avez des marques, car il ne pensera pas à regarder son propre oreiller. Notre page [punaises à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) couvre la question des preuves à réunir sur place.',
        ],
      },
      {
        t: 'Des boutons : faut-il appeler le médecin ou le désinsectiseur ?',
        paras: [
          'Les deux ont leur rôle, et l’ordre compte. La peau raconte une réaction, le lit raconte une cause. Avant tout rendez-vous, consacrez vingt minutes au matelas, au sommier et au mur. Vous trouvez des points noirs, une mue, un insecte ? Le diagnostic est posé, appelez-nous. Vous ne trouvez rien, après deux recherches sérieuses à quelques jours d’écart ? Montrez vos boutons à un médecin.',
          'Certaines situations justifient de le consulter d’emblée : une démangeaison intense entre les doigts, des plaques qui suintent, de la fièvre, un enfant très gêné. Les acariens, eux, ne piquent pas ; ils provoquent plutôt des éternuements et un nez bouché au réveil. La comparaison [acariens ou punaises de lit](/blog/acariens-ou-punaises-de-lit) évite bien des traitements inutiles, dans un sens comme dans l’autre.',
          'Un exterminateur ne soigne pas la peau et ne doit pas s’y risquer. En revanche, il lit une literie mieux que personne. Apportez au médecin les photos du lit, apportez-nous l’avis du médecin s’il en a donné un. **Aucun produit** ne doit être répandu dans la chambre avant que la cause soit établie : vaporiser un matelas pour une allergie aggraverait la gêne sans rien résoudre.',
        ],
      },
      {
        t: 'Au Bois-l’Abbé, s’appuyer sur ceux qui habitent l’immeuble depuis longtemps',
        paras: [
          'Un locataire HLM de la commune est installé depuis 18,7 ans en moyenne, selon l’Insee. Ces voisins connaissent la gaine qui fuit, l’appartement refait en mars, le locataire que l’on ne voit jamais. Leur parole a du poids auprès du gestionnaire. Demandez-leur ce qu’ils ont remarqué, avant même de décrire votre propre situation.',
          'Si une association de locataires existe dans votre immeuble, proposez-lui un rôle précis : recueillir les signalements, sans juger, et les transmettre groupés. Un courrier qui mentionne cinq logements d’une même colonne, avec les dates, ne se classe pas dans la pile des réclamations ordinaires. Il permet au bailleur de passer **une seule commande** et d’obtenir une attestation par appartement.',
          'Pensez aussi à ceux qui lisent mal le français, qui travaillent la nuit ou qui craignent d’être mal vus. Une image vaut toutes les affiches : la photo de l’insecte, une flèche vers le matelas, le numéro du gestionnaire. Un traitement des punaises de lit coordonné suppose que chacun ait compris quoi faire. Celui qui n’ouvre pas, par peur ou par ignorance, mérite une visite d’un voisin de confiance plutôt qu’un reproche.',
        ],
      },
      {
        t: 'Jeter un meuble infesté sans offrir le problème au voisinage',
        paras: [
          'Parfois le verdict est clair : ce sommier crevé ne sera pas sauvé. Sa sortie demande plus de soin que son traitement. Attendez le passage du technicien, qui réduira la population avant le transport. Enveloppez ensuite le meuble **dans la chambre**, de haut en bas, avec un film étanche et du ruban large. Chaque ouverture oubliée laisse tomber des insectes dans l’escalier.',
          'Écrivez « punaises de lit, ne pas prendre » sur deux faces, en grosses lettres. Même fatigué, un canapé posé au bord de la route trouve preneur en une heure. Juste avant la pose du film, rendez-le inutilisable, d’un coup de cutter dans le tissu ou d’un pied retiré : ce qui paraît brutal évite à un étudiant de le monter chez lui. Renseignez-vous sur la date de ramassage et ne sortez l’objet qu’au dernier moment.',
          'Le trajet vers la déchetterie appelle quelques précautions. Protégez le coffre d’une bâche, que vous jetterez avec le reste. Passez l’aspirateur au retour, dans les rails des sièges et le tapis. Les conseils détaillés sur [les punaises dans la voiture](/blog/punaises-de-lit-voiture) sont utiles ce jour-là. Enfin, n’achetez pas le remplaçant avant le second passage : un lit neuf monté trop tôt subirait le sort de l’ancien.',
        ],
      },
      {
        t: 'Seule dans une grande maison : réduire le terrain à surveiller',
        paras: [
          'La commune compte 1 595 femmes et 1 259 hommes vivant seuls. Plusieurs ont élevé une famille dans la maison où ils dorment encore, et n’occupent plus qu’une chambre, une cuisine, un fauteuil près de la fenêtre. Quand quelque chose les pique, l’ampleur supposée de la tâche décourage. Quatre chambres, deux escaliers, trente ans d’affaires : par où commencer, et avec quels bras ?',
          'Par le lit et le fauteuil, tout simplement. C’est là que vous vous reposez, c’est donc là que l’insecte se nourrit. Demandez à un proche ou à une voisine de tenir la lampe, et regardez ensemble. Si vous trouvez des traces, nous traitons ces deux endroits, et nous **contrôlons** le reste. Jusqu’à la visite, les portes des pièces inutilisées peuvent demeurer fermées, et leur linge attendre.',
          'Dites-nous au téléphone ce que vous ne pouvez pas faire : monter un étage avec un sac, vous baisser, déplacer une table. Le technicien organisera la visite en conséquence. Gardez pour vous les décisions, et pour nous la manutention. Après l’intervention, un seul geste mensuel suffit, soulever le coin du matelas du côté où vous dormez. Vos enfants, prévenus, feront le tour complet lors de leur passage.',
        ],
      },
      {
        t: 'Un calendrier de vigilance, saison par saison',
        paras: [
          'Au printemps, on ouvre la maison : c’est le moment de regarder les matelas d’appoint et de laver leurs housses. En été, on reçoit et l’on voyage ; la règle des bagages prime sur tout le reste. À la rentrée, un contrôle général des lits rattrape ce que les vacances ont pu apporter. L’hiver, on se concentre sur le canapé, les plaids et le lit des invités de fin d’année.',
          'Inscrivez ces quatre rendez-vous à côté du ramonage et de la révision de la chaudière. Une demi-heure chacun, pas davantage. En dehors de ces dates, vivez normalement. L’insecte se développe toute l’année dans un logement chauffé, il n’existe pas de saison morte ; mais une maison regardée quatre fois l’an n’abrite jamais une colonie très ancienne. Et plus elle est prise tôt, plus le traitement des punaises de lit reste court.',
          'Donnez à chacun sa part. L’un regarde les lits, l’autre les fauteuils, un troisième photographie et classe les images dans un dossier du téléphone, une par pièce et par saison. En comparant janvier et avril, une tache nouvelle ressort sans discussion possible. Si elle apparaît, vous connaissez sa date à trois mois près et la liste des nuits passées ailleurs. C’est déjà la moitié de l’enquête. Pour distinguer une vraie trace d’une simple salissure, aidez-vous de l’article sur les [taches noires](/blog/taches-noires-draps-punaises-de-lit) : le test du coton humide ne prend que quelques secondes et peut se faire sans démonter le lit.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Chennevières-sur-Marne : les six temps d’un traitement des punaises de lit',
    intro: 'Situation type : une retraitée vit seule dans une maison des coteaux. Elle rentre d’un circuit, et des traces apparaissent près de son oreiller un mois après.',
    etapes: [
      { t: 'Un appel plutôt qu’une photo', x: 'Elle préfère le téléphone, au 07 68 07 72 19. Sa fille enverra l’image le soir. Nous notons ce qui pose difficulté : l’escalier et le linge.' },
      { t: 'Un devis lu à deux', x: 'La mère et la fille le relisent ensemble. Il précise les pièces traitées, celles qui seront contrôlées, et ce que la famille prend en charge.' },
      { t: 'Une après-midi de linge', x: 'La fille s’occupe des lessives à 60 °C. Les tapis restent au sol, les meubles contre les murs, la valise dans le cellier.' },
      { t: 'Le technicien sur place', x: 'Lit et fauteuil au froid, plinthes et marches à la vapeur. Il ouvre aussi les chambres fermées, regarde les matelas et referme les portes.' },
      { t: 'La visite suivante', x: 'Programmée de 10 à 15 jours plus tard, elle cible les larves tardives. La retraitée a dormi chez elle entre-temps, dans son lit.' },
      { t: 'Le temps de la garantie', x: 'Un an, noté sur l’attestation posée près du téléphone. La fille vérifie le lit à chaque visite, et la prochaine valise restera dans l’entrée, le temps d’être vidée et aspirée au grand jour.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Chennevières-sur-Marne : les six engagements à obtenir d’un professionnel',
    intro: 'Une maison, une tour, un parent âgé : votre situation est particulière. Une bonne société de désinsectisation le comprend et accepte de s’engager sur six points.',
    criteres: [
      { t: 'S’engager sur le prix', x: 'Avant de venir, et par écrit. Un studio ou un T1 débute à **290 € TTC** ; pour une maison, demandez un devis, il ne coûte rien.' },
      { t: 'S’engager à écouter', x: 'Votre récit contient la moitié du diagnostic. Un professionnel pressé de raccrocher passera à côté de la chambre du rez-de-jardin.' },
      { t: 'S’engager à revenir', x: 'Une seconde intervention, 10 à 15 jours après, doit être prévue et comprise dans la somme annoncée.' },
      { t: 'S’engager sur la compétence', x: 'Le technicien présente son Certibiocide. S’il travaille sans insecticide, il explique comment le froid ou la vapeur atteignent les œufs.' },
      { t: 'S’engager sur les horaires', x: 'Soir, samedi, dimanche : nos créneaux ne changent pas le tarif. Pour un salarié comme pour un aidant familial, cela compte.' },
      { t: 'S’engager dans la durée', x: 'Douze mois de garantie sur les pièces traitées et une attestation datée. Classez-les avec les papiers de la maison.' },
    ],
  },
  faq: [
    { q: 'Comment jeter un matelas infesté à Chennevières-sur-Marne ?', a: 'Emballez-le dans la chambre avec un film étanche, fermez au ruban adhésif et inscrivez « punaises de lit » sur deux faces. Demandez un traitement avant sa sortie, puis attendez le dernier moment pour le déposer au ramassage, dont la date se vérifie auprès des services de la commune. Un coup de cutter dans le tissu, avant l’emballage, évite que quelqu’un le récupère.' },
    { q: 'Existe-t-il une saison des punaises de lit ?', a: 'Non, pas dans un logement chauffé : l’insecte s’y développe toute l’année. Les apports, eux, suivent nos habitudes, avec les voyages d’été et les réunions de famille en hiver. Prévoyez un contrôle des lits à la rentrée et un autre en janvier. Une découverte en plein hiver peut correspondre à un sac rapporté en automne.' },
    { q: 'Combien de temps faut-il pour savoir si l’on a rapporté des punaises d’un voyage ?', a: 'Comptez un mois environ. Les piqûres peuvent apparaître dès les premières nuits, mais certaines personnes ne réagissent pas. Regardez donc le lit plutôt que la peau : un contrôle au bout de deux semaines, un autre à la fin du mois. Lavez dès le retour le linge à 60 °C et gardez la valise hors de la chambre.' },
    { q: 'Une personne âgée seule doit-elle préparer toute sa maison ?', a: 'Non. Le lit, le fauteuil et le linge de nuit suffisent en général avant la première visite. Signalez-nous les escaliers difficiles et les charges impossibles à porter. Le technicien contrôlera les autres pièces sans que tout soit vidé. Un proche présent une heure, pour les lessives et les explications, rend le rendez-vous plus confortable.' },
    { q: 'Les punaises de lit se cachent-elles dans les escaliers en bois ?', a: 'Cela arrive, lorsque l’escalier relie deux couchages ou qu’il est recouvert d’un tapis. Elles se logent sous le nez de marche ou le long du limon. Éclairez ces zones de bas en haut et photographiez les points sombres. La vapeur sèche permet de les atteindre sans décaper le bois ni retirer toutes les barres du tapis.' },
    { q: 'Quand une infestation devient-elle une urgence ?', a: 'Dès qu’un bébé, un malade ou une personne très âgée est piqué, ou quand plus personne ne dort dans la maison. Appelez alors directement au 07 68 07 72 19, week-end compris, sans majoration. Dans les autres cas, une photo et quelques lignes suffisent pour organiser le traitement des punaises de lit à une date qui vous convient.' },
  ],
}
export default plus
