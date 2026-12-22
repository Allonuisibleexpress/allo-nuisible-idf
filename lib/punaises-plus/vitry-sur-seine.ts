import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94081',
  signes: {
    titre: 'Punaises de lit à Vitry-sur-Seine : apprendre à lire un lit en six photos',
    intro: 'Un drap se lit comme une page : les taches, les peaux et les boutons racontent la nuit. Voici le vocabulaire de base, avec les endroits à vérifier dans un appartement ou un pavillon vitriot.',
    items: [
      'L’adulte mesure de 5 à 7 mm et marche sans jamais sauter. Dans un lit superposé, regardez sous la planche du bas, puis au bout des vis de l’échelle : c’est là qu’il se retire au matin.',
      'Une goutte rouge dans un corps translucide : la larve vient de manger. Ces jeunes insectes se tiennent dans les plis de l’élastique du drap-housse, côté mur.',
      'Regroupés dans une encoche, ils évoquent des grains de sel mouillés. Dans une cité des années 1960, une plinthe en bois fendue leur suffit, surtout si le lit la touche.',
      'Un pointillé sombre sur la toile du sommier ou au revers d’une fermeture éclair. Tamponnez : si l’auréole vire au brun rouille, prenez rendez-vous.',
      'Le nombre de boutons ne donne pas le nombre d’insectes. Une seule punaise peut piquer plusieurs fois au même repas, et deux frères réagissent rarement de la même façon.',
      'Ce rassemblement signale une présence ancienne, donc d’autres cachettes. À **Vitry-sur-Seine**, regardez ensuite le canapé, puis le mur que votre chambre partage avec le palier.',
    ],
  },
  chiffres: {
    titre: 'Le recensement à la loupe : ce que Vitry-sur-Seine doit savoir avant de traiter des punaises de lit',
    intro: 'La commune mêle immeubles d’après-guerre, programmes récents et pavillons. Pour bien intervenir, il faut savoir qui habite où, et depuis combien de temps.',
    lignes: [
      { i: 'Logements HLM loués vides', v: '13 623, soit 35,0 % des résidences principales', x: 'Le bailleur est ici l’interlocuteur numéro un. Une demande écrite, datée et illustrée lui permet de lancer un bon d’intervention.' },
      { i: 'Ancienneté des locataires HLM', v: '16,0 ans en moyenne', x: 'Des voisins qui se connaissent bien : c’est un avantage quand il faut coordonner une visite d’escalier.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '19 474, soit 50,0 %', x: 'Dans ces foyers, un lit peut n’avoir jamais été démonté depuis l’arrivée. Commencez par les pieds et les traverses.' },
      { i: 'Construction de 2006 à 2020', v: '6 588 logements, soit 17,0 %', x: 'Les murs sont lisses et les joints étanches. Les insectes n’ont alors guère que les meubles pour s’abriter.' },
      { i: 'Familles monoparentales', v: '5 888 en 2023, 4 619 en 2012', x: 'Un seul adulte pour laver, trier, porter et attendre le technicien : la préparation doit tenir dans une soirée.' },
      { i: 'Trois-pièces', v: '12 891, soit 33,1 %', x: 'Deux chambres et un séjour où quelqu’un dort parfois : comptez tous les couchages, même ceux qui se replient.' },
      { i: 'Hommes seuls', v: '7 132 contre 4 466 en 2012', x: 'Des logements plus petits, un entourage moins présent pour remarquer des taches dans le dos.' },
      { i: 'Moins de 15 ans', v: '17 932 habitants, soit 19,1 %', x: 'Lits d’enfants, matelas d’appoint, soirées pyjama : le contrôle de la chambre fait partie du rangement.' },
      { i: 'Maisons', v: '7 672, soit 18,4 %', x: 'Surtout sur les hauteurs. Pas de voisin au-dessus, mais une buanderie, un sous-sol et des étages à parcourir.' },
      { i: 'Hébergement de passage', v: '1 hôtel de 80 chambres, 1 résidence de 190 places', x: 'Peu d’adresses et une rotation continue : le personnel de ménage y est le premier détecteur.' },
    ],
    note: 'Chiffres Insee 2023 pour la population et l’habitat, 2026 pour l’hôtellerie. Aucun ne compte les punaises, et une cité n’est pas plus suspecte qu’un lotissement. Ce que l’on sait de l’insecte à l’échelle du pays est rassemblé dans le [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Un plan contre les punaises de lit pour chaque type de logement à Vitry-sur-Seine',
    intro: 'Six profils que l’on croise entre la Seine et le plateau. Votre logement ressemble sans doute à l’un d’eux, avec ses propres points faibles.',
    lignes: [
      { l: 'T4 dans une cité d’après-guerre', risque: 'Chambres d’enfants côté gaine, plinthes en bois', methode: 'Insecticide dans les fentes du bâti, **vapeur** sur les lits', preparer: 'Décoller les lits des murs, prévenir le bailleur par écrit' },
      { l: 'T2 neuf entre la gare et le centre', risque: 'Tête de lit matelassée, lit coffre', methode: '**Cryogénie** seule si le foyer est récent', preparer: 'Vider le coffre sans secouer, garder les sacs dans la chambre' },
      { l: 'Studio d’un salarié posté', risque: 'Lit unique, sac de travail, rideau occultant', methode: 'Froid sur le couchage, vapeur aux plinthes', preparer: 'Proposer deux créneaux compatibles avec le repos' },
      { l: 'Pavillon du Moulin-Vert avec sous-sol', risque: 'Chambre d’ado, matelas au sol en bas', methode: 'Inspection par niveau, protocole **mixte**', preparer: 'Relever le matelas du sol, dégager l’escalier' },
      { l: 'Petit immeuble du Port-à-l’Anglais', risque: 'Planchers, volets intérieurs, placards sous fenêtre', methode: 'Vapeur sèche dans les joints, froid sur les textiles', preparer: 'Ouvrir et vider les coffres de fenêtre' },
      { l: 'Appartement occupé à six', risque: 'Couchages proches, vêtements en piles', methode: 'Toutes les chambres au même rendez-vous', preparer: 'Numéroter les sacs, un numéro par personne' },
    ],
    fin: 'Le tarif d’appel est de 290 € TTC pour un studio ou un T1, le reste fait l’objet d’un devis gratuit sur photos. Si vous louez, transmettez ce devis au propriétaire avant de vous engager. À lire aussi : [comment se calcule le prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Sept réalités vitriotes et les réponses qui tiennent face aux punaises de lit',
    intro: 'Tout le monde n’a pas une chambre vide, une voiture et une semaine de congé. Ce guide part de contraintes réelles : le temps, la place, le nombre et la patience.',
    blocs: [
      {
        t: 'Attendre la réponse du bailleur sans laisser l’insecte gagner du terrain',
        paras: [
          'Le courrier est parti lundi. Et maintenant ? Entre la demande et le rendez-vous, il peut s’écouler un temps que vous ne maîtrisez pas. Utilisez-le pour bâtir un dossier solide. Chaque matin, une ligne dans un cahier : la chambre, le nombre de boutons, l’insecte vu ou non. **Une chronologie vaut mieux qu’une colère** et personne ne peut la contester. Ajoutez les appels passés, avec le nom du service et l’heure.',
          'Contenez la situation à la chambre. Lit écarté du mur, couverture qui ne touche pas le sol, linge propre stocké ailleurs dans des sacs noués. Un aspirateur passé lentement sur les coutures retire des insectes et des peaux, à condition de jeter aussitôt le sac dans la poubelle extérieure. Vous n’en viendrez pas à bout ainsi, vous limitez seulement la progression.',
          'Relancez avec un élément nouveau à chaque fois : une photo plus nette, le nom des voisins volontaires pour une inspection, un devis. Le numéro 0806 706 806 informe les occupants dont la situation se bloque. Si vous choisissez d’avancer les frais, demandez d’abord conseil sur la marche à suivre et conservez chaque document. L’[article sur les logements sociaux](/blog/punaises-de-lit-hlm-logement-social) résume les étapes.',
        ],
      },
      {
        t: 'Trois enfants dans une chambre : l’ordre plutôt que la perfection',
        paras: [
          'Un lit superposé, un lit simple, une commode et une caisse de jouets sur douze mètres carrés. On ne peut pas éloigner chaque lit d’un mètre, et ce n’est pas grave. Donnez la priorité au lit où les traces sont les plus nettes. Isolez-le, accolez les deux autres entre eux, supprimez les coussins qui font le pont. Une veilleuse ne repousse pas l’insecte, mais elle aide l’enfant à se rendormir.',
          'Traitez les affaires **par enfant et par sac**. Un numéro au feutre, une liste sur la porte : 1 pour l’aînée, 2 pour le cadet, 3 pour le petit. Le propre ne retourne pas dans la commode avant l’accord du technicien. Les jouets durs se passent à l’éponge, les figurines et les briques en plastique n’intéressent personne d’autre que leur propriétaire.',
          'Expliquez-leur avec des mots simples. Une petite bête cherche à manger la nuit, un monsieur ou une dame va venir la chasser, ce n’est la faute de personne. Proposez-leur une mission : tenir la lampe, compter les sacs, cocher la liste. Les enfants associés racontent moins d’histoires effrayantes à l’école et dorment mieux. Le soir de la visite, laissez-les choisir le drap propre : la chambre redevient la leur.',
        ],
      },
      {
        t: 'Seul adulte à la maison : une préparation qui tient en une soirée',
        paras: [
          'Vitry compte 5 888 familles monoparentales. Dans ces foyers, la même personne prépare le dîner, vérifie les devoirs et doit maintenant vider une chambre. Dites-le-nous dès l’appel. Nous établirons une liste courte, classée par utilité, plutôt qu’un inventaire décourageant. Ce qui n’est pas fait à vingt-deux heures attendra l’arrivée du technicien.',
          'Première heure : les draps, les housses et les pyjamas tournent à 60 °C. Deuxième heure : les vêtements suspendus près du lit rejoignent des sacs, sans tri ni pliage. Troisième heure : on dégage le sol le long des murs. **Le reste est facultatif.** Les livres, la vaisselle, le contenu des placards de cuisine ne bougent pas. Laissez une note au technicien si une étape a sauté : il s’adapte à ce qu’il trouve, il ne note pas votre ménage.',
          'Pour les nuits qui précèdent, ne réunissez pas toute la famille dans un seul lit, même si les enfants le réclament. Vous donneriez aux insectes une bonne raison de changer de pièce. Pour le matin du traitement des punaises de lit, prévoyez un relais : une voisine, un cousin, la bibliothèque. Nos créneaux du samedi et du soir existent justement pour éviter une journée d’absence au travail.',
        ],
      },
      {
        t: 'Premier occupant d’un programme récent : les murs sont neufs, pas les meubles',
        paras: [
          'De 2006 à 2020, 6 588 logements occupés aujourd’hui sont sortis de terre à Vitry. On y entre avec soulagement : rien n’a servi, tout sent la peinture. L’insecte n’est pas dans les murs, en effet. Il peut attendre dans le canapé apporté de l’ancien appartement, dans le lit du bébé prêté par une collègue, ou dans le camion loué la veille.',
          'Contrôlez donc le chargement plutôt que le logement. Le matin du départ, inspectez les deux objets à risque, le lit et le canapé, puis emballez-les. À l’arrivée, laissez les emballages dans l’entrée. Un film déchiré dans la chambre dépose au pied du mur ce que vous vouliez laisser derrière vous. Pour les meubles livrés neufs, vérifiez simplement que le carton est intact et qu’il n’a pas partagé le camion d’une literie usagée.',
          'L’immeuble neuf a un autre avantage : tout le monde emménage la même année. Un message dans le groupe des résidents, rédigé tôt, installe de bonnes habitudes. Si une infestation survient malgré tout, le foyer est en général limité à un meuble. C’est le cas où un [traitement sans insecticide](/blog/punaises-de-lit-sans-insecticide) a le plus de chances de suffire.',
        ],
      },
      {
        t: 'Chantier, entrepôt, tournée : le travail qui voyage dans le coffre',
        paras: [
          'Livreurs, artisans, agents d’entretien et auxiliaires de vie passent leurs journées chez les autres. Ils posent un blouson sur une chaise, un sac au pied d’un lit, une couverture de déménagement dans une camionnette. Le risque reste faible à chaque visite, mais il se répète. Un vestiaire bien tenu le réduit mieux qu’une inquiétude permanente. Aux Ardoines comme ailleurs, les métiers mobiles gagnent à s’organiser une fois pour toutes.',
          'Prévoyez une tenue réservée au travail et un bac rigide à couvercle, dans le coffre ou l’entrée. En rentrant, la tenue y tombe, le bac se referme, la douche suit. Une fois par semaine, son contenu part à la machine. Les chaussures restent sur le paillasson. **Aucun de ces gestes ne prend plus d’une minute.**',
          'Le véhicule mérite aussi un regard : couture des sièges, tapis, filet derrière le dossier. Il ne faut pas y vaporiser un aérosol, l’habitacle est petit et vous y respirez. Une housse de siège lavable simplifie tout si vous transportez du linge ou des couvertures. Si votre entreprise gère un local de repos avec des lits, signalez toute trace au responsable. Deux lectures utiles : [punaises dans la voiture](/blog/punaises-de-lit-voiture) et [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Un proche sur un matelas au salon : hospitalité et bon sens',
        paras: [
          'Un frère qui cherche un logement, une tante venue pour des examens, un ami entre deux contrats. On pousse la table basse, on pose un matelas, et le provisoire dure trois mois. Ce couchage au ras du sol a deux défauts : il touche la plinthe, et il se plie chaque matin contre le canapé, avec ce qu’il contient. Au Plateau comme en centre-ville, c’est un cas que nous vous demanderons toujours de préciser.',
          'Surélevez-le, même sur des palettes propres ou un sommier simple. Aérez-le debout, à distance des autres assises, et changez son drap au même rythme que les vôtres. Offrez à la personne un vrai rangement, ne serait-ce qu’une **caisse à couvercle** : une valise ouverte pendant des semaines sous une fenêtre est le meuble le plus mal surveillé du logement.',
          'Si l’un des dormeurs est piqué, évitez l’enquête familiale. L’insecte était peut-être là avant l’invité. Inspectez tous les lits, le sien compris, puis appelez. Lors du devis, annoncez le nombre réel de personnes qui dorment sur place. Ce renseignement reste entre nous et change le traitement des punaises de lit bien plus que la surface.',
        ],
      },
      {
        t: 'Pas de machine à la maison : la laverie sans mauvaise surprise',
        paras: [
          'Descendre à la laverie avec un sac suspect demande un peu de méthode. Fermez-le dans la chambre, pas dans le couloir. Choisissez un sac qui supportera lui-même le tambour, ou un sac-poubelle que vous jetterez sur place, noué. Versez le linge directement dans la machine, sans passer par la table de pliage. Retournez les poches et les manches avant de lancer le cycle : les replis protègent les œufs de l’eau chaude.',
          'Lancez un programme à 60 °C. Pour les pièces déjà propres mais exposées, un séchage chaud et prolongé rend service, si l’étiquette l’autorise. Repliez ensuite dans un **deuxième sac, neuf**. Le premier piège de l’exercice est de remettre des vêtements traités dans le cabas qui a transporté les autres.',
          'Pour ce qui ne se lave pas, pensez au congélateur : −20 °C, 72 heures au minimum, en petits paquets. Les gants, les écharpes, une trousse en tissu ou un doudou délicat s’y prêtent bien. Un manteau épais, une couette ou un sac de couchage prennent trop de place et trop de temps à refroidir ; gardez-les pour le jour de la visite. Le technicien pourra y appliquer la neige carbonique en même temps que sur la literie.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un T4 de Vitry-sur-Seine : exemple type, de la première photo au contrôle final',
    intro: 'Notre fil conducteur, imaginé pour l’exemple : une mère et ses trois enfants, deuxième étage d’une résidence des années 1960, une chambre d’enfants touchée, un bailleur informé.',
    etapes: [
      { t: 'Soir 1', x: 'Elle filme les lattes du lit superposé et nous envoie la séquence. Nous répondons par une identification et trois questions sur les couchages.' },
      { t: 'Le lendemain', x: 'Le devis lui parvient par écrit. Elle le joint à son signalement, pour que le bailleur décide en connaissance du prix et de la méthode.' },
      { t: 'Avant la visite', x: 'Une soirée suffit : linge à 60 °C, sacs numérotés, passage libre le long des murs. Les enfants gardent leurs lits.' },
      { t: 'Visite numéro un', x: 'Les trois lits sont démontés et traités, puis la plinthe et la gaine voisine. Le canapé est inspecté. Nous notons les murs communs à surveiller.' },
      { t: 'Visite numéro deux', x: 'Elle intervient dix à quinze jours plus tard, avec la même feuille de repérage. Les larves nées dans l’intervalle sont traitées.' },
      { t: 'Le reste de l’année', x: 'Attestation au bailleur, sacs rouverts un par un, lampe une fois par mois. Une trace dans la chambre traitée ? Un message suffit pour activer la garantie d’un an.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Vitry-sur-Seine : six preuves plutôt que six promesses',
    intro: 'Un beau discours ne retire pas un œuf collé dans une mortaise. Demandez des éléments concrets, faciles à vérifier depuis votre téléphone.',
    criteres: [
      { t: 'Preuve 1 : un chiffre écrit', x: 'Le montant total, taxes et seconde visite comprises, sur un devis à votre nom. Notre point de départ est **290 € TTC** pour une seule pièce.' },
      { t: 'Preuve 2 : un certificat', x: 'Le Certibiocide du technicien, en cours de validité. Il se lit en dix secondes et porte un nom.' },
      { t: 'Preuve 3 : une méthode dite clairement', x: 'Où le froid, où la vapeur, où l’insecticide ? Un exterminateur doit savoir l’expliquer à un enfant de dix ans.' },
      { t: 'Preuve 4 : un calendrier', x: 'Les deux dates, posées ensemble, espacées de dix à quinze jours. Un « on verra » ne constitue pas un suivi.' },
      { t: 'Preuve 5 : une écoute', x: 'Nombre de dormeurs, horaires, santé, animaux : une société de désinsectisation qui ne pose pas ces questions prépare mal sa venue.' },
      { t: 'Preuve 6 : un document final', x: 'Une attestation que votre bailleur peut classer, et une garantie d’un an dont les conditions tiennent en quelques lignes.' },
    ],
  },
  faq: [
    { q: 'Puis-je aller à la laverie si j’ai des punaises de lit ?', a: 'Oui, à condition de transporter le linge dans un sac bien fermé et de le verser directement dans le tambour. Lavez à 60 °C, puis rangez dans un sac neuf. Évitez de poser quoi que ce soit sur les tables ou les bancs. Ainsi, vous protégez les autres clients autant que votre logement.' },
    { q: 'Que faire si un seul de mes enfants est piqué ?', a: 'Inspectez d’abord son lit, puis tous ceux de la chambre. Les réactions diffèrent d’une peau à l’autre, un frère peut être piqué sans marque visible. Changez les draps à 60 °C, cherchez des points noirs près de l’élastique et envoyez-nous une photo. Consultez un médecin si les boutons s’infectent ou inquiètent.' },
    { q: 'Un matelas posé au sol attire-t-il davantage les punaises de lit ?', a: 'Il ne les attire pas plus, il leur facilite le trajet. Sans pieds, tout le pourtour touche le sol et la plinthe. Relevez-le sur un sommier ou un cadre, gardez un espace avec le mur et évitez les couvertures qui traînent. La surveillance devient plus simple, et un éventuel traitement des punaises de lit aussi.' },
    { q: 'Mes voisins refusent de parler des punaises : comment avancer ?', a: 'Passez par le bailleur ou le gardien, sans désigner quelqu’un. Demandez qu’une information générale soit affichée et que les logements autour du vôtre soient visités. De votre côté, faites traiter votre appartement et conservez l’attestation. Elle montrera que le nécessaire a été fait chez vous et appuiera une nouvelle demande.' },
    { q: 'Le traitement des punaises de lit est-il possible quand on est six dans un T4 ?', a: 'Oui, et tous les couchages doivent alors être vus pendant la même visite. Annoncez le nombre exact de dormeurs, préparez un sac par personne et libérez un passage le long des murs. Nous organisons le travail chambre après chambre. En cas d’insecticide, la famille revient après l’aération conseillée par le technicien.' },
    { q: 'Quand parler d’urgence pour des punaises de lit ?', a: 'Quand le sommeil, la santé ou l’accueil d’une personne fragile sont en jeu : nourrisson, malade, parent âgé, réactions cutanées fortes. Dites-le dès le début de l’appel au 07 68 07 72 19. Nous répondons aussi le dimanche. Dans les autres cas, quelques jours de préparation correcte valent mieux qu’une visite précipitée.' },
  ],
}
export default plus
