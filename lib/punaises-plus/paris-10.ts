import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75110',
  signes: {
    titre: 'Paris 10e : six traces de punaises de lit, de la chambre de passage au deux-pièces sur cour',
    intro: 'Un œil pressé confond une punaise avec une miette, une graine ou un coléoptère de cuisine. Avant de soupçonner le voisin ou le dernier hôtel, comparez ce que vous avez sous les yeux avec ces photos.',
    items: [
      'Ovale, brune, longue de 5 à 7 mm, et rouge sombre après son repas. Dans un meublé proche des gares, regardez d’abord sous les **sangles du porte-bagages**, puis au dos du chevet.',
      'La plus petite mesure 1,5 mm et prend la couleur de ce qu’elle vient de boire. Un point rouge vif qui marche sur le drap, c’est elle.',
      'Les pontes se logent dans les têtes de vis et les agrafes, là où la toile du sommier est rabattue. Sur un **escalier de bois du faubourg**, elles sont rarissimes : elles restent près du dormeur.',
      'Un feutre noir aurait fait la même marque. On la trouve sur l’ourlet du rideau, quand celui-ci pend contre le lit, faute de place pour l’écarter.',
      'Alignées, groupées ou isolées, elles changent d’une peau à l’autre. Un médecin peut soulager la démangeaison ; pour nommer l’insecte, il faut le trouver.',
      'Ici, tous les âges cohabitent dans un angle de lattes. À ce stade, le canapé et le lit du voisin de cloison entrent dans la recherche.',
    ],
  },
  chiffres: {
    titre: 'Gares, garnis et vieux murs : les punaises de lit à Paris 10e à la lumière de l’Insee',
    intro: 'Le recensement ne dit rien des insectes. Il dit qui dort où, depuis quand et entre quels murs. Dans le 10e, neuf lignes suffisent à comprendre pourquoi une chambre se contrôle à chaque changement d’occupant.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: '117 hôtels, 5 794 chambres', x: 'Chacune reçoit des bagages venus d’ailleurs. Une ronde régulière avec une lampe coûte moins qu’un étage condamné en pleine saison.' },
      { i: 'Auberges de jeunesse et centres sportifs', v: '2 établissements, 1 536 places', x: 'En dortoir, le lit voisin est à un bras de distance : on traite la pièce entière, jamais une couchette seule.' },
      { i: 'Logements achevés avant 1919', v: '21 460, soit 47,2 %', x: 'Des murs de brique et de plâtre repris dix fois : derrière chaque coffrage ajouté se trouve un vide à sonder.' },
      { i: 'Logements achevés de 2006 à 2020', v: '1 045, soit 2,3 %', x: 'Le neuf est une exception ici. Nos outils partent donc équipés pour le bois, la moulure et le plancher irrégulier.' },
      { i: 'Ménages d’une seule personne', v: '24 768, soit 53,9 %', x: 'Plus d’un foyer sur deux n’a qu’un témoin des piqûres. Tenir un petit relevé des dates remplace le deuxième regard.' },
      { i: 'Logements d’une pièce', v: '11 490, soit 25,2 %', x: 'Table, lit et penderie partagent le même air : le traitement couvre la totalité du studio, cuisine comprise dans l’inspection.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '7 741, soit 17,0 %', x: 'Des cartons montent et descendent en toute saison. Demandez à votre gardien quels étages viennent de changer d’occupant.' },
      { i: 'Logements vacants', v: '8 536 en 2023, contre 6 045 en 2012', x: 'Un palier silencieux n’est pas un palier vérifié : signalez au syndic la porte que personne n’ouvre plus.' },
      { i: 'Ancienneté moyenne en HLM', v: '14,0 ans', x: 'Contre 8,1 ans pour l’ensemble des locataires : on a eu le temps d’accumuler, il faudra trier avant de traiter.' },
    ],
    note: 'Valeurs du recensement 2023 et du parc touristique au 1er janvier 2026, publiées par l’Insee. Aucune ne compte les logements infestés du 10e. Pour savoir combien de foyers français ont été touchés, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'À chaque logement du 10e, son traitement contre les punaises de lit',
    intro: 'Du dortoir au grand appartement des boulevards, l’insecte ne se cache pas au même endroit. Voici les cas que ce bâti produit et la réponse que nous proposons.',
    lignes: [
      { l: 'Chambre d’hôtel entre les deux gares', risque: 'Tête de lit vissée, goulotte, dessous du bureau', methode: '**Neige carbonique**, puis contrôle des chambres qui la touchent', preparer: 'Retirer la chambre de la vente, laisser la literie en place' },
      { l: 'Dortoir d’auberge', risque: 'Tubes creux des lits superposés, casiers, rideaux de couchette', methode: 'Vapeur sur les structures, froid sur les matelas', preparer: 'Vider les casiers, noter les numéros de lits occupés' },
      { l: 'Studio loué meublé près du canal', risque: 'Canapé-lit, plaid décoratif, tringle à rideaux', methode: '**Cryogénie** de l’ensemble du couchage et des tissus', preparer: 'Suspendre les réservations jusqu’au contrôle final' },
      { l: 'Deux-pièces sur cour, faubourg Saint-Martin', risque: 'Plancher disjoint, coffrage de tuyaux, cloison ajoutée', methode: 'Protocole **mixte** avec insecticide dans les vides', preparer: 'Dégager le coffrage et prévenir le palier' },
      { l: 'Logement social à la Grange-aux-Belles', risque: 'Chambres d’enfants, placards pleins, fauteuil du salon', methode: 'Traitement des couchages, inspection des mitoyens avec accord', preparer: 'Alerter le bailleur par écrit, commencer le tri du linge' },
      { l: 'Chambre de service sur les Grands Boulevards', risque: 'Lit contre la sous-pente, étagère sur équerres, lino', methode: '**Vapeur sèche** au pourtour, froid sur le lit', preparer: 'Descendre les sacs inutiles seulement après contrôle' },
    ],
    fin: 'Studio, T1 ou chambre : à partir de 290 € TTC, les deux passages compris, c’est le premier prix de notre traitement des punaises de lit. Les autres surfaces sont chiffrées gratuitement, photos à l’appui. Pour un hôtel, indiquez le nombre de chambres mitoyennes ; la page [tarifs punaises de lit](/tarifs/punaises-de-lit) explique le reste.',
  },
  guide: {
    titre: 'Habiter un quartier de voyageurs sans héberger de punaises de lit : le guide du 10e',
    intro: 'Ici, on arrive par un train et l’on repart par un autre. Entre les deux, on dort, on sous-loue, on prête un canapé. Sept scènes ordinaires du 10e, et ce qu’il faut y regarder.',
    blocs: [
      {
        t: 'Prêter son canapé à celui qui descend du train',
        paras: [
          'Quand on vit à dix minutes à pied d’une grande gare, on devient l’adresse des amis en correspondance. Un cousin de Lille, une amie qui repart à l’aube, un collègue de Strasbourg : le canapé du salon sert vingt nuits par an. Chaque visiteur est le bienvenu, son sac demande un peu plus de méthode.',
          'Choisissez une place fixe pour les bagages, loin de tout couchage : le receveur de la douche, le carrelage de la cuisine, une étagère métallique. Prévoyez un **drap réservé aux invités**, clair et uni. Après le départ, secouez-le au-dessus de la baignoire avant de le laver à 60 °C. Vous verrez tomber ce qui n’a rien à faire là. Ce contrôle prend moins de temps que de replier le lit. Gardez aussi une couverture qui ne sert qu’à lui : le plaid du salon passe d’un genou à l’autre toute l’année et ne dit rien à personne.',
          'Si l’ami vous écrit trois jours plus tard qu’il a découvert des punaises chez lui, ne démontez pas l’appartement. Ouvrez le canapé, éclairez le mécanisme et les coutures de l’assise, prenez des photos. Une femelle seule suffit à démarrer une colonie, mais repérée la première semaine, elle n’occupe encore qu’un meuble. Notre article sur le [canapé et les punaises](/blog/punaises-de-lit-canape) montre où regarder.',
        ],
      },
      {
        t: 'Dormir le jour, se faire piquer le jour',
        paras: [
          'Hôpitaux, hôtels, trains, cuisines ouvertes tard : le 10e fonctionne aussi pendant que la ville dort. Celles et ceux qui rentrent au petit matin tirent les rideaux et se couchent à huit heures. L’insecte s’adapte. Il préfère l’obscurité, mais il répond surtout à la présence d’un corps immobile, à sa chaleur et à son souffle.',
          'Ce décalage trompe le diagnostic. On lit partout que la punaise pique la nuit, on se réveille à quinze heures avec des boutons, et l’on accuse le savon de l’établissement ou la blouse. **Notez l’heure du coucher, pas celle de l’horloge.** Si les marques apparaissent après chaque sommeil, quel que soit le moment, le lit devient le premier suspect.',
          'Regardez aussi le trajet de la tenue de travail. Un sac posé dans un vestiaire partagé, puis sur la couette, fait le lien entre deux mondes. Une housse lavable pour les vêtements de service, vidée dans le tambour, coupe ce lien. Et si la découverte se fait au travail, notre guide [punaises de lit au bureau](/blog/punaises-de-lit-au-travail) indique qui prévenir et dans quel ordre.',
        ],
      },
      {
        t: 'L’appartement d’à côté est vide : un voisin comme un autre',
        paras: [
          'L’Insee recense 8 536 logements vacants dans l’arrondissement. Une succession qui dure, des travaux arrêtés, un bien en attente de vente : la porte reste close et le palier s’y habitue. Pour une punaise, un logement sans dormeur est une salle d’attente. Elle peut y tenir plusieurs mois, puis suivre une fissure vers la pièce habitée la plus proche.',
          'Inutile de s’affoler dès qu’un voisin déménage. En revanche, si vous trouvez des insectes le long d’un seul mur, demandez ce qu’il y a derrière. Le syndic connaît le propriétaire et peut lui écrire. Une visite de vingt minutes, clés en main, vaut mieux qu’un second traitement chez vous.',
          'Vous êtes ce propriétaire ? Passez avant de remettre le bien en location, volets ouverts. Retirez le vieux matelas laissé par l’occupant précédent, mais **filmez-le avant de le sortir**. Regardez l’angle où se trouvait le lit : il se devine à la trace plus claire sur le papier peint. Un contrôle documenté rassure le futur locataire, et la loi du 6 juillet 1989 vous demande de toute façon un logement exempt de nuisibles.',
        ],
      },
      {
        t: 'Cours, passages, escaliers B et C : dessiner l’immeuble avant de traiter',
        paras: [
          'Derrière une façade du faubourg, il y a parfois deux cours, trois escaliers et un atelier devenu loft. L’adresse est unique, les chemins sont multiples. Un appartement de l’escalier B peut partager une cloison avec le C sans que personne ne s’y croise jamais. C’est l’explication des affaires « incompréhensibles » où l’insecte semble sauter un étage.',
          'Avant notre visite, faites un croquis à main levée. Placez votre lit, celui de vos voisins si vous le savez, les colonnes d’eau, les conduits condamnés. Ajoutez les travaux récents : une cloison déplacée, un faux plafond, une salle d’eau créée dans une ancienne alcôve. Ce dessin oriente la lampe et évite de percer au hasard. L’ancien gardien, quand il y en a un, connaît ces recoins mieux que n’importe quel plan de vente.',
          'Autre particularité, l’atelier ou la réserve en rez-de-chaussée. Personne n’y dort, donc l’insecte n’y prospère pas. Mais un lit de repos, un canapé de showroom ou un stock de coussins change la donne. Signalez-les-nous. Un traitement des punaises de lit réussi dans le 10e commence par **la bonne lecture du bâtiment**, bien avant le premier souffle de neige carbonique.',
        ],
      },
      {
        t: 'Auberge, dortoir, colonie : quand trente personnes partagent une pièce',
        paras: [
          'Une place en dortoir coûte moins cher, et l’on y dort près d’inconnus partis de partout. Pour le voyageur, le bon réflexe tient en trois gestes : passer la lampe du téléphone sous la barre du sommier supérieur, vérifier les angles du matelas, enfermer son sac dans le casier plutôt que de le hisser sur la couchette.',
          'Au retour, videz tout dans la baignoire. Le duvet, la serviette, la pochette de voyage : on oublie toujours l’un des trois. Le linge part à 60 °C, les chaussures attendent dans un sac fermé. Si l’étiquette interdit cette température, le congélateur à −20 °C pendant 72 heures au moins prend le relais. Le détail par matière est dans [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
          'Pour le gestionnaire, la logique est différente. Numérotez les lits, inscrivez chaque plainte avec sa date et conservez l’historique au même endroit. Deux signalements sur des couchettes superposées dessinent un foyer ; deux signalements aux extrémités de la pièce en dessinent peut-être deux. La **détection canine**, sur devis, permet de passer un étage en revue sans tout démonter. Nos formules de suivi se trouvent sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Costumes, tissus au mètre, vestes de seconde main',
        paras: [
          'Des théâtres sur les boulevards, des boutiques de vêtements dans les faubourgs : le textile voyage moins vite que les gens, mais il séjourne. Un manteau peut rester un mois sur un portant avant de rejoindre votre penderie. Le risque d’y trouver une punaise reste faible, car personne ne dort dans une boutique ; il augmente quand la pièce vient d’une chambre, par une vente entre particuliers.',
          'Examinez les vestes par l’intérieur. Le revers du col, la doublure sous l’aisselle et le fond des poches concentrent les coutures épaisses. Pour un lot de tissus, déroulez les deux premiers mètres sur une table claire. Ce qui se lave part en machine le soir même, ce qui ne se lave pas patiente dans une housse zippée. Un vêtement qui sort du pressing dans son film plastique peut rejoindre la penderie directement.',
          'Vous travaillez chez vous, avec un mannequin de couture et des coupons près du lit ? Séparez les deux activités, même symboliquement : un rideau de douche, une étagère à roulettes, un bac fermé. **Le tissu stocké sous un sommier** est la cachette la plus difficile à traiter d’un petit appartement, parce qu’il faut le déplier entièrement pour voir ce qu’il contient.',
        ],
      },
      {
        t: 'Quitter le 10e : partir léger, et partir propre',
        paras: [
          'Moins de deux ans dans le même logement : c’est le cas de 17,0 % des ménages de l’arrondissement, selon l’Insee. On y arrive, on y reste le temps d’un contrat, puis on cherche plus grand. Au moment du départ, une question gêne : faut-il parler des punaises au prochain bailleur, au déménageur, à la nouvelle colocation ? Oui, si le traitement des punaises de lit n’est pas terminé. Un camion partagé contamine le chargement suivant.',
          'Calez les dates à rebours. Le second passage a lieu dix à quinze jours après le premier ; ajoutez quelques jours d’observation avant de charger. Un départ prévu le 30 suppose donc un premier rendez-vous dans les premiers jours du mois. Appelez dès que la date du bail est connue, nous construisons le calendrier autour, week-ends compris.',
          'Au moment de vider l’appartement, résistez à l’envie de laisser le sommier dans la cour avec un mot aimable. Si le meuble est atteint, il contaminera celui qui le ramasse. Emballez-le, étiquetez-le clairement et suivez la filière des encombrants de la Ville. Avant de sacrifier un matelas, lisez toutefois [faut-il le jeter ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) : il se sauve dans bien des cas.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter les punaises de lit à Paris 10e : l’exemple d’un studio meublé, date par date',
    intro: 'Imaginons un studio au quatrième étage sur cour, loué à une infirmière qui travaille la nuit. Elle a trouvé deux insectes sous l’accoudoir du canapé-lit.',
    etapes: [
      { t: 'Lundi matin, la preuve', x: 'Elle colle un insecte sur du ruban adhésif, le photographie près d’une pièce et envoie l’image. L’espèce est confirmée sans déplacement.' },
      { t: 'Dans la foulée, deux courriers', x: 'Le devis gratuit part vers elle, puis vers son propriétaire : c’est à lui de fournir un logement exempt de nuisibles. Le montant est fixé avant la visite.' },
      { t: 'La préparation, en deux soirées', x: 'Draps et tenues à 60 °C, tiroir du bas vidé, passage libre autour du canapé. Rien n’est stocké dans la cage d’escalier.' },
      { t: 'Premier rendez-vous', x: 'L’heure est choisie selon ses gardes. Le canapé est ouvert et refroidi à la neige carbonique, les plinthes reçoivent la vapeur, les deux voisins de palier sont prévenus.' },
      { t: 'Deuxième rendez-vous', x: 'Dix à quinze jours ont passé, les derniers œufs ont éclos. Nous reprenons les mêmes points, plus la tringle et le dos du radiateur.' },
      { t: 'L’année qui suit', x: 'L’attestation est transmise au propriétaire. Un drap clair reste sur le canapé ; au premier point noir, la garantie d’un an nous fait revenir.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Paris 10e : à quoi reconnaît-on une entreprise sérieuse ?',
    intro: 'Quand on veut dormir ce soir, on signe vite. Mieux vaut trier sur des preuves. En voici six, à demander avant d’ouvrir la porte.',
    criteres: [
      { t: 'Un nom et une adresse', x: 'Un devis valable porte une raison sociale, un numéro d’entreprise et des coordonnées. Un simple numéro de portable griffonné ne permet aucun recours.' },
      { t: 'Un montant connu d’avance', x: 'Studio, T1 ou chambre : **290 € TTC** au départ chez nous. Hôtels, auberges et grandes surfaces font l’objet d’un devis gratuit avant toute visite.' },
      { t: 'Un horaire compatible avec le vôtre', x: 'Travail de nuit, chambre à relouer, clés chez le gardien : l’entreprise doit proposer des créneaux le soir et le week-end, sans supplément.' },
      { t: 'Un technicien titré', x: 'Le **Certibiocide** encadre l’emploi des insecticides professionnels. Tout exterminateur qui pulvérise chez vous doit en être titulaire.' },
      { t: 'Une explication avant le matériel', x: 'Une société de désinsectisation digne de confiance montre le foyer, dit pourquoi elle choisit le froid ou la vapeur, puis branche ses appareils.' },
      { t: 'Un engagement après la facture', x: 'Second passage compris, attestation nominative, garantie écrite d’un an : ces trois documents doivent rester entre vos mains.' },
    ],
  },
  faq: [
    { q: 'Peut-on attraper des punaises de lit dans une consigne à bagages de gare ?', a: 'C’est possible, mais peu probable. Un casier métallique n’offre ni dormeur ni tissu, et l’insecte n’a aucune raison d’y rester. Le risque vient plutôt du sac qui a passé la nuit dans une chambre infestée. Glissez votre bagage dans une housse plastique si vous revenez d’un hébergement douteux, et triez le linge en arrivant.' },
    { q: 'Je travaille de nuit : les punaises peuvent-elles me piquer en plein jour ?', a: 'Oui. Elles préfèrent l’obscurité, mais se calent sur le sommeil de la personne présente. Des volets fermés et un corps immobile leur suffisent. Notez l’apparition des boutons par rapport à votre coucher, inspectez le lit avec une lampe avant de dormir et précisez vos horaires à l’appel : nous adaptons le rendez-vous.' },
    { q: 'Mon client d’hôtel réclame un remboursement pour des piqûres : que lui répondre ?', a: 'Restez factuel : notez la chambre, les dates et la plainte, puis proposez-lui un autre hébergement contrôlé. Faites inspecter la chambre avant toute promesse. Si des punaises sont trouvées, le constat et l’attestation montreront ce qui a été fait. Dans le cas contraire, vous disposerez aussi d’un écrit. Notre article [punaises à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) présente les démarches du voyageur.' },
    { q: 'Faut-il traiter aussi la cave d’un immeuble ancien du 10e ?', a: 'Pas systématiquement. Le traitement des punaises de lit vise les endroits où l’on dort. La punaise reste près des lieux où l’on dort et une cave sans couchage l’intéresse peu. Contrôlez en revanche ce que vous y avez descendu : matelas, fauteuil, valise, sac de linge. Si l’un de ces objets vient de la chambre atteinte, signalez-le. Il sera traité ou évacué avec le reste.' },
    { q: 'La sous-location de mon appartement complique-t-elle le traitement ?', a: 'Elle complique surtout la recherche de l’origine. Dites-nous qui a dormi là et à quelles dates, sans chercher un coupable. Le titulaire du bail prévient le propriétaire, et la personne présente doit pouvoir ouvrir aux deux rendez-vous. Vos propres bagages, s’ils sont revenus entre-temps, doivent aussi être contrôlés là où vous dormez aujourd’hui.' },
    { q: 'Mon train part demain et je viens de voir une punaise : est-ce une urgence ?', a: 'Oui, pour le bagage d’abord. Lavez à 60 °C ce que vous emportez, glissez-le dans un sac neuf fermé et laissez la valise habituelle à la maison. Appelez ensuite le 07 68 07 72 19. Un proche peut nous ouvrir en votre absence, et le devis se règle par téléphone. Vous voyagerez sans emmener l’insecte chez vos hôtes.' },
  ],
}
export default plus
