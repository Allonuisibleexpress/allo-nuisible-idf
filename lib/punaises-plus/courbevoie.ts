import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92026',
  signes: {
    titre: 'Punaises de lit à Courbevoie : ce qu’il faut voir avant de défaire sa valise ou son lit',
    intro: 'Meublé d’affaires, tour des années 1970 ou immeuble en pierre de Bécon, le réflexe est le même : lumière rasante, gestes lents, téléphone prêt. Un adulte dérangé file en quelques secondes ; une photo prise à temps le retient.',
    items: [
      'Le ventre de l’adulte s’allonge et rougit après la piqûre, d’où deux silhouettes très différentes pour un même insecte. En résidence hôtelière, regardez la jonction entre la banquette et son dosseret.',
      'De la taille d’une tête d’épingle au premier âge. Elles se tiennent près de l’oreiller et se confondent avec une miette : si la miette s’éloigne de la lumière, photographiez.',
      'Collés un à un ou par rangées, ils résistent au doigt. Dans un immeuble de **Bécon**, une cheminée condamnée près du lit offre tout un cadre de joints à éclairer.',
      'Un œil exercé les cherche là où le tissu fait un pli : passepoil, ourlet du cache-sommier, tête de rideau. La tache traverse le tissu et ne part pas à la brosse.',
      'Elles peuvent n’apparaître que plusieurs jours après la nuit en cause. Remontez donc votre agenda : hôtel, train de nuit, lit d’ami, puis votre propre chambre.',
      'Dans une chambre aux murs lisses, il se cache dans les meubles. Un foyer dans un caisson de lit coffre occupe parfois la largeur d’une main, pas davantage.',
    ],
  },
  chiffres: {
    titre: 'Courbevoie, ville de passage : dix repères de l’Insee utiles face aux punaises de lit',
    intro: 'Appartements, chambres d’hôtel, logements occupés par intermittence : peu de communes de cette taille réunissent les trois à ce point. Ces lits qui changent de dormeur expliquent notre insistance sur le contrôle entre deux arrivées.',
    lignes: [
      { i: 'Résidences de tourisme et assimilées', v: '12 établissements, 4 358 places', x: 'Une petite ville dans la ville, renouvelée chaque semaine. Chaque studio y a besoin de sa fiche de contrôle.' },
      { i: 'Hôtels', v: '13 établissements, 2 465 chambres', x: 'Dont 1 335 en 4 étoiles et 382 en 5 étoiles. Le haut de gamme a des têtes de lit épaisses, donc plus longues à démonter.' },
      { i: 'Résidences secondaires et occasionnelles', v: '3 981 logements', x: 'Le chiffre a baissé depuis 2017, où l’on en comptait 4 815. Il reste supérieur aux 2 865 de 2012.' },
      { i: 'Logements vacants', v: '4 656', x: 'En forte hausse depuis 2012, où il y en avait 3 531. Un étage à moitié vide se surveille avec l’aide du gestionnaire.' },
      { i: 'Appartements', v: '46 852, soit 95,9 %', x: 'Le mur du voisin commence où finit le vôtre. L’inspection inclut toujours cette frontière.' },
      { i: 'Constructions de 1971 à 1990', v: '13 065 résidences principales, soit 32,7 %', x: 'La période la plus représentée : placards coulissants, moquettes d’origine, coffres de volets roulants.' },
      { i: 'Constructions de 1991 à 2005', v: '11 157, soit 27,9 %', x: 'Cloisons légères et réseaux encastrés. Les percements derrière les meubles de cuisine et les lits se vérifient en priorité.' },
      { i: 'Personnes vivant seules', v: '18 402 ménages, soit 45,6 %', x: 'Sans second dormeur pour comparer, le drap devient votre meilleur témoin.' },
      { i: 'Studios', v: '6 186, soit 15,4 %', x: 'Une pièce qui sert à travailler, manger et dormir. Le tarif de base s’y applique, avec deux passages.' },
      { i: 'Propriétaires', v: '16 992 ménages, installés depuis 16,1 ans', x: 'Ils se souviennent des travaux de l’immeuble. Cette mémoire nous aide à trouver les passages entre étages.' },
    ],
    note: 'Insee, recensement 2023 et hébergements touristiques au 1er janvier 2026, pour la seule commune de Courbevoie. Une capacité d’accueil élevée n’est pas un indicateur d’infestation. Pour les données de santé publique, lisez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Tour, meublé d’affaires, deux-pièces de Bécon : votre traitement des punaises de lit à Courbevoie',
    intro: 'Nous choisissons la méthode après avoir vu les matières et compris qui dort là. Ce tableau vous donne une idée de ce qui vous attend.',
    lignes: [
      { l: 'Studio en résidence d’affaires', risque: 'Banquette-lit, moquette, sac de voyage ouvert', methode: '**Cryogénie**, puis contrôle des deux studios voisins', preparer: 'Prévenir la réception, garder la clé jusqu’à la visite' },
      { l: 'Appartement en étage élevé, La Défense', risque: 'Coffre de volet, placard coulissant, réseaux verticaux', methode: 'Protocole **mixte** avec traitement précis des percements', preparer: 'Demander le badge d’accès et la réservation du monte-charge' },
      { l: 'Deux-pièces du Faubourg de l’Arche', risque: 'Lit coffre, dressing en kit, tringle à rideaux', methode: 'Froid sur la structure et les tissus, sans insecticide si le foyer est récent', preparer: 'Vider le coffre, laisser le dressing en place' },
      { l: 'Appartement en pierre à Bécon', risque: 'Rainures du parquet, cadre de cheminée, portes moulurées', methode: '**Vapeur sèche** sur les bois, cryogénie sur le sommier', preparer: 'Décrocher les tableaux du mur du lit' },
      { l: 'Logement social à Gambetta', risque: 'Lits d’enfants, canapé, trappe de la salle de bains', methode: 'Vapeur et produit localisé, contrôle au-dessus et au-dessous', preparer: 'Donner au bailleur la liste des couchages' },
      { l: 'Pied-à-terre occupé la semaine', risque: 'Lit unique, valise à roulettes, fauteuil de lecture', methode: 'Traitement en soirée, second passage avant un retour en région', preparer: 'Signaler l’autre adresse et la date du dernier trajet' },
    ],
    fin: 'Le prix d’un studio ou d’un T1 part de 290 € TTC et comprend les deux visites. Pour un plateau de plusieurs studios ou un grand appartement, demandez un devis gratuit ; les éléments pris en compte sont listés à la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Courbevoie, mode d’emploi : vivre en tour, en transit ou en couple sans nourrir les punaises de lit',
    intro: 'Le sujet n’est pas le même selon que l’on dirige une résidence, que l’on récupère ses meubles après trois ans à l’étranger ou que l’on se gratte seul à côté d’un conjoint intact.',
    blocs: [
      {
        t: 'Un seul des deux a des boutons',
        paras: [
          'Voilà le malentendu qui fait perdre des semaines. Deux personnes partagent un lit, une seule réveille sa peau en feu, et le couple conclut à une allergie. L’explication est ailleurs : la réaction à la piqûre dépend de chacun. Il est parfaitement possible d’**être piqué toutes les nuits sans rien remarquer**. Celui qui n’a pas de marque n’est donc pas un argument.',
          'Remplacez le débat par une expérience. Changez les draps, prenez-en un clair, dormez chacun du même côté qu’à l’habitude. Le matin, regardez les deux moitiés. Une tache peut se trouver du côté de celui qui ne sent rien. Inspectez ensuite les deux tables de nuit, car la préférence de l’insecte va à la cachette la plus proche, pas au dormeur le plus sensible.',
          'Ne séparez pas les lits « pour voir ». Celui qui part sur le canapé emporte la question avec lui, et vous obtenez deux endroits à traiter. Si la peau gonfle ou s’infecte, voyez un médecin ou un pharmacien : c’est leur métier, pas le nôtre. Le nôtre est de trouver ce qui vit dans le bois. Pour distinguer les marques, l’article sur les [piqûres de punaises de lit](/blog/piqures-de-punaises-de-lit) peut servir d’arbitre. En attendant la réponse, dormez ensemble, dans le même lit, et tenez un carnet commun : deux regards sur un drap valent mieux que deux théories sur l’oreiller.',
        ],
      },
      {
        t: 'Dans une tour : le badge, le monte-charge et le bon étage',
        paras: [
          'Une intervention en grande hauteur rate rarement à cause de l’insecte. Elle rate parce que l’équipe attend au sas, que le monte-charge est réservé ou que le locataire du dessus est absent. Réglez ces trois points avant de fixer l’heure. Un appel au poste de gardiennage, un créneau pour le matériel, un nom sur la liste des visiteurs : vous venez de gagner une matinée.',
          'Raisonnez ensuite par colonne. À appartement identique, la chambre du dessus se trouve à l’aplomb de la vôtre, avec les mêmes conduits. Demandez au gestionnaire **un croquis des gaines** ou, à défaut, la position des trappes. Nous ciblerons les logements réellement reliés, au lieu d’inquiéter les quatre portes du palier.',
          'Reste la question du retour. Le second passage tombe dix à quinze jours plus tard et doit concerner les mêmes logements. Un résident en déplacement peut confier ses clés, contre reçu, à une personne de confiance. Prévoyez-le par écrit. Et pour les bureaux des étages inférieurs, inutile de les alerter : sans dormeur, un plateau de travail n’intéresse pas l’insecte. La situation du quartier est décrite sur notre page consacrée à [La Défense](/punaises-de-lit/la-defense). Pensez enfin à prévenir le poste de sécurité du nom de l’entreprise et de l’heure de sortie du matériel : un technicien retenu au sous-sol arrive en retard chez le résident suivant, et toute la colonne attend avec lui.',
        ],
      },
      {
        t: 'Garde-meuble : retrouver ses affaires après une longue absence',
        paras: [
          'Dix-huit mois à Singapour, trois ans à Montréal, et la vie d’avant attend dans un box. On signe, on fait livrer, on est heureux de revoir son lit. Voilà un moment à ne pas brusquer. Le mobilier a pu côtoyer celui d’autres clients au chargement, et votre propre literie est partie sans que personne ne la regarde. Un adulte ne survit pas indéfiniment sans repas, mais quelques mois d’attente ne garantissent rien.',
          'Faites livrer en deux temps si c’est possible : les meubles rigides d’abord, la literie et les sièges ensuite. Installez-vous le premier soir sur un couchage neuf ou contrôlé. **Déballez la literie dans la pièce la plus vide**, housse après housse, avec l’éclairage de travail le plus fort que vous ayez.',
          'Au retour de l’étranger, un second chargement arrive parfois par avion, avec les vêtements et les jouets. Traitez-le comme une valise de voyage : machine à 60 °C ou sèche-linge chaud, puis placard. Si un doute persiste sur l’ensemble, une détection canine, proposée sur devis, contrôle un appartement avant que tout ne soit rangé. Elle coûte moins de temps que de tout ressortir six semaines plus tard. Notre dossier sur la [détection canine](/blog/detection-canine-punaises-de-lit) en précise les limites. Gardez aussi l’inventaire du dépôt : il indique quels cartons étaient rangés contre la literie, donc lesquels ouvrir en premier.',
        ],
      },
      {
        t: 'Exploiter une résidence ou un hôtel : la procédure tient sur une page',
        paras: [
          'Avec des milliers de lits loués à la nuit ou au mois, un signalement finit par arriver. Ce qui distingue un établissement serein d’un établissement en crise, c’est la première heure. Qui décroche ? Qui bloque la chambre ? Qui parle au client ? Écrivez ces trois noms sur une fiche, avec un remplaçant pour chacun, et affichez-la dans l’office des étages.',
          'La marche à suivre reste courte. On remercie le client et on lui propose un autre logement, éloigné, après avoir isolé ses bagages. On ferme la chambre sans toucher aux draps. On contrôle celles de gauche, de droite, du dessus et du dessous. **Aucune relocation avant le second passage**, même si l’hôtel est complet : une chambre perdue quinze jours vaut mieux qu’un étage pendant un trimestre.',
          'Entraînez aussi les équipes. Une minute par départ, toujours dans le même ordre : angle du matelas côté mur, dosseret, porte-bagages, pli du rideau. Un registre avec date et initiales rend cette minute réelle. Nous y ajoutons nos comptes rendus et l’attestation, utiles face à une réclamation. Les interventions planifiées, à des heures discrètes, sont présentées pour les [professionnels](/professionnels). Dernier point, la communication interne : la personne qui signale une trace doit être remerciée devant l’équipe. C’est le meilleur moyen d’être averti tôt la fois suivante, plutôt que par un avis en ligne.',
        ],
      },
      {
        t: 'La semaine ici, le week-end ailleurs : une double vie, un seul sac',
        paras: [
          'Le train du dimanche soir ramène vers Courbevoie des gens dont la famille habite Nantes, Lille ou Dijon. Quatre nuits dans un deux-pièces, trois à la maison, cinquante aller-retours par an. Le sac cabine fait la navette et touche tous les sols. Ce mode de vie n’a rien d’alarmant, mais il exige de savoir **quelle adresse a commencé**.',
          'Tenez un petit relevé pendant deux semaines : la date, le lit, la présence ou non de boutons au réveil. Comme les marques peuvent tarder, notez aussi la veille et l’avant-veille. Un schéma se dessine presque de lui-même. Vous saurez alors lequel des deux couchages ouvrir en premier, au lieu de traiter la mauvaise maison.',
          'Pour le quotidien, dédoublez ce qui dort avec vous : une trousse, un pyjama et une paire de chaussons par logement. Le sac ne transporte plus que l’ordinateur et des vêtements propres. Suspendez-le à la porte, ne le glissez pas sous le lit. Si une trace apparaît, prévenez l’autre foyer le soir même et suspendez les échanges de linge. Nous prenons en charge le logement francilien ; pour l’autre, notre rapport donnera au professionnel local les dates et les constats dont il a besoin. Et prévoyez un traitement des punaises de lit qui tienne compte des trajets, avec un second passage un soir où vous dormez ici.',
        ],
      },
      {
        t: 'Moquette, coffre de volet, placard coulissant : l’appartement d’avant 1990',
        paras: [
          'Les immeubles achevés entre 1971 et 1990 forment le premier groupe du parc courbevoisien. Leur confort d’époque a quelques angles morts. La moquette tendue passe sous la plinthe et remonte parfois derrière le radiateur. Les portes coulissantes roulent dans un rail en aluminium où s’accumulent les peluches. Le coffre du volet, au-dessus de la fenêtre, n’a pas été ouvert depuis le dernier dépannage.',
          'Avant de soupçonner tout l’appartement, tracez un cercle autour du lit, d’un mètre puis de deux. Ce que ce cercle touche s’inspecte, le reste peut attendre. **Le bord de la moquette au pied du lit** en dit plus long que le milieu du salon : soulevez-le doucement avec une pince plate, sur dix centimètres, et regardez l’envers.',
          'Le traitement des punaises de lit d’un tel logement combine les gestes. La vapeur suit les bords et les rails, le froid s’occupe du matelas et des assises, et l’insecticide, posé par un technicien Certibiocide, se limite aux vides que rien d’autre n’atteint. Vous envisagez de remplacer la moquette ? Attendez la fin du second passage. Une fois le sol retiré, demandez au poseur de refermer l’espace sous les plinthes avant de coller le nouveau revêtement. Pour la literie, notre dossier [cryogénie contre les punaises de lit](/services/cryogenie-punaises-de-lit) décrit le geste et ses effets.',
        ],
      },
      {
        t: 'L’aspirateur : un bon outil, un mauvais traitement',
        paras: [
          'Il rassure, il fait du bruit, il avale ce que l’on voit. Un passage lent, avec le suceur plat, retire en effet des insectes, des mues et une partie de la poussière qui masque les traces. Il ne décroche en revanche presque aucun œuf, car ils sont collés, et il ignore ce qui se trouve derrière la latte. Prenez-le pour ce qu’il est : **une aide avant la visite**, sur consigne.',
          'Le danger se trouve dans l’appareil. Une punaise aspirée n’est pas morte. Retirez le sac dès la fin, au-dessus d’une poubelle, enfermez-le dans deux sachets noués et descendez-le. Avec un modèle sans sac, videz le bac dehors, puis lavez-le à l’eau très chaude avec ses joints. Essuyez la brosse, regardez le tuyau à la lumière.',
          'Le robot mérite un mot, puisqu’il équipe désormais bien des appartements. Mettez-le au repos dès le premier doute. Il traverse toutes les pièces, frôle les pieds de lit et rentre dormir à sa base sans prévenir. Reprogrammez-le après le contrôle final. Et si l’aspirateur appartient à la résidence ou circule entre voisins, dites-le franchement avant de le rendre : l’emprunteur suivant doit savoir ce qu’il a ramassé. Le traitement des punaises de lit commence ensuite, avec des outils qui atteignent la fente elle-même. Le technicien vous dira quand reprendre un ménage normal, et sur quelles surfaces patienter quelques jours.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un studio meublé de Courbevoie, un consultant et des punaises de lit : le planning des opérations',
    intro: 'Prenons un locataire présent du lundi au jeudi, un propriétaire qui vit loin et une résidence avec accueil. Chaque étape doit fonctionner sans que tout le monde soit sur place.',
    etapes: [
      { t: 'Lundi soir, le signalement', x: 'Trois photos partent en même temps vers le propriétaire, l’accueil et notre WhatsApp. Le locataire garde sa valise fermée dans la salle de bains.' },
      { t: 'Mardi, l’accord', x: 'Pour un studio, le tarif est connu : à partir de 290 € TTC. Le propriétaire signe à distance et l’accueil enregistre notre venue.' },
      { t: 'Mercredi, le rangement utile', x: 'Costumes sous housse, linge de nuit à la laverie, table basse vidée. Le lit reste ouvert, sans draps, prêt à être inspecté.' },
      { t: 'Jeudi, le traitement', x: 'Banquette-lit démontée, foyer sous l’accoudoir. Cryogénie sur les tissus, vapeur au bas des murs ; les deux studios mitoyens sont visités.' },
      { t: 'La visite numéro deux', x: 'Dix à quinze jours plus tard, un mercredi soir, le locataire présent. Le technicien recherche les éclosions récentes et vérifie la valise.' },
      { t: 'Le suivi à distance', x: 'Attestation envoyée aux trois parties. Pendant un an, le propriétaire peut nous joindre directement, même après un changement de locataire.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Courbevoie : six critères pour départager deux devis',
    intro: 'Vous avez deux propositions sous les yeux et peu de temps. Posez-les côte à côte et vérifiez, ligne par ligne, ce que chacune dit vraiment.',
    criteres: [
      { t: 'Le périmètre', x: 'Lit, canapé, placards, voisins contrôlés : tout doit être nommé. « Traitement complet » sans détail peut désigner un simple tour de chambre.' },
      { t: 'L’accès à l’immeuble', x: 'Une société de désinsectisation qui connaît les tours demande le nom du gardien et les horaires du monte-charge. C’est bon signe.' },
      { t: 'La méthode de départ', x: 'Froid, vapeur, produit : lequel en premier, et pourquoi ? Un exterminateur compétent adapte sa réponse à la date des premières piqûres.' },
      { t: 'L’habilitation', x: 'Pour les biocides professionnels, le **Certibiocide** est requis. Demandez une copie si l’intervention se fait en votre absence.' },
      { t: 'La disponibilité', x: 'Soir et week-end sont-ils possibles, et à quel prix ? Nous ne facturons aucune majoration ; vérifiez cette ligne partout.' },
      { t: 'Les preuves remises', x: 'Compte rendu, date des deux passages, garantie d’un an, attestation. En meublé, ces documents évitent la dispute au moment du départ.' },
    ],
  },
  faq: [
    { q: 'Pourquoi mon conjoint n’a-t-il aucune piqûre alors que j’en suis couvert ?', a: 'Parce que la peau de chacun réagit différemment. Votre conjoint peut être piqué sans garder de marque visible. Ne vous fiez donc pas à son absence de boutons pour écarter la punaise de lit. Cherchez des preuves dans la literie : points noirs, peaux vides, insectes. Un drap clair changé régulièrement vous aidera à trancher.' },
    { q: 'Le robot aspirateur peut-il propager des punaises de lit ?', a: 'Il peut en transporter dans son bac ou sa brosse, même si ce n’est pas la cause habituelle d’une infestation. Arrêtez-le dès les premiers signes, videz le bac dehors et nettoyez la brosse. Reprenez son usage après la fin du traitement, une fois que le technicien a confirmé l’absence d’insectes.' },
    { q: 'Peut-on intervenir dans une tour de Courbevoie en mon absence ?', a: 'Oui, si une personne de confiance ouvre la porte et si vos consignes sont écrites. Le gardien peut enregistrer notre passage, selon le règlement de l’immeuble. Laissez un numéro joignable : le technicien doit pouvoir vous demander où vous dormez, quels meubles sont fragiles et depuis quand les piqûres ont commencé.' },
    { q: 'Mes meubles sortent d’un garde-meuble, que faut-il inspecter en premier ?', a: 'La literie, les sièges rembourrés et les meubles qui étaient dans la chambre. Regardez les coutures, les assemblages, puis l’intérieur des housses de protection. Une vaisselle ou un vélo présentent bien moins d’intérêt pour l’insecte. En cas de trace, arrêtez le déballage dans la pièce et appelez-nous avant de monter le lit.' },
    { q: 'Faut-il arracher la moquette quand on a des punaises de lit ?', a: 'Non, pas dans l’immédiat. L’arracher disperserait les insectes et les œufs dans l’appartement. Nous traitons ses bords, là où ils se tiennent, puis nous vérifions au second passage. Si elle est usée et que vous souhaitez la changer, faites-le ensuite, en demandant que le bas des murs soit rebouché avant la pose.' },
    { q: 'Qui contacter en urgence pour un studio meublé près de La Défense ?', a: 'Prévenez votre propriétaire et l’accueil de la résidence, puis appelez-nous au 07 68 07 72 19. Avec l’adresse, l’étage et une photo, nous vous donnons un prix avant de venir. Nos équipes se déplacent aussi le soir et le week-end. Ne changez pas de chambre sans l’accord écrit du gestionnaire.' },
  ],
}
export default plus
