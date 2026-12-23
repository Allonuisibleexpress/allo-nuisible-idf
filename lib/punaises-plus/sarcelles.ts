import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95585',
  signes: {
    titre: 'Sarcelles : reconnaître les punaises de lit dans un appartement familial',
    intro: 'Quand plusieurs personnes dorment sous le même toit, on ne fouille pas au hasard : on part du lit de celui qui se gratte. Voici à quoi ressemble chaque trace et le recoin où elle se trouve dans les logements sarcellois.',
    items: [
      'Un disque brun de 5 à 7 mm, plat à jeun, bombé après son repas. À **Lochères**, éclairez l’espace entre le lit superposé et la cloison, là où l’échelle empêche de passer la main.',
      'De 1,5 à 4,5 mm selon l’âge, d’un jaune pâle qui se confond avec le tissu. Retournez les coussins de la banquette du salon et ouvrez la fermeture : la mousse claire les fait ressortir.',
      'Des grains d’un millimètre, brillants, fixés comme par une goutte de colle. Au **village**, une lame de parquet qui bouge ou un pied de lit en bois tourné peut en cacher une rangée.',
      'On dirait la pointe d’un feutre posée plusieurs fois au même endroit. Le bord du matelas des enfants, côté mur, est le premier à examiner, puis le papier peint juste derrière.',
      'Trois boutons à la suite sur un avant-bras, un frère indemne dans le lit du dessous : la peau trompe. Prenez une image chaque matin, avec un repère pour la taille.',
      'Mues, taches et insectes vivants dans le même angle. Dans une chambre à trois lits, ce point est rarement au milieu : cherchez vers la tête du dormeur piqué en premier.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Sarcelles : dix repères tirés du recensement',
    intro: 'Une ville où l’on reste longtemps, à plusieurs, dans des immeubles d’une même génération. Ces dix données de l’Insee ne disent rien du nombre d’insectes ; elles disent en revanche comment s’organiser le jour où l’un d’eux se montre.',
    lignes: [
      { i: 'Logements HLM loués vides', v: '10 678, soit 52,6 %', x: 'Plus d’un foyer sur deux partage le même type d’interlocuteur. Un seul message bien rédigé peut déclencher le contrôle de plusieurs appartements.' },
      { i: 'Ancienneté des locataires HLM', v: '16,7 ans en moyenne', x: 'On a eu le temps de remplir les placards, et de nouer des liens sur le palier. Le second point aide à résoudre le premier.' },
      { i: 'Construits de 1946 à 1970', v: '10 291, soit 51,1 %', x: 'La moitié des résidences principales sort de la même époque : mêmes plinthes, mêmes tuyaux apparents, mêmes endroits à éclairer.' },
      { i: 'Couples avec enfants', v: '7 129 ménages, soit 34,6 %', x: 'Ils rassemblent 32 630 personnes. Compter les couchages, y compris celui du salon, renseigne mieux que la surface en mètres carrés.' },
      { i: 'Familles monoparentales', v: '4 032 ménages, soit 19,6 %', x: 'Un foyer sur cinq, ou presque. Le créneau du samedi ou du soir, sans supplément, leur évite de poser une journée.' },
      { i: 'Moins de 15 ans', v: '14 006 habitants, soit 23,7 %', x: 'Des cartables, des goûters et des nuits chez les cousins. L’inspection du lit devient un petit rituel, sans dramatiser.' },
      { i: 'Trois-pièces', v: '7 335, soit 36,1 %', x: 'Ils étaient 6 242 en 2012. Deux chambres pour quatre ou cinq : le salon sert de troisième, et doit entrer dans le devis.' },
      { i: 'Personnes seules', v: '6 226 ménages, contre 3 943 en 2012', x: 'Leur nombre a fortement augmenté. Personne pour confirmer une piqûre dans le dos : l’appareil photo sert de témoin.' },
      { i: 'Emménagés depuis moins de deux ans', v: '1 445 ménages, soit 7,1 %', x: 'Peu de rotation à Sarcelles. Une punaise y arrive plus rarement par le camion que par un objet donné ou un séjour.' },
      { i: 'Maisons', v: '3 420, soit 15,9 % du parc', x: 'Le village et les Chardonnerettes. Pas de voisin au-dessus, mais des chambres dispersées sur deux niveaux.' },
    ],
    note: 'Données : Insee, recensement de la population 2023. Aucun hôtel n’était recensé à Sarcelles au 1er janvier 2026. Les informations de santé et les études sur l’insecte figurent dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Sarcelles, six intérieurs : où sont les punaises et par quoi commencer',
    intro: 'Le traitement des punaises de lit dépend moins de la taille du logement que de la façon dont on y dort. D’où ce tableau, classé par couchage plutôt que par surface.',
    lignes: [
      { l: 'Trois-pièces de Lochères, cinq dormeurs', risque: 'Lits superposés, convertible du salon, dessous des armoires', methode: 'Protocole **mixte** dans les trois pièces, le même jour', preparer: 'Un sac fermé par personne, marqué à son prénom' },
      { l: 'Salon à banquettes en U', risque: 'Housses longues, coffres sous l’assise, coussins de dossier', methode: '**Neige carbonique** sur les mousses, vapeur sur les coffres', preparer: 'Laisser les banquettes en place, vider seulement les coffres' },
      { l: 'Maison du village, deux niveaux', risque: 'Chambre à l’étage, marches creuses, lambris', methode: '**Vapeur sèche** du haut vers le bas', preparer: 'Dégager le palier et ouvrir les placards sous pente' },
      { l: 'Pavillon des Chardonnerettes', risque: 'Bureau devenu chambre, lit gigogne, sous-sol', methode: 'Froid sur les lits, contrôle des pièces peu occupées', preparer: 'Ne rien descendre au sous-sol avant la visite' },
      { l: 'Petit logement d’une personne âgée', risque: 'Fauteuil de repos, lit ancien, tapis épais', methode: 'Cryogénie en priorité, geste calme et expliqué', preparer: 'Demander à un proche d’être présent au premier passage' },
      { l: 'Appartement vide avant relocation', risque: 'Plinthes, prises, placards', methode: 'Inspection, détection canine possible sur devis', preparer: 'Rétablir le courant, laisser les portes ouvertes' },
    ],
    fin: 'Comptez vos couchages, ajoutez une photo, envoyez le tout : le devis est gratuit et ne vous engage pas. Le détail de la prestation est présenté sur la page [traitement des punaises de lit](/services/punaises-de-lit).',
  },
  guide: {
    titre: 'Le guide sarcellois contre les punaises de lit : grandes familles, longs baux, portes ouvertes',
    intro: 'À Sarcelles, on se rend visite, on se prête, on s’héberge. C’est une force. Voici comment la garder sans offrir de voyage à l’insecte.',
    blocs: [
      { t: 'Cinq dormeurs, trois pièces : où met-on les affaires pendant ce temps ?', paras: [
        'La consigne « videz les chambres » a été écrite pour des maisons avec garage. Dans un appartement où chaque placard déborde, elle revient à demander l’impossible, et l’on finit par pousser des sacs ouverts d’une pièce à l’autre. L’insecte, lui, profite du voyage.',
        'Travaillez par lots. Lundi, le linge du lit des parents ; mardi, celui des aînés ; mercredi, les petits. Chaque lot lavé à 60 °C rejoint un sac noué que l’on ne rouvre pas. La salle de bains, sans lit ni tissu, sert de zone d’attente. Le balcon peut accueillir des chaises ou une table, jamais un matelas : il gênerait les voisins et reviendrait à l’intérieur avec ses occupants.',
        'Ne démontez aucun lit la veille. Un sommier désossé laisse des vis, des tiges et des lattes éparpillées, donc dix cachettes à la place d’une. Le jour venu, nous commençons par le couchage le plus atteint et nous indiquons ce qui peut être remis en ordre au fur et à mesure. Vous n’aurez pas à vivre au milieu des sacs jusqu’au second passage : une fois propre et fermé, le linge utile à la semaine peut ressortir à la demande. La liste complète est dans notre [guide de préparation](/blog/preparer-logement-traitement-punaises-de-lit).',
      ] },
      { t: 'Banquettes, matelas de salon, coussins : le lit qui ne dit pas son nom', paras: [
        'Le salon où l’on reçoit est parfois bordé de banquettes sur trois côtés. Le soir, elles accueillent les invités ; la nuit, un cousin de passage. Leur housse est belle, tendue, lourde, et n’a jamais vu le tambour d’une machine. Pour une punaise, c’est un grand hôtel avec petit déjeuner.',
        'Inspectez une banquette à la fois, en commençant par l’angle, là où deux matelas se touchent. Ce coin sombre reçoit de la chaleur des deux côtés. Glissez une carte dans le passepoil, puis soulevez le plateau du coffre. Les cales en bois agrafées sous l’assise et les trous d’aération s’examinent avec le même soin que le tissu.',
        'Bonne nouvelle : ces mousses se traitent. La neige carbonique, à environ −78 °C, agit au contact sans imbiber le rembourrage. Les housses amovibles passent à 60 °C si l’étiquette le permet ; les autres restent sur place, elles aussi. N’achetez rien, ne jetez rien **avant** l’inspection. Pendant la surveillance, gardez les coussins de dossier à la verticale et les coffres vides : un regard suffira chaque semaine. Remplacer un salon entier pour découvrir ensuite que l’insecte vivait dans le cadre du lit voisin serait une dépense inutile et un vrai chagrin.',
      ] },
      { t: 'Un mot dans le hall que tout l’immeuble comprend', paras: [
        'L’affichette administrative, douze lignes en petits caractères, se lit rarement jusqu’au bout. Dans une cage où l’on parle plusieurs langues, elle ne se lit même pas toujours. Or l’information utile tient en trois dessins : un lit barré d’une loupe, un tambour marqué 60 °C, un calendrier avec une date entourée.',
        'Proposez ce modèle au gardien ou à l’organisme. Ajoutez une phrase courte, un numéro, et rien d’autre. Pas d’étage, pas de nom, pas de reproche. Une personne qui comprend qu’elle ne sera ni jugée ni facturée au hasard ouvre plus facilement sa porte. Les enfants du palier font de bons interprètes, à condition de leur confier un message simple.',
        'Et quand quelqu’un refuse ? Laissez passer une journée, revenez avec un voisin en qui il a confiance. La peur vient parfois du souvenir d’un produit qui sentait fort ou de l’idée qu’il faudra tout jeter. Expliquez que la literie se traite d’abord au froid et que les meubles restent. Un **exterminateur** ne remplace pas ce travail de voisinage ; il en dépend. Une fois la visite passée, remplacez l’affichette par une autre, plus courte, qui remercie l’escalier et rappelle la date du second passage. Nos conseils pour le parc social sont réunis dans [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social).',
      ] },
      { t: 'Un mariage samedi : douze personnes à coucher, un seul week-end', paras: [
        'La salle est réservée depuis un an, la famille arrive de trois villes et d’un autre pays. On empile les matelas, on emprunte des couvertures, on ouvre la chambre des parents. Dans cette joyeuse organisation, les valises finissent sur les lits et les manteaux sur les valises.',
        'Choisissez une pièce pour les bagages, une seule, de préférence celle où personne ne dort. Un carrelage est parfait ; à défaut, étendez une vieille toile cirée claire. Chacun y prend son nécessaire de nuit et laisse le reste fermé. Les tenues de fête se suspendent à une tringle, dans leur housse. Personne ne s’en vexe si la règle est annoncée avec le café.',
        'Le lundi suivant, défaites les lits d’invités en roulant les draps vers l’intérieur, direction la machine. Repliez les matelas après un passage de lampe sur les quatre bords. Notez qui a dormi où : ce plan griffonné sur une enveloppe vous servira si des boutons apparaissent chez un oncle quinze jours plus tard. Pendant le mois suivant, un coup d’œil hebdomadaire aux matelas prêtés suffit. Une fête réussie ne se gâche pas pour si peu ; elle se termine simplement par **deux lessives de plus**.',
      ] },
      { t: 'Le sac de vêtements donné, celui que l’on ouvre sur le lit', paras: [
        'Une voisine trie, une cousine grandit, une association distribue : les habits circulent d’un placard à l’autre, et c’est heureux. Le geste à perdre est celui que tout le monde fait, vider le sac sur la couette pour essayer. Une punaise adulte y tombe aussi facilement qu’un bouton de manchette.',
        'Ouvrez le sac dans la baignoire. Ce qui se lave chaud part en machine sans passer par la chambre. Les manteaux, les robes brodées et les chaussures se regardent aux coutures, aux ourlets, sous les semelles amovibles. Pour les pièces délicates, 72 heures au moins à −20 °C remplacent la lessive, si votre congélateur atteint réellement cette température.',
        'Le sac d’origine, on le noue et on le jette ; c’est lui, l’oublié de l’histoire. Quant aux couvertures épaisses, elles demandent un tambour de grande capacité, en laverie, et un trajet en sac fermé à l’aller comme au retour. N’en déduisez pas qu’il faut refuser les dons. Il faut leur offrir **un détour par la salle de bains**, voilà tout. Vous pouvez même glisser ce conseil avec les vêtements que vous donnez à votre tour.',
      ] },
      { t: 'Dans une maison du village ou des Chardonnerettes : la chambre qui sert à tout', paras: [
        'Bureau en semaine, atelier de couture le dimanche, chambre pour la tante à Pâques : chaque pavillon a sa pièce indécise. Le lit gigogne y disparaît sous le linge à repasser. Comme personne n’y dort vraiment, on oublie de la compter quand on décrit son logement au téléphone.',
        'Elle compte pourtant. Une punaise introduite par une valise peut y rester discrète longtemps, faute de repas, puis se réveiller au premier invité. Tirez le lit du dessous, passez la main dans ses glissières, regardez les roulettes. Ouvrez aussi la machine à coudre, le panier de tissus, la boîte à patrons.',
        'Dans les maisons basses du bourg, faites le même examen sur le palier : une commode posée là reçoit les couvertures de toute la famille et touche parfois la cloison de deux chambres. Sur deux niveaux, l’ordre de visite a son importance. Nous partons de la pièce où les piqûres ont commencé, puis nous élargissons. Si la tante est attendue bientôt, installez-la dans une chambre déjà contrôlée et offrez à la pièce indécise le temps d’être vidée, éclairée, puis refaite. Un traitement limité à une chambre reste possible quand les autres sont saines, et c’est une bonne raison de nous parler franchement de **celle que l’on n’ose pas montrer**.',
      ] },
      { t: 'Plus de seize ans dans le même appartement : alléger sans se défaire de sa vie', paras: [
        'Les locataires du parc social sarcellois sont là depuis longtemps, et leurs placards racontent l’histoire des enfants. Trier ne veut pas dire tout descendre à la benne. L’insecte ne se nourrit ni de papier ni de tissu, il s’abrite à côté du dormeur ; la priorité va donc au premier mètre autour de chaque lit.',
        'Prenez trois caisses en plastique avec couvercle. Dans la première, ce qui sert chaque semaine ; dans la deuxième, ce que l’on garde pour les souvenirs ; dans la troisième, ce que l’on donnera **une fois l’appartement traité**, pas avant. Donner pendant une infestation, même de bon cœur, revient à transmettre un doute. Une hésitation devant un vêtement ? Consultez notre fiche [linge et vêtements](/blog/traiter-vetements-punaises-de-lit).',
        'Les albums, les diplômes, les photos encadrées se conservent sans difficulté : un contrôle visuel page après page, puis une caisse fermée. Si un proche vous aide, confiez-lui la lampe et gardez la décision. Un appartement rangé ne protège pas de l’insecte, qui se moque de la propreté. Il permet simplement de le voir plus tôt, et de réduire le temps passé à le chercher.',
      ] },
      { t: 'Le voisin déménage et propose son armoire : dites oui, mais plus tard', paras: [
        'Il part samedi, le camion est petit, l’armoire trois portes ne rentrera pas. Elle est belle, elle est gratuite, elle est à quatre mètres de chez vous. Voilà exactement comment un meuble change de logement sans voir la lumière du jour, porté de chambre à chambre par quatre bras pressés.',
        'Demandez-lui de la vider et de la laisser une nuit porte ouverte dans la pièce. Le lendemain, à deux, dévissez le fond : il s’agit d’une plaque clouée ou glissée, et l’interstice qui l’entoure est le seul endroit difficile à voir une fois le meuble debout. Regardez les taquets, les charnières, le dessous de la corniche, le socle.',
        'Une question à poser gentiment : contre quel mur se trouvait-elle, et y avait-il un lit de l’autre côté ? Si la réponse vous met mal à l’aise, renoncez. Un meuble offert perd son intérêt s’il entraîne un appel en **urgence** trois semaines plus tard. Le doute persiste sur une petite tache ? Comparez-la aux exemples de notre page sur les [taches noires](/blog/taches-noires-draps-punaises-de-lit), puis envoyez-nous une photo du fond et de la charnière.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Six étapes, un appartement : le traitement des punaises de lit expliqué à Sarcelles',
    intro: 'Exemple type : un couple, trois enfants, un trois-pièces au cinquième étage. Les boutons ont commencé chez l’aîné, puis chez la petite.',
    etapes: [
      { t: 'La photo de famille', x: 'Pas la vôtre, celle des lits. Trois images prises de près et le nombre de dormeurs suffisent pour un premier avis, par WhatsApp ou au 07 68 07 72 19.' },
      { t: 'La question du payeur', x: 'En location, c’est au propriétaire de fournir un logement exempt de nuisibles. Nous adressons le devis à l’organisme si vous nous donnez ses coordonnées.' },
      { t: 'La semaine des sacs', x: 'Une lessive à 60 °C par soir, un sac par prénom. Les enfants cochent une case sur une feuille : c’est plus gai qu’un ordre.' },
      { t: 'Le premier passage', x: 'Lits, banquette, plinthes, seuils. Chaque outil a sa place : froid sur les tissus, vapeur sur les joints, insecticide professionnel seulement si la colonie est ancienne.' },
      { t: 'Le milieu du gué', x: 'Une piqûre peut encore survenir avant le retour prévu 10 à 15 jours après. Notez la date et le lit, sans vaporiser quoi que ce soit.' },
      { t: 'La dernière visite', x: 'Les jeunes larves sont traitées à leur tour, les voisins contrôlés sont informés par le bailleur, l’attestation vous revient. La garantie court un an.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir son entreprise contre les punaises de lit à Sarcelles, critère par critère',
    intro: 'Quand le sommeil manque, on signe vite un traitement des punaises de lit sans l’avoir lu. Gardez cette liste près du téléphone : six points, dix minutes, et la décision se prend plus sereinement.',
    criteres: [
      { t: 'Elle compte vos lits', x: 'Une société de désinsectisation qui ne demande ni le nombre de dormeurs ni l’existence d’un canapé-lit ne peut pas chiffrer correctement.' },
      { t: 'Elle écrit le montant', x: 'Un studio ou un T1 se traite chez nous **dès 290 € TTC**. Au-delà, le devis est gratuit et arrive avant le technicien, pas après.' },
      { t: 'Elle prévoit son retour', x: 'Deux passages compris, séparés de 10 à 15 jours. Faites-vous confirmer les deux créneaux dès la signature, surtout pendant les vacances scolaires.' },
      { t: 'Elle travaille avec le gardien', x: 'Accès, affichage, liste des portes : l’intervention se prépare aussi en bas de l’immeuble. Demandez qui s’en charge.' },
      { t: 'Elle montre son Certibiocide', x: 'Ce document autorise l’emploi professionnel des produits. Il porte le nom de la personne, pas seulement celui de l’entreprise.' },
      { t: 'Elle laisse un papier', x: 'Attestation datée et garantie d’un an : rangez-les avec le bail. Ils serviront si une nouvelle trace apparaît ou si vous changez de logement.' },
    ],
  },
  faq: [
    { q: 'Peut-on inviter des enfants à jouer pendant un traitement contre les punaises de lit ?', a: 'Attendez plutôt le second passage. Le risque vient des sacs et des manteaux posés sur les lits, pas du jeu lui-même. Si la visite ne peut pas être reportée, gardez les affaires dans l’entrée, jouez dans la cuisine ou dehors, et prévenez les parents avec simplicité.' },
    { q: 'Les punaises de lit se cachent-elles dans les tapis ?', a: 'Rarement au milieu, parfois sur les bords et dessous, quand le tapis touche un lit ou une banquette. Relevez les coins, éclairez les franges et la sous-couche. Ne le secouez pas par la fenêtre. Roulez-le sur place avant la visite et signalez-le-nous : il sera examiné avec le reste du couchage.' },
    { q: 'Un lit superposé doit-il être traité en entier si un seul enfant est piqué ?', a: 'Oui, les deux niveaux et l’échelle, car ils forment un seul meuble. L’insecte passe par les montants sans difficulté. L’enfant du haut peut très bien ne pas réagir aux piqûres. Nous contrôlons chaque latte, chaque perçage et la face tournée vers le mur, puis le reste de la chambre. Notre article sur le [sommier à lattes](/blog/punaises-de-lit-creteil-sommier-lattes) montre ces cachettes en images.' },
    { q: 'Pourquoi le traitement du voisin n’a-t-il pas réglé mon problème ?', a: 'Parce que votre logement a peut-être sa propre colonie, arrivée avant ou après la sienne. Un traitement agit dans les pièces où il est fait. Demandez au bailleur la visite de votre appartement, en précisant la date de vos premières piqûres et la position de votre lit.' },
    { q: 'Faut-il prévenir les invités du dernier week-end si l’on trouve des punaises ?', a: 'Oui, un message court suffit : la date de leur séjour, ce que vous avez trouvé, et le conseil de laver leurs affaires à 60 °C. Demandez-leur de regarder leur lit pendant quelques semaines. Prévenus tôt, ils régleront un petit problème ; prévenus tard, ils vous en voudront davantage.' },
    { q: 'Comment laver des couvertures trop grosses pour ma machine ?', a: 'Utilisez une laverie équipée de grands tambours et choisissez un programme à 60 °C si le textile l’accepte. Transportez les couvertures dans des sacs noués, videz directement dans la machine et jetez le sac. Au retour, prenez-en un neuf. Celles qui craignent la chaleur restent sur le lit : nous les traiterons au froid.' },
  ],
}
export default plus
