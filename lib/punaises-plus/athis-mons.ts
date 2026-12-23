import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91027',
  signes: {
    titre: 'Punaises de lit à Athis-Mons : où poser les yeux, du sous-sol du coteau au dernier étage',
    intro: 'Un seul insecte trouvé ne dit pas grand-chose. Ce qui compte, c’est le tableau complet : qui est là, à quel stade, depuis combien de temps. Ces six repères vous aident à le composer.',
    items: [
      'Elle ressemble à une lentille brune que l’on aurait écrasée du pouce. Sur un lit à barreaux métalliques, regardez l’intérieur des tubes ouverts : l’embout manquant est une porte.',
      'Petites, claires, pressées. Après un repas, un point rouge se voit par transparence au milieu du corps. On les surprend sur le drap-housse, à la hauteur des genoux ou du cou.',
      'Dans une chambre du **Noyer-Renard**, passez la lampe sous la tablette de fenêtre si le lit y touche. Les œufs sont posés à l’abri des frottements, jamais au milieu d’un tissu plat.',
      'Cherchez une constellation, pas une étoile. Une tache unique peut venir d’un stylo ; dix points resserrés près d’un clou de tapissier ont une autre origine.',
      'Elles se ressemblent toutes, et c’est le problème. Un médecin constate une réaction de la peau ; seul le lit peut confirmer l’insecte.',
      'À ce stade, l’odeur est parfois perceptible, douceâtre, un peu comme un placard humide. Ne secouez rien, éloignez les enfants de la pièce et prévenez-nous avec une vue large.',
    ],
  },
  chiffres: {
    titre: 'Entre Orly et la Seine : neuf chiffres athégiens, lus avec les punaises de lit en tête',
    intro: 'La commune gagne des appartements sans perdre ses maisons, et des familles avec enfants plus vite que des couples seuls. L’Insee donne la mesure de ce mouvement ; nous en tirons des conséquences pratiques.',
    lignes: [
      { i: 'Appartements', v: '10 960, contre 7 738 en 2012', x: 'Plus de trois mille en supplément. Chaque immeuble ajoute des paliers, des gaines et des voisins à prévenir.' },
      { i: 'Maisons', v: '4 737, soit 29,6 %', x: 'Un nombre stable depuis 2012. Sur le coteau, elles cumulent sous-sol, étage et combles : trois niveaux à contrôler.' },
      { i: 'Enfants de moins de 15 ans', v: '8 107, soit 22,1 %', x: 'Ils dorment chez des copains, prêtent leurs sacs et ne se plaignent qu’une fois couverts de boutons.' },
      { i: 'Logements HLM loués vides', v: '4 437, soit 29,9 %', x: 'Un interlocuteur pour des cages d’escalier entières : l’organisation y compte plus que la vitesse.' },
      { i: 'Familles monoparentales', v: '2 154, soit 14,4 % des ménages', x: 'Elles étaient 1 288 en 2012. Un lit pour l’enfant, un canapé pour le parent : les deux doivent être inspectés.' },
      { i: 'Logements de trois pièces', v: '4 559, soit 30,7 %', x: 'Le format le plus répandu ici. Deux chambres et un séjour, avec une seule cloison entre chaque dormeur.' },
      { i: 'Hôtels', v: '2 hôtels, 150 chambres', x: 'De quoi loger des voyageurs entre deux avions. Le lit change de client, le matelas reste.' },
      { i: 'Constructions de 1946 à 1970', v: '5 109, soit 35,3 %', x: 'La première tranche du parc : planchers de béton, plinthes rapportées, conduits qui montent d’un seul trait.' },
      { i: 'Constructions de 2006 à 2020', v: '3 403, soit 23,5 %', x: 'Des logements encore clairs et bien joints. Une trace s’y remarque tôt, à condition de regarder.' },
    ],
    note: 'Chiffres du recensement de 2023, avec rappel de 2012, et de la capacité hôtelière au 1er janvier 2026 (Insee). Ils situent des modes de vie. Aucun service public ne publie à notre connaissance le nombre d’infestations par commune.',
  },
  logements: {
    titre: 'Quel traitement des punaises de lit pour votre adresse à Athis-Mons ?',
    intro: 'Avant de choisir un appareil, on choisit un point de départ. Il n’est pas le même dans une maison de cheminot et dans une chambre d’hôtel.',
    lignes: [
      { l: 'Maison du coteau avec chambre au sous-sol', risque: 'Lit contre un mur frais, coffrage, rangements', methode: '**Neige carbonique** sur la literie, vapeur brève sur les bois', preparer: 'Dégager un mètre autour du lit, laisser les cartons fermés' },
      { l: 'Maison mitoyenne de la cité du Cottage', risque: 'Plancher, escalier, chambres côté mur commun', methode: '**Vapeur sèche** le long du mur partagé, froid sur les matelas', preparer: 'Donner aux voisins la date de la visite' },
      { l: 'Trois-pièces du Noyer-Renard', risque: 'Deux chambres contiguës, plinthes, arrivée de chauffage', methode: 'Protocole **mixte**, logements encadrants visités', preparer: 'Afficher le rendez-vous sur le frigo, prévoir les clés' },
      { l: 'Appartement récent du Plateau', risque: 'Lit cabane, tapis épais, canapé convertible', methode: 'Cryogénie sur bois tendre et tissus', preparer: 'Démonter la toile du lit cabane, la mettre en sac' },
      { l: 'Chambre d’hôtel vers l’aéroport', risque: 'Tête de lit murale, bagagerie, fauteuil', methode: 'Froid, chambre fermée à la vente, voisines contrôlées', preparer: 'Conserver le linge en place jusqu’à l’inspection' },
      { l: 'Appartement après une séparation', risque: 'Meubles partagés, matelas au sol, cartons', methode: 'Froid sur le couchage, contrôle des cartons textiles', preparer: 'Lister ce qui est parti et vers quelle adresse' },
    ],
    fin: 'Aucune de ces lignes ne vous engage. Elles servent à mieux décrire votre situation quand vous appelez, donc à recevoir un prix juste. Les principes du tarif sont exposés sur [cette page](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'À deux pas des pistes, à deux pas du fleuve : habiter Athis-Mons sans inviter les punaises de lit',
    intro: 'Un avion à prendre, une soirée pyjama, un matelas dans le coffre d’une voiture. Huit scènes ordinaires et la bonne façon d’en sortir.',
    blocs: [
      {
        t: 'Ils décollent à l’aube, ils dorment chez vous la veille',
        paras: [
          'Quand on habite près d’Orly, on devient l’étape de toute la famille. Un cousin arrive à vingt-deux heures avec deux valises, dort quatre heures et repart avant le réveil de la maison. Un mois plus tard, il revient dans l’autre sens, avec les mêmes valises et trois semaines d’hôtel dans les poches. C’est ce second passage qui mérite votre attention.',
          'Au départ, tout est propre et la nuit est courte. Au retour, organisez l’accueil autrement : les bagages dorment **dans l’entrée ou dans la salle de bains**, et l’invité monte avec sa seule trousse de toilette. Prêtez un pyjama, un grand tee-shirt, n’importe quoi de propre. Personne ne se vexe d’un vêtement confortable après huit heures de vol.',
          'Le lendemain, avant de replier le lit d’appoint, regardez le drap à la fenêtre. S’il est net, lavez-le à 60 °C et n’y pensez plus. S’il porte un point sombre, gardez-le dans un sac et avertissez votre cousin par message : il doit savoir, lui aussi, avant d’avoir vidé ses affaires. Pour vérifier que vous regardez le bon insecte, comparez avec [ces photos commentées](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Trois semaines d’absence : ce que l’on vérifie avant de fermer la porte',
        paras: [
          'On coupe l’eau, on vide le réfrigérateur, on confie les plantes. Ajoutez une ligne à la liste : regarder les lits. Une maison laissée avec une petite colonie retrouve à la rentrée des insectes affamés, qui n’ont pas mangé depuis votre départ et n’attendent que votre première nuit. Trois semaines de jeûne ne les tuent pas ; l’adulte supporte plusieurs mois.',
          'Si vous trouvez une trace deux jours avant le vol, ne tentez pas de tout régler. Photographiez, mettez les draps en sac, fermez la chambre et appelez. Le traitement des punaises de lit peut commencer avant ou après votre voyage, selon les dates, mais **ne partez pas avec une valise rangée sous ce lit** : prenez-en une autre, ou faites-la inspecter d’abord.',
          'Au retour, donnez-vous une semaine de lucidité. On accuse facilement le climat, la crème solaire ou un moustique ramené de là-bas. Notez la date de chaque bouton et l’endroit où vous avez dormi. Si une première marque apparaît après cinq nuits passées chez vous, commencez par votre propre matelas. La personne qui a arrosé les plantes et dormi sur place, le cas échéant, a peut-être un élément à vous apprendre.',
        ],
      },
      {
        t: 'La chambre du sous-sol : fraîche en été, oubliée le reste du temps',
        paras: [
          'Sur le coteau, la pente autorise une pièce à demi enterrée, avec une fenêtre au ras des hortensias. On y met un lit pour l’aîné ou un canapé pour les visiteurs. Il y fait plus frais, le développement des œufs y ralentit donc un peu. Il ne s’arrête pas. Un foyer installé en bas grandit simplement plus discrètement qu’un autre.',
          'La difficulté vient de tout ce qui partage la pièce : décorations de Noël, vêtements d’hiver, jeux, archives. Tracez une frontière visible. D’un côté le lit, de l’autre le stockage, et **un mètre vide entre les deux**. Remplacez les cartons les plus proches par des bacs à couvercle. Un carton ondulé contient des centaines de petits tunnels ; le plastique lisse n’en contient aucun.',
          'Si le sous-sol est touché, ne remontez rien. Surtout pas la couette, surtout pas « seulement ce sac ». L’escalier est la seule route entre cette pièce et les chambres de l’étage ; tenez-la propre et dégagée. Le technicien commencera par là, puis vérifiera le rez-de-chaussée et les chambres supérieures. Dans une pièce fraîche, la [neige carbonique](/services/cryogenie-punaises-de-lit) et la vapeur gardent toute leur utilité, car l’appareil agit au contact, quelle que soit la température ambiante.',
        ],
      },
      {
        t: 'Un avis dans le hall du Noyer-Renard : comment y répondre',
        paras: [
          'Une feuille scotchée près des boîtes aux lettres annonce un contrôle des appartements, telle date, telle heure. Trois réactions se disputent alors la cage d’escalier : l’inquiétude, l’agacement, l’indifférence. La bonne tient en une phrase : j’ouvre, même si je n’ai rien. Un contrôle négatif est une bonne nouvelle, pas une perte de temps.',
          'Préparez votre logement comme pour une visite de famille, sans plus. Libérez le tour des lits, laissez la literie en place, attachez le chien. Dites au technicien **ce que vous avez remarqué, même un détail** : un bouton en octobre, un insecte écrasé sans y penser, un matelas reçu d’une voisine. Ces informations restent entre vous, lui et le bailleur.',
          'Vous travaillez ce jour-là ? Confiez une clé à une personne de confiance et prévenez le gardien. Si la date est vraiment impossible, demandez-en une autre par écrit plutôt que de laisser la porte muette. Dans une barre, le traitement des punaises de lit ressemble à un puzzle ; il suffit d’une pièce absente pour qu’on ne voie plus l’image. Et si vous êtes la personne par qui tout a commencé, sachez que vos voisins vous doivent plutôt un merci.',
        ],
      },
      {
        t: 'Huit duvets sur un tapis : la soirée pyjama sans arrière-pensée',
        paras: [
          'Votre fille fête ses dix ans et le salon se couvre de sacs de couchage. Annuler serait absurde. Il suffit d’un peu de mise en scène. Demandez aux parents un duvet « lavé si possible », offrez un porte-manteau pour chaque sac à dos, et installez les couchages sur un grand drap uni étalé par terre, facile à secouer et à laver.',
          'Le lendemain matin, chaque enfant roule son duvet avec vous. C’est un jeu, et c’est votre contrôle : en le roulant, on voit l’intérieur, on retrouve la chaussette perdue, on remarque une tache. Le drap part en machine à 60 °C. Passez l’aspirateur sur le tapis et le long du canapé, **videz le bac dans un sac fermé** aussitôt, et la fête est finie.',
          'Quand c’est votre enfant qui dort ailleurs, appliquez la même souplesse. Un pyjama lavé au retour, un sac vidé près de la machine, aucune question gênante. Si vous apprenez plus tard que la maison d’accueil avait un souci, remerciez les parents de leur franchise et regardez le lit une fois par semaine durant un mois. L’amitié de deux enfants vaut bien quatre petits contrôles à la lampe. Et si l’on vous demande un jour pourquoi vous refusez un duvet prêté, répondez que votre fille dort mieux dans le sien : c’est vrai, et cela suffit.',
        ],
      },
      {
        t: 'Séparation : on partage les meubles, pas le problème',
        paras: [
          'Deux appartements au lieu d’un, un lit qui part, un canapé qui reste. Dans ces semaines tendues, l’inspection des meubles arrive loin derrière tout le reste. Elle évite pourtant une situation pénible : découvrir en février que les deux adresses sont touchées, et se demander qui a transmis quoi à qui.',
          'Faites un constat neutre avant le partage. Un regard sur chaque couchage, une photo, une date. Si une trace apparaît, lancez le traitement des punaises de lit **avant que les meubles se séparent** ; une seule intervention, dans un seul logement, avec une seule facture à discuter. Après le déménagement, il en faudrait deux, coordonnées, entre deux personnes qui n’ont plus très envie de se téléphoner.',
          'Le premier soir dans le nouvel appartement, on dort sur un matelas posé par terre. Ce n’est pas grave, à condition de ne pas s’y habituer. Au ras du sol, le couchage touche la plinthe, les cartons, les vêtements. Un simple cadre à lattes change la donne et facilite chaque contrôle. Pour la chambre des enfants, qui auront désormais deux lits, notez les habitudes communes sur une feuille identique dans les deux maisons : jour du lavage, peluche qui voyage, numéro à appeler. Les parents ne s’entendent pas sur tout, mais une liste de quatre lignes se respecte plus facilement qu’un long échange de messages.',
        ],
      },
      {
        t: 'Un matelas sur le toit, une valise dans le coffre : penser à la voiture',
        paras: [
          'Une voiture familiale transporte plus de literie qu’on ne croit. Un sommier acheté sur annonce, le linge de la laverie, les bagages du mois d’août. La punaise n’y vit pas durablement, puisque personne n’y dort, mais elle peut y attendre son prochain arrêt entre deux sièges.',
          'Pour déplacer une literie d’occasion, emballez-la avant de la charger, **pas à l’arrivée**. Un film ou une housse fermée protège les sièges autant que la maison. Après un transport douteux, sortez les tapis, aspirez les rails et la jonction de la banquette, puis jetez le contenu de l’aspirateur. Regardez aussi le siège enfant, dont la housse se retire et se lave.',
          'N’utilisez aucun aérosol dans l’habitacle. L’espace est petit, vous y respirez, et le produit ne pénétrerait pas dans la mousse des dossiers. Si vous trouvez réellement un insecte dans la voiture, cherchez plutôt le logement d’où il vient ; c’est là que se trouve le lit, et c’est lui qu’il faut traiter. Les gestes utiles sont rassemblés dans notre article [punaises de lit et voiture](/blog/punaises-de-lit-voiture).',
        ],
      },
      {
        t: 'Vous avez déjà tout essayé : repartir d’une situation embrouillée',
        paras: [
          'Trois bombes, un sac de terre de diatomée, le lit au milieu du salon, la chambre condamnée au ruban adhésif. Quand nous découvrons ce décor, nous ne jugeons pas ; la fatigue rend inventif. Il faut seulement remettre de l’ordre, car chaque tentative a pu déplacer une partie de la colonie.',
          'Arrêtez tout produit, y compris le [fumigène](/blog/fumigene-punaises-de-lit) resté dans le placard, et dressez la liste exacte de ce qui a été appliqué, où et quand. Gardez les emballages, ils nous diront à quoi s’attendre en arrivant. Aérez les pièces. Aspirez les poudres avec précaution, sans les soulever, et **ne les dispersez plus** : notre page sur [la terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit) explique pourquoi une couche épaisse ne vaut pas mieux qu’une fine.',
          'Reprenez ensuite une vie presque normale. Le lit retourne dans la chambre, chacun retrouve sa place, les sacs de linge restent fermés. Retirez l’adhésif des portes, il gêne la visite et n’arrête personne. Cette stabilité ramène l’insecte vers un nombre réduit d’endroits, donc à portée de traitement. Une société de désinsectisation préfère de loin un logement où l’on dort à un appartement transformé en barricade. Racontez-nous l’histoire dans l’ordre, même si elle vous paraît confuse : un détail du début peut conduire au premier foyer.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Athis-Mons : le film d’un traitement type dans une maison du coteau',
    intro: 'Situation type : quatre personnes, trois niveaux, une chambre au sous-sol occupée par le fils aîné. Il rentre d’un mois à l’étranger.',
    etapes: [
      { t: 'La piste du sac', x: 'Le sac de voyage est resté deux semaines au pied du lit. Le père y trouve une mue, puis des points noirs sur le matelas. Il envoie les deux images au 07 68 07 72 19.' },
      { t: 'La réponse chiffrée', x: 'Nous demandons le nombre de couchages et l’usage de chaque niveau. Le devis gratuit suit, avec les deux visites et la méthode prévue.' },
      { t: 'Le sous-sol sous cloche', x: 'Le fils continue d’y dormir. Rien ne remonte sauf le linge, en sac fermé, jusqu’à la machine réglée sur 60 °C. L’escalier est aspiré et libéré.' },
      { t: 'La première séance', x: 'Inspection des trois niveaux, en commençant par le bas. Le froid pour le lit et le sac, la vapeur pour les coffrages. Les deux étages supérieurs sont déclarés sains.' },
      { t: 'Le temps des œufs', x: 'Ils éclosent en 7 à 15 jours ; voilà pourquoi personne ne crie victoire trop tôt. Le lit reste écarté du mur, le drap clair est regardé chaque matin.' },
      { t: 'La seconde séance', x: 'Dernières larves traitées, nouveau tour de la maison, attestation remise. La garantie d’un an commence, et le sac de voyage gagne un crochet dans l’entrée.' },
    ],
  },
  choisir: {
    titre: 'Six filtres pour retenir une entreprise contre les punaises de lit à Athis-Mons',
    intro: 'Éliminez au fur et à mesure. Une entreprise qui ne franchit pas l’un de ces filtres n’a pas besoin de passer au suivant.',
    criteres: [
      { t: 'Filtre 1 : l’écoute', x: 'Laissez-la poser trois questions. Si aucune ne porte sur les lits, les étages ou les personnes fragiles, raccrochez poliment.' },
      { t: 'Filtre 2 : le chiffre', x: 'Un studio ou un T1 se traite chez nous **dès 290 € TTC**. Pour une maison, exigez un devis gratuit avant tout déplacement facturé.' },
      { t: 'Filtre 3 : le calendrier', x: 'Deux passages, dix à quinze jours d’écart, inscrits noir sur blanc. Le second ne doit pas réapparaître sur une autre facture.' },
      { t: 'Filtre 4 : la compétence', x: 'Certibiocide en cours de validité, matériel de froid et de vapeur, capacité à expliquer le choix entre les deux. L’exterminateur qui n’a qu’une réponse a rarement la bonne.' },
      { t: 'Filtre 5 : la discrétion', x: 'Sur le palier comme dans la rue, vous décidez de ce que l’on sait. Un véhicule discret se demande au moment du rendez-vous.' },
      { t: 'Filtre 6 : la mémoire', x: 'Compte rendu, attestation, garantie d’un an. En cas d’urgence, on doit retrouver votre dossier sans vous faire tout raconter.' },
    ],
  },
  faq: [
    { q: 'Peut-on ramener des punaises de lit d’un voyage en avion par Orly ?', a: 'Oui, mais elles viennent en premier lieu des chambres où vous avez dormi, pas de la cabine ni du tapis à bagages. Gardez la valise fermée pendant tout le séjour et à distance du lit. Une fois rentré à Athis-Mons, videz-la hors des chambres, lavez les textiles à 60 °C et passez l’aspirateur dans les coutures.' },
    { q: 'Que faire des plantes, tableaux et livres dans une chambre infestée ?', a: 'Laissez-les dans la pièce. Les plantes n’intéressent pas l’insecte ; vérifiez seulement le dessous du pot. Décrochez les tableaux proches du lit, regardez le dos du cadre et posez-les à plat. Les livres d’une étagère éloignée peuvent rester. Le technicien vous dira ce qui doit être traité et ce qui peut simplement être essuyé.' },
    { q: 'Les punaises de lit s’installent-elles dans une voiture ?', a: 'Rarement de façon durable, car elles ont besoin d’un dormeur régulier. Une voiture peut cependant en transporter quelques-unes après le transport d’un matelas ou de bagages contaminés. Aspirez les sièges, les rails et le coffre, lavez les housses amovibles. Si vous en retrouvez, inspectez surtout la chambre : le foyer se trouve là où l’on passe ses nuits.' },
    { q: 'Faut-il annuler une nuit chez un ami si l’on soupçonne des punaises chez soi ?', a: 'Mieux vaut reporter, le temps de vérifier votre lit. Si vous devez vraiment y aller, prenez des vêtements sortis de la machine, un sac contrôlé, et laissez votre oreiller à la maison. Prévenez votre hôte. Il pourra vous proposer un couchage facile à laver, et il appréciera de ne pas l’apprendre après votre départ.' },
    { q: 'Une chambre au sous-sol est-elle moins exposée aux punaises de lit ?', a: 'Non. La fraîcheur ralentit la croissance des larves mais n’empêche pas une infestation, dès lors que quelqu’un y dort. La pièce présente même un inconvénient : on y stocke des affaires et l’on y regarde moins. Contrôlez le lit comme les autres et gardez un espace libre entre le couchage et les rangements.' },
    { q: 'Est-il utile de traiter soi-même avant l’arrivée d’un professionnel ?', a: 'Non, sauf pour le linge. Laver à 60 °C, fermer les sacs, aspirer le tour du lit : ces gestes aident vraiment. Les aérosols et les poudres, eux, dispersent l’insecte et compliquent la recherche des foyers. Si vous en avez déjà utilisé, dites-le simplement au technicien, avec le nom du produit et la date.' },
  ],
}
export default plus
