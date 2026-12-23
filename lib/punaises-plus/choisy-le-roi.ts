import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94022',
  signes: {
    titre: 'Punaises de lit à Choisy-le-Roi : les traces à chercher, du lit superposé à la banquette du salon',
    intro: 'Faites participer la famille : l’un tient la lampe, l’autre soulève, un troisième photographie. À trois, une chambre se contrôle en dix minutes, et personne ne s’imagine des monstres.',
    items: [
      'Elle ressemble à une graine de lin qui aurait des pattes. Dans un appartement de la **dalle**, regardez sous les patins du lit, puis au ras du mur où monte la colonne de chauffage.',
      'Elles se cachent en groupe dans des espaces minuscules. Sur un **lit superposé**, passez un coton-tige dans le tube des barreaux et sous l’embout de l’échelle.',
      'Ovales, blancs, longs d’un millimètre. Le dessous des **banquettes de salon**, en bois brut agrafé, en réunit parfois une rangée entière près d’un pied.',
      'Un nuage de points foncés au bord d’une couture ou autour d’une vis. Marquez-le d’une croix au crayon : vous verrez au contrôle suivant s’il s’est étendu.',
      'Quand un seul enfant de la chambre est marqué, comparez les hauteurs de lit. Celui du bas et celui du haut ne sont pas à la même distance du mur ni du foyer.',
      'Un paquet compact, sombre, qui remue si l’on souffle dessus. Reposez la banquette ou le matelas, **interdisez la pièce aux jeux**, et gardez la photo pour le bailleur.',
    ],
  },
  chiffres: {
    titre: 'Choisy-le-Roi, un parc rajeuni et de grandes familles : neuf chiffres à relier aux punaises de lit',
    intro: 'Entre les deux rives, la commune a bâti, accueilli et densifié. Les données de l’Insee expliquent pourquoi la même intervention ne se prépare pas de la même manière dans une tour, un immeuble récent ou une maison.',
    lignes: [
      { i: 'Logements bâtis de 2006 à 2020', v: '4 655, soit 23,2 %', x: 'Près d’un sur quatre. Peu de fissures, mais des gaines bien rangées qui relient les étages : contrôlez le placard technique.' },
      { i: 'Appartements', v: '17 919, contre 14 527 en 2012', x: 'La ville a grandi en hauteur. Un signalement doit préciser l’étage, la porte et le côté du palier.' },
      { i: 'Personnes seules', v: '8 677 ménages, contre 6 256 en 2012', x: 'Une progression forte. Pour déplacer un lit deux places sans aide, attendez-nous, c’est notre travail.' },
      { i: 'Familles monoparentales', v: '2 836, soit 13,9 %', x: 'Un parent qui dort au salon laisse la chambre aux enfants : le convertible devient alors le lit principal.' },
      { i: 'Enfants de moins de 15 ans', v: '9 051, soit 19,7 %', x: 'Près d’un habitant sur cinq. Leur expliquer l’insecte avec des mots simples évite les cauchemars et les cachotteries.' },
      { i: 'Logements HLM loués vides', v: '6 535, soit 32,4 %', x: 'Près d’un ménage sur trois : la demande passe par le bailleur, et une cage d’escalier peut être vue en une matinée.' },
      { i: 'Trois-pièces', v: '6 494, soit 32,2 %', x: 'Deux chambres, un salon qui se transforme la nuit. Comptez trois zones de couchage, pas deux.' },
      { i: 'Résidence de tourisme', v: '1 adresse, 339 lits', x: 'S’y ajoute un hôtel de 32 chambres. Dans ces lieux, la date de chaque départ aide à remonter la piste.' },
      { i: 'Maisons', v: '3 384, soit 15,5 %', x: 'Le grenier et l’annexe y servent de réserve à matelas. Triez-les avant la prochaine visite de famille.' },
    ],
    note: 'Références : Insee, recensement de 2023 rapproché de celui de 2012, et hébergement touristique au 1er janvier 2026. Ce sont des chiffres d’habitat. Aucune statistique communale ne compte les punaises à Choisy ; pour la situation du pays, voyez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Choisy-le-Roi : six manières d’habiter, six manières de se débarrasser des punaises de lit',
    intro: 'Où dort-on vraiment chez vous ? La réponse change la méthode plus sûrement que l’adresse. Repérez votre cas.',
    lignes: [
      { l: 'Salon à banquettes, grand appartement', risque: 'Dessous des assises, matelas de banquette, tapis', methode: '**Cryogénie** sur toutes les assises, vapeur au sol et aux murs', preparer: 'Numéroter les coussins et retirer les housses lavables' },
      { l: 'Appartement dans une tour de la dalle', risque: 'Colonne de chauffage, gaine, chambre d’angle', methode: 'Protocole **mixte**, logements de la colonne contrôlés', preparer: 'Donner la liste des étages où quelqu’un se plaint' },
      { l: 'Trois-pièces récent, parent au salon', risque: 'Convertible ouvert chaque nuit, chambre des enfants', methode: 'Froid sur les couchages, contrôle du placard technique', preparer: 'Laisser le convertible déplié pour la visite' },
      { l: 'Chambre adaptée à un fauteuil roulant', risque: 'Coussin d’assise, lève-personne, lit électrique', methode: 'Froid et vapeur, sans insecticide sur le matériel', preparer: 'Prévoir une assise de remplacement contrôlée' },
      { l: 'Maison ancienne près des quais', risque: 'Escalier, plancher, matelas de grenier', methode: 'Vapeur lente sur les bois, traitement des lits actifs', preparer: 'Ne rien faire descendre du grenier' },
      { l: 'Studio meublé côté gare', risque: 'Lit fourni, étagère murale, colis en attente', methode: 'Froid et vapeur, une pièce, deux passages', preparer: 'Ouvrir les colis sur la table et jeter les cartons' },
    ],
    fin: 'Studio ou T1, le premier prix est de 290 € TTC, deux passages compris. Si plusieurs pièces servent de chambre, dites-le : le devis gratuit portera sur les couchages réels et non sur le nom des pièces. Voir [les tarifs expliqués](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Choisy-le-Roi : le guide des maisons pleines, des salons qui se déplient et des colis sur le palier',
    intro: 'Quand un logement sert à recevoir, travailler, jouer et dormir, les conseils tout faits tombent à plat. En voici sept pensés pour des intérieurs très occupés, avec des enfants, des voisins et peu de place.',
    blocs: [
      {
        t: 'Le salon à banquettes : vingt mètres de tissu à surveiller',
        paras: [
          'Des assises basses qui courent le long des murs, des matelas fermes, des coussins alignés, un grand tapis. On y mange, on y discute, et le soir venu deux cousins s’y endorment. C’est un salon magnifique et, pour une punaise, un très long lit. L’avantage, c’est que **tout se démonte par éléments** : on peut donc contrôler morceau par morceau.',
          'Numérotez les coussins au dos avec un bout d’adhésif, de gauche à droite. Soulevez chaque matelas de banquette, regardez le bois en dessous, puis le mur derrière le dossier. Un indice au numéro quatre et rien ailleurs ? Vous venez de localiser le foyer. Remettez l’élément en place, sans l’emporter dans une autre pièce, et photographiez-le avec son numéro. Les traversins, fermés par une simple couture, méritent le même soin que les grands matelas.',
          'Pour l’entretien, faites tourner les housses : un tiers par semaine en machine à 60 °C, si l’étiquette le permet. Le tapis se roule du centre vers le mur pour inspecter sa bordure. Pour un traitement des punaises de lit, prévoyez la pièce entière en une séance. La neige carbonique convient à ces grandes surfaces rembourrées, car elle ne les mouille pas ; vous pouvez vous y asseoir de nouveau peu après.',
        ],
      },
      {
        t: 'Le parent au salon : quand le canapé est le vrai lit',
        paras: [
          'Vous avez laissé la chambre aux enfants et vous dépliez le convertible chaque soir. Le jour, il redevient canapé, et tout le monde s’y installe. Ce meuble travaille vingt-quatre heures sur vingt-quatre, sans jamais respirer. Quand on vous demande combien de chambres sont touchées, répondez : **le salon en fait partie**.',
          'Donnez-lui les égards d’un lit. Un drap housse clair, changé chaque semaine. Un tour de lampe sur la charnière et le sommier métallique, dossier basculé. Une caisse à couvercle pour ranger la couette pendant la journée, au lieu de la glisser derrière l’accoudoir. Décalez-le du mur de la largeur d’un poing, cela suffit pour voir et pour aspirer. Les télécommandes, jouets et miettes tombés dans le mécanisme se retirent à cette occasion.',
          'Si vous êtes piqué et pas les enfants, ne changez pas les places. L’idée de prendre leur chambre et de les coucher au salon semble bienveillante ; elle mettrait deux petits dans la zone active et vous, porteur d’un oreiller suspect, dans la zone calme. Restez où vous êtes jusqu’à la visite. Notre page [canapé et punaises de lit](/blog/punaises-de-lit-canape) montre comment ouvrir les principaux modèles.',
        ],
      },
      {
        t: 'Expliquer l’insecte aux enfants, sans leur voler le sommeil',
        paras: [
          'Ils ont entendu le mot, ils ont vu votre tête. Si vous ne dites rien, ils inventeront pire. Choisissez un moment de jour, une [photo de l’insecte](/blog/punaise-de-lit-a-quoi-ca-ressemble) prête sur le téléphone, et asseyez-vous sur leur lit. « C’est une petite bête, plus petite que ton ongle. Elle ne saute pas, ne vole pas et **ne donne pas de maladie connue**. Un spécialiste va venir, et il reviendra une deuxième fois. »',
          'Confiez-leur une mission à leur mesure. Le grand tient le carnet, la petite compte les peluches qui partent au congélateur et note la date de leur retour. Deux doudous lavés restent au lit. Évitez les jeux de chasse à la lampe juste avant le coucher, qui excitent et inquiètent ; gardez l’inspection pour le samedi matin.',
          'Préparez aussi la cour de récréation. Un enfant n’a pas à cacher ce qui se passe, mais il peut répondre : « on a des bêtes, on les fait partir ». Prévenez la maîtresse si une nuitée ou une sortie approche. Et s’il se réveille en pleurs, ne l’emmenez pas dans votre lit pour la nuit ; restez un moment dans le sien. Le calme est contagieux, lui aussi, et la routine du soir vaut tous les discours.',
        ],
      },
      {
        t: 'Fauteuil roulant, coussin anti-escarres, lève-personne : le matériel que l’on oublie',
        paras: [
          'Une personne qui se déplace en fauteuil y passe la journée, dort dans un lit électrique et utilise une sangle de transfert. Voilà trois supports textiles en contact direct avec elle, et trois objets que l’on n’inspecte pas, par gêne ou par manque de temps. Commencez par **le coussin d’assise** : retirez sa housse, regardez la fermeture et le dessous.',
          'Vérifiez ensuite les poches du dossier, les accoudoirs rembourrés, la gaine des câbles du lit. Lavez les housses de rechange à 60 °C si le fabricant l’accepte, et alternez-les. Ne pulvérisez rien sur ce matériel : un produit resté au contact de la peau toute une journée n’est pas une option. Le fournisseur vous dira quels éléments se démontent, et s’il peut prêter un coussin de rechange pendant quelques jours.',
          'Quand vous nous écrivez, décrivez la situation avec précision : transferts, horaires de l’auxiliaire, présence d’un appareil respiratoire. Nous réglons l’ordre de travail en conséquence, le fauteuil d’abord ou le lit d’abord, pour que la personne ne reste jamais sans assise. L’entrée doit être dégagée, le reste, armoires comprises, peut attendre notre avis.',
        ],
      },
      {
        t: 'Un voisin refuse d’ouvrir : avancer quand même',
        paras: [
          'Trois appartements ont dit oui, le quatrième ne répond pas. Peur du produit, honte, travail de nuit, langue mal comprise : les raisons varient, et la colère n’en règle aucune. Glissez un deuxième mot, plus court, avec la date, la durée et une phrase rassurante : « visite de contrôle, rien ne sera jeté ». Proposez **un autre horaire**, y compris le samedi, et laissez un numéro où vous joindre.',
          'Transmettez l’information au gestionnaire plutôt que de tambouriner. C’est lui qui dispose des moyens d’organiser l’accès et de rappeler les obligations de chacun, bail ou règlement de copropriété en main. De votre côté, conservez la trace de vos démarches : un courrier daté vaut mieux que dix discussions dans l’ascenseur. Un voisin de confiance, qui parle la même langue ou connaît la famille, réussit parfois là où une lettre échoue.',
          'En attendant, le traitement des punaises de lit prévu chez vous garde tout son sens. Le technicien soigne particulièrement la cloison commune, le pourtour des tuyaux et les prises, puis vérifie ces points au second passage. Vous pouvez aussi garder une housse intégrale et un drap clair, afin de repérer tôt une nouvelle arrivée. Pour comprendre ces retours, lisez [pourquoi les punaises reviennent](/blog/punaises-de-lit-reviennent-apres-traitement).',
        ],
      },
      {
        t: 'Colis, retours et essayages : la garde-robe par correspondance',
        paras: [
          'Un carton par jour sur le palier, trois robes essayées, deux renvoyées. L’emballage neuf inquiète rarement, et il a raison : le risque d’y trouver une punaise reste faible. La vigilance porte plutôt sur les vêtements **de seconde main**, envoyés par un particulier depuis sa chambre, dans un sachet réutilisé.',
          'Ouvrez les colis debout, sur une table claire, loin du lit et du canapé. Regardez les coutures épaisses, le col, la doublure, puis lancez une machine avant l’essayage quand le vendeur est un particulier ([laver sans abîmer](/blog/traiter-vetements-punaises-de-lit)). Aplatissez aussitôt les cartons et descendez-les : leurs cannelures n’ont pas à séjourner dans une chambre. Une paire de baskets s’inspecte semelle retirée, un sac à main poche par poche.',
          'La règle vaut dans l’autre sens. Si votre logement est en traitement, suspendez vos ventes et vos retours. Un pull expédié à l’autre bout de la France pourrait installer le problème chez quelqu’un qui ne comprendra jamais d’où il vient. Reprenez après le second passage du technicien, une fois vos draps restés propres plusieurs semaines. Votre note de vendeur s’en remettra.',
        ],
      },
      {
        t: 'Le matelas gonflable du samedi soir, ce faux ami',
        paras: [
          'Il sort du placard, on le gonfle entre la table et la télévision, on le range à la hâte le dimanche. Sa matière plastique n’offre guère de prises à l’insecte, et c’est son atout. Le reste de l’installation en offre : la couverture de voiture posée dessus, l’oreiller de secours, la **pompe dans son sac en tissu**, le coin de tapis où il repose.',
          'Préparez une boîte unique, marquée « invités ». Dedans, un drap, une taie, une couette fine et la pompe. Après chaque départ, tout passe au lavage et revient dans la boîte fermée. Essuyez le matelas et séchez-le avant de le plier : le revers floqué retient cheveux et poussières, et un regard à la valve ne coûte rien. Évitez de le stocker sous un lit : c’est la première place où l’on oublie de regarder.',
          'Votre invité vous annonce au petit déjeuner qu’il a « des petites bêtes chez lui » ? Restez aimable, proposez-lui un sac pour ses affaires et lavez le couchage sans tarder. Surveillez le coin où il a dormi pendant quelques semaines, sans oublier la plinthe et le bas du rideau. Un traitement des punaises de lit ne se décide pas sur une inquiétude ; il se décide sur un insecte ou une tache, que nous pouvons confirmer à partir d’une photo.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un grand salon de Choisy-le-Roi : six dates sur le calendrier familial',
    intro: 'Situation type : cinq personnes, un quatre-pièces au neuvième étage, un salon à banquettes où dorment les visiteurs. Une cousine est restée une semaine, les premiers boutons ont suivi.',
    etapes: [
      { t: 'Le soir où l’on comprend', x: 'Le coussin numéro six porte des points noirs. Une photo part sur WhatsApp, une autre au bailleur, avec le numéro de porte.' },
      { t: 'Le lendemain', x: 'Nous confirmons et chiffrons par écrit, sans frais. Le bailleur interroge les étages voisins et valide le devis.' },
      { t: 'La semaine de préparation', x: 'Un tiers des housses par machine, sacs fermés, tapis roulé. Les enfants gèrent le registre des peluches.' },
      { t: 'La première visite', x: 'Banquettes, lits et matelas d’appoint passent au froid. Les murs sont suivis à la vapeur, et le pourtour de la colonne reçoit un insecticide.' },
      { t: 'La seconde visite', x: 'Elle intervient dix à quinze jours plus tard. Chaque coussin est revu dans l’ordre des numéros, ainsi que les deux chambres.' },
      { t: 'Les mois d’après', x: 'Les invités reviennent, avec la boîte qui leur est réservée. L’attestation est au dossier, la garantie d’un an protège les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Choisy-le-Roi : quelle entreprise sait travailler dans un logement plein de vie ?',
    intro: 'Un appartement occupé par cinq personnes n’est pas un local vide. Avant de choisir une société de désinsectisation, vérifiez qu’elle s’intéresse aussi à votre organisation.',
    criteres: [
      { t: 'Elle demande qui dort où', x: 'Banquette, convertible, lit du haut : la réponse détermine le temps nécessaire. Sans cette question, le devis sera faux.' },
      { t: 'Elle donne une liste réaliste', x: 'Une préparation tenable avec trois enfants et une seule machine. Demandez ce qui est obligatoire et ce qui ne l’est pas.' },
      { t: 'Elle affiche la couleur', x: 'Le traitement des punaises de lit débute à **290 € TTC** pour un studio ou un T1, retour compris. Pour une famille, un devis gratuit et un seul total.' },
      { t: 'Elle ménage les personnes fragiles', x: 'Bébé, malade, personne handicapée : l’exterminateur explique ce qu’il utilisera dans leur chambre, et ce qu’il n’utilisera pas.' },
      { t: 'Elle prouve son habilitation', x: 'Le Certibiocide se vérifie en quelques secondes. Il doit être en cours de validité et porter le nom de celui qui sonne à votre porte.' },
      { t: 'Elle s’engage après son départ', x: 'Deux passages, une garantie d’un an, une attestation par logement. Gardez-les avec la quittance de loyer ou l’acte d’achat.' },
    ],
  },
  faq: [
    { q: 'Comment traiter un salon à banquettes contre les punaises de lit ?', a: 'En une seule fois et dans son ensemble. Les matelas de banquette, les dossiers et les coussins sont passés au froid, puis les socles en bois et les murs à la vapeur sèche. Numérotez les éléments pour les remettre dans le bon ordre. Les housses lavables partent à 60 °C, et le tapis est contrôlé sur son revers.' },
    { q: 'Que dire à un enfant qui a peur des punaises de lit ?', a: 'La vérité, en phrases courtes : c’est une petite bête, elle pique, elle ne transmet pas de maladie connue, et quelqu’un vient la faire partir. Montrez-lui une image de jour, confiez-lui une tâche et gardez ses habitudes du soir. Laissez-le dormir dans son lit, avec un doudou lavé, en restant un peu près de lui.' },
    { q: 'Peut-on recevoir des punaises de lit dans un colis à Choisy-le-Roi ?', a: 'Le risque existe surtout avec des vêtements ou des textiles d’occasion envoyés par un particulier. Ouvrez-les sur une table, regardez les coutures et lavez-les avant de les porter. Le carton part au recyclage dans la foulée. Pour un article neuf emballé d’origine, une vérification rapide de l’emballage suffit.' },
    { q: 'Mon voisin choisyen refuse le traitement : le mien est-il inutile ?', a: 'Non. Votre logement est débarrassé de sa colonie, et les passages du mur commun sont traités avec un soin particulier. Signalez le refus au bailleur ou au syndic, qui organisera l’accès. Gardez une housse claire sur le matelas pour repérer vite un nouvel insecte ; la garantie d’un an s’applique aux pièces traitées.' },
    { q: 'Un matelas gonflable protège-t-il des punaises de lit ?', a: 'Seulement en partie. Sa surface lisse leur donne peu d’abris, mais les draps, l’oreiller et le tapis voisin en offrent. Un insecte peut y grimper pour atteindre le dormeur. Il convient pour un invité d’un soir, avec du linge lavé après usage. Il ne remplace pas un lit traité et ne doit pas servir à fuir sa chambre.' },
    { q: 'Que faire en urgence pour une personne en fauteuil roulant piquée chaque nuit ?', a: 'Appelez le 07 68 07 72 19 et décrivez son équipement, nous adaptons la visite. En attendant, lavez les housses du coussin et du lit selon la notice, éloignez le lit du mur et prévenez l’auxiliaire de vie. N’appliquez aucun produit sur l’assise. Le jour prévu, une solution de remplacement évite de l’immobiliser.' },
  ],
}
export default plus
