// Cafards à Paris 9e (75009) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-9.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75109', 'Paris 9e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 9e Arrondissement (75109) : logements, ménages et hôtels, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75109' }
const WIKI_P9 = wiki('9e arrondissement de Paris', 'relief, quartiers, squares, lieux culturels')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Au sud l’Opéra, au nord les premières pentes de Montmartre, et entre les deux des immeubles que nous lisons de bas en haut. Un cafard dans le 9e se suit comme une fuite : cave, colonne d’eau, cuisine, dernier étage. Nous cherchons le niveau où la colonie se reproduit avant de traiter ceux où elle se promène.',
  societe: {
    titre: 'Société de désinsectisation à Paris 9e (75009) : suivre les cafards à la verticale',
    paras: [
      'Le 9e rassemble **57 271 habitants** sur **2,18 km²**, soit plus de **26 000 par km²** (Insee). Les maisons y sont une rareté : 138 sur 41 004 logements. On habite donc au-dessus, au-dessous ou à côté de quelqu’un. Pour une blatte, cette addition d’étages peut devenir une échelle, à condition de trouver un tuyau, une gaine ou un plancher percé.',
      'L’enquête ne consiste pas à soupçonner tout l’immeuble. Elle cherche une continuité. Si la même **blatte germanique** apparaît dans deux cuisines superposées, la colonne d’eau devient une piste sérieuse. Si l’insecte est unique et sort d’un meuble livré la veille, l’histoire commence peut-être ailleurs. Notre **société de désinsectisation** sépare ces deux scénarios avant de proposer un traitement plus large que nécessaire.',
      'Depuis **Saint-Maurice**, nos techniciens rejoignent le 9e en semaine, le soir ou le week-end, sans supplément lié à l’horaire. Pour les insectes de la literie, consultez [punaises de lit à Paris 9e](/punaises-de-lit/paris-9). Pour des bruits en cave, voyez [rats et souris à Paris 9e](/deratisation/paris-9). Un nid près d’une fenêtre relève de notre page [frelons à Paris 9e](/destruction-nid-frelon/paris-9).',
    ],
  },
  chiffres: [
    { valeur: '44,7 %', texte: 'des ménages du 9e vivent dans leur logement depuis moins de cinq ans (13 949 sur 31 222). Un meuble ou un appareil repris entre deux occupants mérite une inspection.', source: INSEE },
    { valeur: '183 hôtels', texte: 'et 8 633 chambres dans l’arrondissement. Une chambre signalée se contrôle avec ses voisines du même étage, puis celles situées au-dessus et au-dessous.', source: INSEE },
    { valeur: '6 mm', texte: 'environ pour l’oothèque d’une blatte germanique. Une capsule aussi petite peut voyager avec un appareil ou un meuble sans que son nouveau propriétaire la remarque.', source: WIKI_GERMANIQUE },
    { valeur: '15 °C', texte: 'le seuil sous lequel les nymphes de blatte germanique cessent de parvenir au stade adulte, selon l’université Rutgers. Un logement chauffé n’offre pas cette barrière.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Paris 9e : cinq secteurs, du terrain plat de l’Opéra à la pente de Rochechouart',
    intro: 'Wikipédia décrit deux reliefs : un terrain plat vers la **Chaussée-d’Antin** et le **Faubourg-Montmartre**, puis une montée qui commence au bas de la rue des Martyrs et de la rue de Rochechouart. Le relief n’attire pas les blattes, mais il peut changer l’accès à une cave ou à une cour. Nous le vérifions sur place.',
    zones: [
      {
        nom: 'Opéra et Chaussée-d’Antin : l’étage du public et celui du personnel',
        texte: 'Près de l’**Opéra Garnier**, restaurants, hôtels, bureaux et commerces ont parfois une partie visible et une partie de service. Lorsqu’un insecte est signalé côté client, nous demandons où se trouvent la réserve, le vestiaire et la cuisine du personnel. Le bon plan de recherche inclut l’étage de service s’il existe, avant de déplacer les fauteuils de la salle.',
        photo: photoVille('paris-9', 'opera-garnier.jpg', 'La façade principale de l’Opéra de Paris', 'L’**Opéra Garnier** : dans un établissement du secteur, la salle et les locaux de service se contrôlent ensemble.', 'Suicasmo', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Principal_facade_of_the_Op%C3%A9ra_Garnier_20150803.jpg'),
      },
      {
        nom: 'La rue des Martyrs : de la boutique au premier palier',
        texte: 'La **rue des Martyrs** réunit boulangeries, primeurs, fromagers, traiteurs et restaurants. Si un logement signale des cafards au-dessus d’un commerce, nous comparons les deux horaires d’apparition. Le même moment, le même angle de tuyau et la présence de jeunes orientent vers une liaison. Sans ces indices, accuser la boutique serait trop rapide.',
        photo: photoVille('paris-9', 'rue-des-martyrs.jpg', 'La rue des Martyrs, ses commerces et ses passants', 'La **rue des Martyrs** : une boutique et un logement voisins ne partagent pas forcément la même colonie.', 'A bit iffy', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_Martyrs,_Paris.jpg'),
      },
      {
        nom: 'Saint-Georges et la Nouvelle Athènes : la cour avant les étages',
        texte: 'Autour de la **place Saint-Georges**, la Nouvelle Athènes mêle hôtels particuliers, cités, cours et immeubles du XIXe siècle. S’il y a une cour à votre adresse, nous y cherchons un regard, une remise ou une porte de cave. Une blatte noire repérée là n’explique pas, à elle seule, un petit insecte clair dans une cuisine du quatrième.',
        photo: photoVille('paris-9', 'place-saint-georges.jpg', 'La place Saint-Georges, sa fontaine et ses immeubles', 'La **place Saint-Georges** : la recherche sépare l’espèce de la cour de celle des logements.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Saint-Georges,_Paris_9e.jpg'),
      },
      {
        nom: 'Anvers et Rochechouart : la cave, le rez et la pente',
        texte: 'Le **square d’Anvers** borde un secteur où le terrain s’élève vers Montmartre. Dans un immeuble bâti sur la pente, un même niveau peut être une cave d’un côté et une pièce presque de plain-pied de l’autre. Nous demandons la porte réellement utilisée, puis vérifions les seuils et les conduites au bon niveau, sans nous fier au seul numéro d’étage.',
        photo: photoVille('paris-9', 'square-d-anvers.jpg', 'Le kiosque du square d’Anvers et le Sacré-Cœur au fond', 'Le **square d’Anvers** : dans une adresse en pente, le mot « rez-de-chaussée » se vérifie sur place.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1150251_Paris_IX_square_d%27Anvers_rwk.jpg'),
      },
      {
        nom: 'Montholon et le Faubourg-Montmartre : la colonne commune',
        texte: 'Autour du **square Montholon** et de la rue du Faubourg-Montmartre, commerces, restaurants et immeubles anciens se côtoient. Quand deux occupants superposés appellent pour des cafards, nous numérotons les étages et relevons le trajet de l’eau. Un commerce de rez-de-chaussée est contacté seulement si sa zone technique peut rejoindre ce trajet.',
        photo: photoVille('paris-9', 'square-montholon.jpg', 'Un square vu d’en haut, entouré d’immeubles du Faubourg-Montmartre', 'Le **square Montholon** : lorsqu’une colonne est en cause, chaque étage reçoit une note distincte.', 'Orodrigu', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:SquareMontholon.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafard du 9e : étage, taille et couleur pour reconnaître l’espèce',
    intro: 'L’étage n’est pas un verdict, seulement une piste. Une blatte orientale peut monter, une germanique peut arriver au rez-de-chaussée dans un carton. Ces quatre descriptions donnent une base plus solide que l’altitude de votre appartement.',
    items: [
      {
        nom: 'En étage : penser à la germanique',
        texte: 'Elle est brun clair, mesure **13 à 16 mm** et porte deux traits longitudinaux sombres. Son existence se déroule en intérieur. Une vieille hotte, un lave-vaisselle ou l’arrière d’un ballon fournit la chaleur et les fentes qu’elle recherche. Au cinquième comme au premier, la bonne question reste : où trouve-t-elle son eau ?',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : à tous les étages, ses deux traits servent mieux que l’adresse.' },
      },
      {
        nom: 'En cave : vérifier l’orientale',
        texte: 'La blatte orientale atteint **18 à 29 mm**. Large, sombre et brillante, elle ne vole pas. On la rencontre dans les caves, les canalisations et les égouts. Quand elle est vue près d’un ascenseur, regardez aussi le sous-sol et le local technique avant d’imaginer une colonie derrière chaque porte palière.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : une grande silhouette noire invite à vérifier le bas de l’immeuble.' },
      },
      {
        nom: 'Dans une fente : l’oothèque',
        texte: 'Une petite boîte brune de **6 mm** peut rester coincée au dos d’un meuble. Chez la germanique, l’incubation dure environ 30 jours et la mère porte la capsule presque jusqu’à la sortie des jeunes. Si l’objet se trouve sur un meuble d’occasion, photographiez aussi l’étiquette ou l’endroit : cela aide à retracer son arrivée.',
        photo: { ...PH_OOTHEQUE, legende: 'La femelle et sa **capsule d’œufs** : un meuble déplacé peut déplacer les deux.' },
      },
      {
        nom: 'Sur un piège : les jeunes',
        texte: 'Sombres et sans ailes, ils mesurent **3 mm** à la naissance. Leur présence en nombre auprès d’un point d’eau donne une piste de reproduction. Un adulte seul sur le palier ne raconte pas la même histoire. Collez le piège au même endroit pendant quelques jours afin de comparer ce qui arrive réellement ([identifier une nymphe](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes** : leur nombre sur un piège renseigne sur l’abri voisin.' },
      },
    ],
  },
  local: {
    titre: 'Dans le 9e, le trajet d’un cafard se lit entre une cave, un meuble et un cinquième étage',
    paras: [
      '**Le cinquième étage n’est pas une protection.** Une conduite passe d’un niveau à l’autre et un voisin transporte ses courses dans l’escalier. Nous notons l’étage exact, l’angle de la pièce et l’appareil le plus proche. Si deux signalements correspondent à la même colonne, le syndic peut proposer une inspection commune. S’ils se trouvent à deux angles éloignés, l’hypothèse d’un trajet vertical devient moins convaincante. Nous regardons aussi s’il existe un ancien conduit de cheminée, bouché ou non : une grille descellée ou un trou dans la cloison qui l’habille mérite un coup de lampe. **La cave, elle, demande des yeux au ras du sol.** Une blatte orientale y cherche des conditions qui lui conviennent. Nous regardons les bas de murs, les évacuations et les objets entreposés. Quand la cave est commune, la décision passe par le syndic : le résident du dernier étage peut lui transmettre ses observations et demander qu’elles soient vérifiées, photo et date à l’appui.',
      '**Le meuble de passage a sa propre trajectoire.** L’Insee compte 5 640 ménages installés dans le 9e depuis moins de deux ans. Lors d’un départ, une petite armoire peut changer de palier, une bouilloire changer d’adresse. Avant d’accepter un don, retournez-le, regardez les vis et placez-le dans une pièce facile à contrôler. Une capsule cachée se découvre plus facilement avant qu’il ne soit rempli.',
      '**Les lieux de spectacle ont des coulisses pratiques.** Le 9e est connu pour ses théâtres et l’Opéra Garnier. Dans une salle qui comporte un bar, une loge avec réfrigérateur ou un atelier, les zones d’eau et de repas méritent un relevé distinct. Nous ne supposons pas qu’une scène abrite des blattes. Nous demandons simplement où l’équipe mange, où les colis arrivent et quand les locaux sont libres.',
      '**Les familles ont leurs propres points de miettes.** Le recensement en dénombre 7 200 avec enfants dans l’arrondissement, dont 2 244 monoparentales, et 7 019 habitants de moins de quinze ans. Un goûter sous le canapé ou une boîte de biscuits dans une chambre donnent aux blattes un motif de quitter la cuisine. Nous plaçons le gel hors de portée des petites mains, montrons les emplacements aux parents et proposons une règle simple : on mange à table, puis on passe l’éponge.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 9e (75009) : du sous-sol au palier, sans tout traiter',
    etapes: [
      { t: 'Placer le signalement dans l’immeuble', x: 'Envoyez la photo, l’étage et la pièce. Dites aussi si le logement est au-dessus d’un commerce ou relié à une cave. Pour un T1 ou un T2, notre tarif débute **dès 120 € TTC** ; les colonnes et locaux professionnels reçoivent un devis gratuit ([page tarifs](/tarifs/cafards)).' },
      { t: 'Suivre une piste à la fois', x: 'La recherche part de l’indice le plus proche, puis traverse le mur ou le plancher uniquement si le trajet se confirme. Un technicien peut consulter la cave, le palier et la boutique avec les accords nécessaires. Chaque arrêt est noté : trouvé, absent, inaccessible.' },
      { t: 'Donner au foyer le bon traitement', x: 'La cuisine reçoit de préférence un **gel appât** ciblé. Les joints accessibles peuvent passer à la **vapeur sèche**. Une colonie étendue peut justifier une pulvérisation dans des fentes, exécutée par un professionnel **Certibiocide**. Les étages sans trace restent à surveiller plutôt qu’à inonder de produit.' },
      { t: 'Revenir à la même marche', x: 'Lors du contrôle prévu au devis, nous relisons les pièges au même niveau et sur le même meuble. L’attestation indique le trajet confirmé. La **garantie d’un an** s’applique aux pièces traitées ; un logement nouvellement atteint est examiné à part.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 9e (75009) : cinq enquêtes imaginées, de la cave au dernier étage',
    cas: [
      { t: 'Enquête imaginée : la même cuisine, trois étages plus haut', x: 'Supposons des blattes au premier et au quatrième, sur la même colonne. Le deuxième et le troisième n’ont rien vu, mais acceptent de poser des pièges. Des jeunes au troisième changent la carte. Le traitement commence alors à cet étage, avec un contrôle des deux logements qui l’encadrent.' },
      { t: 'Enquête imaginée : l’insecte noir du sous-sol', x: 'Une voisine du dernier étage a rencontré une grosse blatte près des bacs. Elle n’en a jamais vu chez elle. Nous vérifions la cave, son évacuation et le local commun ; son appartement reçoit un simple piège, car rien ne prouve encore qu’il faille le traiter.' },
      { t: 'Enquête imaginée : le meuble donné sur le palier', x: 'Une oothèque se cache dans l’angle d’une armoire récupérée le matin. Aucun autre signe dans la cuisine. Le meuble est isolé, vérifié et maintenu hors de la pièce. Quelques pièges servent à savoir si un insecte a eu le temps de s’installer avant la découverte. La famille attend leur lecture pour ranger sa vaisselle dedans.' },
      { t: 'Enquête imaginée : la loge avec un petit réfrigérateur', x: 'La salle est vide entre deux représentations. Une blatte se tient derrière l’appareil, là où des restes de repas sont tombés. Nous traitons la zone sans toucher aux costumes ni aux surfaces de spectacle, et convenons d’un retour avant la prochaine utilisation.' },
      { t: 'Enquête imaginée : l’hôtel entre deux étages', x: 'Une chambre du troisième et une autre du quatrième se signalent. Leurs conduites se rejoignent, d’après le plan fourni. L’équipe contrôle l’espace entre elles, puis la chambre la plus proche au même niveau. Les couloirs restent disponibles pendant l’inspection.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Paris 9e : comment répartir les démarches entre un étage, une colonne et l’immeuble ?',
    paras: [
      '**Au niveau du logement**, le locataire informe son propriétaire par écrit lorsqu’il découvre des blattes. L’article 6 de la loi du 6 juillet 1989 lui demande de fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Les photos et la date permettent de décrire l’état initial. Ne suspendez pas le loyer pendant la recherche d’une solution.',
      '**Au niveau d’une colonne**, deux personnes ne suffisent pas toujours pour ouvrir un étage intermédiaire. Le syndic peut proposer une visite et prévenir les occupants. Quand le problème concerne une cave, une gaine ou un couloir, le traitement des parties communes passe par lui et peut entrer dans les **charges récupérables** (service-public.fr).',
      '**Au niveau du désaccord**, un relevé précis aide davantage qu’une accusation. L’**ADIL** répond aux questions sur le bail et le **conciliateur de justice** accompagne une recherche d’accord. Ils n’imposent pas une intervention comme le ferait une décision de justice. Un commerçant, lui, doit consulter son bail commercial pour les travaux de local ([les règles à connaître](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour traiter des cafards à Paris 9e ?', a: 'À partir de **120 € TTC** pour un T1 ou un T2. Un contrôle de plusieurs étages ou un local professionnel fait l’objet d’un devis gratuit. Envoyez l’étage, la photo et la description de la pièce pour que nous distinguions un logement isolé d’une colonne ([tarifs](/tarifs/cafards)).' },
    { q: 'Je vis au cinquième dans le 9e : un cafard peut-il venir de la cave ?', a: 'C’est possible, mais ce n’est qu’une hypothèse. Il faut trouver une liaison par une conduite, un passage ou le trajet d’un objet. Nous comparons l’espèce de la cave et celle du cinquième avant de décider que les deux signalements ont la même origine.' },
    { q: 'Les cafards montent-ils directement depuis une station Pigalle ou Opéra ?', a: 'Une station proche ne démontre rien pour votre logement. La blatte germanique vit dans des bâtiments et peut arriver dans un carton. La blatte orientale vit dans des sous-sols, mais il faut encore établir comment elle rejoindrait le vôtre. Nous commençons par votre immeuble.' },
    { q: 'Mon appartement est au-dessus d’un traiteur de la rue des Martyrs : qui prévenir ?', a: 'Prévenez le bailleur si vous louez et le syndic pour les espaces communs. Le commerce peut être contacté avec des faits simples : pièce, date, photo. Nous proposons un contrôle comparé des deux côtés lorsque les accès et les autorisations le permettent.' },
    { q: 'Un traitement dans une seule chambre d’hôtel suffit-il ?', a: 'Seulement si l’inspection ne montre rien autour. La même espèce peut se cacher au-dessus, au-dessous ou derrière un mur. La chambre signalée est examinée d’abord, puis les pièces reliées. Traiter toutes les chambres sans indice ne rend pas la recherche plus précise.' },
    { q: 'Des cafards dans la loge d’un théâtre : peut-on traiter entre deux représentations ?', a: 'Oui, si la pause laisse le temps nécessaire et si les accès sont prévus. Un gel dans le petit coin cuisine peut être envisagé, loin des costumes et des accessoires. Si le temps manque, nous commençons par identifier et protéger la zone.' },
    { q: 'Le relief vers Montmartre influence-t-il la présence de cafards ?', a: 'Rien dans nos données ne montre qu’une pente crée des cafards. Elle peut cependant compliquer la lecture des niveaux : une porte sur cour, une cave et un rez-de-chaussée peuvent se correspondre autrement qu’on ne l’imagine. Un croquis de l’entrée aide le technicien, tout comme une photo de la porte de cave prise depuis la cour.' },
    { q: 'J’ai trouvé une blatte noire sur la place Saint-Georges : est-elle entrée chez moi ?', a: 'Un insecte vu dehors ne permet pas de le savoir. Notez l’espèce si vous avez une photo, puis cherchez des traces dans votre propre cave ou près d’une évacuation. Nous traiterons votre logement seulement si un indice y conduit.' },
    { q: 'Deux voisins ont des cafards, le troisième refuse d’ouvrir : que faire ?', a: 'Demandez au syndic d’informer clairement les occupants et de conserver les réponses. Nous contrôlons les logements ouverts et signalons l’accès manquant. Aucune porte n’est ouverte sans autorisation. Le résultat restera partiel si la même colonne n’a pas pu être vérifiée. Une seconde date, proposée par écrit et en soirée, règle parfois la question sans dispute.' },
    { q: 'Le gel posé au troisième étage peut-il agir au cinquième ?', a: 'Pas de façon fiable. Il agit sur les blattes qui viennent le consommer autour de l’abri. Une activité au cinquième demande son propre contrôle. Le résultat du troisième aide à comprendre le trajet, mais ne remplace pas un traitement si un second foyer existe.' },
    { q: 'Puis-je garder un meuble récupéré après y avoir vu un cafard ?', a: 'Peut-être, après inspection. Isolez le meuble dans une pièce facile à fermer, évitez de le remplir et photographiez les fentes. Si l’insecte est accompagné de capsules, nous vous dirons si une vapeur est possible ou s’il vaut mieux vous en séparer.' },
    { q: 'Faut-il traiter l’ascenseur si une blatte est vue sur un palier ?', a: 'Pas sur cette seule observation. L’insecte peut s’être déplacé entre deux portes ou être tombé d’un sac. Nous relevons le palier, puis la machinerie si une piste y conduit et si le gestionnaire ouvre l’accès. L’ascenseur ne sert pas de coupable par défaut.' },
    { q: 'Comment organiser les pièges dans un immeuble du 9e ?', a: 'Numérotez-les avec l’étage, la pièce et la date. Un piège sous chaque évier concerné et un autre à la cave donnent une première carte. Ne les échangez pas d’un logement à l’autre. Après lecture, on renforce le contrôle là où les captures se répètent.' },
    { q: 'La température d’un appartement peut-elle arrêter les cafards ?', a: 'Un froid durable gêne le développement de la blatte germanique, mais un logement habité doit rester vivable. L’université Rutgers indique un seuil de 15 °C pour les jeunes. Baisser le chauffage pendant quelques heures ne remplace ni la recherche du foyer ni le traitement.' },
    { q: 'Que risquent les personnes allergiques au contact des cafards ?', a: 'Les débris et déjections contiennent des **allergènes** qui peuvent aggraver l’asthme. Une personne qui respire mal doit consulter un professionnel de santé. En parallèle, évitez de balayer à sec une cachette couverte de traces et demandez comment nettoyer après le traitement.' },
    { q: 'Le vinaigre dans l’évier suffit-il à faire disparaître les cafards ?', a: 'Non. Il peut nettoyer une surface, mais n’élimine pas une colonie dans un meuble ou une gaine. Il risque aussi de déplacer votre attention de la vraie piste. Gardez l’évier sec, relevez les captures et cherchez l’abri ([solutions maison et limites](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Quand doit-on revenir contrôler les étages après un traitement ?', a: 'Au moment prévu par le devis, avec les mêmes pièges au même endroit. L’université de Californie parle d’une semaine ou davantage pour une baisse nette avec un appât. Contrôler le troisième aujourd’hui et le quatrième dans deux mois rendrait la comparaison difficile.' },
    { q: 'Avez-vous un créneau d’urgence dans le 9e le week-end ?', a: 'Nous intervenons sept jours sur sept, sous réserve du créneau confirmé. Signalez l’**urgence** avec l’étage, la personne exposée et la dernière observation. Le tarif reste celui de la semaine ; seul l’horaire est discuté selon l’équipe et les accès.' },
    { q: 'Dans quels arrondissements proches du 9e intervenez-vous ?', a: 'Au nord, [Paris 18e](/cafards/paris-18). À l’est, [Paris 10e](/cafards/paris-10). Au sud, [Paris 2e](/cafards/paris-2). Du côté ouest, [Paris 8e](/cafards/paris-8) et [Paris 17e](/cafards/paris-17). La page [cafards à Paris](/cafards/paris) rassemble les autres secteurs.' },
    { q: 'Que dois-je écrire sur WhatsApp pour un devis cafards ?', a: 'Un bon message tient en quatre lignes : étage, pièce, date, photo. Ajoutez l’insecte de cave s’il existe, mais dans une seconde photo séparée. Le **07 68 07 72 19** reçoit aussi les appels. Le devis est gratuit et ne vous engage pas à traiter tout l’immeuble.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P9,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Paris 9e (75009) : l’essentiel pour comprendre un traitement par étage',
      points: [
        '**Le départ** : notez l’étage et l’angle de la pièce avant de déplacer un meuble.',
        '**La cave** : une blatte noire en bas ne prouve pas une infestation dans les logements.',
        '**La colonne** : deux cuisines touchées peuvent justifier une inspection des étages intermédiaires.',
        '**Le meuble** : une armoire reprise à un voisin se contrôle avant d’être remplie.',
        '**Le traitement** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour le reste ([tarif](/tarifs/cafards)).',
        '**Les étages sans trace** : un piège de surveillance suffit parfois, sans produit inutile.',
        '**La suite** : attestation, contrôle prévu au devis et garantie d’un an.',
      ],
    },
    barometre: 'L’Insee compte les logements, les arrivées et les hôtels du 9e, jamais les cafards. Wikipédia renseigne sur les reliefs et les lieux culturels ; les universités sur les insectes. C’est leur croisement avec une visite qui permet un diagnostic. Consultez notre page [désinsectisation contre les cafards](/services/cafards-blattes) pour voir comment cette méthode s’applique dans les autres départements.',
    interventionNote: 'Les photos plus bas montrent nos passages en Île-de-France. Pour comprendre une observation dans une chambre, sans supposer tout de suite un passage par les étages, lisez [ce qu’indique un cafard dans la chambre](/blog/cafard-dans-la-chambre).',
    methodes: {
      titre: 'Quel traitement contre les cafards à Paris 9e quand plusieurs étages sont concernés ?',
      intro: 'La méthode doit suivre le trajet prouvé, pas la hauteur du bâtiment. Un même immeuble peut demander un appât au quatrième, un piège au deuxième et une inspection de cave.',
      items: [
        { t: 'Un appât, là où l’insecte se nourrit', x: 'Le gel est réparti près des abris, en petite quantité. Il convient bien à une blatte germanique dans une cuisine. L’université de Californie le préfère à une pulvérisation, sous réserve de laisser aux insectes le temps de le trouver.' },
        { t: 'Une vapeur, sur ce que la buse atteint', x: 'Un joint, une fissure et un appareil fixe peuvent être traités sans déposer d’insecticide. Au milieu d’une gaine verticale, l’effet s’arrête vite. Nous ne vendons pas une vapeur comme un remède à toute la colonne.' },
        { t: 'Une pulvérisation, si le trajet est clair', x: 'Un technicien titulaire du **Certibiocide** l’applique dans des fentes choisies et bloque l’accès pendant le délai requis. Une odeur sur tous les paliers ne prouve pas que le traitement a atteint le foyer.' },
        { t: 'Un colmatage, quand deux niveaux communiquent', x: 'Après avoir vérifié les deux côtés d’un plancher ou d’un mur, nous pouvons fermer une petite ouverture. Les travaux plus profonds sont transmis au syndic, avec l’étage et la photographie de l’endroit concerné.' },
        { t: 'Un piège, quand rien ne permet de conclure', x: 'Pas de trace, pas de traitement systématique : la plaque collante fournit une réponse progressive. Elle vaut mieux qu’un aérosol, qui éloigne les insectes et complique le repérage ([pourquoi les bombes échouent](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à Paris 9e pour remonter du premier indice au vrai foyer',
      items: [
        { t: 'Une adresse devient un plan', x: 'Cave, étage et point d’eau sont situés l’un par rapport à l’autre, même avec un simple croquis à la main.' },
        { t: 'Les voisins restent des partenaires', x: 'Une visite comparée remplace les accusations. Chaque occupant autorise son accès et reçoit ses propres conseils.' },
        { t: 'L’espèce garde son nom', x: 'Une blatte noire de cave et une blatte claire de cuisine ne sont pas fondues dans un seul dossier par facilité.' },
        { t: 'Le devis suit la preuve', x: 'Nous commençons par la zone active et expliquons ce qui justifierait une extension aux étages.' },
        { t: 'Le produit reste traçable', x: 'Un technicien **Certibiocide** indique où il a posé l’appât ou l’insecticide et ce qu’il ne faut pas nettoyer.' },
        { t: 'Le contrôle revient au même endroit', x: 'Le deuxième relevé se compare au premier, sur le même meuble et au même étage. Une baisse se lit alors sans discussion.' },
      ],
    },
    attente: {
      titre: 'Avant une visite dans le 9e : préparer un étage, une cave ou un meuble',
      faire: [
        'Écrire l’**étage réel** et le nom de la rue par laquelle on entre.',
        'Séparer les **photos de cave** de celles de la cuisine.',
        'Laisser un **piège en place** jusqu’à l’arrivée du technicien.',
        'Prévenir le **voisin du dessous** si la même colonne est suspectée.',
        'Isoler l’**armoire récupérée** sans y remettre de vaisselle.',
      ],
      eviter: [
        'Interpréter chaque insecte de l’**escalier** comme une invasion.',
        'Descendre un meuble suspect dans la **cour** ou la cave.',
        'Utiliser un aérosol sur les **câbles** d’un local technique.',
        'Déplacer l’appât d’un **étage à l’autre**.',
        'Fermer une trappe avant que le **trajet** ait été contrôlé.',
      ],
      note: 'La cuisine n’est pas la seule piste. Notre article sur les [cafards de salle de bains](/blog/cafards-salle-de-bain-canalisations) explique le rôle des canalisations.',
    },
    tarifsIntro: 'Dans le 9e, un devis peut couvrir une pièce, un commerce ou plusieurs logements reliés par une colonne. Nous détaillons le nombre de niveaux que nous pouvons vérifier et ceux qui demanderont un accord. Un étage non visité n’est jamais présenté comme sain par simple supposition.',
    garantie: {
      titre: 'La colonie change d’étage à Paris 9e : comment comprendre la garantie ?',
      paras: [
        'Nous repartons du même point que lors du contrôle : piège, meuble, conduite. Pendant **un an**, un retour dans une pièce traitée ouvre une nouvelle vérification et la reprise du traitement nécessaire. La date et la photo évitent de confondre une ancienne trace avec une activité récente.',
        'Si une blatte arrive au quatrième alors que le troisième avait été traité, la garantie ne transforme pas automatiquement les deux niveaux en une seule zone. Il faut confirmer le trajet, puis demander l’accès au logement ou à la gaine concernés. Notre constat aide à prendre cette décision.',
      ],
    },
    pros: {
      titre: 'Restaurants, théâtres et hôtels de Paris 9e : traiter les cafards sans suivre une fausse piste',
      intro: 'Une salle recevant du public n’a pas les mêmes coulisses qu’un logement. Les activités alimentaires appliquent aussi le règlement (CE) 852/2004. Nous identifions d’abord les zones de repas, de stockage et de passage.',
      items: [
        { t: 'Restaurants', x: 'Cuisine, réserve et étage de service se contrôlent ensemble si leurs réseaux se rejoignent. Le relevé entre dans le [dossier d’hygiène](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Hôtels et auberges', x: 'Une chambre signalée est comparée aux trois plus proches. Les étages ne sont pas traités à la chaîne sans piste. En dortoir, les provisions des voyageurs sont regroupées dans un casier fermé.' },
        { t: 'Théâtres et salles', x: 'Bar, loges et arrière-salles se visitent entre les représentations, après accord du régisseur ou de la direction.' },
        { t: 'Copropriétés', x: 'Un seul compte rendu présente les étages accessibles, les refus et la cave, pour que le syndic sache où poursuivre.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les cafards à Paris 9e : rompre le trajet à chaque niveau',
      items: [
        { t: 'À la cave', x: 'Soulevez les cartons, signalez une évacuation cassée et gardez les murs visibles. Le vide autour d’un tuyau ne doit pas devenir invisible derrière un stock.' },
        { t: 'À l’entrée', x: 'Inspectez un meuble avant de le monter, surtout s’il a passé la nuit dans la cour. Ce geste prend moins de temps que de le vider ensuite.' },
        { t: 'Au premier étage', x: 'Vérifiez le raccord sous l’évier après des travaux et signalez un passage non refermé vers le commerce du bas.' },
        { t: 'Au dernier étage', x: 'Un point d’eau peu utilisé et une gaine derrière le mur ont autant besoin d’un piège que la cuisine principale.' },
        { t: 'Dans l’escalier', x: 'Une affiche sans nom accusateur indique au voisin où transmettre une photo. Les informations remontent alors plus vite que les rumeurs, et chaque signalement garde sa date et son étage.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 9e (75009) : traiter le bon étage avant que la colonie ne s’étende',
      paras: [
        'Des insectes à plusieurs étages ne signifient pas qu’il faille vaporiser toute la cage d’escalier. Pour une **urgence**, commencez par le niveau où des jeunes ont été vus ou par la cuisine qui en compte le plus. Nous préparons ensuite les accès aux pièces reliées.',
        'Appelez le **07 68 07 72 19** ou envoyez une photo par étage sur WhatsApp. Notre **exterminateur** vérifie le trajet sur place, il ne se contente pas des bruits de palier. Le traitement peut commencer sur la zone accessible pendant que le syndic organise le reste.',
      ],
    },
    mairieNote: 'La mairie du **9e arrondissement** peut orienter un signalement d’hygiène qui persiste dans un immeuble. Pour une cave, une colonne ou une cuisine privée, adressez-vous d’abord au **syndic** ou au **bailleur**. Votre courrier doit indiquer l’étage, les dates et les accès refusés, plutôt que désigner un voisin sans preuve.',
  },
}

export default fiche
