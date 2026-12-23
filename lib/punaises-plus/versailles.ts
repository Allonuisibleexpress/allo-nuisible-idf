import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78646',
  signes: {
    titre: 'Six traces de punaises de lit à repérer dans un appartement de Versailles',
    intro: 'Un bâti qui va du XVIIe siècle aux immeubles d’aujourd’hui multiplie les recoins. Avancez dans cet ordre : le couchage, le bois du lit, puis tout ce qui touche le mur.',
    items: [
      'Brune, plate comme une lentille, longue de 5 à 7 mm. À **Notre-Dame**, éclairez la rainure entre la dernière lame du parquet et la plinthe, juste sous la tête de lit.',
      'Couleur paille avant le premier repas, rouge vif après. Dans un studio des **Chantiers**, elles se tiennent au creux des charnières du lit rabattable.',
      'Un millimètre à peine, nacrés, soudés au support. Retournez le tiroir d’un chevet ancien : le dessous brut, jamais ciré, leur convient mieux que la façade vernie.',
      'On dirait des piqûres de stylo-feutre. Sur un tissu mural ou un papier peint clair, elles suivent la couture ou le raccord, à hauteur d’oreiller.',
      'En ligne ou en petit groupe sur la peau restée hors du drap. Un dormeur marque, l’autre non : interrogez toute la maisonnée avant d’écarter l’hypothèse.',
      'Peaux vides, œufs et insectes réunis derrière une boiserie. À **Saint-Louis**, ne dévissez rien : photographiez l’angle et attendez notre avis.',
    ],
  },
  chiffres: {
    titre: 'Se loger à Versailles : ce que le recensement apprend face aux punaises de lit',
    intro: 'Aucune ligne de ce tableau ne compte des insectes. Toutes parlent de murs, d’âge des immeubles et de va-et-vient, trois choses qui changent notre façon d’inspecter.',
    lignes: [
      { i: 'Résidences principales d’avant 1919', v: '9 217, soit 24,5 %', x: 'Près d’un logement sur quatre a passé le siècle. Planchers cloués et moulures réclament une recherche au ras du bois, lampe rasante en main.' },
      { i: 'Construites de 1971 à 1990', v: '10 109, soit 26,9 %', x: 'Ici, la fente se trouve plutôt au bord d’une moquette collée ou d’un coffrage de tuyaux que dans un parquet.' },
      { i: 'Appartements', v: '38 348, soit 88,7 %', x: 'La mitoyenneté est la règle. Dessus, dessous et palier font partie des questions que nous posons au premier appel.' },
      { i: 'Maisons', v: '4 363, soit 10,1 %', x: 'Rares, donc à part : l’escalier intérieur y devient le chemin à surveiller entre deux étages de chambres.' },
      { i: 'Logements de cinq pièces ou plus', v: '9 173, soit 24,3 %', x: 'Un grand appartement se découpe en zones. Nous notons les pièces vues, les pièces traitées et celles restées saines.' },
      { i: 'Logements d’une pièce', v: '4 665, soit 12,4 %', x: 'Ils étaient 3 863 en 2012. Chacun abrite dans la même pièce le lit, la table et la valise, sans porte pour les séparer.' },
      { i: 'Résidences secondaires et occasionnelles', v: '2 074', x: 'Un pied-à-terre dort des semaines sans son occupant ; une punaise adulte, elle, supporte plusieurs mois de jeûne.' },
      { i: 'Habitants de 15 à 24 ans', v: '12 222, soit 14,5 %', x: 'L’âge des chambres partagées, des trains du dimanche soir et du linge rapporté chez les parents.' },
      { i: 'Femmes vivant seules', v: '9 133', x: 'Personne en face pour confirmer un doute. Une photo envoyée tient lieu de second regard, sans rien engager.' },
      { i: 'Hôtels au 1er janvier 2026', v: '17 hôtels, 872 chambres', x: 'Trois d’entre eux portent cinq étoiles : le standing ne filtre pas ce qui voyage au fond d’un bagage.' },
    ],
    note: 'Ces valeurs sortent du recensement 2023 de l’Insee et du relevé hôtelier du 1er janvier 2026. Elles dessinent un terrain, pas une carte des logements touchés. Pour l’échelle nationale, consultez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Du carré Saint-Louis à Satory : quel traitement contre les punaises, pour quel logement de Versailles ?',
    intro: 'La méthode dépend des matériaux avant de dépendre de la surface. Cherchez votre décor dans la première colonne ; le traitement des punaises de lit adapté se lit dans la troisième.',
    lignes: [
      { l: 'Deux-pièces à parquet ancien, quartier Notre-Dame', risque: 'Lames disjointes, plinthes hautes, trumeau de cheminée', methode: '**Vapeur sèche** au fil du bois, neige carbonique sur le lit', preparer: 'Enlever les tapis, libérer une bande d’un mètre le long des murs' },
      { l: 'Petite maison d’un carré Saint-Louis', risque: 'Marches de l’escalier, chambres en enfilade', methode: 'Toutes les pièces à coucher traitées dans la même visite', preparer: 'Laisser chaque objet à son étage, sacs fermés compris' },
      { l: 'Studio d’étudiant, avenue de Paris', risque: 'Lit d’appoint, chaise de bureau, sac de voyage', methode: '**Froid** sur les tissus, vapeur sur l’armature', preparer: 'Laver le linge à 60 °C avant de quitter le studio pour le week-end' },
      { l: 'Appartement collectif de Satory', risque: 'Chambres d’enfants, cartons de la dernière mutation', methode: 'Protocole **mixte** si la colonie a plusieurs mois', preparer: 'Prévenir le gestionnaire et repérer les cartons jamais ouverts' },
      { l: 'Pavillon de Porchefontaine', risque: 'Chambre d’amis, bureau avec canapé-lit', methode: 'Inspection des deux niveaux, traitement ciblé', preparer: 'Noter qui a dormi où pendant les deux derniers mois' },
      { l: 'Pied-à-terre utilisé quelques nuits par mois', risque: 'Literie jamais défaite, armoire fermée', methode: 'Visite calée sur votre présence, puis second passage', preparer: 'Mettre un drap blanc uni avant de repartir' },
    ],
    fin: 'Une situation à cheval sur deux lignes ? C’est courant ici, où un même appartement mêle parquet d’origine et chambre refaite. Le devis distingue alors les pièces. Les éléments qui font varier la somme sont expliqués sur la page [tarif punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Versailles côté chambre : le guide pour éviter les punaises de lit, saison après saison',
    intro: 'Un internat le vendredi, une mutation en été, un appartement de famille à vider : voici les moments où l’insecte change d’adresse, et ce qui l’arrête.',
    blocs: [
      {
        t: 'Acheter dans l’ancien : ce qu’une visite de Notre-Dame peut révéler',
        paras: [
          'On vient regarder la hauteur sous plafond, on repart sans avoir vu le bas des murs. Lors d’une contre-visite, réservez dix minutes à la chambre principale. Demandez à écarter le lit, posez votre téléphone au sol, lampe allumée, et suivez la plinthe des yeux. Des points sombres serrés au même endroit, une pellicule brune translucide, un angle repeint tout seul : chacun de ces détails justifie une question au vendeur.',
          'Dans un immeuble d’avant 1919, l’appartement a connu des générations de peintres et de raccords. Le bois a joué, les baguettes se sont décollées, une fente d’un millimètre suffit à loger une ponte. Ce n’est pas un motif pour renoncer : c’est une raison de regarder **avant** que les meubles ne masquent tout. La vapeur sèche atteint ces interstices sans démontage de la boiserie.',
          'Si l’acte est signé et les clés en poche, profitez des jours où l’appartement est vide. Une pièce nue se contrôle en entier, un parquet se traite d’un mur à l’autre, et personne ne dort au milieu. En cas de soupçon, une [détection canine](/blog/detection-canine-punaises-de-lit), proposée sur devis, indique les pièces à reprendre avant l’arrivée du camion.',
        ],
      },
      {
        t: 'Classe préparatoire, internat, colocation : le sac du vendredi soir',
        paras: [
          'Les classes préparatoires et l’université font vivre à Versailles une population qui a deux lits : celui de la semaine et celui du week-end. Entre les deux, un sac. Il passe du sol de la chambre au porte-bagages du train, puis au couvre-lit familial. C’est ce trajet-là qu’il faut couper, plus que le train lui-même.',
          'La règle tient en trois gestes. Le sac reste sur le carrelage de l’entrée ou de la salle de bains. Le linge va dans la machine à **60 °C** sans passer par la panière. Le chargeur, la trousse et les livres sont secoués au-dessus d’un drap clair avant de rejoindre le bureau. Dix minutes, une fois par semaine, et l’étudiant garde ses parents pour alliés.',
          'En colocation, le sujet est plus délicat, car celui qui trouve le premier insecte craint d’être accusé de l’avoir apporté. Convenez d’une phrase simple dès le premier mois : « on se le dit dans la journée ». Les logements partagés figurent parmi les facteurs de risque cités par l’Anses. Un lit touché sur trois se traite ; trois lits touchés pour avoir attendu les partiels demandent une tout autre organisation. Pour reconnaître les premiers indices, notre article [comment savoir si on a des punaises de lit](/blog/comment-savoir-si-on-a-des-punaises-de-lit) sert de liste commune.',
        ],
      },
      {
        t: 'Muté à Satory ou nommé en préfecture : déménager sans emmener la colonie',
        paras: [
          'Une ville d’administrations et de garnison voit partir et arriver des foyers entiers. Le recensement dénombre 5 286 ménages installés depuis moins de deux ans. Quand on déménage tous les trois ou quatre ans, on garde des cartons fermés d’un poste à l’autre. Or un carton posé au pied d’un lit infesté, puis scotché, transporte tout ce qui s’y cachait.',
          'Avant le départ, inspectez dans l’ordre où l’on charge : les lits d’abord, puis les chevets, puis ce qui se trouvait à moins d’un mètre des oreillers. Si une trace apparaît, dites-le au déménageur et faites traiter **là où vous êtes encore**. Emporter une colonie d’un logement à l’autre double le travail, et le nouveau voisinage n’a rien demandé.',
          'À l’arrivée, commencez par les couchages et gardez les cartons des chambres dans une seule pièce pendant une semaine. Vous saurez ainsi d’où vient un problème éventuel. Le mot « urgence » prend son sens ici : un traitement des punaises de lit lancé pendant que les affaires sont encore emballées reste limité à quelques surfaces. Trois mois après, les mêmes insectes ont trouvé l’armoire, le canapé et la chambre du dernier.',
          'Dernier réflexe, une fois installé : dessinez le plan des chambres sur une feuille et marquez-y la place des lits, des gaines et des portes mitoyennes. Il servira à tous les contrôles suivants, au prochain occupant comme à vous. Un œuf donne un adulte en un mois environ entre 21 et 27 °C ; quatre semaines de vigilance après l’arrivée couvrent donc un cycle entier, et l’on peut ensuite reprendre une vie normale.',
        ],
      },
      {
        t: 'L’appartement de famille à vider : trier sans disperser',
        paras: [
          'À Versailles, 5 979 habitants ont 80 ans ou plus. Un jour, des enfants reviennent vider un logement où rien n’a bougé depuis longtemps. L’émotion est là, le temps manque, chacun repart avec un fauteuil ou une couverture. En un week-end, un problème resté discret dans une seule chambre peut rejoindre quatre adresses.',
          'Commencez par la chambre, fenêtre ouverte et lampe à la main, avant tout partage. Regardez le sommier, les tiroirs du chevet, le dos des cadres accrochés au-dessus du lit. Tant que le contrôle n’est pas fini, **rien ne sort** : ni tapis, ni linge de maison, ni coffre à couvertures. Les textiles que l’on garde voyagent en sacs fermés jusqu’à la machine.',
          'Si leur présence est confirmée, commandez le traitement des punaises de lit dans le logement encore meublé, puis partagez. Un canapé garni peut recevoir la neige carbonique sur place, un bois verni la vapeur sèche. Ce que l’on jette part emballé et rendu inutilisable, pour que personne ne le récupère sur le trottoir. Pour estimer l’ampleur, une vue du lit, une vue de l’angle et un plan griffonné suffisent à préparer le devis.',
        ],
      },
      {
        t: 'Un grand logement, cinq dormeurs : organiser la chambre des enfants',
        paras: [
          'Près d’un quart des résidences principales versaillaises comptent au moins cinq pièces, et 9 590 ménages sont des couples avec enfants. Dans ces foyers, la nuit commence rarement là où elle finit. Le petit rejoint les parents, l’aîné dort par terre un soir de grande tablée, la cousine prend le lit gigogne. Pour les punaises, qui suivent la respiration des dormeurs, c’est une invitation à changer de pièce.',
          'Tenez une feuille sur la porte du placard, avec deux colonnes : qui a dormi où, qui s’est réveillé avec des marques. Au bout de dix jours, la feuille désigne la pièce de départ bien mieux que les souvenirs du petit déjeuner. Elle nous aide aussi à écarter des chambres, donc à éviter de traiter pour rien.',
          'Sur le lit gigogne, tirez le matelas du bas jusqu’au bout et regardez les roulettes : ce tiroir obscur est rarement ouvert. Pour les peluches, trois jours pleins dans un congélateur à **−20 °C** remplacent la lessive. Les plus aimées passent en premier, et l’enfant les récupère quand le lit est prêt. Le reste du sujet, bébé compris, est détaillé dans [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Recevoir pour un soir, louer une chambre, garder les clés d’un pied-à-terre',
        paras: [
          'Le château remplit les hôtels, et les amis de province s’invitent dans le salon. Un canapé déplié deux fois par an mérite un contrôle après chaque départ, pas seulement une lessive : sangles, fermetures, dessous de l’assise. Rangez ensuite les draps d’invités dans une housse zippée plutôt qu’en pile ouverte au fond du placard.',
          'Pour une chambre louée, tenez un cahier de passage. Date d’arrivée, date de départ, contrôle fait par qui. Quand un voyageur écrit une semaine après son séjour, ce cahier dit quel lit regarder et depuis quand. Il montre aussi la date du dernier traitement des punaises de lit, s’il y en a eu un. Sans lui, on inspecte tout, ou l’on se rassure à tort. Le cas des hôtels est développé dans [punaises de lit à l’hôtel, que faire](/blog/punaises-de-lit-hotel-que-faire).',
          'Reste le pied-à-terre. On y arrive tard, on repart tôt, on met les marques sur le compte du voyage. Notez-les sur votre téléphone avec la date et le lieu où vous avez dormi : si elles suivent toujours les nuits versaillaises, l’adresse est connue. Un lit inoccupé plusieurs semaines **n’affame pas** une colonie adulte, il la rend seulement plus pressée au retour.',
        ],
      },
      {
        t: 'Une cage d’escalier, quatre portes, une cour : l’immeuble ancien à plusieurs voix',
        paras: [
          'Dans un petit immeuble du centre, tout le monde se croise et chacun croit savoir. L’information, elle, circule mal. Le deuxième étage a trouvé un insecte, le troisième se gratte depuis un mois, le rez-de-chaussée vient de relouer. Il manque seulement quelqu’un pour poser les trois faits côte à côte.',
          'Tenez ce rôle sans enquêter. Allez voir le palier d’en face et l’appartement du dessous, montrez une photo plutôt que d’employer de grands mots, demandez la permission de prévenir le syndic. Lui peut réunir les accès sur une même matinée. Ce qui ralentit un traitement en copropriété n’est pas la taille du bâtiment, c’est la porte que personne n’a pensé à faire ouvrir.',
          'Donnez au technicien ce que vous connaissez des lieux : une cloison ajoutée, une cheminée commune, un placard qui résonne chez le voisin, un tuyau qui traverse le plancher sans collerette. Ces détails d’habitant valent un plan. Nous contrôlons les couchages situés contre ces points de passage, puis nous disons franchement si l’appartement mitoyen doit être vu ou non. Pour la répartition des frais entre lots et parties communes, lisez [location et copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Rideaux doublés, tapis, tentures : préparer un intérieur plein de tissu',
        paras: [
          'Certains salons versaillais comptent plus de mètres de tissu que de mètres de mur. L’idée de tout laver décourage, et l’on repousse la visite. Inutile : tout n’a pas le même poids. Classez d’après la **distance au dormeur**. Ce qui touche le lit passe en premier, ce qui se trouve dans la même pièce vient ensuite, le reste attend notre inspection.',
          'Les draps, les taies et la housse de couette vont à 60 °C. Un rideau qui effleure la tête de lit se décroche et se met en sac, sans le secouer dans le couloir. Un tapis posé sous le lit se roule sur place, face velours à l’intérieur, et reste dans la chambre. Le jour venu, le technicien le déroule et passe le froid sur les deux faces.',
          'Pour les pièces que l’on n’ose pas laver, un dessus-de-lit brodé ou un plaid de laine, dites-le au téléphone : la neige carbonique agit sans eau. Triez aussi vos sacs en deux familles, propre et à traiter, avec une étiquette lisible. Au retour, c’est toujours le sac anonyme qui sème le doute. Tous les gestes textiles sont réunis dans [traiter ses vêtements contre les punaises](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Versailles : un traitement raconté date par date',
    intro: 'Exemple type : un quatre-pièces à parquet du quartier Saint-Louis, deux adultes, deux enfants, une chambre atteinte et une autre douteuse.',
    etapes: [
      { t: 'Lundi soir, la photo', x: 'Un insecte écrasé sur le drap, pris de près sur WhatsApp. Nous donnons notre avis et demandons la nature du sol, les pièces dormies et l’étage.' },
      { t: 'Le chiffrage', x: 'Vous recevez un devis gratuit, chambre par chambre. Le prix est connu avant le déplacement ; à vous de dire oui, non, ou de réfléchir.' },
      { t: 'La préparation', x: 'Rideaux et draps à 60 °C, bas d’armoire vidé, tapis roulé et laissé dans sa pièce. Le parquet doit être visible jusqu’aux plinthes.' },
      { t: 'Le premier passage', x: 'Lampe, inspection, puis neige carbonique sur la literie et vapeur sèche entre les lames. La chambre douteuse est contrôlée avec la même attention.' },
      { t: 'L’entre-deux', x: 'Une ou deux piqûres peuvent survenir : les œufs éclosent en 7 à 15 jours. Gardez vos lits et notez ce que vous voyez, date comprise.' },
      { t: 'Le retour et l’année couverte', x: 'Entre dix et quinze jours après, le technicien reprend chaque point traité. L’attestation est remise, et la garantie d’un an commence.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Versailles : comment juger une entreprise avant de lui ouvrir sa porte',
    intro: 'Six vérifications à la portée de tous, sans rien connaître au métier. Appliquez-les à chaque société de désinsectisation que vous appelez.',
    criteres: [
      { t: 'Elle demande de quoi est fait votre sol', x: 'Parquet cloué, moquette ou carrelage : la réponse change la technique. Une entreprise qui ne pose pas la question répond la même chose à tout le monde.' },
      { t: 'Son prix précède sa venue', x: 'Chez nous, le studio et le T1 débutent à **290 € TTC**. Au-delà, la somme figure sur un devis reçu avant la visite.' },
      { t: 'Ses techniciens ont le Certibiocide', x: 'Ce certificat conditionne l’emploi des insecticides professionnels. Demandez à le voir, la question n’a rien d’impoli.' },
      { t: 'Elle traite aussi sans insecticide', x: 'Un exterminateur équipé pour le froid et la vapeur peut protéger un vernis, une tenture ou un petit lit. Interrogez-le sur ce qu’il ferait chez vous.' },
      { t: 'Elle prévoit de revenir', x: 'Les œufs imposent un second passage. Il est compris dans notre devis, entre dix et quinze jours après le premier.' },
      { t: 'Elle laisse une trace écrite', x: 'Attestation, pièces traitées, durée de garantie : ces trois mentions servent lors d’une vente, d’un bail ou d’un échange avec le syndic.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles se cacher dans des livres anciens ?', a: 'Oui, si la bibliothèque touche le lit ou si des livres dorment sur le chevet. Elles se glissent dans le dos de la reliure, sans se nourrir du papier. Feuilletez les volumes proches de l’oreiller au-dessus d’un drap clair. Les ouvrages courants supportent trois jours à −20 °C en sac fermé ; pour une pièce précieuse, demandez-nous avant.' },
    { q: 'Faut-il décoller une tenture murale pour traiter une chambre versaillaise ?', a: 'Pas d’emblée. Nous éclairons d’abord les raccords, le galon et la plinthe pour savoir si l’insecte passe derrière. La neige carbonique s’applique en surface sans mouiller le tissu. Un décollage n’est à envisager que si un foyer est repéré sous la tenture, et vous en décidez avec le technicien, après avoir vu l’endroit.' },
    { q: 'Le vide-greniers est-il risqué pour les draps et le linge ancien ?', a: 'Moins qu’un matelas, à condition de laver tout de suite. Rapportez draps, nappes et couvertures dans un sac fermé, puis passez-les à 60 °C si le tissu le permet. Pour une dentelle ou un lainage fragile, utilisez un congélateur à −20 °C pendant 72 heures au moins. Ne les posez jamais sur un lit entre-temps.' },
    { q: 'Peut-on faire un contrôle avant de signer un bail à Versailles ?', a: 'Oui, il suffit de le demander pendant la visite ou à l’état des lieux. Regardez le contour du lit s’il est meublé, les plinthes et les prises de la chambre. Photographiez ce qui vous intrigue avec la date. Le propriétaire doit remettre un logement exempt de nuisibles ; en cas de désaccord, le 0806 706 806 informe les locataires.' },
    { q: 'Les punaises de lit montent-elles jusqu’aux derniers étages ?', a: 'Oui, l’étage ne protège pas. Elles arrivent dans un bagage, un vêtement ou un meuble, ou suivent une gaine depuis l’appartement du dessous. Un logement sous les toits se contrôle donc comme un premier étage. Si votre lit touche un mur mitoyen, demandez au voisin de regarder de son côté : la réponse oriente toute la visite.' },
    { q: 'Mon conjoint n’a aucune piqûre, puis-je me tromper ?', a: 'Pas forcément : la peau de chacun réagit à sa manière, et certaines personnes ne marquent pas. Fiez-vous au lit plutôt qu’à la peau. Cherchez des points noirs sur le drap et des peaux vides sous le matelas. Notre comparatif [puce, moustique ou punaise](/blog/piqures-punaise-puce-ou-moustique-difference) aide à trier les boutons avant de nous écrire.' },
  ],
}
export default plus
