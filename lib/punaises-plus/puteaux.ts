import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92062',
  signes: {
    titre: 'Punaises de lit à Puteaux : reconnaître les signes, au cinquième comme au vingt-cinquième étage',
    intro: 'L’altitude n’arrête pas un insecte qui voyage en valise. Dans une tour, un immeuble de brique ou une maison de ville, les mêmes six indices reviennent ; seuls les recoins diffèrent. Voici les nôtres.',
    items: [
      'Un disque brun de quelques millimètres, qui s’aplatit dès qu’on l’approche. Quand le lit est collé à une **baie vitrée**, regardez dans le rail du rideau et sous le profilé.',
      'Claires, rapides à se cacher, présentes à plusieurs tailles quand la colonie se reproduit. Passez une spatule de cuisine sous le galon du matelas, puis examinez-la à la lampe.',
      'Déposés un à un sur une surface rugueuse, jamais sur du verre. Dans le **Vieux Puteaux**, l’arrière d’une cloison de doublage laisse voir quelques grains par le trou d’une prise.',
      'Sur une housse de costume, un point noir près de l’épaule doit attirer l’œil. Vérifiez alors le fond de la penderie et le mur du lit, s’ils se touchent.',
      'Une nuit d’hôtel, trois boutons, puis plus rien : l’insecte est resté là-bas, ou il est dans votre sac. Contrôlez le bagage avant de tirer une conclusion.',
      'Mues, œufs et taches concentrés derrière une tête de lit vissée. Ne la dévissez pas seul : notez la distance au sol et envoyez une photo prise de côté.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit et logement à Puteaux : ce que montrent dix lignes de l’Insee',
    intro: 'Douze hôtels et trois résidences de tourisme pour 44 002 habitants. Ajoutez des appartements occupés à mi-temps et des ménages d’une ou deux personnes : le tableau se lit comme un agenda de voyageurs.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: '12 hôtels, 1 160 chambres', x: 'Savoir quoi demander à la réception, à vingt-trois heures, évite de rapporter un problème trois rues plus loin.' },
      { i: 'Résidences de tourisme', v: '3 établissements, 935 places', x: 'On y pose ses affaires pour des semaines. La penderie s’inspecte à l’arrivée, puis au départ.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '2 127 en 2023, 918 en 2017', x: 'Des appartements habités quelques nuits par semaine : personne n’y voit les premières taches.' },
      { i: 'Appartements', v: '25 497, soit 96,3 % des logements', x: 'La copropriété ou le bailleur a toujours un rôle à jouer. Prévenez-les dès que l’insecte est confirmé.' },
      { i: 'Construits entre 1971 et 1990', v: '7 742, soit 35,9 %', x: 'Façades vitrées, allèges et coffres : des lignes droites, faciles à suivre avec une lampe.' },
      { i: 'Deux-pièces', v: '6 784, soit 31,1 %', x: 'Le séjour reçoit un ami, un parent, un bureau. Son canapé figure toujours sur notre plan d’inspection.' },
      { i: 'Couples sans enfant', v: '4 673, soit 21,3 % des ménages', x: 'Deux garde-robes de travail, des pressings, des déplacements : le vêtement est ici le bagage principal.' },
      { i: 'Emménagés depuis moins de deux ans', v: '2 948 ménages, soit 13,5 %', x: 'Des contrats courts, des départs à l’étranger, des meubles revendus en ligne. Vendez-les après vérification.' },
      { i: 'Logements HLM loués vides', v: '5 769, soit 26,5 %', x: 'Un locataire du parc social transmet, le bailleur commande. Le compte rendu voyage entre les deux.' },
      { i: 'Logements vacants', v: '2 557 en 2023', x: 'Quand un appartement voisin n’est pas occupé, demandez au gardien s’il a été visité récemment.' },
    ],
    note: 'D’après l’Insee, recensement de 2023 et hébergements au 1er janvier 2026. Un parc hôtelier important ne signifie pas que ses chambres sont infestées. Les études sur l’insecte sont présentées dans notre [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Tour, brique ou Vieux Puteaux : choisir le traitement des punaises de lit qui correspond',
    intro: 'Trois paliers de ville, trois façons de construire. Pour chaque cas type, voici le recoin suspect, l’outil retenu et la tâche qui vous revient avant l’arrivée du technicien.',
    lignes: [
      { l: 'Deux-pièces dans une tour de La Défense', risque: 'Lit contre la vitre, rail, coffre technique', methode: '**Neige carbonique** sèche, compatible avec un sol délicat', preparer: 'Signaler l’accès à l’accueil, relever les rideaux' },
      { l: 'Appartement rénové du Vieux Puteaux', risque: 'Vide derrière le doublage, plancher d’origine', methode: '**Vapeur** le long des plinthes, prises contrôlées hors tension, froid sur le lit', preparer: 'Retrouver le plan des travaux, libérer les prises' },
      { l: 'Logement en brique du Haut de Puteaux', risque: 'Cage commune, plinthes, chambres voisines', methode: 'Protocole **mixte** si l’escalier est concerné', preparer: 'Prévenir bailleur et gardien le même jour' },
      { l: 'Colocation de jeunes cadres', risque: 'Chambres verrouillées, canapé du salon', methode: 'Toutes les chambres dans la même demi-journée', preparer: 'Rassembler les accords écrits et les clés' },
      { l: 'Résidence récente aux Bergères', risque: 'Lit à tiroirs, dressing, loggia', methode: 'Cryogénie sur le couchage, inspection des textiles', preparer: 'Ne rien stocker dehors, laisser la loggia libre' },
      { l: 'Chambre d’hôtel ou de résidence de séjour', risque: 'Tête de lit fixée, banquette, moquette', methode: 'Froid sans odeur, pièces attenantes contrôlées', preparer: 'Retirer la chambre du planning, garder la trace des séjours' },
    ],
    fin: 'Le traitement des punaises de lit commence à 290 € TTC pour un T1 ou un studio. À partir du deux-pièces, le devis gratuit tient compte des couchages réels ; notre page [prix d’un traitement](/tarifs/punaises-de-lit) en donne les critères.',
  },
  guide: {
    titre: 'Punaises de lit à Puteaux : le guide de ceux qui voyagent, louent, vendent et repartent',
    intro: 'Un lit devant la vitre, une réception d’hôtel au milieu de la nuit, douze chemises chez le teinturier, un appartement à vider avant un vol : sept épisodes d’une vie en mouvement.',
    blocs: [
      {
        t: 'Quand le lit touche la baie vitrée',
        paras: [
          'Dans un appartement très vitré, les murs pleins manquent. Le lit finit devant la fenêtre, tête contre l’allège, avec un rideau qui tombe derrière l’oreiller. Le verre n’intéresse pas la punaise, trop lisse. Le bas du rideau, le profilé et le coffre qui court sous la vitre, eux, forment une série de lignes sombres à trente centimètres de vos cheveux. C’est là, et non sur la vitre, que la recherche se joue.',
          'Commencez votre tour par la gauche et avancez dans un seul sens. Soulevez l’ourlet, éclairez le rail, passez un papier plié dans la rainure du profilé. Vérifiez ensuite la jonction entre le coffre et le sol, là où la poussière s’accumule. La lumière du jour aide : à contre-jour, un rideau clair montre ses taches mieux qu’à la lampe. Notez la travée concernée, première, deuxième ou troisième. Ce repère fait gagner du temps, surtout quand toutes les fenêtres se ressemblent.',
          'Pour les semaines qui suivent, avancez le lit d’une largeur de main et fixez le rideau sur le côté. Vous gagnerez une allée d’inspection et vous n’aurez plus de tissu contre l’oreiller. Le technicien traite le coffre par ses ouvertures existantes, sans rien percer. S’il abrite des équipements de l’immeuble, c’est au gestionnaire d’autoriser son ouverture : anticipez cette demande de quelques jours.',
        ],
      },
      {
        t: 'Vingt-trois heures à l’hôtel : que dire à la réception ?',
        paras: [
          'Vous avez rabattu la couette, et quelque chose a bougé. Pas de scène dans le hall. Prenez une photo de l’insecte et une autre du numéro de chambre, fermez votre valise, posez-la dans la baignoire, puis descendez. Une phrase suffit : « J’ai trouvé un insecte dans mon lit, voici l’image, je souhaite une autre chambre, ni voisine ni située juste au-dessus. » L’employé de nuit n’y peut rien, mais il peut agir vite si l’on reste calme.',
          'Dans la nouvelle chambre, refaites votre inspection avant de défaire quoi que ce soit. Les vêtements déjà sortis dans la première vont dans un sac noué. Demandez un message écrit confirmant votre signalement ; il sera utile à l’établissement comme à vous. Nos conseils complets figurent dans l’article [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire), avec les bons réflexes du lendemain. Gardez aussi le numéro de la première chambre : il aidera l’équipe du matin.',
          'Vous êtes de l’autre côté du comptoir ? Remerciez, relogez, fermez la chambre. Faites contrôler celles qui la touchent, à gauche, à droite, en haut, en bas. Un client écouté en parle rarement en public ; un client contredit, si. Le registre des chambres occupées la semaine d’avant permet de prévenir ceux qui doivent l’être. Nous intervenons [dans les hôtels](/professionnels) avec un traitement sec, qui ne laisse aucune odeur, et une attestation que votre direction conserve.',
        ],
      },
      {
        t: 'Chemises au pressing, linge à la laverie : informer sans gêner',
        paras: [
          'Confier ses vêtements à quelqu’un d’autre suppose de lui dire ce qu’ils contiennent. Un teinturier averti isole votre sac, traite les pièces à part et vous les rend sous housse. Un teinturier surpris les mélange à celles des autres clients. Dites-le au comptoir, à voix basse ou par téléphone, avant de vous déplacer : il aura peut-être un horaire plus calme à vous proposer. Vous n’avez pas à donner votre adresse, seulement l’information utile.',
          'Transportez tout dans un sac hydrosoluble ou un sac plastique solide, noué, que vous jetterez sur place. Ne réutilisez pas votre cabas habituel. Au retour, laissez les housses fermées et suspendez-les loin de la chambre jusqu’au second passage. Vérifiez aussi les poches de poitrine et les revers de pantalon. Coton et lin peuvent rester à la maison : un lavage à **60 °C** suffit. Notre article [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) classe les matières une à une.',
          'Et la personne qui repasse chez vous ? Prévenez-la aussi, et installez la table à repasser dans la cuisine. Les cintres retournent dans une penderie dont le fond a été vérifié. Un costume porté une seule fois, resté dans l’entrée, n’a pas besoin du même traitement que celui qui dormait contre le lit : triez selon l’endroit, non selon le prix.',
        ],
      },
      {
        t: 'Départ à l’étranger : vendre ses meubles sans vendre ses punaises',
        paras: [
          'Le contrat se termine, le vol est dans trois semaines, et l’appartement entier passe en petites annonces. Lit, canapé, commode, lampe : des inconnus défilent. Avant la première photo, faites l’inspection que vous aimeriez que l’on fasse pour vous. Retournez, dévissez, éclairez. Si tout est propre, montrez-le à l’acheteur : un sommier présenté à l’envers inspire plus confiance qu’un long discours. Gardez les vis dans un sachet et la notice à côté : la vente ira plus vite.',
          'Un doute change le calendrier, pas forcément le projet. Suspendez les ventes de tout ce qui a côtoyé le lit et appelez. Les deux visites sont espacées de dix à quinze jours, ce qui tient dans votre délai si vous réagissez tôt. Les objets sans tissu, rangés hors de la chambre, peuvent partir après contrôle. Prévenez les acheteurs déjà servis, même si le message est pénible à écrire.',
          'Pour les bagages, partez avec du linge lavé à chaud, plié dans des valises neuves ou aspirées, stockées dans l’entrée. Pesez-les là, fermez-les là, et ne les reposez plus sur la moquette de la chambre. Ce qui voyage par conteneur doit être irréprochable : personne ne l’ouvrira avant des semaines. Remettez enfin les clés avec l’attestation si un traitement a eu lieu. Votre propriétaire saura que le logement a été suivi, et par qui.',
        ],
      },
      {
        t: 'La loggia n’est ni un sas ni un congélateur',
        paras: [
          'On y met le matelas « en attendant », les sacs de linge, la valise soupçonnée. Quelques mètres carrés à l’air libre donnent l’impression d’avoir éloigné le problème. Il est toujours là, derrière une porte-fenêtre qui s’ouvre dix fois par jour. L’hiver francilien ne remplace pas un congélateur réglé à −20 °C pendant 72 heures, encore moins au cœur d’une mousse épaisse. À la première nuit douce, les insectes reprennent leurs allées et venues.',
          'Le vent et la pluie ajoutent leurs dégâts. Un matelas mouillé moisit, un carton détrempé se vide sur le voisin du dessous, et le règlement de l’immeuble interdit parfois ce stockage. Gardez plutôt la loggia comme table de travail : on y examine une chaise en plein soleil, on y laisse sécher un tapis nettoyé. Puis on rentre tout. Balayez ensuite le sol dans un sac que vous fermez.',
          'Un objet suspect reste dans la pièce où il a été trouvé. C’est contre-intuitif, et c’est ce qui limite le nombre de pièces à traiter. S’il gêne vraiment, enfermez-le dans une housse étanche, datée, sans l’ouvrir pour vérifier chaque soir. Le technicien le traitera le jour venu, au même titre que le lit, et vous dira s’il mérite d’être conservé.',
        ],
      },
      {
        t: 'Une cloison neuve devant un vieux mur : le vide que l’on ne voit pas',
        paras: [
          'La rénovation a rendu les pièces droites, blanches, lisses. Derrière la plaque de plâtre, il reste l’ancien mur, ses crevasses, et entre les deux un espace de quelques centimètres. Une punaise peut s’y glisser par le tour d’une prise, une plinthe mal ajustée ou la découpe d’un tuyau. Elle n’y trouve rien à manger, mais un refuge à portée de votre oreiller.',
          'Pour savoir si ce vide est habité, inutile d’ouvrir la cloison. Entourez les prises de la chambre d’un cadre de papier blanc, coupez le courant, retirez le cache et éclairez l’intérieur du boîtier. Des déjections noires sur le plastique sont un bon indice. Le bailleur ou l’ancien propriétaire peut vous dire où passent les montants métalliques ; un plan de chantier, même griffonné, fait gagner une heure. Des photos prises pendant les travaux valent encore mieux.',
          'Le technicien suit les plinthes et le tour des prises, courant coupé, à la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) ou, si l’état des lieux l’exige, avec un insecticide de fissure. Les joints se refont après la seconde visite. Un traitement des punaises de lit dans un immeuble rénové réclame de la méthode : ce que l’on voit est neuf, ce qui compte est derrière. Parlez-en dès le devis, avec l’année des travaux si vous la connaissez.',
        ],
      },
      {
        t: 'Quatre cadres, quatre portes fermées à clé : la colocation où l’on se croise',
        paras: [
          'Chacun a son étagère, son abonnement, son planning. On se voit le dimanche, autour d’une machine à café. Un colocataire découvre des taches et envoie un message laconique ; deux répondent d’un pouce levé, le troisième est à Singapour. Pendant ce temps, l’insecte change de porte en passant sous les plinthes. Or une seule chambre close peut faire échouer tout le reste. Il faut un accord écrit de tous, une date, et les clés réunies dans une enveloppe.',
          'Nommez un responsable, pas un coupable. Il centralise les photos, appelle, reçoit le devis et le transmet au propriétaire. Fixez trois règles pour la durée du traitement : pas d’invité pour la nuit, pas de meuble qui change de chambre, pas de sieste sur le canapé commun. Affichez-les sur le réfrigérateur. L’absent prépare son linge à distance, avec l’aide d’un volontaire et d’un appel vidéo.',
          'La question de l’argent vient ensuite. En location, c’est au bailleur de fournir un logement exempt de nuisibles, et le partage entre vous ne se pose donc pas de la même façon. Le jour de la visite, une seule personne suffit pour ouvrir les quatre portes. Chacun reçoit le compte rendu de sa chambre, et l’intimité de tous reste préservée. Au dîner suivant, on pourra enfin parler d’autre chose.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un appartement de Puteaux : le planning type d’un traitement réussi',
    intro: 'Situation type : un couple, un deux-pièces au dix-huitième étage, un déplacement à Lyon la semaine précédente et des taches au bas du rideau.',
    etapes: [
      { t: 'Jeudi, 22 heures', x: 'Le rideau est relevé, l’insecte photographié. Le message WhatsApp part, avec l’étage et la surface. Rien d’autre ne bouge.' },
      { t: 'Vendredi', x: 'Appel, questions, prix. Le devis gratuit arrive par écrit ; le couple prévient l’accueil de la tour et son propriétaire.' },
      { t: 'Le week-end', x: 'Machines à 60 °C, costumes au pressing averti, valises vidées dans la salle de bains. Le lit s’écarte de la vitre.' },
      { t: 'Le soir du traitement', x: 'Matelas, canapé, coffre sous la fenêtre et penderie passent en revue. Le froid suffit, il ne laisse aucun produit.' },
      { t: 'Le deuxième passage', x: 'Entre 10 et 15 jours après, à l’heure qui arrange le couple. Les larves tardives sont éliminées, le rideau examiné à contre-jour.' },
      { t: 'Le trimestre d’après', x: 'Les voyages reprennent, la valise reste dans l’entrée. L’attestation est transmise et l’année de garantie s’écoule.' },
    ],
  },
  choisir: {
    titre: 'Puteaux : comment reconnaître une entreprise fiable contre les punaises de lit',
    intro: 'Entre deux réunions, vous avez cinq minutes pour décider. Ces six points départagent une société de désinsectisation organisée d’une promesse au téléphone.',
    criteres: [
      { t: 'Elle s’adapte à votre agenda', x: 'Soir, samedi, dimanche : le prix ne doit pas changer. Vérifiez-le avant de bloquer un créneau. Une demande en **urgence** ne justifie pas non plus un supplément chez nous.' },
      { t: 'Elle prépare son accès', x: 'Accueil, monte-charge, badge, stationnement : dans un grand immeuble, ces questions se posent la veille et non au pied de la tour.' },
      { t: 'Elle chiffre avant de se déplacer', x: 'Studio et T1 dès **290 € TTC** ; au-delà, un devis écrit fondé sur vos photos. Rien n’est dû tant que vous n’avez pas accepté.' },
      { t: 'Elle sait travailler à sec', x: 'Parquet, moquette, équipements électriques : demandez ce que la méthode laisse derrière elle. Le froid ne laisse rien.' },
      { t: 'Elle montre ses titres', x: 'Le **Certibiocide** est exigé pour les insecticides professionnels. Un exterminateur habitué aux entreprises l’envoie avec son devis.' },
      { t: 'Elle reste joignable', x: 'Le traitement des punaises de lit comprend deux passages, puis un an de garantie. Assurez-vous qu’un numéro direct vous est donné.' },
    ],
  },
  faq: [
    { q: 'Une punaise de lit peut-elle vivre au vingtième étage ?', a: 'Oui, l’étage n’a aucune influence. Elle arrive avec un bagage, un meuble ou un vêtement, puis reste près du lit. L’altitude ne la tue pas et une tour ne la fait pas entrer davantage. Contrôlez surtout le matelas, la tête de lit et le bas des rideaux au retour d’un voyage.' },
    { q: 'Que demander à un hôtel de Puteaux si je trouve une punaise dans ma chambre ?', a: 'Une autre chambre, éloignée de la première, et une confirmation écrite de votre signalement. Montrez une photo, gardez la valise fermée dans la salle de bains et n’emportez rien d’étalé. De retour chez vous, passez le linge à 60 °C et inspectez votre lit pendant quelques semaines.' },
    { q: 'Dois-je prévenir le pressing que mes vêtements viennent d’un logement infesté ?', a: 'Oui, toujours. Il pourra isoler vos affaires et protéger celles des autres clients. Apportez-les dans un sac fermé que vous jetterez ensuite. Récupérez-les sous housse et rangez-les hors de la chambre jusqu’à la fin du traitement. Le coton lavable peut rester chez vous, à 60 °C en machine.' },
    { q: 'Peut-on vendre ses meubles avant un départ si l’on a eu des punaises ?', a: 'Seulement après le traitement complet et une période sans trace, en informant l’acheteur. Un meuble rigide se démonte et se montre facilement. Évitez de céder matelas, sommiers tapissiers et canapés. Si le départ est trop proche, laissez-les sur place après accord du propriétaire, avec l’attestation du technicien.' },
    { q: 'Mettre un matelas infesté sur la loggia règle-t-il le problème ?', a: 'Non. Les punaises survivent dehors plusieurs jours ou davantage, protégées par la mousse, et une partie reste dans la chambre. Le transport du matelas en sème sur le trajet. Laissez-le sur son sommier jusqu’à l’intervention ; la cryogénie le traite sur place, à environ −78 °C, sans humidité.' },
    { q: 'Un colocataire est absent : peut-on traiter en urgence sans lui ?', a: 'Oui, à condition d’avoir son accord écrit et l’accès à sa chambre. Une pièce non inspectée peut relancer toute l’infestation. Demandez-lui un message clair, un double de clé et la liste de ce qu’il souhaite protéger. Nous lui adressons ensuite le compte rendu qui concerne son espace.' },
  ],
}
export default plus
