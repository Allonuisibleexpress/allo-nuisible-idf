import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93079',
  signes: {
    titre: 'Punaises de lit à Villetaneuse : six indices à connaître avant de poser son sac',
    intro: 'Chambre d’étudiant, trois-pièces familial, studio partagé : le lit est rarement loin du bureau. Quelques minutes d’observation suffisent, avec la lampe du téléphone et une feuille blanche glissée sous ce que vous examinez.',
    items: [
      'Pensez à une lentille brune posée à plat, de 5 à 7 mm. Dans un studio meublé, retournez la planche du sommier et regardez les quatre angles où elle s’encastre.',
      'Avant l’âge adulte, elles mesurent entre 1,5 et 4,5 mm et paraissent presque vides. Posez la feuille blanche sous le matelas, tapotez la couture : une silhouette claire se détache mieux sur le papier.',
      'Collés un par un, ils évoquent des grains de sel resté humide. Les lits superposés en tube en cachent dans leurs embouts de plastique, qu’il suffit de tirer.',
      'Elles dessinent une constellation noire sur le bois clair d’un lit en kit. Vérifiez également la rallonge électrique qui court derrière la tête de lit et la multiprise.',
      'Les bras posés hors du drap sont touchés les premiers. En période d’examens, on met ces boutons sur le compte de la fatigue ; mieux vaut regarder le matelas avant les révisions.',
      'Le mélange de taches, de peaux et d’insectes vivants désigne le cœur du problème. Dans un appartement d’**Allende**, il se trouve parfois dans le canapé du salon, là où dort le grand frère.',
    ],
  },
  chiffres: {
    titre: 'Villetaneuse et les punaises de lit : dix repères sur les logements d’une ville étudiante',
    intro: 'Une université au centre, des familles autour, un parc social important : la commune mêle des ménages qui restent vingt ans et d’autres qui passent une année. Voici ce que l’Insee en dit.',
    lignes: [
      { i: 'Personnes vivant seules', v: '1 672 ménages, contre 1 085 en 2017', x: 'Un bond en six ans. Plus de petits logements, plus de mobilier d’occasion, moins d’yeux pour surveiller le lit.' },
      { i: 'Logements de deux pièces', v: '1 125, contre 774 en 2017', x: 'La salle de séjour y sert de seconde chambre. Les deux pièces se contrôlent ensemble.' },
      { i: 'Studios et logements d’une pièce', v: '471, soit 10,2 %', x: 'Ils étaient 333 en 2017. Le lit, le bureau et la cuisine y partagent le même air.' },
      { i: 'Habitants de 15 à 24 ans', v: '1 941, soit 15,5 %', x: 'L’âge des premières colocations, des stages et des week-ends chez les amis.' },
      { i: 'Locataires d’un logement HLM', v: '2 392 ménages, soit 51,8 %', x: 'Un habitant qui signale trouve en face un seul interlocuteur pour tout l’escalier. C’est un atout, à condition de lui écrire tôt.' },
      { i: 'Familles monoparentales', v: '931, soit 19,5 % des ménages', x: 'Un seul adulte pour les lessives, les sacs et les rendez-vous : la préparation doit aller à l’essentiel.' },
      { i: 'Place disponible', v: '1,1 pièce par personne en moyenne', x: 'Le canapé sert, le matelas du placard aussi. Comptez-les dans la liste des lits.' },
      { i: 'Logements achevés de 1946 à 1970', v: '1 860, soit 40,7 %', x: 'Quatre sur dix. Les tuyaux y montent d’un étage à l’autre par des trous qu’on a rarement rebouchés avec soin.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '2 337, soit 50,6 %', x: 'La mémoire de l’immeuble. Ce sont eux qui savent si un voisin a déjà eu le problème.' },
      { i: 'Maisons', v: '1 150, soit 23,4 %', x: 'Presque un logement sur quatre. Le grenier et la chambre louée à un étudiant font partie du tour.' },
    ],
    note: 'Chiffres relevés dans le dossier communal de l’Insee, recensement 2023. Un taux de locataires ou de studios décrit une manière d’habiter, pas une quantité de punaises. Les enquêtes sanitaires, elles, sont présentées dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Du campus à la Butte Pinson : quel traitement des punaises de lit à Villetaneuse ?',
    intro: 'Même insecte, budgets et contraintes différents. Un étudiant, une mère seule et un propriétaire de pavillon ne préparent pas la visite de la même façon.',
    lignes: [
      { l: 'Chambre en résidence étudiante', risque: 'Lit fixé au mur, rideau, bureau attenant', methode: '**Cryogénie** sur toute la pièce, contrôle des chambres mitoyennes', preparer: 'Mettre cours et ordinateur sur le bureau, dégagé du lit' },
      { l: 'Appartement en colocation', risque: 'Une chambre par personne, canapé commun', methode: 'Inspection de chaque chambre, traitement groupé', preparer: 'Se mettre d’accord sur une date où tous ouvrent leur porte' },
      { l: 'Quatre-pièces familial à Allende', risque: 'Lits superposés, canapé du salon, gaine', methode: 'Protocole **mixte** avec information du bailleur', preparer: 'Trier un lit par soir, sans tout défaire d’un coup' },
      { l: 'Immeuble d’après-guerre', risque: 'Passages de tuyaux, plinthes, cloisons fines', methode: 'Vapeur au pied des colonnes, barrière dans les fentes', preparer: 'Demander l’accès à l’appartement situé juste au-dessous' },
      { l: 'Pavillon avec chambre louée', risque: 'Chambre du locataire, palier, grenier', methode: 'Froid sur les lits, **vapeur sèche** dans l’escalier', preparer: 'Prévenir l’occupant et fixer ensemble les deux dates' },
      { l: 'Résidence récente près de la gare', risque: 'Dressing, sommier tapissier, cartons gardés', methode: 'Neige carbonique et tri des cartons sur place', preparer: 'Aplatir les cartons vides dans un sac, sans les stocker' },
    ],
    fin: 'Un studio ou un T1 se traite dès 290 € TTC, deux passages compris ; pour une famille ou une colocation, nous établissons un devis gratuit. Avant de tout démonter, parcourez la [liste de préparation](/blog/preparer-logement-traitement-punaises-de-lit) : elle vous évitera du travail inutile.',
  },
  guide: {
    titre: 'Étudier, partager, élever ses enfants à Villetaneuse sans héberger de punaises de lit',
    intro: 'De la remise des clés en septembre au panier de linge du dimanche, sept moments de la vie villetaneusienne où un peu de méthode change la suite.',
    blocs: [
      {
        t: 'Septembre, bâtiment C, troisième étage : la première heure dans une chambre étudiante',
        paras: [
          'On vous tend une clé, une fiche d’état des lieux et un stylo. La file avance derrière vous. Dans ces conditions, on coche « bon état » sans regarder. Demandez plutôt à garder la fiche jusqu’au lendemain, ou notez dans la marge que la literie n’a pas été vérifiée. Puis montez, fermez la porte et laissez vos sacs dans la douche.',
          'La pièce est petite, c’est une chance. Commencez par le matelas, retourné, coutures visibles. Continuez par le cadre du lit et les vis qui le tiennent au mur. Terminez par le rideau, la chaise et le tiroir du bureau. **Un quart d’heure, six photos, et vous savez où vous dormez.** Ces images montrent aussi l’état des lieux au premier jour, ce qui simplifie les échanges avec le gestionnaire si une trace apparaît en novembre.',
          'Vous trouvez quelque chose ? Descendez à l’accueil avec le téléphone, pas avec l’insecte dans la main. Demandez une autre chambre qui ne touche ni ne surplombe la première. Ne vous sentez pas gêné d’être le premier à parler : une résidence se protège grâce à ceux qui signalent. Et si l’on vous propose une bombe achetée au supermarché, refusez poliment. Elle déplacerait le problème de l’autre côté de la cloison, chez quelqu’un qui vient, lui aussi, de recevoir sa clé.',
        ],
      },
      {
        t: 'La colocation : une réunion de vingt minutes avant la première facture',
        paras: [
          'Quatre noms sur la boîte aux lettres, quatre rythmes, un canapé. En colocation, la punaise profite d’un défaut très humain : chacun croit que c’est l’affaire de celui qui se gratte. Pendant ce temps, on regarde un film à cinq sur le même plaid.',
          'Réunissez-vous autour de la table, pas dans la chambre concernée. Première décision, tout le monde inspecte son lit le soir même et envoie une photo sur le groupe, y compris si elle ne montre rien. Deuxième décision, personne ne dort ailleurs jusqu’à la visite. Troisième décision, **une seule personne écrit au propriétaire** et transmet les réponses. Un message clair vaut mieux que quatre versions différentes.',
          'Reste la question qui fâche, celle de l’origine. L’un revient d’un voyage, l’autre a rapporté un fauteuil, la troisième a hébergé sa cousine. Impossible de trancher, et cela n’aurait aucun effet sur les insectes. Le bailleur doit un logement exempt de nuisibles ; commencez par là. Quand un colocataire part, faites le même contrôle avant que le suivant n’arrive, lampe à la main, matelas debout. C’est moins agréable qu’un pot de départ, mais le nouveau venu vous en saura gré. Un [canapé partagé](/blog/punaises-de-lit-canape) s’inspecte comme un cinquième lit. Rangez aussi les plaids du salon chacun chez soi le temps du traitement, un par personne et une étiquette dessus. Et prévoyez une housse claire sur chaque lit : elle rend le contrôle lisible pour tous, même pour celui qui n’y connaît rien.',
        ],
      },
      {
        t: 'Le sac à dos entre l’amphi, la bibliothèque et la couette',
        paras: [
          'Il passe la journée au sol, puis la soirée sur le lit, ouvert, avec les fiches étalées autour. Un sac de cours ne court pas grand risque dans un amphithéâtre, où personne ne dort. Le danger se trouve ailleurs, dans la chambre d’un ami où l’on a travaillé jusqu’à minuit et fini par rester.',
          'Changez une seule habitude : le sac ne monte plus sur le matelas. Un crochet près de la porte ou le dossier d’une chaise en bois feront l’affaire. Pour réviser au lit, sortez ce qu’il vous faut et laissez le reste. **Après une nuit chez quelqu’un, videz le sac au-dessus d’une table claire** : le chargeur, la trousse, le pull roulé en boule. Le pull file au lavage, la trousse se secoue, les coutures du fond se regardent.',
          'Si l’un de vos amis traverse une infestation, ne l’évitez pas. Retrouvez-vous à la bibliothèque, au café ou dans un parc plutôt que sur son canapé, et proposez-lui de l’aider à préparer son logement. L’isolement est la partie la plus pénible de cette histoire. Un étudiant qui n’ose plus inviter personne tarde aussi à prévenir son gestionnaire. Pour savoir si vos propres boutons méritent une enquête, notre guide [comment savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit) vous donnera une méthode simple.',
        ],
      },
      {
        t: 'Un adulte, trois enfants, une machine : préparer sans s’épuiser',
        paras: [
          'Près d’un ménage villetaneusien sur cinq est une famille monoparentale. Quand on lit une liste de préparation après le bain et les devoirs, chaque ligne ressemble à une montagne. Il faut donc la découper. Le premier soir, vous écrivez au bailleur et vous nous envoyez une photo. Rien d’autre.',
          'Le deuxième soir, le lit le plus touché : draps dans un sac, sac dans la machine. Le troisième, celui d’à côté. **Un couchage par jour, dans le même ordre, sans déplacer les matelas.** Les vêtements déjà propres et rangés loin du lit peuvent attendre. Les peluches vont par lots au congélateur réglé à −20 °C, pour 72 heures au moins ; l’enfant choisit la seule qui reste avec lui, lavée à 60 °C, et cette négociation est peut-être la plus longue de la semaine.',
          'Acceptez l’aide, mais choisissez-la bien. Une amie peut venir plier des sacs ou garder les enfants pendant la visite. Elle ne rapporte pas votre linge chez elle et ne prête pas son canapé pour la nuit. Dites-nous vos contraintes, sortie d’école, travail du samedi, poussette : nous intervenons aussi le soir et le week-end, au même prix. Le technicien vous indiquera ce qui était nécessaire et ce qui peut rester dans l’armoire, et le second passage du traitement des punaises de lit demandera moins d’efforts que le premier.',
        ],
      },
      {
        t: 'Un matelas, quatre promotions : la seconde main passée au crible',
        paras: [
          'Il a servi un an dans une chambre de la rue voisine, deux ans dans une colocation, un été dans une cave. On l’a cédé pour presque rien, ou simplement laissé contre un mot gentil. Dans une ville universitaire, le même matelas peut connaître quatre dormeurs en cinq ans. Son prix est imbattable parce que son passé n’est écrit nulle part.',
          'Pour un bureau, une étagère en métal, une chaise en bois, la récupération se défend très bien : tout est visible. Pour un matelas ou un fauteuil rembourré, la question est différente, car l’essentiel se trouve à l’intérieur. **Si vous ne pouvez pas voir les deux faces, les quatre côtés et l’étiquette, passez votre tour.** Un sommier à lattes d’occasion accompagné d’un matelas neuf constitue un compromis raisonnable pour un petit budget.',
          'Quand c’est à vous de partir, soyez celui dont on se souvient bien. N’offrez pas un couchage qui a connu des punaises, même si vous pensez l’affaire réglée depuis longtemps. Prévenez le repreneur, montrez l’attestation si le lit a été traité, laissez-le décider. Et ne posez rien sur le trottoir sans emballage fermé ni indication : quelqu’un d’aussi pressé que vous le monterait chez lui avant la nuit. Les autres portes d’entrée de l’insecte sont détaillées dans [comment on les attrape](/blog/comment-attrape-t-on-des-punaises-de-lit).',
        ],
      },
      {
        t: 'L’affiche du hall : se faire comprendre de tous les étages',
        paras: [
          'Une cage d’escalier villetaneusienne parle plusieurs langues et travaille à toutes les heures. L’affiche de deux paragraphes, écrite en petits caractères, n’est lue que par ceux qui étaient déjà au courant. Or une visite groupée ne fonctionne que si chacun ouvre, le bon jour, à la bonne heure.',
          'Pensez image. Le dessin d’une punaise à côté d’une pièce de monnaie, un lit écarté du mur, une bombe insecticide barrée, un calendrier avec deux dates entourées. Sous les dessins, trois phrases courtes. **Demandez à un voisin de les traduire** plutôt que de compter sur un téléphone. Les enfants, qui lisent l’affiche en attendant l’ascenseur, la raconteront le soir à la maison, et c’est un canal très efficace.',
          'Ajoutez ce que tout le monde se demande sans l’écrire : personne n’est montré du doigt, les papiers et la situation de chacun ne regardent pas le technicien, le travail se fait pièce par pièce. Le bailleur centralise les absents et propose un autre créneau. Deux jours avant, un second passage du gardien aux portes fait plus que dix courriers. Côté traitement des punaises de lit, nous arrivons avec la liste des appartements et nous la rendons annotée. Le [guide pour le logement social](/blog/punaises-de-lit-hlm-logement-social) complète ces conseils pour les immeubles entiers.',
        ],
      },
      {
        t: 'Le panier de linge du dimanche : quand l’enfant devenu grand revient',
        paras: [
          'Il a pris un studio dans une autre ville, elle fait son stage en province. Le vendredi soir, la porte s’ouvre sur un grand sac, une embrassade et la phrase attendue : « je peux lancer une machine ? ». Oui, bien sûr. L’embrassade tout de suite, la machine juste après, et le sac n’entre pas dans la chambre.',
          'Installez un circuit que l’on suit sans y penser. L’entrée, puis le tambour, puis le fil à linge. Le sac vide se lave en dernier ou se retourne sur le balcon. **Le lit d’adolescent conservé intact redevient un lit de passage** ; il mérite donc le même contrôle que celui d’un invité, une fois par mois, avec un drap de couleur claire.',
          'Abordez le sujet avant qu’il n’existe. Un jeune qui découvre des points noirs dans son premier logement craint la réaction de ses parents, le coût, la honte. Dites-lui que la propreté n’y est pour rien, que son propriétaire a des obligations et qu’une photo peut nous être envoyée d’où qu’il soit pour une première identification. S’il a bel et bien des punaises, il reste dormir chez lui jusqu’au second passage, aussi dur que cela soit pour tout le monde. Vous irez le voir en journée, avec un gâteau, sans rester la nuit. Au retour de cette visite, une veste secouée dehors et un sac resté dans le couloir suffisent à vous tranquilliser.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Villetaneuse : du message au gestionnaire jusqu’à l’attestation',
    intro: 'Exemple type : une colocation de trois personnes près de l’université, une chambre touchée, un canapé douteux et des partiels dans trois semaines.',
    etapes: [
      { t: 'Le groupe s’alerte', x: 'Une photo circule entre colocataires, puis arrive chez nous. Nous confirmons qu’il s’agit bien d’une punaise de lit et demandons des images des deux autres chambres.' },
      { t: 'Le devis circule', x: 'Il est gratuit et adressé au propriétaire avec copie aux occupants. Chacun sait combien, quand, et quelles pièces sont concernées.' },
      { t: 'La table est dégagée', x: 'Cours, ordinateurs et chargeurs sont regroupés loin des lits. Les trois jeux de draps passent à 60 °C dans la même soirée.' },
      { t: 'La matinée d’intervention', x: 'Froid dans la chambre atteinte et sur le canapé, vapeur le long des plinthes. Les autres chambres sont ouvertes, éclairées, vérifiées.' },
      { t: 'Le retour, avant les partiels', x: 'Dix à quinze jours plus tard, le technicien traque les larves issues des derniers œufs. Personne n’a changé de lit entre-temps.' },
      { t: 'L’année universitaire', x: 'L’attestation rejoint le dossier de location. La garantie couvre les pièces traitées pendant douze mois, même si un colocataire s’en va.' },
    ],
  },
  choisir: {
    titre: 'Petit budget, vraie exigence : quelle société contre les punaises de lit à Villetaneuse ?',
    intro: 'Quand chaque euro compte, une prestation à refaire coûte double. Six points permettent de séparer une offre sérieuse d’une simple promesse.',
    criteres: [
      { t: 'Le premier prix est le dernier', x: 'Studio ou T1 : à partir de **290 € TTC**, annoncés avant la visite. Pour davantage de pièces, demandez une somme écrite, pas une fourchette au téléphone.' },
      { t: 'La seconde visite va de soi', x: 'Les œufs éclosent en 7 à 15 jours. Une société de désinsectisation qui connaît ce cycle vous propose tout de suite la date du retour.' },
      { t: 'Le vocabulaire est clair', x: 'Froid, vapeur, insecticide : demandez une explication en une minute. Si vous pouvez la répéter à votre propriétaire, elle était bonne.' },
      { t: 'Le certificat existe', x: 'Le **Certibiocide** est personnel. Il doit pouvoir vous être présenté à la porte, tout comme l’exterminateur doit savoir vous dire quel produit il emploie.' },
      { t: 'Le voisinage est prévu', x: 'Une chambre de résidence a toujours deux murs partagés. Vérifiez que l’entreprise est prête à échanger avec le gestionnaire.' },
      { t: 'Le suivi a une durée', x: 'Douze mois de garantie sur les pièces traitées, une attestation, un numéro qui répond aussi le dimanche. Notez-les dans le même document.' },
    ],
  },
  faq: [
    { q: 'Ma résidence étudiante peut-elle me demander de payer le traitement ?', a: 'Un logement loué doit être exempt de nuisibles, et cette obligation pèse d’abord sur celui qui loue. Signalez le problème par écrit avec des photos datées, sans attendre. Votre contrat ou votre règlement peut contenir des clauses particulières : en cas de désaccord, appelez le 0806 706 806 avant de signer ou de régler quoi que ce soit.' },
    { q: 'Peut-on attraper des punaises de lit à la bibliothèque universitaire ?', a: 'Le cas est peu probable, car l’insecte vit près des endroits où l’on dort. Le risque vient plutôt d’une nuit chez un proche ou d’un meuble récupéré. Gardez malgré tout votre sac hors du lit et inspectez-le après chaque nuit passée ailleurs. Une punaise isolée dans une couture se repère vite sous une bonne lampe.' },
    { q: 'Un colocataire refuse l’accès à sa chambre : le traitement peut-il réussir ?', a: 'Difficilement. Une pièce non contrôlée peut contenir des insectes et réinfester les autres. Expliquez que l’inspection ne concerne que le lit, les plinthes et les textiles, pas les affaires personnelles. Proposez-lui d’être présent. Si le refus persiste, informez le propriétaire, puis attendez un accord complet plutôt que de payer une intervention partielle.' },
    { q: 'Que faire en urgence si je trouve une punaise la veille d’un examen ?', a: 'Prenez-la en photo, enfermez-la dans un petit sac et envoyez-nous l’image. Changez les draps, éloignez le lit du mur, puis dormez dans votre chambre. Une nuit de plus ne modifie pas la situation, tandis qu’un départ chez un ami la complique. Vous écrirez au gestionnaire le lendemain, une fois l’épreuve passée.' },
    { q: 'Dois-je vider toutes mes armoires avant la visite ?', a: 'Non. Commencez par le linge de lit, les vêtements posés au sol et ce qui se trouve à portée de main du matelas. Les affaires propres rangées plus loin attendent l’avis du technicien. Vider l’ensemble dans une autre pièce risque surtout de déplacer des insectes et de vous fatiguer sans bénéfice pour le traitement des punaises de lit.' },
    { q: 'Comment envoyer une photo utile pour identifier l’insecte ?', a: 'Placez-le sur un papier blanc à côté d’une pièce de monnaie, en pleine lumière, et prenez deux clichés : l’un de dessus, l’autre un peu plus large. Ajoutez une vue de l’endroit où vous l’avez trouvé. Si vous n’avez que des taches, photographiez la couture entière du matelas, pas seulement un point isolé.' },
  ],
}
export default plus
