import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75113',
  signes: {
    titre: 'Punaises de lit dans le 13e : ce que l’on voit au vingtième étage comme au rez-de-chaussée',
    intro: 'Une punaise ne connaît pas l’altitude : elle prend l’ascenseur dans un cabas. Que vous viviez dans une tour, en résidence étudiante ou sur la Butte, les six indices restent les mêmes. Seules les cachettes changent.',
    items: [
      'Deux gestes la distinguent d’une petite blatte : elle ne saute pas, et elle marche sans hâte. Dans une chambre des **Olympiades**, déplacez d’abord la table de nuit collée au béton.',
      'Couleur de thé clair, abdomen marqué d’un point sombre quand elles viennent de manger. Sur un lit gigogne, ouvrez le tiroir du bas : elles aiment cette pénombre jamais dérangée.',
      'Un coup d’éponge ne les décolle pas. Ils se cachent dans la couture d’un surmatelas, sous un autocollant d’enfant, au creux d’une cheville de plastique.',
      'Des virgules et des points, d’un brun presque noir. Dans une chambre d’étudiant de **Tolbiac**, observez le liseré du matelas côté mur, puis le panneau d’affichage en liège.',
      'Elles démangent, mais n’accusent personne : la gale et l’allergie leur ressemblent. L’insecte ne transmet pas de maladie connue, selon l’Anses.',
      'Voilà ce que cachait un simple pied de lit creux. Dans un logement où l’on dort à cinq, chaque couchage doit être ouvert le même jour, même celui qui paraît indemne.',
    ],
  },
  chiffres: {
    titre: 'Paris 13e, un arrondissement qui grandit : l’habitat chiffré face aux punaises de lit',
    intro: 'Le 13e construit encore, loge ses étudiants, garde ses locataires pendant des décennies. Trois rythmes cohabitent dans un même quartier. Neuf mesures de l’Insee aident à savoir lequel est le vôtre.',
    lignes: [
      { i: 'Locataires d’un HLM', v: '31 073 ménages, soit 33,2 %', x: 'Un ménage sur trois passe par son bailleur social : le premier réflexe est un message écrit, pas un aérosol.' },
      { i: 'Ancienneté de ces locataires', v: '18,8 ans en moyenne', x: 'On connaît ses voisins depuis l’école des enfants. Cette confiance aide à organiser un contrôle de palier.' },
      { i: 'Logements construits de 1971 à 1990', v: '30 412, soit 32,6 %', x: 'La grande époque des tours et des dalles. Les réseaux verticaux y sont longs, il faut raisonner en colonne.' },
      { i: 'Logements construits de 2006 à 2020', v: '5 687, soit 6,1 %', x: 'Des murs neufs, des meubles qui ne le sont pas toujours. L’insecte arrive avec le lit, pas avec le béton.' },
      { i: 'Habitants de 15 à 24 ans', v: '28 053, soit 15,5 %', x: 'Chambres, stages, retours chez les parents : le même sac dort dans trois lits au cours d’une année.' },
      { i: 'Logements d’une pièce', v: '20 892 en 2023, contre 18 167 en 2012', x: 'Leur nombre augmente. Une surface réduite facilite l’inspection, à condition de ne rien empiler contre le matelas.' },
      { i: 'Familles monoparentales', v: '10 358, soit 11,1 % des ménages', x: 'Un seul adulte pour tout préparer : nous fixons des priorités au lieu de dresser une longue liste.' },
      { i: 'Maisons', v: '1 361, soit 1,3 % des logements', x: 'Une rareté parisienne, sur la Butte notamment. Escalier, combles et couloir allongent le parcours de contrôle.' },
      { i: 'Auberges de jeunesse et centres sportifs', v: '2 établissements, 528 places', x: 'Groupes, sacs identiques, départs à l’aube : l’étiquette sur chaque bagage évite les échanges malheureux.' },
    ],
    note: 'Origine : Insee, recensement 2023 et capacités d’accueil au 1er janvier 2026. Ces effectifs parlent de logements, d’âges et de baux ; ils ne recensent aucune infestation. Les résultats de l’Anses sont commentés dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'De la tour à la maison de la Butte : six réponses aux punaises de lit dans Paris 13e',
    intro: 'Le béton arrête l’insecte, les passages qu’on y a percés le guident. Dans une maison, c’est l’escalier qui joue ce rôle. La méthode part donc du bâtiment autant que du lit.',
    lignes: [
      { l: 'Quatre-pièces en étage élevé, dalle des Olympiades', risque: 'Lits d’enfants superposés, pied de cloison, colonne technique', methode: 'Protocole **mixte** dans toutes les chambres, le même jour', preparer: 'Regrouper le linge par personne, prévenir la loge' },
      { l: 'Chambre en résidence universitaire', risque: 'Matelas plastifié, bureau fixé, tableau de liège', methode: '**Cryogénie**, sans humidité près des cours et de l’ordinateur', preparer: 'Avertir l’accueil, libérer le mur du lit' },
      { l: 'Maison étroite sur la Butte-aux-Cailles', risque: 'Marches creuses, chambre mansardée, lit d’appoint', methode: '**Vapeur sèche** du bas vers le haut, froid sur les literies', preparer: 'Dégager l’escalier et les bords de chaque tapis' },
      { l: 'Appartement livré récemment, Paris Rive Gauche', risque: 'Tête de lit intégrée, volets roulants, placard sur mesure', methode: 'Neige carbonique dans les jonctions, contrôle du coffre de volet', preparer: 'Retrouver le plan des gaines remis à la livraison' },
      { l: 'Logement social vers Kellermann', risque: 'Canapé-lit quotidien, séparation en rideau, couettes stockées', methode: 'Traitement des deux espaces de sommeil et des tissus', preparer: 'Joindre au courrier deux photos datées' },
      { l: 'Chambre louée chez l’habitant', risque: 'Meubles du propriétaire, couloir commun, salle d’eau partagée', methode: 'Contrôle des deux chambres, traitement de celle qui est atteinte', preparer: 'S’accorder sur une date où chacun peut ouvrir' },
    ],
    fin: 'Une chambre d’étudiant, un studio ou un T1 : le prix commence à 290 € TTC, deux passages compris. Pour le traitement des punaises de lit dans un logement familial, nous préférons voir les pièces : l’estimation est gratuite et se fait sur quelques images. Pour comprendre ce qui pèse dans le calcul, parcourez la [grille tarifaire](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Le guide du 13e contre les punaises de lit : ascenseurs, chambres d’étudiants et maisons étroites',
    intro: 'Une tour ne se vit pas comme une ruelle pavée. Voici sept conseils taillés pour les adresses de l’arrondissement, du hall commun au bagage de juin.',
    blocs: [
      {
        t: 'Dans une tour, l’ascenseur est la rue du village',
        paras: [
          'Des dizaines de familles empruntent la même cabine. On y croise un chariot de courses, un matelas debout, un aquarium. L’insecte n’habite pas là : ni lit, ni dormeur, une paroi lisse. Mais un sommier traîné du quinzième au hall frotte le sol et peut laisser derrière lui un adulte tombé de la toile, qui cherchera aussitôt une porte.',
          'Avant de descendre une literie, **emballez-la dans la chambre**, pas sur le palier. Deux housses de déménagement, du ruban sur chaque ouverture, une feuille indiquant « punaises, ne pas récupérer ». Demandez à la loge le jour des encombrants et l’endroit exact du dépôt. Un matelas oublié trois jours près du local poubelle trouve preneur, et repart pour un autre étage.',
          'Dans l’autre sens, tout objet qui monte mérite la même rigueur. Le meuble repéré au rez-de-dalle s’examine en bas, sous l’éclairage du hall, jamais dans l’entrée de l’appartement. Prenez une photo du dessous, des tiroirs retournés, des trous de vis. S’il reste une hésitation, laissez-le. Vous éviterez à toute une colonne de logements un épisode dont personne ne connaîtra jamais le point de départ, et à votre famille deux semaines de lessives. Les chaises en métal et les étagères en verre posent, elles, bien moins de questions.',
        ],
      },
      {
        t: 'Trois générations, cinq couchages : établir la carte des nuits',
        paras: [
          'Une grand-mère dans la petite chambre, deux enfants en gigogne, les parents dans le séjour. Dans ces foyers, demander « quelle chambre est touchée ? » n’a guère de sens. La bonne question est plutôt : qui a dormi où, ces trente dernières nuits ? Un enfant qui rejoint l’aînée après un cauchemar crée un trajet que l’insecte suivra.',
          'Prenez une feuille, tracez les pièces et inscrivez un prénom par couchage, avec les siestes. Ajoutez une croix là où quelqu’un se gratte. La carte révèle en un instant la place à examiner d’abord. Elle permet aussi de **répartir les tâches** : un adulte trie le linge de sa zone, un adolescent photographie, la grand-mère garde son fauteuil et raconte depuis quand elle dort mal.',
          'Le jour venu, tout se traite d’un seul tenant. Laisser une pièce pour plus tard, parce que le petit dort ou que l’oncle rentre tard, donne à la colonie un refuge. Un traitement des punaises de lit mené ainsi dure plus longtemps, mais il n’a pas à recommencer. Pour organiser les lessives sans tout laver, appuyez-vous sur la [liste de préparation](/blog/preparer-logement-traitement-punaises-de-lit) et suivez la carte, du plus atteint vers le moins suspect.',
        ],
      },
      {
        t: 'Étudiant, stagiaire, saisonnier : l’année aux quatre lits',
        paras: [
          'Septembre en résidence, Noël chez les parents, février en stage à Lyon, juin sur le canapé d’un cousin. Une année universitaire use un sac et quatre matelas. À chaque étape, on déballe vite et l’on dort aussitôt. Ralentissez une seule fois, à l’arrivée : le sac reste dans la douche ou sur la chaise pendant que vous éclairez le lit.',
          'Le retour chez les parents est le moment sensible. La couette de résidence retrouve la chambre d’adolescent, inoccupée depuis des mois, et personne n’y repense. Prévoyez une halte dans la buanderie : tout le textile en machine à 60 °C, les classeurs contrôlés à la spirale, l’ordinateur essuyé. **Une chambre d’étudiant se vide en deux heures**, un pavillon familial infesté demande bien davantage.',
          'Un doute la semaine des partiels ? Ne passez pas la nuit à retourner la pièce. Photographiez, prévenez l’accueil de la résidence, demandez un rendez-vous. Le lendemain, vous rédigerez votre copie l’esprit plus léger ; l’insecte, lui, ne bougera pas de son liseré. Si vous louez à un particulier, un courrier électronique avec les images suffit pour commencer. Notre page sur les [premiers signes](/blog/comment-savoir-si-on-a-des-punaises-de-lit) vous aidera à le rédiger avec des mots précis.',
        ],
      },
      {
        t: 'Quand l’immeuble parle plusieurs langues',
        paras: [
          'Dans un grand ensemble, une affiche en français administratif ne touche qu’une partie des portes. « Traitement curatif des ectoparasites » n’évoque rien à personne. Le résultat est connu : des logements fermés le jour de la visite, des bombes vaporisées la veille, un second rendez-vous à organiser pour rien.',
          'Un bon affichage tient en dessins. Un insecte à sa taille réelle, un lit, un thermomètre à 60 °C, une horloge, un aérosol barré. Ajoutez la date en chiffres et, si des voisins veulent aider, une traduction relue par quelqu’un qui parle vraiment la langue. **La gardienne et les parents d’élèves** sont de meilleurs relais qu’un courrier recommandé, parce qu’on leur pose des questions.',
          'Soignez aussi ce que l’on ne dit pas. Aucun nom, aucun étage montré du doigt, aucune allusion à la cuisine ou au mode de vie. L’insecte se nourrit de sang, dans une chambre impeccable comme ailleurs. Pour ceux qui craignent la facture, une phrase rassure tout l’immeuble : en location, le propriétaire doit un logement exempt de nuisibles. Le numéro 0806 706 806 complète utilement l’affiche.',
        ],
      },
      {
        t: 'Neuf ne veut pas dire vierge : la première année à Paris Rive Gauche',
        paras: [
          'On vous remet des clés, une odeur de peinture et une pile de notices. Le logement n’a jamais été habité, il n’a donc pas d’ancien occupant à vous léguer. Tout ce qui entrera viendra de vous, de vos visiteurs ou d’un voisin fraîchement installé, lui aussi avec ses cartons. Une résidence entière emménage parfois en quelques semaines.',
          'Profitez de cette page blanche. Placez le lit avant la bibliothèque, laissez un couloir de lumière entre le sommier et la cloison, notez où passent les gaines avant de fixer la tête de lit. Prenez aussi une série de photos des murs nus : elles diront plus tard où chercher. Un cordon de mastic à la jonction du sol et de la plinthe, posé quand la pièce est vide, supprime d’un trait la cachette la plus banale. Faites valider les percements : **un joint coupe-feu ne se bouche pas n’importe comment**.',
          'Côté meubles, le neuf livré sous plastique ne pose guère de problème. Le lit de l’ancien logement, si. Vous l’avez aimé, il a dix ans, il revient de deux locations : regardez-le en entier avant qu’il ne franchisse le seuil. Une [housse intégrale](/blog/housse-anti-punaises-de-lit) blanche, posée dès le premier soir, fera ensuite office de témoin permanent.',
        ],
      },
      {
        t: 'Attendre la réponse du bailleur sans rester les bras croisés',
        paras: [
          'Un tiers des ménages du 13e loge en HLM. Entre votre signalement et la visite, quelques jours passent. Ce délai se met à profit, à condition de ne rien disperser. Ouvrez un carnet : date, pièce, ce qui a été vu, photo prise. Trois lignes par jour. Ce journal vaut preuve de votre bonne foi et guide le technicien dès son arrivée.',
          'Dans la chambre, faites le vide sous le lit et autour, sans transférer le contenu ailleurs. Aspirez les coutures avec un embout étroit, puis **jetez aussitôt le sac fermé** dans le conteneur extérieur. Lavez les draps à 60 °C, puis remettez un jeu clair et uni, sur lequel une trace nouvelle se verra tout de suite. Continuez de dormir au même endroit : l’insecte suit son dormeur, et une nuit dans le séjour ouvre un second front.',
          'Ce que l’on évite : la poudre répandue sur le matelas, l’alcool, le vinaigre, l’essence d’on ne sait quelle plante. Ces essais font bouger la colonie et compliquent le traitement des punaises de lit qui suivra. Si les relances restent sans effet, envoyez une lettre recommandée et joignez le journal. Les particularités du parc social sont expliquées dans [ce dossier HLM](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Une maison sur la Butte : des mètres carrés à la verticale',
        paras: [
          'Une pièce par niveau, un escalier raide, une chambre sous le toit et parfois une autre louée à un étudiant. Ces maisons se comptent en petit nombre, 1 361 dans l’arrondissement, et elles déjouent les habitudes parisiennes. Un traitement des punaises de lit s’y organise par niveau. Il n’y a pas de voisin de palier, mais des allées et venues d’un étage à l’autre, linge sur le bras.',
          'L’escalier mérite un soin particulier. Il relie les dormeurs, il reçoit la panière, on s’y assoit pour enfiler ses chaussures. Regardez la jonction entre marche et contremarche, le tapis tendu, la baguette de laiton. Pendant un doute, le linge descend **dans un sac noué**, jamais en brassée. Une seule couverture secouée au-dessus de la rampe suffit à semer sur trois niveaux.',
          'Si vous hébergez un locataire, fixez les règles ensemble dès le premier jour : chacun signale ce qu’il voit, aucune chambre n’est traitée en cachette, les deux portes s’ouvrent à la visite. Les parquets anciens se travaillent à la vapeur sèche, la literie au froid. Pour le reste, la maison garde ses qualités : on peut y isoler une pièce, y étaler la préparation et vérifier tranquillement, niveau après niveau.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Paris 13e : le suivi d’un quatre-pièces en tour, du signalement à la fin',
    intro: 'L’exemple choisi : une famille de cinq personnes au douzième étage, locataire du parc social, avec trois chambres et un fils qui rentre de résidence universitaire.',
    etapes: [
      { t: 'Le signalement', x: 'Le fils reconnaît l’insecte et envoie deux vues au bailleur, puis à notre numéro. Chacun a la même information, écrite et datée.' },
      { t: 'La proposition', x: 'Notre devis gratuit distingue les trois chambres et le séjour. Le bailleur valide, le prix est connu avant toute visite.' },
      { t: 'La carte et les sacs', x: 'La famille note qui dort où. Le linge de chaque lit suit son propre sac, lavé à 60 °C, rendu à la bonne personne.' },
      { t: 'La grande matinée', x: 'Toutes les pièces à dormir y passent, l’une après l’autre, portes closes. Le palier et les étages contigus sont signalés au bailleur.' },
      { t: 'Le contrôle', x: 'Il a lieu dix à quinze jours plus tard. Lits gigognes ouverts, tiroirs retournés, larves traitées ; un dernier regard au sac du fils.' },
      { t: 'La vie reprend', x: 'Attestation remise, housses en place. Pendant douze mois, une trace dans une pièce traitée relance une visite au titre de la garantie.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Paris 13e : la liste à cocher avant de signer',
    intro: 'Locataire d’une tour, étudiant ou propriétaire sur la Butte, vous avez droit aux mêmes réponses. Cochez ces six cases avec votre interlocuteur au bout du fil.',
    criteres: [
      { t: 'Le devis distingue les pièces', x: 'Combien de chambres, quel traitement, quel total ? La ligne la plus basse chez nous est de **290 € TTC**, pour un studio, un T1 ou une chambre.' },
      { t: 'Le technicien connaît l’habitat en hauteur', x: 'Il vous parle de colonnes, de paliers, d’accès aux gaines. Une société de désinsectisation sérieuse raisonne au-delà de votre porte.' },
      { t: 'Le certificat est montré sans détour', x: 'Certibiocide au nom du technicien, valide à la date de la visite. L’exterminateur le présente avant d’ouvrir sa mallette.' },
      { t: 'Les consignes sont compréhensibles', x: 'Une page, des phrases courtes, des quantités réalistes. Si personne chez vous ne comprend la préparation, elle sera mal faite.' },
      { t: 'Les deux visites sont datées', x: 'La seconde doit figurer sur le même document que la première, avec un intervalle de dix à quinze jours.' },
      { t: 'La suite est écrite', x: 'Garantie d’un an sur les pièces traitées et **attestation** pour le bailleur, la résidence ou l’assurance de l’étudiant.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles vivre dans un ascenseur ou un hall de tour ?', a: 'Non, pas durablement. Il n’y a ni couchage ni dormeur immobile. Un insecte peut y tomber d’un meuble ou d’un sac, puis chercher à rejoindre une chambre. Pour réduire ce passage, emballez toute literie avant de quitter votre logement et ne stockez rien dans les parties communes, même une seule nuit.' },
    { q: 'Mon fils rentre de sa résidence du 13e pour l’été : comment accueillir ses affaires ?', a: 'Videz les sacs dans la salle de bains ou le garage, puis lavez les textiles à 60 °C. Les livres se feuillettent, les appareils se contrôlent à la lampe. Attendez ce tri avant de refaire son lit. S’il a signalé des piqûres, gardez la couette fermée dans son sac et envoyez-nous une photo du matelas quitté.' },
    { q: 'Un appartement neuf de Paris Rive Gauche peut-il avoir des punaises de lit ?', a: 'Oui, dès qu’il est habité. L’insecte arrive dans un meuble, une valise ou depuis un logement voisin. L’âge du bâtiment ne protège pas, mais les finitions récentes facilitent la recherche. Contrôlez la literie avant l’emménagement, gardez le lit accessible sur trois côtés et avertissez le syndic si plusieurs voisins signalent des traces.' },
    { q: 'Peut-on dormir sur un matelas posé au sol pour les éviter ?', a: 'Non, cela leur simplifie la tâche. Au ras du parquet, elles n’ont ni pied de lit à grimper ni distance à franchir. Conservez plutôt votre cadre, éloignez-le des murs et ne laissez pas traîner la couette. Un matelas au sol prend aussi l’humidité et devient plus difficile à inspecter par-dessous.' },
    { q: 'Que risque-t-on à vaporiser du vinaigre ou de l’alcool sur le lit ?', a: 'L’alcool peut prendre feu et le vinaigre ne règle rien. Au mieux, vous touchez deux insectes visibles, pendant que les autres se déplacent. Les œufs restent collés à leur support. Aspirez les coutures, lavez le linge à 60 °C et laissez le reste en l’état : le technicien retrouvera plus facilement le foyer.' },
    { q: 'Quand parler d’urgence pour des punaises de lit en résidence étudiante ?', a: 'Quand plusieurs chambres d’un même couloir se plaignent, quand un résident ne dort plus ou lorsqu’un nouveau venu doit s’installer dans la pièce. Le gestionnaire doit alors être averti par écrit. Nous proposons un rendez-vous selon les disponibilités, soirs et week-ends compris, et chaque chambre traitée reçoit sa propre attestation.' },
  ],
}
export default plus
