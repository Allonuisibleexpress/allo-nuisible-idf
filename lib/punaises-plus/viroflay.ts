import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78686',
  signes: {
    titre: 'Punaises de lit à Viroflay : six taches et trouvailles à relever avant la lessive',
    intro: 'Au temps du ru de Marivel, les blanchisseuses de Viroflay examinaient chaque drap avant de le plonger dans l’eau. Reprenez leur geste : avant de lancer la machine, étalez le linge et regardez.',
    items: [
      'Au fond de la housse de couette, un insecte plat, couleur acajou, de 5 à 7 mm. Continuez sur le lit : dans une **maison du coteau**, le cadre en bois ancien se vérifie dans ses mortaises.',
      'Des larves pâles, si fines qu’elles disparaissent sur du lin écru. Étendez la taie sur un tissu foncé, lissez du plat de la main : ce qui avance n’est pas une peluche.',
      'De petits œufs blancs que le lavage à froid laisse parfois sur l’étiquette. Dans un **studio proche des gares**, retournez aussi le cache-sommier, surtout à la hauteur des pieds.',
      'Des auréoles brunes à centre noir. Repérez leur place sur le drap avant de l’ôter : elles correspondent à un point précis du matelas, donc à un endroit où chercher.',
      'De légères traînées rouges sur l’oreiller et des marques sur la peau au même niveau. Seules, elles restent ambiguës ; ensemble, et répétées, elles demandent une inspection complète.',
      'Des peaux vides dans l’ourlet, des points noirs dans la couture, des insectes dans le pli : le nid est à portée de main. Refermez le drap sur lui-même et laissez le matelas à sa place.',
    ],
  },
  chiffres: {
    titre: 'Viroflay, le grand livre du linge et des logements : dix données face aux punaises de lit',
    intro: 'Les blanchisseries tenaient des registres. L’Insee aussi, à sa manière : il compte les foyers, l’âge des murs, les pièces. Aucune colonne ne porte sur l’insecte, mais plusieurs aident à prévoir combien de lits il faudra ouvrir.',
    lignes: [
      { i: 'Résidences principales bâties de 1919 à 1945', v: '1 336, soit 18,3 %', x: 'La marque d’une ville de villégiature devenue banlieue. Parquets, portes pleines, placards sous l’escalier : du relief à éclairer.' },
      { i: 'Bâties avant 1919', v: '667, soit 9,1 %', x: 'Des planchers posés bien avant nous. L’inspection y suit le sens des lames, du lit jusqu’au seuil.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 333, soit 31,5 %', x: 'Ils étaient 1 941 en 2017. Une grande maison peut aligner cinq ou six couchages, dont deux oubliés.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,3 ans', x: 'Une génération d’armoires à linge. Les piles du fond n’ont parfois pas vu le jour depuis des années.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,2 ans', x: 'Moins de la moitié. Près des gares, l’état des lieux reste le meilleur moment pour regarder sous un lit.' },
      { i: 'Logements de deux pièces', v: '1 149, soit 15,5 %', x: 'Contre 886 en 2012. Un couple, une penderie pleine, un séchoir déplié dans la chambre faute de place.' },
      { i: 'Habitants de 15 à 24 ans', v: '2 319, soit 13,5 %', x: 'Ils étaient 1 684 en 2012. L’âge des trajets, des canapés d’amis et du sac de linge rapporté le dimanche.' },
      { i: 'Femmes vivant seules', v: '1 640, soit 22,1 % des ménages', x: 'Plus d’un foyer viroflaysien sur cinq. Une seule personne pour porter, laver et surveiller : la préparation doit être raisonnable.' },
      { i: 'Couples sans enfant à la maison', v: '1 821, soit 24,5 %', x: 'Un lit principal, parfois deux chambres d’appoint. Dites-nous lesquelles ont servi au cours des trois derniers mois.' },
      { i: 'Hôtels au 1er janvier 2026', v: '0', x: 'Pas de chambre à louer dans un hôtel de la commune : les visiteurs logent chez leurs hôtes, avec leurs valises.' },
    ],
    note: 'Chiffres du recensement de 2023, sauf la dernière ligne. Posséder un vieux parquet n’attire pas la punaise de lit ; il lui donne seulement plus d’endroits où se tenir une fois arrivée. Les statistiques propres aux infestations sont dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Du deux-pièces à la grande maison : quel traitement des punaises de lit retenir à Viroflay ?',
    intro: 'Toutes les étoffes ne se lavent pas au même programme ; les logements non plus. Voici six réglages, du plus petit volume au plus grand.',
    lignes: [
      { l: 'Studio d’étudiant près d’une gare', risque: 'Lit-banquette, sac de cours, linge en attente', methode: '**Cryogénie** sur le couchage, vapeur sur le pourtour', preparer: 'Séparer le linge propre et le linge porté' },
      { l: 'Maison bâtie entre 1919 et 1945', risque: 'Mortaises du lit, parquet, placard sous l’escalier', methode: '**Vapeur sèche** dans le bois, froid sur matelas et rideaux', preparer: 'Laisser les piles de draps dans l’armoire, porte entrouverte' },
      { l: 'Deux-pièces en copropriété', risque: 'Chambre encombrée par le séchoir, mur mitoyen', methode: 'Froid sur les textiles en place, vapeur en plinthe', preparer: 'Replier le séchoir, prévenir le syndic' },
      { l: 'Maison prêtée pendant les vacances', risque: 'Tous les lits utilisés par d’autres', methode: 'Inspection de chaque chambre, traitement des seules pièces atteintes', preparer: 'Demander qui a dormi où, conserver les réponses' },
      { l: 'Appartement avec buanderie en sous-sol', risque: 'Panier commun, sacs posés sur les lits', methode: 'Traitement des chambres, contrôle du trajet du linge', preparer: 'Attribuer un sac fermé à chaque pièce' },
      { l: 'Pavillon avec chambres sous combles', risque: 'Lits d’appoint, couvertures en pile', methode: 'Protocole **mixte** si la colonie est dispersée', preparer: 'Descendre d’abord les textiles lavables, en sacs' },
    ],
    fin: 'Notre prix de base, pour un studio ou un T1, est de 290 € TTC avec deux passages. Les autres surfaces font l’objet d’un devis gratuit. Pour savoir ce qui l’influence, ouvrez la page [prix contre les punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Viroflay, ville de blanchisseurs : le guide du linge, du lit et des punaises de lit',
    intro: 'Le ru coule désormais sous terre, mais la leçon demeure : tout se joue dans l’ordre des gestes. Sept situations viroflaysiennes où un drap bien suivi vaut mieux qu’un grand ménage.',
    blocs: [
      {
        t: 'Le linge a un sens de circulation, comme une rue étroite',
        paras: [
          'On imagine la lessive comme un simple nettoyage. Face à des punaises de lit, elle devient une question de trajet. Un drap porté à bras le corps à travers le couloir peut laisser tomber une larve devant la chambre voisine. Le même drap, glissé dans un sac au pied du lit, arrive intact au tambour.',
          'Autrefois, le linge sale et le linge blanc ne partageaient pas la même brouette. Dessinez donc deux circuits qui ne se croisent jamais. Le premier part du lit : sac ouvert sur le matelas, linge roulé vers l’intérieur, nœud, escalier, machine. **Le sac se vide dans le tambour et finit à la poubelle**, ou passe lui aussi à 60 °C s’il est en tissu. Le second part de la machine : linge sec, sac neuf, fermeture, rangement loin des chambres concernées. Un ruban de couleur sur les sacs propres évite toute confusion.',
          'Ne visez pas l’armoire entière en une nuit. La literie des chambres touchées vient en tête, puis les pyjamas, puis les vêtements restés au sol ou sur une chaise. Les piles bien rangées au fond d’un placard éloigné attendront l’avis du technicien. Pour les matières qui craignent la chaleur, l’article [traiter les vêtements](/blog/traiter-vetements-punaises-de-lit) propose une solution étoffe par étoffe. Le lavage prépare le traitement des punaises de lit, il ne le remplace pas ; il vide les draps, pas les fentes du sommier.',
        ],
      },
      {
        t: 'Le trousseau de la grand-mère : draps brodés et armoire de famille',
        paras: [
          'Dans une maison habitée depuis vingt ans, l’armoire contient trois époques. Devant, les housses du quotidien. Derrière, les draps d’enfants. Tout au fond, du lin épais, des initiales brodées, un parfum de lavande. Un jour, un cousin vous en apporte une pleine caisse, trouvée en vidant un grenier. Vous avez envie de tout ranger, tout de suite, à côté du reste.',
          'Réservez à cette caisse un accueil patient. Ouvrez-la dans une pièce sans lit, sur une table couverte d’une nappe blanche. Dépliez une pièce à la fois et regardez les plis, l’ourlet, l’envers des broderies. Un lin solide supporte en général un lavage à 60 °C, mais fiez-vous à l’état du tissu et demandez conseil à une personne du métier si la pièce compte pour vous. **La caisse et le papier qui l’entourait sont à examiner aussi.**',
          'L’armoire qui recevra ce linge mérite un coup de lampe, surtout si elle se trouve près d’un lit. Suivez les rainures des portes, le dessous des étagères, le dos contre le mur. S’il s’agit d’un meuble arrivé avec la caisse, laissez-le quelques jours dans l’entrée. Vous ne trouverez sans doute rien. Vous aurez simplement appris à connaître ces objets, et le linge de famille entrera dans la chambre sans apporter autre chose que ses initiales.',
        ],
      },
      {
        t: 'Dernier train manqué : la nuit sur le canapé d’un ami',
        paras: [
          'Trois gares desservent la commune, et il arrive pourtant que l’on rate le dernier départ. À vingt ans, on dort alors chez un camarade, tout habillé, sous un manteau, la tête sur un sac. Au matin, on rentre avec les mêmes vêtements et l’on s’écroule sur son propre lit.',
          'Personne n’interdira ces nuits improvisées. Glissez seulement une habitude dans le retour : **se changer avant de se coucher**. Les vêtements de la veille vont directement dans la machine ou dans un sac noué ; le sac à dos reste suspendu, fermé, dans l’entrée. Deux minutes, même à moitié endormi. Les parents peuvent faciliter la chose en laissant un tee-shirt propre dans la salle de bains. Un manteau épais, impossible à laver chaque semaine, se secoue dehors et s’accroche loin des chambres.',
          'Que se passe-t-il si l’ami appelle le lendemain pour dire qu’il a trouvé un insecte ? Remerciez-le, c’est un vrai ami. Lavez à chaud ce qui a été porté, inspectez les coutures du sac et le matelas, puis recommencez une fois par semaine durant un mois. Rien à signaler ? L’affaire s’arrête là. Pour le trajet lui-même, une rame n’est pas une chambre, et notre page sur les [transports en commun](/blog/punaises-de-lit-transports-en-commun) remet le risque à sa juste place.',
        ],
      },
      {
        t: 'La machine tombe en panne au pire moment',
        paras: [
          'La veille d’une intervention, le tambour refuse de tourner. Il reste six parures, une montagne de pyjamas et une envie de pleurer. La tentation est grande de charger le tout en vrac dans la voiture, de sonner chez une amie ou de courir à la laverie avec un panier ouvert.',
          'Respirez, triez. La literie des lits touchés compte plus que les vêtements de saison. Formez des sacs correspondant chacun à **une seule machine**, nouez-les, étiquetez-les. À la laverie, le sac s’ouvre au-dessus du tambour, son contenu y tombe directement, et l’on ne pose rien sur la table de pliage avant le cycle. Choisissez 60 °C. Emportez des sacs neufs pour le retour : le linge propre ne doit pas retrouver l’emballage du matin.',
          'Demander à une voisine est possible, à condition de lui dire la vérité. « J’ai des punaises, tout est enfermé, je charge moi-même. » Elle acceptera ou non, sans mauvaise surprise. Et si rien n’est possible ce soir, prévenez-nous plutôt que d’annuler. Le technicien peut intervenir pendant que les sacs fermés attendent leur tour dans la pièce concernée. Le traitement des punaises de lit porte d’abord sur les meubles et les murs, que votre machine n’atteindrait pas de toute façon. Une préparation imparfaite mais honnête nous aide davantage qu’un rendez-vous reporté de trois semaines, au cours desquelles des œufs auront éclos.',
        ],
      },
      {
        t: 'Échanger sa maison pour l’été, avec inventaire des oreillers',
        paras: [
          'Une maison entre deux forêts, Versailles à côté, Paris au bout de la ligne : l’adresse séduit les familles qui pratiquent l’échange de logements. La commune n’a pas d’hôtel, et ce troc remplace la réservation. Vous partez chez des inconnus pendant qu’ils dorment chez vous, et chacun espère retrouver ses draps tels qu’il les a laissés. L’échange repose sur la confiance ; un peu de méthode l’entretient.',
          'Convenez d’une règle commune avant le départ. Chaque foyer photographie ses matelas nus, laisse un jeu de draps lavés à 60 °C par couchage et indique les chambres à ne pas utiliser. Sur place, vous faites le même tour en arrivant. **Deux séries de photos évitent un été de reproches.** Si quelque chose vous intrigue, écrivez aussitôt à vos hôtes, sans accuser : une tache ancienne peut avoir une explication banale.',
          'Au retour, commencez par retirer toutes les parures, y compris celles que vos invités ont soigneusement refaites. Elles vont en machine, pliées sur elles-mêmes. Passez ensuite dans chaque chambre, lampe en main, porte-bagages compris. Votre propre valise reste dehors tant que ce tour n’est pas terminé : vous saurez alors distinguer ce qui était là de ce que vous rapportez. Le même raisonnement s’applique à une location saisonnière, comme l’explique notre article sur la [courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).',
        ],
      },
      {
        t: 'Un insecte sur le linge étendu au jardin : pas d’affolement',
        paras: [
          'Les forêts occupent une grande part du territoire, et les jardins du coteau en sont voisins. En rentrant une chemise, vous découvrez un insecte en forme de bouclier, posé sur le col. Il s’envole, ou dégage une odeur forte quand on le touche. Le mot « punaise » vient à l’esprit, et avec lui une sueur froide.',
          'Observez. La punaise de lit ne vole pas, elle mesure 5 à 7 mm adulte et reste près des dormeurs. L’espèce posée sur votre chemise vit sur les plantes, à l’extérieur, et s’est trompée de feuille. **Le lieu de la rencontre compte autant que la silhouette** : une corde à linge n’est pas une couture de matelas. Secouez le vêtement dehors, rentrez-le, oubliez l’incident.',
          'Un doute persiste ? Glissez l’insecte sous un verre retourné, photographiez-le de dessus près d’une pièce de monnaie, et envoyez l’image. Vous éviterez un traitement inutile. À l’inverse, ne vous rassurez pas trop vite si vous trouvez un spécimen brun et sans ailes visibles dans la chambre : la forêt n’y serait pour rien. Notre article sur la [punaise diabolique](/blog/punaise-diabolique) présente l’une de ces cousines de plein air que l’on confond à l’automne.',
        ],
      },
      {
        t: 'Une chambre louée pour une année d’école',
        paras: [
          'La ville accueille un centre de formation d’avocats, et les lignes de train mènent à toutes sortes d’études. Des propriétaires louent donc une chambre ou un petit studio, à l’année, à quelqu’un qui apportera deux valises et des codes très lourds. L’arrangement est simple ; autant le garder ainsi.',
          'Préparez la chambre comme pour un ami exigeant. Un lit aux lattes visibles, un matelas sous housse intégrale, une table de nuit à un seul tiroir, un crochet pour les sacs. Faites la visite d’entrée à deux, lampe allumée, et notez l’état du couchage. L’étudiant sait dès lors ce que vous attendez : **un message au premier doute**, même un dimanche, même s’il craint de déranger.',
          'De son côté, il peut demander quand la literie a été changée et qui utilisait la pièce auparavant. Ce sont des questions ordinaires. Si des punaises de lit apparaissent en cours d’année, le bailleur doit fournir un logement exempt de nuisibles et organise l’intervention. Dans un studio, le traitement des punaises de lit s’organise en deux passages, sans interrompre la scolarité. L’attestation, gardée dans le dossier de location, montrera au prochain arrivant que la question a été prise au sérieux, et résolue avec un professionnel certifié.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter les punaises de lit à Viroflay, exemple type : le programme complet, du prélavage au séchage',
    intro: 'Imaginons un couple dans une maison bâtie avant 1945, sur le coteau. Leur fille étudiante est rentrée d’un stage avec une valise pleine ; trois semaines plus tard, les draps de sa chambre portent des points noirs.',
    etapes: [
      { t: 'Le tri', x: 'Photos du drap et du matelas par WhatsApp, puis appel au 07 68 07 72 19. Nous cherchons à savoir quelles chambres ont servi depuis le retour de la valise.' },
      { t: 'Le bon de commande', x: 'Un devis gratuit distingue la chambre à traiter et les deux autres à contrôler. Le couple connaît le prix et le nombre de visites avant de dire oui.' },
      { t: 'Le prélavage', x: 'La literie de la chambre part à 60 °C, sac après sac. La valise reste ouverte dans la salle de bains. L’armoire familiale, au bout du couloir, n’est pas touchée.' },
      { t: 'Le lavage', x: 'Vapeur sèche dans les mortaises du lit et le long du parquet, neige carbonique sur le matelas et la valise. Le technicien inspecte ensuite les deux chambres voisines.' },
      { t: 'Le rinçage', x: 'Dix à quinze jours s’écoulent. Une nouvelle visite élimine les larves écloses depuis, et le plancher est relu lame par lame.' },
      { t: 'Le séchage', x: 'La maison reprend son rythme. Des draps blancs servent de témoins un mois durant ; l’attestation et la garantie d’un an restent dans l’armoire.' },
    ],
  },
  choisir: {
    titre: 'Viroflay : l’étiquette à lire avant de choisir une entreprise contre les punaises de lit',
    intro: 'Chaque vêtement porte une étiquette avec quelques symboles. Une offre de traitement devrait être aussi lisible, même demandée en urgence. Voici les six mentions à chercher.',
    criteres: [
      { t: 'La composition', x: 'Froid, vapeur, insecticide en appui : le devis doit dire ce qui sera utilisé, et dans quelle pièce. Une formule vague mérite une question, posée avant la signature.' },
      { t: 'Le prix', x: 'Il figure avant l’essayage. Nous annonçons **290 € TTC** pour un studio ou un T1 et adressons un devis gratuit aux logements plus grands.' },
      { t: 'Le nombre de cycles', x: 'Un seul ne suffit pas, puisque les œufs éclosent après coup. Nos deux passages compris sont espacés de dix à quinze jours.' },
      { t: 'Le certificat', x: 'Une société de désinsectisation confie les insecticides professionnels à un technicien **Certibiocide**. Il porte la preuve sur lui.' },
      { t: 'Les précautions', x: 'Parquet ciré, soie, instrument de musique : signalez ce qui est fragile. Un bon exterminateur vous dit aussitôt ce qu’il fera, et ce qu’il évitera de faire.' },
      { t: 'La durée de garantie', x: 'Un an chez nous, par écrit, sur les pièces traitées, avec une attestation datée. Conservez-la comme un ticket de caisse.' },
    ],
  },
  faq: [
    { q: 'Peut-on emporter du linge infesté à la laverie automatique ?', a: 'Oui, si les sacs restent fermés jusqu’à la machine. Préparez un sac par tambour, videz-le directement dedans et choisissez un cycle à 60 °C. Ne triez rien sur les tables et jetez l’emballage utilisé. Au retour, le linge propre voyage dans des sacs neufs. Cette précaution protège les autres clients et évite de réinstaller des insectes chez vous.' },
    { q: 'Le séchage au soleil élimine-t-il les punaises de lit ?', a: 'Ne comptez pas dessus. La chaleur reçue par un drap sur une corde dépend du temps, de l’heure et de l’épaisseur du tissu. Un lavage à 60 °C offre une température connue. Étendre le linge dehors reste agréable une fois le cycle terminé, mais un matelas posé au soleil ne sera pas débarrassé des insectes cachés dans ses coutures.' },
    { q: 'Que faire de draps anciens qui ne supportent pas 60 °C ?', a: 'Dépliez-les sur une surface claire et contrôlez les plis, les ourlets et les broderies. Pour une petite pièce, un passage au congélateur à −20 °C pendant 72 heures au moins, dans un sachet fermé, constitue une autre possibilité. Demandez l’avis d’un spécialiste du textile si la pièce est précieuse. En attendant, gardez-la isolée des autres piles, sans la remettre dans l’armoire.' },
    { q: 'Un panier à linge peut-il héberger des punaises de lit ?', a: 'Oui, s’il reçoit des draps d’un lit infesté. L’osier et les doublures en tissu ont des interstices difficiles à voir. Remplacez-le provisoirement par des sacs fermés. Lavez la doublure à 60 °C, inspectez les tressages à la lampe et laissez le panier dans la chambre touchée jusqu’au passage du technicien, qui pourra le traiter avec le reste.' },
    { q: 'Quelles précautions prendre avant un échange de maisons ?', a: 'Photographiez vos matelas sans draps et demandez la même chose à l’autre famille. À l’arrivée, contrôlez les coutures, les lattes et la tête de lit avant d’ouvrir vos valises. Au retour, lavez toutes les parures à 60 °C et faites le tour des chambres. En cas de doute, prévenez vos partenaires d’échange et envoyez-nous un cliché avant de déplacer un meuble.' },
    { q: 'Faut-il laver tous ses vêtements avant un traitement ?', a: 'Non, pas forcément. Commencez par la literie et les vêtements proches du lit : pyjamas, linge au sol, habits posés sur une chaise. Rangez ensuite le propre dans des sacs fermés. Pour une armoire éloignée et bien close, attendez nos consignes, qui dépendent de l’étendue constatée. Tout laver sans méthode épuise et multiplie les trajets entre les pièces.' },
  ],
}
export default plus
