import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94028',
  signes: {
    titre: 'Punaises de lit à Créteil : ce que révèle une chambre quand on sait la regarder',
    intro: 'Éteignez le plafonnier et tenez la lampe presque à plat contre le bois ou le tissu : les reliefs apparaissent, les traces aussi. Six photos pour savoir quoi chercher, et dans quel recoin d’un logement cristolien.',
    items: [
      'Brune, ovale, plate comme une lentille avant son repas, plus rouge et plus gonflée ensuite. Dans un studio proche de l’**UPEC**, soulevez d’abord les patins du lit fourni avec le meublé.',
      'De 1,5 mm à 4,5 mm selon l’âge, couleur paille. Elles restent près de la tête du dormeur : suivez les coutures sur les trente premiers centimètres du matelas.',
      'Longs d’un millimètre, nacrés, posés dans un creux abrité. Les perçages des lattes, où les embouts en plastique s’emboîtent, en cachent à **Créteil** comme ailleurs.',
      'Ce sont des déjections de sang digéré. Dans un immeuble des années 1970, contrôlez l’arête du coffrage de radiateur et le joint entre la plinthe et le lino.',
      'Trois ou quatre boutons alignés sur l’avant-bras ou la nuque orientent la recherche. Certaines personnes n’en ont aucun, même dans un lit infesté.',
      'Tous les âges réunis dans la même fente : l’insecte se reproduit chez vous. Refermez, ne vaporisez rien, prenez la photo de près puis une autre de loin.',
    ],
  },
  chiffres: {
    titre: 'Le logement à Créteil en neuf chiffres, et ce qu’ils changent face aux punaises de lit',
    intro: 'Un traitement réussi dépend de l’insecte, mais aussi des murs, des voisins et du temps passé dans les lieux. Le recensement donne sur ces trois points un portrait précis de la préfecture.',
    lignes: [
      { i: 'Studios et chambres d’une pièce', v: '5 093, soit 12,9 %', x: 'Ils étaient 3 493 en 2012. Dans une pièce unique, le bureau, le lit et la penderie forment une seule zone à traiter.' },
      { i: 'Immeubles et maisons de 1971 à 1990', v: '17 485 résidences principales, soit 44,3 %', x: 'La grande époque du Nouveau Créteil. Doublages, coffres et faux plafonds de ces années-là créent des vides qu’il faut penser à ouvrir.' },
      { i: 'Appartements', v: '37 493, soit 90,2 %', x: 'Neuf logements sur dix sont superposés : on interroge aussi l’étage du dessus et celui du dessous.' },
      { i: 'Locataires', v: '25 107 ménages, soit 63,5 %', x: 'Avant de payer quoi que ce soit, un courrier au propriétaire est le premier geste, avec la date des premiers signes.' },
      { i: 'Emménagés depuis moins de deux ans', v: '4 439 ménages, soit 11,2 %', x: 'Des lits démontés, transportés, remontés : autant profiter du tournevis pour regarder dans les perçages.' },
      { i: 'Installés depuis dix ans ou plus', v: '19 038 ménages, soit 48,1 %', x: 'À l’opposé, près d’un foyer sur deux n’a pas bougé de longue date. Le bas des armoires mérite alors une vraie inspection.' },
      { i: 'Habitants de 15 à 24 ans', v: '13 785, soit 14,8 %', x: 'L’âge des colocations, des sacs de voyage et des meubles qui changent de mains au mois de juin.' },
      { i: 'Hommes vivant seuls', v: '6 935 en 2023, contre 4 753 en 2012', x: 'Personne à côté pour confirmer une piqûre : la photo des draps remplace le témoin.' },
      { i: 'Hôtels', v: '6 établissements, 530 chambres', x: 'S’y ajoute une résidence de tourisme de 170 places. Chaque départ de client est une occasion de contrôler la tête de lit.' },
    ],
    note: 'Recensement de la population 2023 et parc hôtelier au 1er janvier 2026, chiffres de l’Insee pour la commune. Ils décrivent les logements cristoliens ; aucun organisme ne publie de décompte des logements infestés dans la ville. Les données nationales figurent dans le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Créteil : à chaque adresse sa stratégie',
    intro: 'Cherchez votre cas dans la première colonne. La deuxième dit par où commencer l’inspection, les deux dernières ce que nous faisons et ce qui vous revient.',
    lignes: [
      { l: 'Studio étudiant près de Créteil-Université', risque: 'Lit gigogne, étagère fixée au-dessus de l’oreiller, sac de cours', methode: '**Neige carbonique** sur tout le couchage, vapeur au pied des murs', preparer: 'Libérer les étagères, réunir les chargeurs dans une boîte' },
      { l: 'Quatre-pièces aux Choux', risque: 'Lits placés loin des murs courbes, cloisons des gaines', methode: 'Vapeur sur les lits, **insecticide** dans les fentes des cloisons', preparer: 'Relever qui dort où, demander un contrôle aux étages voisins' },
      { l: 'T3 familial au Mont-Mesly', risque: 'Barreaux du lit superposé, canapé où dort un proche', methode: 'Protocole **mixte**, chambres et séjour dans la même visite', preparer: 'Démonter les barrières du lit, trier les peluches' },
      { l: 'Maison ancienne du Vieux Créteil', risque: 'Planchers, bas de portes, armoire de famille', methode: '**Vapeur sèche** lente dans les joints du bois, froid sur les matelas', preparer: 'Écarter les meubles légers, signaler un bois fragile' },
      { l: 'Appartement récent à la Pointe du Lac', risque: 'Sommier coffre, dressing ouvert sur la chambre', methode: 'Froid sur le coffre et les tissus, détection canine possible sur devis', preparer: 'Vider le coffre dans des sacs étiquetés' },
      { l: 'Meublé loué à des proches de patients, à l’Échat', risque: 'Fauteuil convertible, dessous du porte-valises', methode: 'Cryogénie entre deux séjours, puis second passage', preparer: 'Suspendre les réservations, garder les draps sur place' },
    ],
    fin: 'Une situation entre deux lignes, un duplex, un foyer, une loge ? Expliquez-la au 07 68 07 72 19. Un studio ou un T1 se règle à partir de 290 € TTC, les autres surfaces sur devis gratuit ; la page [tarifs punaises de lit](/tarifs/punaises-de-lit) donne la logique du calcul.',
  },
  guide: {
    titre: 'Habiter Créteil et tenir les punaises de lit à distance : sept scènes de la vie cristolienne',
    intro: 'Une rentrée, une nuit de garde, un salon refait, un pavillon partagé… Voici des moments ordinaires où tout peut se jouer, avec le geste qui compte dans chacun.',
    blocs: [
      {
        t: 'Fin août à l’UPEC : une demi-heure pour adopter un studio meublé',
        paras: [
          'Les clés sont dans la poche, les parents attendent en double file. C’est justement le moment de ralentir. Laissez la valise dans l’entrée, retirez l’alèse et dressez le matelas contre le mur. Regardez son dessous, puis la toile agrafée du sommier : une agrafe qui bâille suffit à loger un insecte. Terminez par l’étagère de chevet et la chaise de bureau, dont l’assise en tissu passe toujours entre les mailles.',
          'Notez ce que vous voyez sur l’**inventaire du mobilier**, pas seulement sur l’état des lieux. La ligne « matelas, taches sombres côté tête » protège l’étudiant autant que le propriétaire. Le bailleur d’un meublé doit remettre des lieux exempts de nuisibles ; une anomalie écrite dès l’arrivée évite de débattre en novembre de qui a apporté quoi. Glissez la photo dans le même dossier que le bail : elle porte une date, contrairement à un souvenir.',
          'Le mois de juin compte tout autant. Des lits, des clic-clac et des fauteuils passent alors d’une chambre à l’autre par petites annonces. Avant de céder votre canapé, inspectez-le comme si vous alliez l’acheter. Notre article sur [les punaises dans un canapé](/blog/punaises-de-lit-canape) montre les coutures à ouvrir en premier.',
        ],
      },
      {
        t: 'Vivre en tour : penser en hauteur, pas seulement sur son palier',
        paras: [
          'Dans un pavillon, on cherche d’une chambre à la suivante. Dans une tour, il faut ajouter la verticale. Une colonne d’eau ou d’électricité relie des chambres empilées, percées au même endroit à chaque étage. Aux Choux comme dans les résidences du Nouveau Créteil, cette logique vaut mieux que la peur du palier. L’occupant du sixième peut ne rien connaître de celui du septième et partager avec lui un trou de quelques millimètres.',
          'Faites donc un relevé en trois questions : qui dort contre la gaine, quel est l’étage du premier signalement, un appartement a-t-il été vidé récemment ? Le gardien connaît parfois ces réponses mieux que tout le monde. Le bailleur, lui, a seul le pouvoir d’ouvrir plusieurs logements dans la même matinée.',
          'De votre côté, un joint propre autour des tuyaux et une plaque de prise correctement vissée réduisent les passages. **Ne rebouchez rien avant l’inspection** : le technicien doit voir les traces laissées à la sortie du trou. Une fois le traitement des punaises de lit terminé, ces petites réparations prennent tout leur sens. Les démarches propres au parc social sont expliquées dans [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Autour d’Henri-Mondor : gardes de nuit, visites et convalescences',
        paras: [
          'Un quartier d’hôpital vit à contretemps. Des soignants dorment le jour, des familles louent une chambre pour trois nuits, un parent s’installe sur le canapé après une opération. Aucune de ces situations n’est risquée par elle-même. Ce qui l’est, c’est le sac qui reste posé au pied d’un lit, puis d’un autre, sans jamais être vidé. Prévoyez une patère ou une chaise en métal près de l’entrée : les affaires de l’extérieur y restent, le lit garde ses distances.',
          'Pour une personne qui travaille en horaires décalés, un détail trouble les repères. On croit que la punaise ne sort que la nuit : elle préfère l’obscurité, mais s’adapte au sommeil de son hôte. **Volets fermés à quatorze heures**, une chambre lui convient très bien. Des boutons apparus au réveil de l’après-midi se prennent donc au sérieux.',
          'Quand un convalescent rentre chez lui, préparez son lit avant son retour et lavez les vêtements de la valise à 60 °C, y compris le peignoir et les chaussons en tissu. S’il est fragile ou alité, prévenez-nous à l’appel : le froid et la vapeur permettent de traiter la literie sans résidu, et nous réglons l’heure de la visite sur celle des soins. L’aide à domicile gagne aussi à être informée : elle change les draps, elle verra la première les points noirs.',
        ],
      },
      {
        t: 'Quinze ans au même étage : l’appartement où l’on ne regarde plus',
        paras: [
          'À Créteil, un locataire HLM est installé depuis 15,5 ans en moyenne, un propriétaire depuis 17,8 ans. On connaît chaque bruit de l’immeuble, mais plus le dos de son armoire. Derrière elle dorment une planche à repasser, des rideaux trop courts, le lit parapluie des petits-enfants. L’insecte profite de ces zones où plus personne ne passe la main. La durée n’est pas un défaut en soi, elle impose seulement une inspection plus patiente.',
          'Inutile de tout vider d’un coup, vous répandriez ce que vous cherchez. Commencez par le lit et progressez mètre par mètre, un sac ouvert à côté de vous. Ce qui se lave part à la machine, ce qui se jette quitte le logement dans un sac noué, ce qui se garde attend l’avis du technicien. **Trois piles, pas une de plus.**',
          'Si le tri vous paraît insurmontable, dites-le franchement au téléphone. Un exterminateur préfère une chambre encombrée mais intacte à un appartement remué la veille dans tous les sens. Nous adaptons la préparation à vos forces, et la liste complète se trouve dans [préparer son logement](/blog/preparer-logement-traitement-punaises-de-lit).',
        ],
      },
      {
        t: 'Refaire la chambre : quand les travaux dérangent plus qu’ils ne règlent',
        paras: [
          'Après une alerte, la tentation est forte : arracher le vieux papier, poser un sol neuf, commander un lit. L’ordre des opérations décide du résultat. Un stratifié posé sur des plinthes habitées enferme la colonie dans son meilleur abri, avec un joint de dilatation pour sortie. Un matelas neuf livré trop tôt, lui, est occupé dès la première semaine. Dans les deux cas, on paie du neuf pour loger l’ancien problème.',
          'Tenez-vous à une règle : **traiter, contrôler, puis décorer**. Attendez le second passage et quelques semaines sans trace avant de lancer le chantier. Vous pouvez au contraire signaler au technicien les cloisons que vous comptez ouvrir ; il y regardera de plus près et vous dira si le vide derrière le doublage est concerné.',
          'Profitez ensuite des travaux pour simplifier la pièce. Une plinthe jointoyée en haut et en bas, un lit sur pieds dégagés, une tête de lit que l’on décroche sans outil : voilà trois choix qui rendent les contrôles rapides pendant des années. Les cachettes à supprimer en priorité sont illustrées dans [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Pavillon des bords de Marne : une maison, plusieurs vies sous le même toit',
        paras: [
          'La commune compte encore 3 012 maisons. Certaines logent une famille entière, d’autres une chambre louée à un étudiant, un grand-parent au rez-de-chaussée ou un studio aménagé dans l’ancien garage. Pour l’insecte, ces frontières n’existent pas : l’escalier et la buanderie relient tout le monde.',
          'La machine à laver commune est le point à surveiller. Un panier de linge posé sur celui du voisin de chambre crée un échange en quelques minutes. Donnez à chacun un sac de couleur différente et convenez que rien n’attend par terre. Le sèche-linge, réglé chaud, termine le travail après le lavage.',
          'Si une chambre louée est touchée, inspectez aussi les autres couchages, sans attendre qu’un second dormeur se plaigne. Le devis porte alors sur les pièces réellement concernées, et non sur la surface totale du pavillon. Les punaises tombées au sol peuvent s’abriter sous un tapis d’escalier : soulevez-en une marche ou deux, c’est l’endroit que l’on oublie. Pensez aussi au garage aménagé, où le lit touche deux murs et où la lumière du jour entre mal.',
        ],
      },
      {
        t: 'Colocation près du métro : décider avant le premier bouton',
        paras: [
          'À trois ou quatre dans un grand appartement, le problème devient vite une affaire de diplomatie. L’un a vu l’insecte, l’autre soupçonne ses voyages, le troisième refuse d’ouvrir sa chambre. Pendant ce temps, la femelle continue de pondre, de 200 à 500 œufs au cours de sa vie. Mieux vaut une règle écrite sur le réfrigérateur avant que la question se pose.',
          'Elle tient en quatre phrases. Celui qui trouve une trace le dit dans la journée. Chacun ouvre sa chambre au technicien. Personne ne pulvérise de produit seul. **La recherche de l’origine n’entre pas dans la discussion**, car on ne peut presque jamais l’établir et elle bloque tout le reste. Le métro, un colis, un ami de passage, un lit d’occasion : toutes les pistes se valent quand on a perdu le fil.',
          'Le soir même, contrôlez les quatre lits avec la même lampe et la même méthode, puis envoyez un seul message au propriétaire, signé par tous. Il recevra une demande claire plutôt que quatre versions. Désignez aussi une seule personne pour recevoir le technicien et tenir la liste des chambres vues, faute de quoi l’une d’elles sera sautée. Vous hésitez encore sur l’insecte trouvé ? Comparez-le avec [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un T2 de Créteil : un exemple type, étape par étape',
    intro: 'Situation type : un deux-pièces au huitième étage, une locataire qui vit seule, des piqûres depuis trois semaines et une première punaise écrasée ce matin.',
    etapes: [
      { t: 'Matin : la preuve', x: 'L’insecte est collé sous un ruban adhésif transparent et photographié à côté d’une pièce de monnaie. L’image part sur WhatsApp avec deux vues de la chambre.' },
      { t: 'Dans la foulée : le chiffrage', x: 'Nous annonçons un prix et une méthode, puis le devis écrit arrive. La locataire le transmet à son bailleur avec son courrier.' },
      { t: 'La veille : le strict utile', x: 'Linge du lit lavé, sol dégagé sur le pourtour, table de nuit laissée en place avec son contenu. L’aspirateur attend notre feu vert.' },
      { t: 'Premier passage : ouvrir et traiter', x: 'Lattes déposées, caches de prises retirés, foyer localisé. Le matelas est traité par le froid, les plinthes par la vapeur ou l’insecticide selon les traces.' },
      { t: 'L’entre-deux : dix à quinze jours', x: 'Une piqûre isolée peut encore survenir, car des œufs éclosent. Elle note la date et ne change pas de lit ; le second passage tombe au bon moment.' },
      { t: 'Ensuite : un an de recul', x: 'Attestation envoyée au bailleur, contrôle personnel une fois par mois à la lampe. Si l’insecte se montre de nouveau dans les pièces traitées, nous revenons.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Créteil : comment reconnaître la bonne entreprise avant de signer',
    intro: 'Pas besoin d’être spécialiste. Six demandes simples, faites par téléphone ou par message, disent presque tout du sérieux de l’intervention à venir.',
    criteres: [
      { t: 'Un devis qui nomme les pièces', x: 'Chambre, séjour, couloir : le document doit dire où l’on traite et combien cela coûte. Une surface totale sans détail ne vous protège pas.' },
      { t: 'Un technicien habilité', x: 'Demandez à voir le **Certibiocide**. Il atteste une formation à l’emploi des produits réservés aux professionnels.' },
      { t: 'Une inspection avant le geste', x: 'Une société de désinsectisation doit chercher les foyers et vous les montrer. Traiter au hasard, c’est laisser la réserve d’œufs derrière une latte.' },
      { t: 'Un second rendez-vous déjà fixé', x: 'La date se pose dès le départ, dix à quinze jours après la première. Chez nous, elle ne donne lieu à aucune facture supplémentaire.' },
      { t: 'Une consigne écrite pour vous', x: 'Quoi laver, quoi laisser, quand rentrer : la liste doit être courte et adaptée à votre logement, pas un feuillet de six pages.' },
      { t: 'Un engagement après le départ', x: 'Lisez la durée et le périmètre de la garantie. Nous l’inscrivons pour **un an**, avec une attestation que vous conservez.' },
    ],
  },
  faq: [
    { q: 'Les murs arrondis des Choux compliquent-ils le traitement des punaises de lit ?', a: 'Un peu, car les meubles droits laissent un vide derrière eux. Ce vide se contrôle bien à la lampe, à condition de tirer la tête de lit d’une dizaine de centimètres. Signalez les placards fabriqués sur mesure : leurs fonds épousent la courbe et cachent parfois un joint ouvert où nous passons la vapeur.' },
    { q: 'Travailler de nuit protège-t-il des piqûres de punaises de lit ?', a: 'Non. La punaise suit la présence et la respiration du dormeur ; dans une chambre sombre, elle peut sortir en pleine journée. Si vous rentrez d’une garde au petit matin, inspectez les draps au réveil et non au coucher. Prévenez-nous de vos horaires, nos créneaux du soir et du week-end n’entraînent aucun supplément. Nous évitons ainsi d’interrompre votre repos.' },
    { q: 'Puis-je poser un parquet neuf par-dessus des plinthes infestées ?', a: 'Non, attendez la fin du traitement des punaises de lit. Le nouveau sol enfermerait les insectes dans un vide continu et rendrait les fentes inaccessibles. Faites d’abord réaliser les deux visites, surveillez la pièce plusieurs semaines, puis lancez les travaux. Dites au technicien quelles cloisons seront ouvertes : il pourra les vérifier en priorité.' },
    { q: 'Mon colocataire refuse l’accès à sa chambre, que faire ?', a: 'Expliquez-lui que l’inspection n’est pas une accusation et qu’une chambre oubliée peut réinfester les autres. Proposez-lui d’être présent, de couvrir ses affaires personnelles et de choisir l’horaire. S’il maintient son refus, avertissez le propriétaire par écrit : le technicien notera la pièce non visitée et la garantie ne pourra pas la couvrir.' },
    { q: 'Dois-je signaler une punaise trouvée dans une chambre d’hôtel à Créteil ?', a: 'Oui, tout de suite et avec une photo. L’hôtelier pourra bloquer la chambre et faire contrôler les voisines. Demandez à changer d’étage, gardez vos bagages fermés dans la salle de bains, puis lavez vos vêtements à 60 °C au retour. Notre guide [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) détaille la marche à suivre.' },
    { q: 'Peut-on faire traiter un T2 en urgence un samedi soir ?', a: 'Oui, nous travaillons sept jours sur sept, y compris le soir, au tarif habituel. Une photo nette et l’adresse suffisent pour préparer le devis et chercher un créneau. En attendant, ne pulvérisez rien et gardez la literie dans la chambre : une urgence bien préparée se traite mieux qu’un appartement déménagé en hâte.' },
  ],
}
export default plus
