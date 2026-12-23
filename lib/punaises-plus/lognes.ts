import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77258',
  signes: {
    titre: 'Punaises de lit à Lognes : six repères visuels pour ne plus confondre',
    intro: 'Un grain de poussière, un moucheron des étangs, une miette : l’œil fatigué voit des punaises partout. Ces six photos remettent de l’ordre. Prenez votre temps, une pièce après l’autre, en commençant par celle où l’on se plaint.',
    items: [
      'Pas d’ailes, pas de saut, une démarche tranquille : l’adulte mesure de 5 à 7 mm. Dans une chambre du **Mandinet**, soulevez le protège-matelas par un élastique et regardez son ourlet.',
      'Les jeunes passent par cinq stades et laissent une peau à chaque fois. Vous trouverez plus facilement ces dépouilles que les insectes, au fond du tiroir de lit d’un adolescent.',
      'Un œuf a la taille d’une tête d’épingle. Penchez la lampe : il brille un peu, il ne roule pas, il tient dans une rainure ou contre une agrafe.',
      'Des points sombres sur la tranche d’un livre de chevet ? Regardez alors la table de nuit, l’arrière du tiroir et le fil de la lampe.',
      'Une rougeur qui gratte après une soirée au bord du lac n’a rien d’étonnant. Une rougeur qui revient chaque matin, sans être sorti, mérite un tour de matelas.',
      'Tout au même endroit : c’est le foyer. Dans une maison de **Hameaux-Village**, il se loge parfois entre la tête de lit et la cloison qui sépare deux logements.',
    ],
  },
  chiffres: {
    titre: 'Dix mesures du logement lognot pour préparer la chasse aux punaises de lit',
    intro: 'En 1975, Lognes comptait 79 logements. Elle en a 6 413. Une ville poussée si vite a des immeubles du même âge et des habitants qui vieillissent ensemble. Voici ce que ces tableaux de l’Insee nous apprennent, sans jamais compter un seul insecte.',
    lignes: [
      { i: 'Logements achevés de 1971 à 1990', v: '3 333, soit 56,0 %', x: 'Plus d’un logement sur deux partage le même âge : gaines verticales, cloisons légères, placards d’origine.' },
      { i: 'Logements d’avant 1919', v: '17, soit 0,3 %', x: 'Une poignée de maisons briardes au village. Rares, mais avec du bois, donc un travail plus fin.' },
      { i: 'Appartements', v: '4 941, soit 77,0 %', x: 'La gaine technique est une rue de plus dans l’immeuble. On vérifie où elle passe avant de décider.' },
      { i: 'Habitants de 65 à 79 ans', v: '1 644, contre 766 en 2012', x: 'Les pionniers de la ville nouvelle prennent leur retraite, voyagent davantage et réaménagent les chambres.' },
      { i: 'Familles monoparentales', v: '896, soit 15,0 % des ménages', x: 'Une seule paire de bras le soir : la préparation se découpe en tâches de quinze minutes.' },
      { i: 'Couples sans enfant', v: '1 217, soit 20,3 % des ménages', x: 'Deux chambres pour deux personnes, parce que l’un ronfle : cela fait deux lits à examiner.' },
      { i: 'Deux-pièces', v: '1 142, contre 667 en 2012', x: 'La chambre et le séjour se touchent. Un contrôle limité au lit laisserait la moitié du logement dans l’ombre.' },
      { i: 'Habitants de 15 à 24 ans', v: '2 037, soit 13,5 %', x: 'Ils invitent, partent, reviennent. Et n’avouent leurs boutons qu’au bout de trois semaines.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '783, soit 12,9 %', x: 'À la remise des clés, demandez simplement si un traitement a déjà eu lieu, et pour quelle pièce.' },
      { i: 'Hôtellerie au 1er janvier 2026', v: '1 hôtel, 55 chambres', x: 'Une petite capacité, mais des dormeurs qui se succèdent : la vérification s’inscrit dans le ménage.' },
    ],
    note: 'Origine des valeurs : Insee, recensement 2023 et séries historiques, hôtels au 1er janvier 2026. Elles éclairent le bâti et les habitudes, rien de plus. Les résultats de l’Anses sur l’insecte lui-même figurent dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Du Segrais à la Tour d’Auvergne : quel traitement des punaises de lit pour quel logement ?',
    intro: 'À Lognes, les plans se ressemblent, les vies non. Ce sont elles qui déterminent la cachette. Trouvez la vôtre dans la première colonne, puis préparez ce qui figure dans la dernière.',
    lignes: [
      { l: 'Trois-pièces d’une copropriété de la Maillière', risque: 'Tête de lit, placard d’origine, colonne technique', methode: 'Vapeur sur les plinthes, froid sur la literie, lots contigus vus', preparer: 'Demander au syndic où passent les gaines' },
      { l: 'Appartement où le couple fait chambre à part', risque: 'Deux lits, deux chevets, va-et-vient des oreillers', methode: 'Inspection des deux pièces, traitement des deux si des traces le justifient', preparer: 'Garder chaque oreiller dans sa chambre' },
      { l: 'Chambre d’adolescent au Segrais', risque: 'Lit à tiroirs, tas de vêtements, chaise de bureau rembourrée', methode: '**Cryogénie** du lit et de la chaise, vapeur au bas des murs', preparer: 'Trier le sol, linge à 60 °C, câbles relevés' },
      { l: 'Maison de ville de Hameaux-Village', risque: 'Chambres de l’étage, escalier, mur partagé', methode: 'Froid et **vapeur sèche**, contrôle côté mitoyen', preparer: 'Prévenir la maison d’à côté, libérer les marches' },
      { l: 'Maison briarde du village', risque: 'Lames de plancher, poutres, lit ancien', methode: 'Vapeur lente dans les joints, neige carbonique sur le matelas', preparer: 'Retirer les tapis, éclairer les angles' },
      { l: 'Colocation d’étudiants près du RER A', risque: 'Chambres meublées, canapé commun, valises', methode: 'Contrôle de chaque chambre, protocole **mixte** si la présence est ancienne', preparer: 'Désigner un responsable et réunir les accords' },
    ],
    fin: 'Vous ne voyez pas votre cas, ou vous en voyez deux ? Envoyez le plan du logement griffonné sur une enveloppe : le nombre de couchages compte davantage que la surface exacte. Le détail des tarifs se trouve sur la page [prix du traitement des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Lognes : le guide d’une ville nouvelle qui a pris de l’âge',
    intro: 'Les premières familles ont élevé leurs enfants autour des étangs. Aujourd’hui, on y trouve des ados, des retraités, des bureaux, une médiathèque. Sept chapitres suivent ces lieux et ces âges, avec des exemples types à adapter.',
    blocs: [
      {
        t: 'Cinq étangs, une fenêtre ouverte : moustique ou punaise ?',
        paras: [
          'En juillet, au bord du lac, la réponse paraît toute trouvée. On dort la fenêtre entrouverte, on se réveille marqué, on achète une prise anti-moustiques. Fin août, on ferme la fenêtre et cela continue. C’est ce **décalage avec la saison** qui doit vous mettre la puce à l’oreille, si l’on ose dire. La punaise de lit se moque du temps qu’il fait, elle vit à la température de votre chambre.',
          'Quelques différences vous aideront sans vous donner de certitude. Le moustique s’entend, la punaise jamais. Le premier pique aussi dans le salon ou sur la terrasse, la seconde attend que vous soyez immobile. Dans le premier cas, le drap reste propre ; dans le second, de petites taches finissent par apparaître sur la taie ou le long du matelas. Les boutons, eux, se ressemblent trop pour trancher.',
          'Faites donc parler la chambre plutôt que votre bras. Trois soirs fenêtre fermée, un drap uni, une lampe au réveil. Demandez aussi si l’autre occupant de la chambre, ou l’enfant de la pièce voisine, a remarqué la même chose aux mêmes dates. Notez tout sur une feuille, date comprise. Rien sur le tissu et plus de piqûre ? L’étang était sans doute en cause. De nouvelles marques et un point sombre ? Envoyez la photo. Notre guide pour distinguer une [piqûre de punaise, de puce ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) compare les cas de figure.',
        ],
      },
      {
        t: 'Il ronfle, elle lit : quand le couple a deux chambres',
        paras: [
          'Les enfants partis, une pièce s’est libérée, et chacun y a trouvé son compte. Lognes compte 1 217 couples sans enfant à la maison, dont certains dorment à dix pas l’un de l’autre. Un matin, elle a des boutons, lui non. La conclusion tombe : « C’est ta chambre. » **Rien n’est moins sûr.** Il peut être piqué sans réagir, et son lit héberger l’insecte depuis plus longtemps que le sien.',
          'Traitez les deux pièces comme un même dossier, car un traitement des punaises de lit limité à la plainte la plus bruyante laisse l’autre moitié du couple dans l’inconnu. Listez ce qui circule entre elles : un oreiller pour lire, un plaid, le chat, une pile de repassage, la sieste du dimanche. Puis inspectez les deux lits à la suite, avec la même lampe et la même exigence. Vous éviterez de soigner une chambre pendant que l’autre fournit la relève.',
          'En attendant notre venue, gardez vos habitudes. Celui qui n’a rien ne « cède » pas son lit, celle qui se gratte ne migre pas vers le canapé. Écartez chaque sommier du mur, fermez les portes, lavez les draps à 60 °C. Si les deux chambres présentent des traces, elles sont traitées pendant la même visite ; si une seule est concernée, l’autre est de nouveau contrôlée au second passage.',
        ],
      },
      {
        t: '« Entre pas dans ma chambre » : négocier avec un adolescent',
        paras: [
          'La porte est fermée, le sol a disparu, le plaid sert de rideau. Votre fils se gratte depuis des jours ? Il finira par le dire, mais pas ce soir, et pas devant sa sœur. À cet âge, la peur d’être moqué au lycée pèse plus lourd que l’inconfort. Commencez par lui enlever ce poids : **la punaise s’installe chez n’importe qui**, dans les hôtels chics comme dans les internats, et cela ne se voit pas sur les vêtements.',
          'Donnez-lui ensuite la main. C’est lui qui photographie son lit, qui choisit ce qui part à la machine, qui garde le secret s’il le souhaite. Proposez un pacte : une heure de tri ensemble, puis la chambre lui appartient de nouveau. Trois tas suffisent. À laver à 60 °C, à congeler, à laisser sur place. Le bureau, la chaise rembourrée et le tiroir du lit seront examinés par le technicien.',
          'Prévenez-le du jour de notre venue, pour qu’il range lui-même ce qu’il ne veut pas voir exposé. Parlez aussi des soirées. Un sac de couchage prêté à un ami, un week-end à cinq dans un studio, un tournoi avec nuitée : demandez les dates, pas les détails. Si un copain est concerné, votre enfant saura mieux que vous comment le prévenir. Et pour couper court aux légendes qui circulent, laissez traîner notre page [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble) dans son fil de messages.',
        ],
      },
      {
        t: 'Livre de chevet, bande dessinée, partition : ce qui dort à côté de vous',
        paras: [
          'La médiathèque du Segrais prête des ouvrages qui passent de table de nuit en table de nuit. Rassurez-vous : un livre n’est pas un repaire de choix, puisqu’il ne respire pas. Mais une reliure épaisse posée des semaines **à trente centimètres d’un oreiller** offre une fente comme une autre. C’est la proximité du dormeur qui compte, jamais le papier.',
          'Prenez l’habitude de ranger les prêts sur une étagère du séjour, dans leur sac. Au lit, n’apportez que le volume du moment. Si vous découvrez des punaises chez vous, ne rapportez pas les documents en vitesse, ne les glissez pas non plus dans la boîte de retour. Isolez-les en sac fermé, signalez votre situation à l’accueil et demandez la marche à suivre.',
          'Pour vos propres livres, inutile de vider la bibliothèque. Commencez par la pile du chevet, feuilletez la tranche, éclairez le dos, puis regardez la planche sur laquelle elle reposait. Un petit volume solide supporte le congélateur, à −20 °C pendant 72 heures au moins, en sachet bien clos. Les autres restent dans la pièce jusqu’au passage du technicien, qui vous dira lesquels méritent son attention. Jeter une collection entière ne vous débarrassera pas d’un insecte caché dans le sommier.',
        ],
      },
      {
        t: 'Au bureau, entre l’A4 et la Francilienne : parler avant que la rumeur ne le fasse',
        paras: [
          'Lognes n’est pas qu’une ville où l’on dort, elle a aussi ses zones d’activités et leurs bureaux. Situation type : une collègue raconte à la machine à café qu’elle « en a chez elle ». Le lendemain, tout le monde se gratte. Avant de désinfecter l’open space, posez une question froide : **quelqu’un dort-il ici ?** Sans dormeur régulier, une installation durable reste peu probable.',
          'Des insectes isolés peuvent tout de même arriver dans un sac ou un manteau. Les points à surveiller sont la salle de repos, le fauteuil où l’on fait la sieste, le vestiaire serré. Espacez les patères, donnez un casier à chacun, photographiez toute trace. La personne concernée n’a pas à être exposée : elle a déjà fait le plus difficile en parlant.',
          'Côté employeur, une inspection ciblée vaut mieux qu’un grand traitement de principe. Nous intervenons dans les bureaux, en soirée ou le week-end sans majoration, avec un véhicule discret sur demande. Côté salarié, les affaires se posent hors de la chambre en rentrant, sans rituel compliqué. L’article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) donne la conduite à tenir pour les deux parties.',
        ],
      },
      {
        t: 'Seul avec les enfants : une préparation en tâches de quinze minutes',
        paras: [
          'À Lognes, 896 foyers reposent sur un seul parent. Entre les devoirs, le bain et le dîner, la liste de préparation ressemble à une plaisanterie. Découpez-la. **Lundi**, les draps et les pyjamas à 60 °C. **Mardi**, les doudous au congélateur, sauf un, déjà passé par la machine. **Mercredi**, tout ce qui se trouve sous les lits, en sacs fermés dans la pièce. **Jeudi**, rien : vous avez avancé.',
          'Associez les enfants sans leur transmettre votre fatigue. Le plus grand colle les étiquettes, le petit range ses chaussettes par couleurs. Demandez une seule aide extérieure, précise, à un voisin ou à une amie : garder les enfants pendant la première visite, ou aider à tirer un lit. Une demande vague n’obtient que de la compassion ; une demande concrète obtient une réponse. Et ce qui n’est pas fait le jour dit se signale au technicien, sans excuse à fournir.',
          'Au téléphone, dites-nous que vous êtes seul. Nous choisirons un horaire qui tienne compte de l’école, y compris un samedi, au même prix. Si vous êtes locataire, écrivez au bailleur dès le premier soir, puisqu’il vous doit un logement exempt de nuisibles ; le numéro 0806 706 806 renseigne sur la suite. Et accordez-vous une vraie nuit dans votre lit : le canapé ne protège de rien.',
        ],
      },
      {
        t: 'Après l’alerte, une veille : garder l’œil ouvert sans y penser tout le temps',
        paras: [
          'Plus de la moitié des résidences principales de Lognes datent des années 1971 à 1990. Dans ces immeubles, on programme le ravalement, la chaudière, l’ascenseur. Pourquoi ne pas programmer aussi un regard sur les lits ? Deux fois par an, au changement d’heure par exemple, retournez le matelas et passez la lampe. **Cinq minutes, deux dates, aucun produit.** C’est le contraire de l’obsession.',
          'Une housse intégrale claire transforme le matelas en tableau blanc : la moindre tache s’y voit. Elle ne tue pas l’insecte et ne remplace pas un traitement des punaises de lit, mais elle raccourcit le temps de la découverte. Choisissez-la avec une fermeture qui se verrouille bien, et examinez ses quatre coins à chaque changement de draps. Le sommier et la tête de lit, eux, restent à découvert : gardez-leur une minute.',
          'Dans une copropriété où plusieurs cas se sont succédé, une recherche plus large peut être envisagée. La détection canine, sur devis, passe d’une chambre à l’autre et signale celles qui demandent une inspection poussée. Elle aide le conseil syndical à décider sur des faits. Notre page sur la [détection par un chien](/blog/detection-canine-punaises-de-lit) explique ses atouts et ses limites.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Lognes : le déroulement dans une copropriété, avec deux appartements concernés',
    intro: 'Exemple type : à la Maillière, le quatrième étage signale des piqûres. Le troisième se tait, puis reconnaît « deux ou trois boutons ». Comment avancer sans perdre un mois ?',
    etapes: [
      { t: 'Deux voisins, une photo', x: 'L’occupante du quatrième nous envoie un cliché et descend sonner. Son voisin regarde son lit : des taches, côté gaine. Le syndic est averti dans la soirée.' },
      { t: 'Deux devis, un planning', x: 'Chaque logement a le sien, gratuit et détaillé. Les dates sont posées ensemble pour que les deux portes s’ouvrent le même matin.' },
      { t: 'Chacun prépare chez soi', x: 'Linge à 60 °C, sacs fermés, lits dégagés. Personne ne stocke rien chez l’autre, même pour rendre service.' },
      { t: 'Une matinée, deux étages', x: 'Le technicien commence par le foyer le plus ancien. Froid sur les literies, vapeur aux plinthes, produit précis dans les fentes si la colonie est installée. Le cinquième est contrôlé.' },
      { t: 'Le retour croisé', x: 'Dix à quinze jours plus tard, les deux appartements sont repris. On compare les traces, pièce par pièce, avec celles relevées la première fois.' },
      { t: 'Le dossier de l’immeuble', x: 'Deux attestations rejoignent les archives du syndic, avec un croquis de la gaine. La garantie d’un an vaut pour les pièces traitées de chaque logement.' },
    ],
  },
  choisir: {
    titre: 'Faire appel à un professionnel des punaises de lit à Lognes : six garde-fous avant de payer',
    intro: 'Quand on dort mal, on signe vite. Ces six garde-fous ralentissent la main juste ce qu’il faut. Appliquez-les aussi à nous.',
    criteres: [
      { t: 'Comparez des prix de même nature', x: 'Vérifiez le nombre de passages et de pièces avant de regarder le total. Notre studio ou T1 est proposé dès **290 € TTC**, contrôle compris ; le reste sur devis gratuit.' },
      { t: 'Demandez ce qui se passe entre les deux visites', x: 'Dix à quinze jours s’écoulent. On doit vous dire où dormir (chez vous), quoi laver et quels signes noter pendant cette période.' },
      { t: 'Vérifiez le nom sur le certificat', x: 'Le **Certibiocide** autorise l’emploi de produits professionnels. Le technicien qui sonne et la carte présentée doivent parler de la même personne.' },
      { t: 'Faites décrire la méthode avec vos mots', x: 'Reformulez : « Donc du froid sur le lit, de la vapeur au mur ? » Un exterminateur pédagogue corrige ce qui est faux et accepte la question suivante.' },
      { t: 'Pensez aux voisins dès le devis', x: 'En immeuble, une société de désinsectisation avisée parle des logements contigus avant de commencer, et sait échanger avec un syndic.' },
      { t: 'Ne réglez pas une promesse orale', x: 'Garantie d’un an, pièces, dates, attestation : tout doit figurer sur un document. Même en urgence, une photo du devis suffit pour garder une preuve.' },
    ],
  },
  faq: [
    { q: 'Les étangs de Lognes favorisent-ils les punaises de lit ?', a: 'Non. La punaise de lit vit à l’intérieur, près des personnes endormies, et n’a besoin ni d’eau ni de végétation. Un étang peut en revanche expliquer des piqûres de moustiques en été. Si les marques continuent fenêtres fermées, ou si des points bruns apparaissent sur vos draps, inspectez le matelas et le sommier, puis faites confirmer par une photo.' },
    { q: 'Peut-on emprunter des livres quand on a des punaises de lit chez soi ?', a: 'Mieux vaut patienter jusqu’au second passage. Pour les documents déjà empruntés, gardez-les en sac fermé et prévenez la médiathèque avant de les rendre : elle vous indiquera comment procéder. Chez vous, évitez de laisser des piles de livres contre le lit. Une étagère du séjour convient très bien, le temps du traitement et des semaines de surveillance.' },
    { q: 'Mon mari et moi dormons séparément : faut-il traiter les deux chambres ?', a: 'Les deux doivent être inspectées, même si une seule personne est piquée. Des oreillers, du linge ou une sieste suffisent à relier deux pièces. Si aucune trace n’apparaît dans la seconde, elle est simplement recontrôlée lors du passage suivant. Restez chacun dans votre chambre d’ici là : échanger les lits compliquerait la recherche.' },
    { q: 'Un collègue a des punaises de lit : dois-je m’inquiéter pour mon logement ?', a: 'Un simple contact au travail présente peu d’occasions de transport. Par précaution, gardez votre sac et votre manteau à distance des siens, puis rangez-les hors de votre chambre en rentrant. Regardez vos coutures de matelas une fois par semaine pendant un mois. Évitez d’en parler autour de vous à sa place : il préviendra lui-même les personnes concernées.' },
    { q: 'Que faire de la chaise de bureau rembourrée d’une chambre infestée ?', a: 'Laissez-la dans la pièce. Son assise, ses coutures et le dessous du siège offrent des cachettes à proximité du lit, donc elle fait partie de l’inspection. Le froid convient au tissu et à la mousse. Ne la descendez pas au local à encombrants : quelqu’un pourrait la récupérer, et vous perdriez un indice sur l’étendue réelle du problème.' },
    { q: 'Une housse de matelas suffit-elle à se débarrasser des punaises ?', a: 'Non. Elle peut enfermer celles du matelas et rend les traces plus visibles, mais les autres vivent dans le sommier, la tête de lit ou les plinthes. Un adulte résiste aussi plusieurs mois sans se nourrir. Utilisez la housse après le traitement, comme outil de surveillance, et laissez-la en place pendant toute l’année de garantie.' },
  ],
}
export default plus
