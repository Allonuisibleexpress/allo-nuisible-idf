import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93064',
  signes: {
    titre: 'À quoi ressemblent les punaises de lit dans un appartement de Rosny-sous-Bois ? Six repères',
    intro: 'Les photos vous donnent la forme ; ces lignes vous donnent l’adresse. Nous avons pensé aux chambres des immeubles des années 1960 et 1970, aux studios récents et aux maisons du plateau.',
    items: [
      'Vue de dessus, un ovale brun rayé ; vue de profil, une feuille de papier. Après un repas, elle gonfle et s’allonge. Regardez au dos du **radiateur** quand la tête de lit le touche.',
      'Une larve affamée est couleur paille, une larve nourrie porte une tache rouge en plein ventre. Le bourrelet du matelas, soulevé du pouce, en livre parfois trois d’âges différents.',
      'À peine plus gros qu’un point de ponctuation, ils se confondent avec un éclat de peinture. L’éclat se détache d’un souffle, l’œuf résiste à l’ongle.',
      'Semées comme du poivre, elles s’étendent autour des cachettes. Dans une chambre des **Marnaudes**, passez la lampe sous le coffre du volet roulant et le long du bâti.',
      'Aucun médecin ne peut nommer l’insecte à partir d’un bouton. Leur alignement donne un indice, leur retour après une nuit au lit en donne un second.',
      'Regardez où il se situe avant tout : sur le matelas, c’est un début ; derrière une plinthe ou dans une prise, la colonie a déjà pris ses distances avec le dormeur.',
    ],
  },
  chiffres: {
    titre: 'Rosny-sous-Bois chiffrée : ce que le recensement apprend à qui traque les punaises de lit',
    intro: 'Rosny a gagné des studios, des arrivants et des immeubles neufs en quelques années. Voici neuf valeurs qui résument ce mouvement, avec l’enseignement que nous en tirons pour une recherche.',
    lignes: [
      { i: 'Emménagés depuis moins de 2 ans', v: '2 426 ménages, soit 12,1 %', x: 'Près d’un foyer sur huit vient de poser ses cartons. Le bon moment pour inspecter un lit est celui où on le remonte.' },
      { i: 'Arrivés depuis 2 à 4 ans', v: '4 640 ménages, soit 23,2 %', x: 'Avec la ligne précédente, plus d’un tiers des ménages ont une installation récente. Les meubles ont encore une histoire que l’on peut reconstituer.' },
      { i: 'Logements d’une pièce', v: '2 445, contre 1 593 en 2017', x: 'Le studio gagne du terrain. C’est aussi le format pour lequel notre prix de départ s’applique.' },
      { i: 'Appartements', v: '18 802, soit 82,4 %', x: 'Quatre logements sur cinq ont un voisin direct. Demander ce qui se passe derrière le mur fait partie de l’inspection.' },
      { i: 'Personnes vivant seules', v: '7 597 ménages, soit 37,9 %', x: 'Un seul dormeur, un seul lit occupé : la colonie reste groupée plus longtemps, ce qui joue en votre faveur.' },
      { i: 'Habitants de 25 à 39 ans', v: '11 116, soit 23,6 %', x: 'L’âge des premiers achats, des voyages courts et des mises en ménage : trois occasions de déplacer une literie.' },
      { i: 'Propriétaires', v: '8 718 ménages, soit 43,6 %', x: 'En copropriété, leur voix compte : ils peuvent demander au syndic une action commune.' },
      { i: 'Immeubles de 2006 à 2020', v: '3 981 résidences principales, soit 20,2 %', x: 'Un parc récent sur cinq. Peu de fissures, mais des plinthes clipsées et des coffres techniques à ouvrir.' },
      { i: 'Hôtels', v: 'Aucun recensé au 1er janvier 2026', x: 'Les visiteurs dorment chez vous. Le canapé du salon devient le couchage à surveiller après leur départ.' },
    ],
    note: 'Origine des données : Insee, recensement 2023, et enquête sur le parc touristique au 1er janvier 2026. Nous les citons telles quelles. Les ordres de grandeur sur les foyers infestés en France se trouvent, avec leurs sources, dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Rosny-sous-Bois : six logements, six façons de traiter les punaises de lit',
    intro: 'Des tours de Bois-Perrier aux jardins d’Avron, les murs n’ont ni le même âge ni les mêmes fentes. Le tableau résume ce que nous regardons en premier.',
    lignes: [
      { l: 'Trois-pièces des années 1970', risque: 'Coffres de volets, plinthes, prises dos à dos', methode: 'Protocole **mixte** : froid sur le lit, produit ciblé dans les fentes', preparer: 'Démonter les rideaux, libérer l’accès aux fenêtres' },
      { l: 'Studio livré récemment', risque: 'Lit escamotable, kitchenette voisine, banquette', methode: '**Cryogénie** seule quand l’infestation est jeune', preparer: 'Déplier le lit, retirer ce qui est rangé dedans' },
      { l: 'Maison du plateau d’Avron', risque: 'Chambres d’enfants, bureau, palier', methode: 'Vapeur et froid, niveau après niveau', preparer: 'Dresser la liste des personnes ayant dormi à chaque étage' },
      { l: 'Copropriété des Côteaux-Beauclair', risque: 'Chambres superposées d’un étage à l’autre', methode: 'Visite groupée organisée avec le syndic', preparer: 'Afficher la date, collecter les numéros de téléphone' },
      { l: 'Appartement de deux personnes en télétravail', risque: 'Bureau collé au lit, fauteuil, câbles', methode: 'Neige carbonique autour des appareils, sans humidité', preparer: 'Éteindre, débrancher, enrouler les fils' },
      { l: 'Maison ancienne du centre', risque: 'Planchers à lames, escalier, placards muraux', methode: '**Vapeur sèche** au contact du bois', preparer: 'Ôter les tapis, vider les bas de placard' },
    ],
    fin: 'Le studio et le T1 démarrent à **290 € TTC**. Pour un trois-pièces ou une maison, deux photos par chambre permettent d’établir un devis gratuit, sans visite préalable. Le raisonnement complet est sur la page [tarif du traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'S’installer, partager, travailler à Rosny-sous-Bois : un guide pour vivre loin des punaises de lit',
    intro: 'Sept chapitres courts, à lire dans l’ordre de votre propre calendrier : le premier meuble, la mise en ménage, le bureau à la maison, puis la vie d’immeuble.',
    blocs: [
      {
        t: 'Meubler son premier appartement en une semaine, sans rien ramasser d’indésirable',
        paras: [
          'La clé en poche, on veut un lit pour le soir même et un canapé pour samedi. Tout arrive à la fois : la table d’un oncle, une étagère achetée en ligne, le matelas d’une amie qui part à l’étranger. La vitesse est l’alliée de l’insecte, car personne n’inspecte six objets entre deux trajets d’ascenseur.',
          'Établissez un ordre. Achetez neuf ce qui touche la peau la nuit, c’est-à-dire matelas et oreillers, même en entrée de gamme. **Acceptez d’occasion ce qui est lisse et démontable** : table, chaise en métal, étagère sans dos cloué. Refusez ce qui est rembourré quand vous ne connaissez pas la chambre d’où il sort. Voilà un tri qui se fait en dix secondes, sans loupe.',
          'À la livraison d’un matelas neuf, demandez comment repart l’ancien. Certains transporteurs chargent les deux dans le même camion ; l’emballage d’origine doit donc rester intact jusqu’à votre chambre. Découpez-le devant le sommier, pas sur le palier. Et gardez les factures dans une pochette : si des piqûres apparaissent dans les semaines qui suivent, la date d’arrivée de chaque meuble servira de fil d’enquête. Pour les assises rembourrées, l’article sur le [canapé](/blog/punaises-de-lit-canape) montre où regarder.',
        ],
      },
      {
        t: 'Mise en ménage : deux literies, deux passés, une seule adresse',
        paras: [
          'Emménager à deux, c’est réunir deux trousseaux, deux bibliothèques et deux histoires d’immeuble. Chacun connaît son propre logement, pas celui de l’autre. L’un n’a jamais eu de bouton ; l’autre se souvient d’une cage d’escalier traitée l’hiver précédent. Il faut se le dire, et cela demande un peu de tact.',
          'Proposez une règle valable pour les deux : **chaque lit est retourné avant le départ**, en présence de l’autre. Vingt minutes par adresse. On choisit ensuite lequel des deux matelas survivra, et l’on se débarrasse du second avant le déménagement. Garder les deux « pour les invités » encombre et crée un couchage que personne ne vérifiera.',
          'Si l’un des logements est atteint, ne fusionnez rien. Le traitement des punaises de lit s’y déroule d’abord, avec ses deux passages, puis les affaires rejoignent l’adresse commune. Un décalage de deux ou trois semaines paraît long quand on a hâte. Il l’est moins que deux mois passés à chercher, dans un appartement plein, lequel des deux canapés a tout déclenché. Prévenez aussi vos bailleurs respectifs, chacun ayant ses propres obligations envers le locataire qui part ou qui reste. Et profitez de cette pause pour trier : les textiles que ni l’un ni l’autre ne mettra n’ont aucune raison de faire le voyage.',
        ],
      },
      {
        t: 'Le bureau à trente centimètres de l’oreiller',
        paras: [
          'Depuis que l’on travaille à domicile, la chambre a gagné une table, un siège à roulettes et une grappe de câbles. L’occupant y reste dix heures assis, puis huit heures couché. Pour une punaise, c’est une présence presque continue. Certaines personnes sont d’ailleurs piquées aux mollets en fin de journée, immobiles devant un écran, rideaux tirés.',
          'Retournez le fauteuil. Le dessous de l’assise, agrafé, noir, plein de plis, constitue un abri que l’on oublie parce qu’on est assis dessus. Regardez aussi la goulotte des câbles, la housse de l’ordinateur, le dos du caisson. **Séparez les deux mondes d’un bon mètre** dès que la pièce le permet, et ne posez jamais la sacoche sur le lit.',
          'Pour l’intervention, les appareils n’ont rien à craindre d’une neige carbonique appliquée avec soin : le jet reste sec et vise le mobilier, pas l’écran. Il faut seulement que tout soit éteint et débranché. Enregistrez vos fichiers, prévoyez une demi-journée hors de la pièce, et prévenez vos collègues d’une absence sans donner la raison si vous préférez. Un salarié n’a pas à se justifier d’un problème domestique. Les cachettes autour du lit sont recensées [dans cet article](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Une chambre des années 1970 passée au crible, minute par minute',
        paras: [
          'Imaginons une pièce de onze mètres carrés aux Marnaudes : une fenêtre à volet roulant, un radiateur, deux prises, un placard à portes coulissantes. Comptez trois quarts d’heure. Les cinq premières minutes vont au lit, coutures puis étiquette. Les dix suivantes au sommier, posé sur la tranche, lattes et angles compris.',
          'Changez ensuite de hauteur. Accroupi, suivez la plinthe depuis la tête de lit, dans les deux sens, jusqu’à rencontrer un angle. **Au-delà de deux mètres sans indice, inutile de continuer** : revenez vers le lit par le haut, en regardant les cadres, le rail du rideau et le dessous du coffre de volet. Les prises se contrôlent courant coupé, sans rien démonter si vous n’êtes pas à l’aise.',
          'Gardez le placard pour la fin. Les vêtements suspendus intéressent peu l’insecte ; la pile de pulls posée au fond, elle, peut l’abriter. Notez chaque trouvaille sur un plan dessiné à la main, avec une croix. Trois croix autour du même mur racontent une infestation locale ; des croix dispersées, une histoire plus ancienne. Envoyez-nous ce croquis avec vos photos. Il ne paie pas de mine, mais il nous fait gagner une bonne partie de la recherche. Le traitement des punaises de lit se règle ensuite sur ce dessin : une zone dense près des croix, un contrôle plus léger ailleurs.',
        ],
      },
      {
        t: 'En copropriété : mettre le sujet à l’ordre du jour sans affoler le hall',
        paras: [
          'Une copropriété réagit bien quand on lui présente un plan, mal quand on lui présente une peur. Avant d’écrire au syndic, réunissez trois éléments : le nombre de logements où quelqu’un se plaint, leur position dans l’escalier, la date du premier signe. Avec cela, le conseil syndical peut décider sans attendre une assemblée générale.',
          'La répartition est simple à expliquer. Chaque lot relève de son propriétaire ; les gaines, les paliers et les caves relèvent de la copropriété. Rien n’empêche toutefois de **réserver une même matinée** pour les trois ou quatre logements concernés. Le technicien ne traverse la résidence qu’une fois, les occupants se coordonnent, et personne ne se demande si le voisin a fait le nécessaire.',
          'L’affiche du hall mérite quelques précautions. Une date, un contact, deux consignes : signaler les piqûres, ne pas sortir de literie sans emballage. Rien sur l’appartement d’origine. Un copropriétaire bailleur, lui, doit informer son locataire et lui laisser le temps de préparer la chambre. Prévoyez aussi une personne relais par étage, qui rappellera l’horaire la veille. Après le second passage, demandez une attestation par lot et classez l’ensemble chez le syndic. Notre page [professionnels](/professionnels) décrit cette organisation, proposée aux syndics et aux gestionnaires.',
        ],
      },
      {
        t: 'Déplacements de travail : la valise du lundi',
        paras: [
          'Avec le RER E et la ligne 11 à portée, bien des Rosnéens partent tôt et reviennent tard, parfois avec une valise à roulettes. Une nuit d’hôtel par semaine, cela fait une cinquantaine de lits inconnus par an. L’Anses classe les voyages parmi les facteurs de risque ; il n’est pas question d’y renoncer, seulement d’acquérir deux ou trois automatismes.',
          'En arrivant dans la chambre, posez le bagage **dans la salle d’eau**, pas sur le lit. Tirez le drap d’un angle, éclairez la couture, regardez derrière la tête de lit. Une minute suffit. Si quelque chose vous déplaît, demandez une autre chambre, si possible à un autre étage. Laissez les vêtements dans la valise fermée plutôt que dans les tiroirs.',
          'Au retour, faites court. La chemise va au linge, les chaussures restent dans l’entrée, la valise s’essuie et se range hors de la chambre. Ceux qui voyagent chaque semaine gagnent à garder une trousse et un pyjama réservés aux déplacements, dans un sac lavable. Et si des boutons apparaissent deux jours après, notez le nom de la ville et la date du séjour. Une infestation repérée à ce stade tient dans un bagage, parfois dans une seule pile de linge. Ce que l’on peut attendre d’un hôtelier dans ce cas est expliqué [dans cet article](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Les punaises sont parties, l’inquiétude pas encore',
        paras: [
          'Le réflexe survit à l’insecte. On se réveille à trois heures, on allume, on inspecte un grain de poussière. Cette vigilance est banale, et elle s’estompe d’elle-même quand on lui donne un cadre. Fixez un jour, par exemple le dimanche, pour regarder la housse. Les six autres soirs, on se couche sans lampe.',
          'Remettez la chambre en état d’être aimée. Rapprochez le tapis, ressortez la couverture, raccrochez les cadres un par un. Un lit entouré de sacs-poubelle entretient l’idée du danger, alors qu’une chambre ordinaire aide à tourner la page. **Une piqûre isolée ne signe pas un retour** : un moustique d’automne ou une laine rêche font la même marque. Attendez d’avoir un second indice, insecte, tache fraîche ou mue, avant de conclure.',
          'Si ce second indice arrive, appelez sans vous sentir coupable. La garantie d’un an existe pour cela, et un doute exprimé tôt se règle vite. Parlez-en aussi à ceux qui dorment avec vous : les enfants, en particulier, ont besoin d’entendre que l’histoire est terminée. Pour savoir à quoi vous attendre semaine après semaine, l’article [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser) donne des repères réalistes.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Rosny-sous-Bois : traitement des punaises de lit, le film en six séquences',
    intro: 'Exemple type : un couple de trentenaires, deux-pièces en location près de Bois-Perrier, un canapé convertible prêté puis récupéré.',
    etapes: [
      { t: 'Samedi, une tache', x: 'Le drap porte deux points bruns. Le couple photographie, ouvre le convertible et trouve une mue. Message envoyé au 07 68 07 72 19.' },
      { t: 'Le devis dans la conversation', x: 'Nous confirmons, posons nos questions, puis chiffrons les deux pièces. Le bailleur reçoit une copie, avec les photos datées.' },
      { t: 'Deux soirées pour se préparer', x: 'Une pour le linge à 60 °C, l’autre pour isoler les livres et dégager les murs. Le canapé reste replié, personne n’y dort.' },
      { t: 'L’intervention', x: 'Le mécanisme du convertible reçoit la neige carbonique pli par pli. La chambre est inspectée à son tour, et la vapeur passe au bas des cloisons.' },
      { t: 'L’attente active', x: 'Pendant dix à quinze jours, on dort normalement et on laisse les plinthes tranquilles. Le second passage clôt cette période en visant les jeunes larves.' },
      { t: 'Un an de recul', x: 'Attestation rangée, housse claire sur le matelas. Le canapé reprend sa place. Au moindre indice sérieux, la garantie s’applique sur simple appel.' },
    ],
  },
  choisir: {
    titre: 'Traitement des punaises de lit : comment choisir votre entreprise à Rosny-sous-Bois',
    intro: 'Vous hésitez entre plusieurs devis ? Posez-les côte à côte et cherchez ces six éléments. Leur absence en dit autant que leur présence.',
    criteres: [
      { t: 'Une identification', x: 'Le mot « punaise de lit » doit s’appuyer sur une photo ou une inspection. Traiter la mauvaise espèce ne sert à rien, et cela arrive avec les anthrènes.' },
      { t: 'Un total lisible', x: 'Deux passages, déplacement, taxes : une société de désinsectisation sérieuse regroupe tout. Nos studios et T1 partent de **290 € TTC**, le reste se calcule sur devis.' },
      { t: 'Une technique nommée', x: 'Neige carbonique, vapeur sèche, insecticide ou association des trois : exigez le nom et la raison. « Un produit spécial » n’est pas une explication.' },
      { t: 'Une qualification', x: 'Tout exterminateur qui emploie des biocides professionnels doit détenir le **Certibiocide**. Le document tient dans un portefeuille.' },
      { t: 'Une disponibilité réelle', x: 'Demandez les créneaux du soir et du week-end, et leur prix. Chez nous, l’urgence du dimanche coûte la même chose que le rendez-vous du mardi.' },
      { t: 'Une suite', x: 'Que se passe-t-il au bout d’un mois ? La réponse tient en deux documents, la garantie d’un an et l’attestation, remis avant de se quitter.' },
    ],
  },
  faq: [
    { q: 'Un matelas neuf peut-il être infesté à la livraison ?', a: 'C’est peu probable si l’emballage d’origine est fermé, mais le trajet compte. Un ancien matelas repris dans le même camion peut contaminer une housse déchirée. Vérifiez le film plastique avant de signer, ouvrez-le dans votre chambre et regardez les coutures. Si l’emballage est percé, faites-le noter sur le bon et prenez une photo.' },
    { q: 'Peut-on être piqué par des punaises de lit en travaillant devant son ordinateur ?', a: 'Oui, si vous restez longtemps immobile dans une pièce sombre et que le siège se trouve près du lit. La nuit reste toutefois son moment préféré. Retournez votre fauteuil de bureau, éclairez les agrafes et les plis du tissu, puis contrôlez le lit. L’un ne va guère sans l’autre quand les deux meubles se touchent.' },
    { q: 'Le syndic peut-il imposer une visite dans mon appartement à Rosny-sous-Bois ?', a: 'Il ne peut pas entrer chez vous de sa propre autorité, mais il peut proposer un contrôle commun, et vous avez tout intérêt à l’accepter. Un logement non vérifié au milieu d’une colonne laisse un doute à tous les autres. La visite reste brève, elle n’engage aucun traitement si rien n’est trouvé.' },
    { q: 'Les ordinateurs et téléviseurs attirent-ils les punaises de lit ?', a: 'Pas en tant que tels : c’est le dormeur qui les intéresse, par sa chaleur et le gaz carbonique qu’il expire. Un appareil posé contre le lit peut néanmoins servir d’abri. Débranchez-le avant la visite et ne pulvérisez rien dessus. Le technicien traite le meuble qui le porte, à sec, sans toucher aux circuits.' },
    { q: 'Est-il normal d’être encore piqué entre les deux passages ?', a: 'Oui, cela peut arriver, car des œufs éclosent en 7 à 15 jours et les jeunes larves cherchent à se nourrir. Leur nombre doit diminuer nettement. Notez les dates, ne changez pas de lit et n’ajoutez aucun produit du commerce. Si les piqûres augmentent au lieu de baisser, prévenez-nous avant la date prévue.' },
    { q: 'Comment transporter ses affaires quand on emménage avec quelqu’un ?', a: 'Lavez le linge à 60 °C, mettez-le dans des sacs neufs fermés et démontez les lits plutôt que de les porter entiers. Chaque carton reçoit le nom de la pièce d’où il vient. Commencez par le logement qui ne présente aucun signe. L’autre attend la fin du traitement, second passage compris, avant de rejoindre l’adresse commune.' },
  ],
}
export default plus
