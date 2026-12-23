import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94018',
  signes: {
    titre: 'Une chambre charentonnaise à la loupe : les six preuves laissées par les punaises de lit',
    intro: 'Un appartement se fouille en spirale : le matelas, le sommier, le chevet, puis les murs. Arrêtez-vous dès que l’un de ces six signes apparaît, il n’est pas nécessaire d’en réunir plusieurs pour nous écrire.',
    items: [
      'Aplatie comme une pièce de monnaie, elle passe sous un **cache-prise**. Coupez le courant, dévissez, éclairez : à Charenton, la cloison derrière la tête de lit est parfois aussi celle du voisin.',
      'Leur corps clair se confond avec la toile du sommier. Tendez un collant noir sur votre main et frottez les agrafes : les plus jeunes et leurs mues ressortent aussitôt.',
      'Regroupés par petits paquets, ils adhèrent au carton, au tissu et au bois. Ouvrez le **lit coffre** en entier et suivez le rebord intérieur, sous les vérins.',
      'Brunes ou noires, elles traversent la toile et se voient des deux côtés. Contrôlez le bas des doubles rideaux, à l’endroit où ils touchent la couette.',
      'Une rougeur isolée ne dit pas grand-chose. Trois matins de suite, sur le même bras, au même endroit du lit : cette régularité justifie une vraie recherche.',
      'Un amas brun, une odeur un peu douceâtre quand il est important, des insectes qui se dispersent à la lumière. Laissez la literie à sa place et notez **la distance jusqu’au mur mitoyen**.',
    ],
  },
  chiffres: {
    titre: 'Charenton-le-Pont, ville verticale : dix repères Insee pour anticiper les punaises de lit',
    intro: 'Des étages, des baux anciens, des visiteurs en transit : la commune vit empilée et en mouvement. Chaque ligne de ce relevé modifie un détail concret : qui prévenir, quand venir, combien de portes ouvrir.',
    lignes: [
      { i: 'Appartements', v: '15 655, soit 97,9 %', x: 'La commune ne compte que 261 maisons. Traiter ici, c’est raisonner en murs, en planchers et en paliers.' },
      { i: 'Chambres d’hôtel', v: '445, dans 3 établissements', x: 'L’un d’eux en possède 234 à lui seul. Un contrôle par roulement vaut mieux qu’une inspection générale une fois l’an.' },
      { i: 'Résidence de tourisme', v: '1 adresse, 342 lits', x: 'On y passe trois nuits ou trois mois. Les séjours longs demandent un contrôle au milieu, sans attendre le départ.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '6 606, soit 47,4 %', x: 'Près d’un foyer sur deux. Le lit n’a parfois jamais été démonté depuis l’arrivée, et le dessous n’a plus d’histoire connue.' },
      { i: 'Trois-pièces', v: '4 464, soit 32,1 %', x: 'Le format le plus courant : deux chambres séparées par une cloison mince, qu’il faut vérifier des deux côtés.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '4 164, soit 30,0 %', x: 'Moquettes d’origine, baguettes électriques en applique, placards à portes coulissantes : des lignes continues que l’insecte suit d’une pièce à l’autre.' },
      { i: 'Logements vacants', v: '1 345, contre 860 en 2017', x: 'Un appartement fermé à l’étage peut taire un foyer : demandez au syndic s’il a été visité récemment.' },
      { i: 'Couples avec enfants', v: '3 136, soit 22,4 %', x: 'Quand un couple se sépare, deux logements se partagent les mêmes meubles. Nous y consacrons un chapitre plus bas.' },
      { i: 'Ancienneté des locataires HLM', v: '15,9 ans en moyenne', x: 'Le gardien les connaît par leur nom. Une alerte orale circule vite, mais doublez-la toujours d’un écrit.' },
      { i: 'Femmes vivant seules', v: '3 708, soit 26,5 % des ménages', x: 'Rien n’oblige à recevoir seule : le rendez-vous se fixe aussi le soir ou le samedi, quand une amie ou une voisine peut être présente.' },
    ],
    note: 'Chiffres publiés par l’Insee : recensement 2023, et parc d’hébergement au 1er janvier 2026. Ils cadrent l’organisation d’une visite, ils ne disent rien de la présence d’insectes. Les études sanitaires et les coûts moyens se trouvent dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Charenton-le-Pont : un protocole selon l’immeuble et l’étage',
    intro: 'À surface égale, le traitement des punaises de lit de deux appartements peut demander deux journées très différentes. Le sol, le chauffage et le mobilier pèsent davantage que les mètres carrés.',
    lignes: [
      { l: 'Studio locatif près de Liberté', risque: 'Convertible, dessus de plinthe, penderie ouverte', methode: '**Cryogénie** sur tous les tissus, vapeur au pourtour', preparer: 'Mettre les vêtements suspendus dans des housses fermées' },
      { l: 'Trois-pièces en étage élevé à Bercy', risque: 'Coffrage de colonne, moquette, cloison des chambres', methode: 'Protocole **mixte**, trappe technique ouverte avec le gestionnaire', preparer: 'Demander la clé de la gaine et signaler les étages touchés' },
      { l: 'Ancien rue de Paris', risque: 'Parquet étroit, soubassement, porte condamnée', methode: 'Vapeur sèche dans le sens des lames, froid sur la literie', preparer: 'Dégager la porte masquée par une armoire' },
      { l: 'Grand appartement avenue de Gravelle', risque: 'Chambre de service, lingerie, second canapé', methode: 'Inspection intégrale, traitement des seules zones confirmées', preparer: 'Rassembler les clés de toutes les pièces annexes' },
      { l: 'Appart-hôtel ou meublé au mois', risque: 'Tête de lit vissée, kitchenette ouverte sur le lit', methode: 'Froid sans temps de séchage, contrôle des chambres contiguës', preparer: 'Geler la réservation suivante et garder la fiche du séjour' },
      { l: 'Loge ou logement de rez-de-chaussée', risque: 'Colis, objets confiés, canapé près de l’entrée', methode: 'Vapeur au sol, contrôle du couchage et des dépôts', preparer: 'Rendre les objets en attente à leurs propriétaires' },
    ],
    fin: 'Un studio ou un T1 se traite à partir de 290 € TTC, les deux passages compris. Au-delà, nous préparons un devis gratuit à partir de vos photos, avec un prix par logement si plusieurs voisins se groupent. Les critères sont exposés page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre en étages à Charenton-le-Pont : sept situations où les punaises de lit se jouent des cloisons',
    intro: 'Un voisin au-dessus, un autre en dessous, une cave au sous-sol et la gare de Lyon à deux pas. Dans une ville presque sans maison, la prévention tient à des choses très concrètes. En voici sept.',
    blocs: [
      {
        t: 'Votre appartement a six faces : apprenez à les nommer',
        paras: [
          'Prenez une feuille et dessinez un cube. En haut, le voisin du dessus ; en bas, celui du dessous ; à gauche et à droite, les murs mitoyens ; devant, le palier ; derrière, la façade. Écrivez dans chaque case qui dort de l’autre côté, si vous le savez. Ce croquis de deux minutes vaut un long discours, parce qu’il montre **quelles cloisons séparent deux chambres**.',
          'Une punaise ne creuse pas le béton. Elle suit une ouverture qui existe déjà : le fourreau d’un tuyau, la saignée d’un câble, la baguette qui court d’une pièce à l’autre. La face la plus exposée n’est donc pas forcément celle du voisin bruyant. C’est celle où passent les réseaux, près de l’endroit où l’on dort.',
          'Quand vous nous contactez, joignez ce dessin aux photos. Il nous dit où commencer et quels voisins avertir. Il vous sert aussi de guide pour un petit travail d’entretien utile en toute saison : reboucher au mastic le tour des tuyaux et resserrer les prises qui bâillent. Ces gestes ne traitent rien, mais ils ferment des chemins, y compris aux cafards et aux souris. Refaites le dessin après des travaux : une cloison déplacée change les voisinages.',
        ],
      },
      {
        t: 'Se séparer et partager les meubles : la ligne que l’on oublie',
        paras: [
          'Le canapé pour l’un, le lit pour l’autre, la commode des enfants chez celui qui reste. Une séparation disperse en une journée un mobilier réuni en dix ans. Si une punaise vivait dans le sommier sans que personne ne la remarque, elle s’installe ce soir-là à **deux adresses**, dans deux logements où l’on dort déjà mal.',
          'Ajoutez un point à la liste du partage : contrôle de chaque couchage avant chargement. Faites-le à deux si le climat le permet, sinon confiez-le à un proche. Photographiez les coutures du matelas et le dessous du canapé. Ces images éviteront plus tard un reproche inutile, car chacun saura dans quel état les choses ont quitté l’appartement.',
          'Vous avez un doute la veille du départ ? Décalez le meuble concerné, pas tout le déménagement. Le reste peut partir, en sacs et en cartons fermés. Nous traitons ce qui demeure sur place, puis l’autre moitié du mobilier si un insecte y est confirmé. Deux devis séparés, au nom de chacun, se préparent sans que vous ayez à vous coordonner davantage. Pour les enfants, prévoyez une literie complète dans chaque logement : moins d’objets feront la navette.',
        ],
      },
      {
        t: 'La cave, dernier étage oublié de l’immeuble',
        paras: [
          'Elle ferme avec un cadenas, on y descend deux fois l’an, et l’on y range tout ce qui prenait trop de place là-haut. La cave ne crée pas de punaises : sans dormeur, une colonie finit par s’y éteindre. Mais « finit par » se compte en mois, et un adulte patient peut attendre dans les plis d’un matelas que quelqu’un vienne le rechercher.',
          'Le danger se trouve dans l’escalier du retour. Le lit parapluie que l’on remonte pour un neveu, le futon prêté à l’étudiante du troisième, la couette sortie le premier soir de froid : ces objets passent de l’ombre à la chambre en une minute. Prenez l’habitude de les ouvrir **sur le palier de la cave**, sous la lumière, et de regarder leurs coutures.',
          'Un meuble rembourré qui n’a pas servi depuis trois ans n’a probablement plus d’avenir. Faites de la place au lieu de le garder. Et pendant un traitement des punaises de lit, ne descendez rien du tout : vous transformeriez un problème localisé en réserve pour l’année suivante, à portée de tous les voisins du sous-sol. Notre [guide de préparation](/blog/preparer-logement-traitement-punaises-de-lit) précise ce qui doit rester en place et ce qui peut bouger.',
        ],
      },
      {
        t: 'Train du vendredi soir : l’appartement, la gare et la maison de famille',
        paras: [
          'La gare de Lyon est toute proche, et le week-end commence sur un quai. Même sac, même compartiment à bagages, même chambre d’amis chez les parents, puis retour le dimanche. Cette régularité facilite les choses : vous ne surveillez pas le monde entier, seulement **deux lits et un sac**.',
          'Choisissez un bagage lisse, clair à l’intérieur, avec peu de poches. Dans le train, posez-le en hauteur ou contre vos jambes, jamais ouvert sous le siège. À l’arrivée, il s’accroche à une patère. Au retour, videz-le debout, dans la salle de bains, avant de vous asseoir. Dix minutes, chaque dimanche, et la valise ne franchit plus la porte de la chambre.',
          'Votre second lit mérite les mêmes égards que le premier. Apportez-y un drap uni, laissez-le sur place, et jetez un œil au sommier une fois par saison. Si vos parents se plaignent de démangeaisons, demandez-leur des dates : elles diront si l’insecte voyage dans un sens ou dans l’autre. Les bons gestes à bord sont résumés dans notre page [transports en commun](/blog/punaises-de-lit-transports-en-commun).',
        ],
      },
      {
        t: 'Trois mois en appart-hôtel : habiter un lit de passage',
        paras: [
          'Une mission, des travaux chez soi, un logement qui tarde à se libérer : on s’installe pour un trimestre dans une chambre avec kitchenette. Le lit a connu des dizaines d’occupants, et après vous il en connaîtra d’autres. Le premier soir, avant de remplir la penderie, faites **le tour du matelas à mains nues et à la lampe**. Vous dormirez mieux ensuite.',
          'Vivez ensuite comme dans une cabine bien rangée. Les vêtements propres dans l’armoire, le linge sale dans un sac noué, la valise fermée et debout. Évitez d’accumuler des achats au pied du lit. Demandez que les draps soient changés à jour fixe et profitez de ce moment pour regarder la toile du sommier, quand le lit est nu.',
          'Au premier indice, prévenez l’accueil par écrit et demandez un changement de chambre à un autre étage. Emportez vos affaires dans des sacs neufs, pas dans la valise restée ouverte. L’établissement a intérêt à commander vite un traitement des punaises de lit : la neige carbonique permet de traiter une literie sans la mouiller ni l’imprégner, puis de contrôler les chambres accolées dans la foulée. Le sujet est développé dans [cryogénie et punaises](/blog/cryogenie-punaises-de-lit).',
        ],
      },
      {
        t: 'Gardiens et concierges : ils voient tout, à condition qu’on leur dise',
        paras: [
          'Celui qui trie les encombrants, reçoit les colis et connaît les habitudes de l’escalier est votre meilleur allié. Il remarque le matelas adossé au local à vélos à six heures du matin. Il sait que l’appartement du cinquième est vide depuis l’été. Encore faut-il lui expliquer ce qu’il doit chercher et **à qui il doit le transmettre**.',
          'Donnez-lui un cadre simple. Un matelas trouvé dans les parties communes se filme aussitôt, sans être ouvert ni traîné dans le hall. Un habitant qui se confie est orienté vers le syndic ou le bailleur, en toute discrétion. Le jour de l’intervention, il ouvre la gaine et nous indique les appartements absents. Rien de plus : ce n’est pas à lui de traiter.',
          'Pensez aussi à son logement. Une loge reçoit des objets confiés, des visiteurs, des paquets qui attendent, et l’on y vit dans la pièce où l’on travaille. Elle devrait figurer **d’office** dans la liste des contrôles quand plusieurs étages sont concernés. Un banc à l’entrée et une étagère métallique pour les dépôts suffisent à garder la partie nuit à distance.',
        ],
      },
      {
        t: 'Le lit coffre et ses secrets : ouvrir ce que l’on n’ouvre jamais',
        paras: [
          'Dans un trois-pièces, le coffre sous le matelas vaut un placard. On y range les couettes, les valises, les albums, puis on referme pour deux ans. Du point de vue de l’insecte, c’est une suite avec vue : obscurité, tissu, chaleur du dormeur juste au-dessus, et personne pour déranger. Le mécanisme de levage ajoute ses propres recoins.',
          'Programmez une ouverture complète au printemps et une à l’automne. Sortez tout, aspirez le fond, examinez les **quatre équerres d’angle** et la toile tendue sous les lattes. Au moment de ranger, remplacez les sacs en tissu par des boîtes à couvercle ou des housses zippées. Ne remettez pas la valise : elle a sa place dans l’entrée ou en haut d’un placard.',
          'Si vous découvrez des points noirs, refermez et laissez le contenu à l’intérieur. Répartir trente objets dans l’appartement compliquerait la tâche. Le technicien videra le coffre avec vous, objet par objet, en triant ce qui passe au froid, ce qui part en machine et ce qui peut simplement être essuyé. Pour connaître les autres cachettes, lisez [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit au sixième étage à Charenton-le-Pont : le fil d’un traitement concerté',
    intro: 'Situation type : un trois-pièces construit entre 1971 et 1990, un couple de copropriétaires, un lit coffre très rempli et une voisine du dessous qui commence à se gratter.',
    etapes: [
      { t: 'Le dessin et les photos', x: 'Le couple envoie son croquis de l’appartement et l’image d’un insecte. Nous confirmons et repérons le mur commun aux deux chambres.' },
      { t: 'Deux devis, une visite', x: 'La voisine accepte un contrôle. Chaque foyer reçoit son devis gratuit, et les rendez-vous sont placés à la suite l’un de l’autre.' },
      { t: 'La veille au soir', x: 'Linge en machine, tapis roulés, gaine accessible. Le coffre du lit reste fermé et plein, comme demandé.' },
      { t: 'Le matin de l’intervention', x: 'Le coffre est vidé objet par objet, la literie passe au froid, la moquette et les baguettes à la vapeur. L’insecticide est réservé au coffrage de la colonne, loin des oreillers.' },
      { t: 'Le contrôle', x: 'Entre dix et quinze jours plus tard, les deux appartements sont revus. Chez la voisine, l’inspection porte surtout sur le plafond et la tête de lit.' },
      { t: 'Le suivi', x: 'Une attestation par logement, un message au syndic, un an de garantie. Le croquis est conservé pour le prochain occupant.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir son entreprise à Charenton-le-Pont : ce que les punaises de lit exigent en immeuble',
    intro: 'En étage, traiter une pièce ne suffit pas, il faut comprendre un bâtiment. Vérifiez que la société de désinsectisation que vous contactez raisonne de cette façon.',
    criteres: [
      { t: 'Une question sur les voisins', x: 'Elle doit arriver dès le premier échange : qui habite autour, et l’un d’eux a-t-il déjà signalé quelque chose ?' },
      { t: 'Une proximité réelle', x: 'Notre base est à Saint-Maurice, la commune d’à côté. Revenir pour un contrôle ou un doute ne demande pas une expédition.' },
      { t: 'Un montant lisible', x: 'Le prix de départ, **290 € TTC** pour un studio ou un T1, est annoncé avant la visite. Soirs et week-ends sont au même tarif.' },
      { t: 'Un technicien habilité', x: 'Seul un titulaire du Certibiocide manipule les insecticides professionnels. L’exterminateur doit dire quel produit il pose, et à quel endroit.' },
      { t: 'Un second rendez-vous déjà noté', x: 'La date figure sur le devis. Si elle manque, demandez pourquoi avant de donner votre accord. Une seule visite ne tient pas compte des œufs.' },
      { t: 'Un document pour l’immeuble', x: 'Attestation nominative pour vous, compte rendu sans détail privé pour le syndic : deux papiers, deux usages, et une garantie d’un an.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit traversent-elles les murs à Charenton-le-Pont ?', a: 'Non, pas la matière elle-même. Elles empruntent les ouvertures : tour des tuyaux, passages de câbles, baguettes, prises montées dos à dos. Reboucher ces jours aide, une fois le logement traité. Quand un voisin est touché, faites contrôler la cloison commune, même si vous n’avez encore ni bouton ni tache.' },
    { q: 'Comment partager les meubles après une séparation sans disperser des punaises ?', a: 'Inspectez chaque couchage avant le chargement et gardez des photos datées. Un meuble suspect reste sur place jusqu’au traitement ; le reste peut partir en cartons fermés. Prévenez franchement l’autre personne en cas de découverte. Nous pouvons établir deux devis distincts et intervenir aux deux adresses dans la même période.' },
    { q: 'Puis-je stocker un matelas à la cave après un traitement des punaises de lit ?', a: 'Attendez la fin du second passage, puis enveloppez-le dans une housse intégrale fermée. Avant cette étape, laissez-le dans la chambre : un insecte resté vivant patienterait en bas et remonterait avec lui. Et demandez-vous s’il servira encore, car un matelas entreposé des années dans une cave s’abîme de toute façon.' },
    { q: 'Le gardien doit-il être prévenu en cas de punaises de lit ?', a: 'Oui, c’est utile, sans entrer dans les détails. Il peut faciliter l’accès aux gaines, surveiller les encombrants et rappeler la date de passage aux voisins. L’information officielle, elle, s’adresse au syndic ou au bailleur, par écrit. Demandez-lui de ne citer aucun nom : la discrétion encourage les autres habitants à parler.' },
    { q: 'Un lit coffre est-il plus difficile à traiter ?', a: 'Il demande davantage de temps, pas une autre technique. Le coffre est vidé, ses angles et ses vérins sont traités à la vapeur ou au froid, puis le contenu est trié. Ne le videz pas vous-même avant notre arrivée si vous avez vu des insectes. Précisez seulement sa présence quand vous demandez le devis.' },
    { q: 'Une urgence en appart-hôtel à Charenton : qui appelle l’entreprise ?', a: 'C’est l’exploitant qui commande l’intervention, puisque le mobilier lui appartient. De votre côté, signalez les traces par écrit, photos comprises, et demandez une chambre éloignée. Lavez vos vêtements à 60 °C avant de les ranger. Un professionnel peut nous joindre sept jours sur sept au 07 68 07 72 19 pour organiser la visite.' },
  ],
}
export default plus
